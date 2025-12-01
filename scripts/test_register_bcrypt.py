import json
import urllib.request
import urllib.error

url = 'http://127.0.0.1:8000/api/register'
# craft a long password > 72 bytes
long_password = 'A' * 120 + '!'
payload = {
    'email': 'bcrypt_test_user@example.com',
    'password': long_password,
    'confirm_password': long_password,
    'full_name': 'Bcrypt Test'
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
