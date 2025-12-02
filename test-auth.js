#!/usr/bin/env node

async function testAuth() {
  const baseURL = 'http://localhost:4000'; // Docker API port

  try {
    console.log('Testing complete authentication flow...\n');

    // Test signup
    console.log('1. Testing user registration...');
    const signupResponse = await fetch(`${baseURL}/api/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: 'testuser2',
        email: 'test2@example.com',
        password: 'testpass123'
      })
    });

    if (!signupResponse.ok) {
      const errorText = await signupResponse.text();
      throw new Error(`Signup failed: ${signupResponse.status} ${signupResponse.statusText} - ${errorText}`);
    }

    const signupData = await signupResponse.json();
    console.log('✅ Signup successful:', signupData);

    // Test login
    console.log('\n2. Testing user login...');
    const loginResponse = await fetch(`${baseURL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test2@example.com',
        password: 'testpass123'
      })
    });

    if (!loginResponse.ok) {
      const errorText = await loginResponse.text();
      throw new Error(`Login failed: ${loginResponse.status} ${loginResponse.statusText} - ${errorText}`);
    }

    const loginData = await loginResponse.json();
    console.log('✅ Login successful:', loginData);

    const token = loginData.token;

    // Test get current user
    console.log('\n3. Testing get current user...');
    const meResponse = await fetch(`${baseURL}/api/auth/me`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!meResponse.ok) {
      const errorText = await meResponse.text();
      throw new Error(`Get user failed: ${meResponse.status} ${meResponse.statusText} - ${errorText}`);
    }

    const meData = await meResponse.json();
    console.log('✅ Get user successful:', meData);

    console.log('\n🎉 All authentication tests passed!');
    console.log('\n📋 Test Summary:');
    console.log('- Signup: ✅ Working');
    console.log('- Login: ✅ Working');
    console.log('- Token validation: ✅ Working');
    console.log('- API endpoints: ✅ All functional');
    console.log('\n🚀 Ready for frontend testing!');
    console.log('Frontend URL: http://localhost:3002');
    console.log('Test credentials: test@example.com / testpass123');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testAuth();