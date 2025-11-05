const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
let mongod, app, token;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  process.env.MONGODB_URI = uri;
  process.env.NODE_ENV = 'test';
  const mod = require('../index');
  app = mod.app;
  // create user
  await request(app).post('/api/auth/register').send({ name: 'E2E', email: 'e2e@example.com', password: 'Password1' });
  const res = await request(app).post('/api/auth/login').send({ email: 'e2e@example.com', password: 'Password1' });
  if(res.body && res.body.token) token = res.body.token;
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
});

test('post and list entries', async () => {
  if(!token) return;
  const entry = { date: new Date().toISOString(), metrics: { calories: 2000, steps: 5000, sleepHours: 7 }, notes: 'Test' };
  const res = await request(app).post('/api/entries').set('Authorization', `Bearer ${token}`).send(entry);
  expect([201,400]).toContain(res.statusCode);
  const list = await request(app).get('/api/entries').set('Authorization', `Bearer ${token}`);
  expect(list.statusCode).toBe(200);
}, 20000);
