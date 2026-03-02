const axios = require('axios');

const createAdmin = async () => {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/register', {
      name: 'Admin User',
      email: 'admin@kdpo.com',
      phone: '01700000000',
      password: 'password123',
      role: 'admin',
      address: 'Katbowla, Cumilla'
    });
    
    console.log('✅ Admin account created successfully!');
    console.log('Email: admin@kdpo.com');
    console.log('Password: password123');
    console.log('Response:', response.data);
  } catch (error) {
    if (error.response?.data?.message === 'User already exists') {
      console.log('ℹ️  Admin account already exists');
      console.log('Email: admin@kdpo.com');
      console.log('Password: password123');
    } else {
      console.error('❌ Error creating admin:', error.response?.data || error.message);
    }
  }
};

createAdmin();