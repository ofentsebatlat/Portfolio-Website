let globalData = [];
let columns = [];

// DOM Elements
const fileInput = document.getElementById('csvFile');
const uploadZone = document.getElementById('uploadZone');
const xSelect = document.getElementById('xAxisSelect');
const ySelect = document.getElementById('yAxisSelect');
const controls = document.getElementById('controls');
const chartsGrid = document.getElementById('chartsGrid');
const uploadTitle = document.getElementById('uploadTitle');

// File Upload Event Listeners
fileInput.addEventListener('change', handleFile);

// Drag and Drop Effects
uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.style.borderColor = 'var(--blue)';
    uploadZone.style.background = 'rgba(59,130,246,0.1)';
});
uploadZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadZone.style.borderColor = '';
    uploadZone.style.background = '';
});
uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.style.borderColor = '';
    uploadZone.style.background = '';
    if (e.dataTransfer.files.length) {
        fileInput.files = e.dataTransfer.files;
        handleFile();
    }
});

function handleFile() {
    const file = fileInput.files[0];
    if (!file) return;

    if (!file.name.endsWith('.csv')) {
        showToast('Please upload a .csv file', true);
        return;
    }

    uploadTitle.textContent = `Loaded: ${file.name}`;
    uploadTitle.style.color = 'var(--blue)';
    
    Papa.parse(file, {
        header: true,
        dynamicTyping: true, // Automatically converts numbers
        skipEmptyLines: true,
        complete: function(results) {
            if (results.data && results.data.length > 0) {
                globalData = results.data;
                columns = Object.keys(globalData[0]);
                setupControls();
            } else {
                showToast('Failed to parse CSV or file is empty', true);
            }
        },
        error: function() {
            showToast('Error reading CSV file', true);
        }
    });
}

function setupControls() {
    // Clear dropdowns
    xSelect.innerHTML = '';
    ySelect.innerHTML = '';

    let hasNumeric = false;

    columns.forEach((col, i) => {
        // Add to X axis options
        const optX = document.createElement('option');
        optX.value = col;
        optX.textContent = col;
        xSelect.appendChild(optX);

        // Check if column is numeric for Y axis
        const isNumeric = globalData.some(row => typeof row[col] === 'number');
        if (isNumeric) {
            hasNumeric = true;
            const optY = document.createElement('option');
            optY.value = col;
            optY.textContent = col;
            ySelect.appendChild(optY);
        }
    });

    if (!hasNumeric) {
        showToast('No numeric columns found for plotting Y-Axis.', true);
        return;
    }

    controls.style.display = 'block';
    
    // Auto guess X and Y
    if (columns.length > 1 && ySelect.options.length > 0) {
        // Find a string column for X if possible, else just use the first
        const strCol = columns.find(c => typeof globalData[0][c] === 'string');
        if(strCol) xSelect.value = strCol;
        
        // Use first numeric for Y
        ySelect.selectedIndex = 0; 
    }

    showToast('Data Loaded! Mapping generated.');
    renderCharts();
}

function renderCharts() {
    const xCol = xSelect.value;
    const yCol = ySelect.value;

    if (!xCol || !yCol) return;

    // Show the grid
    chartsGrid.style.display = 'grid';

    // Extract Arrays
    const rawX = globalData.map(row => row[xCol]);
    const rawY = globalData.map(row => row[yCol]);
    
    // For Bar and Pie, we might have duplicate categories, so let's aggregate them
    const aggregated = {};
    for (let i = 0; i < rawX.length; i++) {
        let key = rawX[i] || 'Unknown';
        let val = Number(rawY[i]) || 0;
        if(aggregated[key]) {
            aggregated[key] += val;
        } else {
            aggregated[key] = val;
        }
    }
    
    // Limit to top 20 for pie/bar to avoid unreadable charts
    const sortedAgg = Object.entries(aggregated).sort((a,b) => b[1] - a[1]).slice(0, 20);
    const aggX = sortedAgg.map(i => i[0]);
    const aggY = sortedAgg.map(i => i[1]);

    const commonLayout = {
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)',
        font: { family: 'Inter, sans-serif', color: '#94a3b8' },
        margin: { t: 20, b: 60, l: 60, r: 20 },
        xaxis: { title: xCol, gridcolor: 'rgba(255,255,255,0.05)', zerolinecolor: 'rgba(255,255,255,0.1)' },
        yaxis: { title: yCol, gridcolor: 'rgba(255,255,255,0.05)', zerolinecolor: 'rgba(255,255,255,0.1)' }
    };

    const colorPalette = ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#f43f5e', '#6366f1', '#14b8a6', '#f97316', '#84cc16', '#d946ef'];

    // 1. Bar Chart (Aggregated)
    Plotly.newPlot('barChart', [{
        x: aggX,
        y: aggY,
        type: 'bar',
        marker: { color: colorPalette, line: { color: 'rgba(255,255,255,0.1)', width: 1 } }
    }], commonLayout, {responsive: true});

    // 2. Pie Chart (Aggregated)
    Plotly.newPlot('pieChart', [{
        labels: aggX,
        values: aggY,
        type: 'pie',
        hole: 0.4,
        textinfo: 'percent+label',
        marker: { colors: colorPalette }
    }], {
        paper_bgcolor: 'rgba(0,0,0,0)',
        font: { family: 'Inter, sans-serif', color: '#94a3b8' },
        margin: { t: 20, b: 20, l: 20, r: 20 },
        showlegend: false
    }, {responsive: true});

    // 3. Scatter Plot (Raw)
    Plotly.newPlot('scatterChart', [{
        x: rawX,
        y: rawY,
        mode: 'markers',
        type: 'scatter',
        marker: { color: '#10b981', size: 8, opacity: 0.7 } // Green
    }], commonLayout, {responsive: true});

    // 4. Box and Whisker Plot (Raw against X Categories)
    Plotly.newPlot('boxChart', [{
        x: rawX,
        y: rawY,
        type: 'box',
        marker: { color: '#8b5cf6' }, // Purple
        boxpoints: 'outliers' 
    }], commonLayout, {responsive: true});

    // 5. Line Chart (Trend)
    Plotly.newPlot('lineChart', [{
        x: rawX,
        y: rawY,
        type: 'scatter',
        mode: 'lines+markers',
        line: { color: '#f59e0b', width: 2 }, // Yellow/Amber
        marker: { size: 6 }
    }], commonLayout, {responsive: true});

    // 6. Area Chart
    Plotly.newPlot('areaChart', [{
        x: rawX,
        y: rawY,
        type: 'scatter',
        mode: 'lines',
        fill: 'tozeroy',
        line: { color: '#f43f5e', width: 2 }, // Rose/Pink
        fillcolor: 'rgba(244,63,94,0.2)'
    }], commonLayout, {responsive: true});

    // 7. Violin Plot (Distribution against Categories)
    Plotly.newPlot('violinChart', [{
        x: rawX,
        y: rawY,
        type: 'violin',
        marker: { color: '#ef4444' }, // Red
        points: 'none',
        box: { visible: true },
        line: { color: '#ef4444' }
    }], commonLayout, {responsive: true});

    // 8. Histogram (Distribution of Y-Values)
    Plotly.newPlot('histogramChart', [{
        x: rawY, // Histograms usually look at the distribution of the numeric values
        type: 'histogram',
        marker: { color: '#06b6d4', line: { color: '#0891b2', width: 1 } }, // Cyan
        opacity: 0.7
    }], {
        ...commonLayout,
        xaxis: { ...commonLayout.xaxis, title: yCol }, // Overwrite the axes for histogram
        yaxis: { ...commonLayout.yaxis, title: 'Frequency' }
    }, {responsive: true});

}

function showToast(msg, isError = false) {
    const t = document.getElementById('toast');
    const tMsg = document.getElementById('toastMsg');
    const i = t.querySelector('i');
    
    tMsg.textContent = msg;
    t.style.borderLeftColor = isError ? 'var(--red)' : 'var(--blue)';
    i.className = isError ? 'fas fa-exclamation-circle' : 'fas fa-info-circle';
    i.style.color = isError ? 'var(--red)' : 'var(--blue)';
    
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}
