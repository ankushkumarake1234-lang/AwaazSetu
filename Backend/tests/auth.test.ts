import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/app';
import { User } from '../src/models/User';
import { env } from '../src/config/env';

describe('Auth API Endpoints', () => {
  beforeAll(async () => {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(env.MONGODB_URI);
    }
    await User.deleteMany({ email: 'testteacher@example.com' });
  });

  afterAll(async () => {
    await User.deleteMany({ email: 'testteacher@example.com' });
    await mongoose.connection.close();
  });

  let authToken = '';

  it('should register a new user and save hashed password to DB', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test Teacher',
        email: 'testteacher@example.com',
        password: 'securePassword123',
        role: 'teacher',
        preferredLanguage: 'hi',
        targetLanguage: 'sat',
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
    expect(res.body.data.user.email).toBe('testteacher@example.com');
    expect(res.body.data.user.passwordHash).toBeUndefined();

    // Verify in MongoDB
    const savedUser = await User.findOne({ email: 'testteacher@example.com' });
    expect(savedUser).not.toBeNull();
    expect(savedUser?.name).toBe('Test Teacher');
    expect(savedUser?.passwordHash).not.toBe('securePassword123'); // must be hashed
  });

  it('should reject registration with duplicate email', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test Teacher 2',
        email: 'testteacher@example.com',
        password: 'securePassword123',
      });

    expect(res.status).toBe(422);
    expect(res.body.success).toBe(false);
  });

  it('should login an existing user with valid credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'testteacher@example.com',
        password: 'securePassword123',
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
    expect(res.body.data.user.email).toBe('testteacher@example.com');
    authToken = res.body.data.token;
  });

  it('should reject login with wrong password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'testteacher@example.com',
        password: 'wrongPassword',
      });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('should get current user profile with valid JWT token', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${authToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.email).toBe('testteacher@example.com');
    expect(res.body.data.passwordHash).toBeUndefined();
  });

  it('should reject /api/auth/me without token', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});
