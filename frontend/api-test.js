// Simple API test - run this in browser console
fetch('http://localhost:5000/api/test')
  .then(response => response.json())
  .then(data => console.log('API Test Success:', data))
  .catch(error => console.error('API Test Failed:', error));

// Test signup API
fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'test@example.com',
    password: '123456',
    name: 'Test User'
  })
})
  .then(response => response.json())
  .then(data => console.log('Signup Test:', data))
  .catch(error => console.error('Signup Test Failed:', error));
