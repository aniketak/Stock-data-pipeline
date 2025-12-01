import json
import urllib.request
import urllib.error

url = 'http://127.0.0.1:8000/api/register'
payload = {
    'email': 'testuser3@example.com',
    'password': 'TestPass123!',
    'confirm_password': 'TestPass123!',
    'full_name': 'Test User'
}

data = json.dumps(payload).encode('utf-8')
req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'})

try:
    with urllib.request.urlopen(req) as resp:
        body = resp.read().decode('utf-8')
        print('STATUS', resp.status)
        print('BODY', body)
except urllib.error.HTTPError as e:
    err_body = e.read().decode('utf-8')
    print('HTTP ERROR', e.code)
    print(err_body)
except Exception as ex:
    print('ERROR', ex)
