import nmap
import sys
import json
import datetime
import os

VULN_DB = 'vulnerabilities.json'
LOG_FILE = 'scan_history.log'

def load_vulnerabilities():
    if os.path.exists(VULN_DB):
        with open(VULN_DB, 'r') as f:
            return json.load(f)
    return {}

def log_scan(results):
    with open(LOG_FILE, 'a') as f:
        f.write(f"\n[{datetime.datetime.now()}] Scan completed for {len(results)} hosts\n")
        f.write(json.dumps(results) + "\n")

def scan_network(target):
    print(f"--- Advanced Network Security Scanner ---")
    print(f"Scanning target: {target}")
    
    vulns = load_vulnerabilities()
    nm = nmap.PortScanner()
    try:
        nm.scan(target, '21,22,23,25,80,443,3389', '-sV')
        
        scan_results = []
        for host in nm.all_hosts():
            host_info = {'host': host, 'state': nm[host].state(), 'issues': []}
            
            for proto in nm[host].all_protocols():
                ports = nm[host][proto].keys()
                for port in ports:
                    port_str = str(port)
                    if port_str in vulns:
                        host_info['issues'].append({
                            'port': port,
                            'service': vulns[port_str]['name'],
                            'vulnerability': vulns[port_str]['vulnerability'],
                            'severity': vulns[port_str]['severity']
                        })
            scan_results.append(host_info)
            
        log_scan(scan_results)
        return scan_results
    except Exception as e:
        print(f"Error: {e}")
        return None

if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else "127.0.0.1"
    results = scan_network(target)
    if results:
        print(f"\nFound {len(results)} hosts.")
        for host in results:
            print(f"\nHost: {host['host']}")
            if host['issues']:
                print("Security Issues Found:")
                for issue in host['issues']:
                    print(f" - [{issue['severity']}] {issue['service']} (Port {issue['port']}): {issue['vulnerability']}")
            else:
                print("No known vulnerabilities detected for scanned ports.")
