import 'dotenv/config';
import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';

describe('Manager authentication', () => {
  let app: INestApplication<import('supertest/types').App>;
  let db: PrismaService;
  const account = {
    email: randomUUID() + '@example.test',
    password: randomUUID(),
  };
  const name = 'QA ' + randomUUID();
  beforeAll(async () => {
    process.env.JWT_SECRET = randomUUID();
    process.env.MANAGER_INVITE = randomUUID();
    const mod = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = mod.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    db = app.get(PrismaService);
    await app.init();
  });
  afterAll(async () => {
    await db.membershipPlan.deleteMany({ where: { name } });
    await db.user.deleteMany({ where: { email: account.email } });
    await app.close();
  });
  it('checks registration, password storage, authentication and protected CRUD', async () => {
    const api = request(app.getHttpServer());
    const plans = '/membership-plans';
    await api.get('/auth/me').expect(401);
    await api.post(plans).expect(401);
    await api
      .patch(plans + '/1')
      .set('Authorization', 'Bearer invalid')
      .expect(401);
    await api.delete(plans + '/0').expect(401);
    await api
      .post('/auth/register')
      .send({ ...account, invite: 'wrong' })
      .expect(403);
    const input = { ...account, invite: process.env.MANAGER_INVITE };
    const reg = await api.post('/auth/register').send(input).expect(201);
    expect(reg.body).not.toHaveProperty('passwordHash');
    await api.post('/auth/register').send(input).expect(409);
    const user = await db.user.findUniqueOrThrow({
      where: { email: account.email },
    });
    expect(await bcrypt.compare(account.password, user.passwordHash)).toBe(
      true,
    );
    await api
      .post('/auth/login')
      .send({ ...account, password: randomUUID() })
      .expect(401);
    const res = await api.post('/auth/login').send(account).expect(200);
    const headers = {
      Authorization:
        'Bearer ' + (res.body as { accessToken: string }).accessToken,
    };
    await api
      .get('/auth/me')
      .set(headers)
      .expect(200, { id: user.id, email: user.email });
    const saved = await api
      .post(plans)
      .set(headers)
      .send({
        name,
        category: 'regular',
        price: 50000,
        durationDays: 1,
        benefits: ['Access'],
        active: true,
      })
      .expect(201);
    const url = plans + '/' + (saved.body as { id: number }).id;
    await api.get(url).expect(200);
    await api.patch(url).set(headers).send({ price: 60000 }).expect(200);
    await api.delete(url).set(headers).expect(204);
    await api.get(url).expect(404);
  }, 20000);
});
