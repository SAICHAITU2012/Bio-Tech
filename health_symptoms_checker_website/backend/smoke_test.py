import urllib.request, json, sys

def get(url):
    try:
        with urllib.request.urlopen(url, timeout=5) as r:
            return r.read().decode()
    except Exception as e:
        return f'ERROR: {e}'

print('GET /')
print(get('http://127.0.0.1:8000/'))
print('\nGET /api/health')
print(get('http://127.0.0.1:8000/api/health'))
print('\nPOST /api/diagnose')
try:
    data = json.dumps({"symptoms":["fever","cough"]}).encode()
    req = urllib.request.Request('http://127.0.0.1:8000/api/diagnose', data=data, headers={'Content-Type':'application/json'})
    with urllib.request.urlopen(req, timeout=10) as r:
        print(r.read().decode())
except Exception as e:
    print('ERROR:', e)
