const request = require('supertest');
const app = require('../index'); 

describe('GET /productos', () => {
  it('debería retornar todos los productos', async () => {
    const res = await request(app).get('/productos');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toBeInstanceOf(Array);
  });
});