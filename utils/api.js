const BASE = 'https://automationexercise.com/api';

function multipart(fields) {
  const boundary = '----pwboundary' + Date.now();
  const body = Object.entries(fields)
    .map(([k, v]) => `--${boundary}\r\nContent-Disposition: form-data; name="${k}"\r\n\r\n${v}\r\n`)
    .join('') + `--${boundary}--\r\n`;
  return {
    headers: { 'Content-Type': `multipart/form-data; boundary=${boundary}` },
    data: Buffer.from(body),
  };
}

export async function createUser(request, user) {
  const res = await request.post(`${BASE}/createAccount`, multipart({
    name: user.name, email: user.email, password: user.password, title: 'Mr',
    birth_date: '10', birth_month: '5', birth_year: '1998',
    firstname: user.firstName, lastname: user.lastName, company: user.company,
    address1: user.address, address2: user.address2, country: user.country,
    zipcode: user.zipcode, state: user.state, city: user.city, mobile_number: user.mobile,
  }));
  const text = await res.text();
  if (!text.includes('User created!')) throw new Error(`createAccount failed: ${text}`);
}

export async function deleteUser(request, user) {
  await request.delete(`${BASE}/deleteAccount`, multipart({
    email: user.email, password: user.password,
  }));
}