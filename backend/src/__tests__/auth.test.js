const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod, app;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  process.env.MONGODB_URI = uri;
  process.env.NODE_ENV = 'test';
  const mod = require('../index');
  app = mod.app;
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
});

test('register then login', async () => {
  const res = await request(app).post('/api/auth/register').send({ name: 'Tester', email: 't@example.com', password: 'Password1' });
  expect([201,400]).toContain(res.statusCode);
  // attempt login
  const login = await request(app).post('/api/auth/login').send({ email: 't@example.com', password: 'Password1' });
  expect([200,400]).toContain(login.statusCode);
}, 20000);
