export const newUser = () => ({
  name: 'Test User',
  email: `test${Date.now()}@example.com`, // new email on every run
  password: 'Dummy@12345',
  firstName: 'Test',
  lastName: 'User',
  company: 'Demo Company',
  address: '1 Demo Street',
  address2: 'Block A',
  country: 'India',
  state: 'Maharashtra',
  city: 'Mumbai',
  zipcode: '400001',
  mobile: '9000000000',
});