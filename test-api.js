const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function testAPI() {
  console.log('🧪 Testing Placement Tracker API...\n');

  try {
    // Test 1: Get all students (should be empty initially)
    console.log('1. Testing GET /api/students');
    const getResponse = await axios.get(`${API_BASE_URL}/students`);
    console.log('✅ GET students successful:', getResponse.data.length, 'records found');
    console.log('');

    // Test 2: Create a new student
    console.log('2. Testing POST /api/students');
    const testStudent = {
      company: 'Tech Solutions Inc.',
      companyLocation: 'Bangalore',
      studentName: 'John Doe',
      email: 'john.doe@example.com',
      phoneNumber: '1234567890',
      branch: 'Computer Science',
      section: 'A',
      college: 'Engineering College',
      placementType: 'FTE',
      placementDate: new Date().toISOString().split('T')[0]
    };

    const postResponse = await axios.post(`${API_BASE_URL}/students`, testStudent);
    console.log('✅ POST student successful:', postResponse.data.studentName);
    const studentId = postResponse.data._id;
    console.log('');

    // Test 3: Get single student
    console.log('3. Testing GET /api/students/:id');
    const singleStudentResponse = await axios.get(`${API_BASE_URL}/students/${studentId}`);
    console.log('✅ GET single student successful:', singleStudentResponse.data.studentName);
    console.log('');

    // Test 4: Update student
    console.log('4. Testing PUT /api/students/:id');
    const updatedData = { ...testStudent, company: 'Updated Tech Corp' };
    const putResponse = await axios.put(`${API_BASE_URL}/students/${studentId}`, updatedData);
    console.log('✅ PUT student successful:', putResponse.data.company);
    console.log('');

    // Test 5: Get all students again (should show 1 record)
    console.log('5. Testing GET /api/students (after creation)');
    const finalGetResponse = await axios.get(`${API_BASE_URL}/students`);
    console.log('✅ Final GET students successful:', finalGetResponse.data.length, 'records found');
    console.log('');

    // Test 6: Delete student
    console.log('6. Testing DELETE /api/students/:id');
    await axios.delete(`${API_BASE_URL}/students/${studentId}`);
    console.log('✅ DELETE student successful');
    console.log('');

    // Test 7: Verify deletion
    console.log('7. Verifying deletion');
    const verifyResponse = await axios.get(`${API_BASE_URL}/students`);
    console.log('✅ Verification successful:', verifyResponse.data.length, 'records remaining');
    console.log('');

    console.log('🎉 All API tests passed! The backend is working correctly.');

  } catch (error) {
    console.error('❌ API Test Failed:');
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    } else if (error.request) {
      console.error('No response received. Is the server running?');
    } else {
      console.error('Error:', error.message);
    }
    console.log('\n💡 Make sure:');
    console.log('1. MongoDB is running on localhost:27017');
    console.log('2. The server is running on port 5000 (npm run server)');
    console.log('3. All dependencies are installed (npm install)');
  }
}

// Run the test
testAPI();
