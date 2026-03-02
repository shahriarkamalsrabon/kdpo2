// Run this in browser console or create a separate script
// Make sure backend is running on localhost:5000

const createAdmin = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Admin User',
        email: 'admin@kdpo.com',
        phone: '01700000000',
        password: 'password123',
        role: 'admin',
        address: 'Katbowla, Cumilla'
      })
    });
    
    const data = await response.json();
    console.log('Admin created:', data);
  } catch (error) {
    console.error('Error creating admin:', error);
  }
};

createAdmin();