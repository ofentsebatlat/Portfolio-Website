import getpass
from netmiko import ConnectHandler
import yaml
import os
import datetime
from concurrent.futures import ThreadPoolExecutor

def load_inventory(file_path):
    """Load device inventory from a YAML file."""
    if not os.path.exists(file_path):
        sample = {
            'devices': [
                {'host': '192.168.1.1', 'device_type': 'cisco_ios', 'username': 'admin'}
            ]
        }
        with open(file_path, 'w') as f:
            yaml.dump(sample, f)
        return sample['devices']
    
    with open(file_path, 'r') as f:
        data = yaml.safe_load(f)
    return data['devices']

def process_device(device, password):
    device['password'] = password
    result = {'host': device['host'], 'status': 'Success', 'output': '', 'error': ''}
    
    try:
        with ConnectHandler(**device) as net_connect:
            result['output'] = net_connect.send_command("show ip interface brief")
    except Exception as e:
        result['status'] = 'Failed'
        result['error'] = str(e)
    return result

def generate_report(results):
    report_file = f"report_{datetime.datetime.now().strftime('%Y%m%d_%H%M%S')}.html"
    html_content = f"""
    <html>
    <head>
        <title>Network Automation Report</title>
        <style>
            body {{ font-family: sans-serif; background: #f4f4f4; padding: 20px; }}
            .card {{ background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }}
            .success {{ color: green; }}
            .failed {{ color: red; }}
            pre {{ background: #eee; padding: 10px; border-radius: 4px; overflow-x: auto; }}
        </style>
    </head>
    <body>
        <h1>Network Automation Report - {datetime.datetime.now()}</h1>
    """
    
    for r in results:
        status_class = r['status'].lower()
        html_content += f"""
        <div class="card">
            <h3>Device: {r['host']} - <span class="{status_class}">{r['status']}</span></h3>
            {f'<p class="failed">Error: {r["error"]}</p>' if r['error'] else ''}
            {f'<h4>Output:</h4><pre>{r["output"]}</pre>' if r['output'] else ''}
        </div>
        """
    
    html_content += "</body></html>"
    with open(report_file, 'w') as f:
        f.write(html_content)
    print(f"Report generated: {report_file}")

def run_automation():
    print("--- Advanced Network Automation Tool ---")
    devices = load_inventory('inventory.yaml')
    password = getpass.getpass("Enter password for network devices: ")
    
    print(f"Starting parallel execution on {len(devices)} devices...")
    with ThreadPoolExecutor(max_workers=5) as executor:
        futures = [executor.submit(process_device, d, password) for d in devices]
        results = [f.result() for f in futures]
    
    generate_report(results)

if __name__ == "__main__":
    run_automation()
