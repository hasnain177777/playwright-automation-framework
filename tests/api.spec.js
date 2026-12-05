// @ts-check
import { test, expect } from '@playwright/test';

const API_BASE_URL = 'https://restful-booker.herokuapp.com';

test.describe('Backend API Verification Suite', () => {
  /** @type {string} */
  let authToken;
  /** @type {number} */
  let bookingId;

  test('1. POST /auth - generates valid authentication token', async ({ request }) => {
    const response = await request.post(`${API_BASE_URL}/auth`, {
      data: {
        username: 'admin',
        password: 'password123',
      },
    });

    // Verify HTTP 200 status
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('token');
    expect(typeof body.token).toBe('string');

    authToken = body.token;
  });

  test('2. POST & GET /booking - creates a record and verifies response payload', async ({ request }) => {
    const newRecord = {
      firstname: 'Hasnain',
      lastname: 'Shaikh',
      totalprice: 1500,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-12-01',
        checkout: '2026-12-05',
      },
      additionalneeds: 'Data Sync Check',
    };

    // Create record via POST
    const createResponse = await request.post(`${API_BASE_URL}/booking`, {
      data: newRecord,
    });
    expect(createResponse.status()).toBe(200);

    const createBody = await createResponse.json();
    expect(createBody).toHaveProperty('bookingid');
    expect(createBody.booking.firstname).toBe('Hasnain');
    bookingId = createBody.bookingid;

    // Fetch record via GET and verify data persisted accurately
    const getResponse = await request.get(`${API_BASE_URL}/booking/${bookingId}`);
    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();
    expect(getBody.firstname).toBe(newRecord.firstname);
    expect(getBody.lastname).toBe(newRecord.lastname);
    expect(getBody.totalprice).toBe(newRecord.totalprice);
  });

  test('3. DELETE /booking - deletes record using Bearer/Cookie token', async ({ request }) => {
    // Re-authenticate if running tests in parallel
    const authRes = await request.post(`${API_BASE_URL}/auth`, {
      data: { username: 'admin', password: 'password123' },
    });
    const { token } = await authRes.json();

    // Create a record to delete
    const createRes = await request.post(`${API_BASE_URL}/booking`, {
      data: {
        firstname: 'Temp',
        lastname: 'User',
        totalprice: 100,
        depositpaid: true,
        bookingdates: { checkin: '2026-12-01', checkout: '2026-12-02' },
      },
    });
    const { bookingid } = await createRes.json();

    // Send authenticated DELETE request
    const deleteResponse = await request.delete(`${API_BASE_URL}/booking/${bookingid}`, {
      headers: {
        Cookie: `token=${token}`,
      },
    });
    expect(deleteResponse.status()).toBe(201);

    // Confirm GET now returns 404 Not Found
    const verifyDeleted = await request.get(`${API_BASE_URL}/booking/${bookingid}`);
    expect(verifyDeleted.status()).toBe(404);
  });

});