from backend.crud import get_password_hash

try:
    print(get_password_hash('TestPass123!'))
except Exception as e:
    print('ERROR', type(e), e)
