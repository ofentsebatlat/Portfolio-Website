const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const products = [
    { id: 1, name: 'Cisco Router 2901', price: 150, description: 'High-performance integrated services router.' },
    { id: 2, name: 'Cisco Switch 2960', price: 120, description: 'Layer 2 stackable switch.' },
    { id: 3, name: 'Network Testing Kit', price: 45, description: 'Essential tool for network diagnostic.' }
];

app.get('/api/products', (req, res) => {
    res.json(products);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
