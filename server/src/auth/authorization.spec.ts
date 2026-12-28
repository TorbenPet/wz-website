import { INestApplication } from '@nestjs/common';
import type { Server } from 'node:http';
import { getModelToken } from '@nestjs/sequelize';
import { Test } from '@nestjs/testing';
import type { NextFunction, Request, Response } from 'express';
import request from 'supertest';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { CoworkerGuard } from './coworker.guard';
import { AddressController } from 'src/db/objects/User/address/address.controller';
import { AddressService } from 'src/db/objects/User/address/address.service';
import { ClientController } from 'src/db/objects/User/client/client.controller';
import { ClientService } from 'src/db/objects/User/client/client.service';
import { ClientPortalService } from 'src/db/objects/User/client/client-portal.service';
import Client from 'src/db/objects/User/client/client.entity';
import { CoworkerController } from 'src/db/objects/User/coworker/coworker.controller';
import { CoworkerService } from 'src/db/objects/User/coworker/coworker.service';
import { NoteController } from 'src/db/objects/Misc/note/note.controller';
import { NoteService } from 'src/db/objects/Misc/note/note.service';
import { PestController } from 'src/db/objects/Misc/pest/pest.controller';
import { PestService } from 'src/db/objects/Misc/pest/pest.service';
import { MissionController } from 'src/db/objects/Mission/mission/mission.controller';
import { MissionService } from 'src/db/objects/Mission/mission/mission.service';
import Mission from 'src/db/objects/Mission/mission/mission.entity';
import { FileController } from 'src/db/objects/Files/File/file.controller';
import { FileService } from 'src/db/objects/Files/File/file.service';
import { ClientFileService } from 'src/db/objects/Files/File/client-file.service';
import { ClientDocumentController } from 'src/db/objects/Files/clientDocument/clientDocument.controller';
import { ClientDocumentService } from 'src/db/objects/Files/clientDocument/clientDocument.service';
import ClientDocument from 'src/db/objects/Files/clientDocument/clientDocument.entity';
import { ServiceReportsController } from 'src/db/objects/Files/serviceReports/serviceReports.controller';
import { ServiceReportsService } from 'src/db/objects/Files/serviceReports/serviceReports.service';

describe('backend authorization', () => {
  let app: INestApplication;
  const http = () => request(app.getHttpServer() as Server);
  const users = {
    client1: { accountType: 'client', profileId: 1 },
    client2: { accountType: 'client', profileId: 2 },
    coworker: { accountType: 'coworker', profileId: 3 },
  };
  const clients = { findByPk: jest.fn() };
  const documents = { findOne: jest.fn() };
  const missions = { findOne: jest.fn() };
  const clientService = {
    findById: jest.fn().mockResolvedValue({ id: 2, notes: ['internal'] }),
  };
  const fileService = { serve: jest.fn().mockResolvedValue(__filename) };

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      controllers: [
        AddressController,
        ClientController,
        CoworkerController,
        NoteController,
        PestController,
        MissionController,
        FileController,
        ClientDocumentController,
        ServiceReportsController,
      ],
      providers: [
        AuthGuard,
        CoworkerGuard,
        ClientPortalService,
        ClientFileService,
        {
          provide: AuthService,
          useValue: {
            getSessionUser: (token: keyof typeof users) => users[token] ?? null,
          },
        },
        { provide: getModelToken(Client), useValue: clients },
        { provide: getModelToken(ClientDocument), useValue: documents },
        { provide: getModelToken(Mission), useValue: missions },
        { provide: ClientService, useValue: clientService },
        { provide: FileService, useValue: fileService },
        {
          provide: AddressService,
          useValue: { findAll: jest.fn().mockResolvedValue([]) },
        },
        {
          provide: CoworkerService,
          useValue: { findAll: jest.fn().mockResolvedValue([]) },
        },
        {
          provide: NoteService,
          useValue: { findAll: jest.fn().mockResolvedValue([]) },
        },
        {
          provide: PestService,
          useValue: { findAll: jest.fn().mockResolvedValue([]) },
        },
        { provide: MissionService, useValue: {} },
        {
          provide: ClientDocumentService,
          useValue: { findAll: jest.fn().mockResolvedValue([]) },
        },
        {
          provide: ServiceReportsService,
          useValue: { findAll: jest.fn().mockResolvedValue([]) },
        },
      ],
    }).compile();
    app = module.createNestApplication();
    app.setGlobalPrefix('api');
    app.use((req: Request, _res: Response, next: NextFunction) => {
      req.cookies = { wz_session: req.headers.cookie?.split('=')[1] };
      next();
    });
    await app.init();
  });

  beforeEach(() => {
    clients.findByPk
      .mockReset()
      .mockImplementation((id: number) =>
        Promise.resolve({ id, missions: [], documents: [] }),
      );
    documents.findOne
      .mockReset()
      .mockImplementation(
        ({ where }: { where: { clientId: number; fileId: number } }) =>
          Promise.resolve(
            where.clientId === 1 && where.fileId === 10
              ? { file: { path: __filename } }
              : null,
          ),
      );
    missions.findOne
      .mockReset()
      .mockImplementation(
        ({
          where,
          include,
        }: {
          where: { clientId: number };
          include: { where: { fileId: number } }[];
        }) =>
          Promise.resolve(
            where.clientId === 1 && include[0].where.fileId === 20
              ? { serviceReports: [{ file: { path: __filename } }] }
              : null,
          ),
      );
    clientService.findById.mockClear();
    fileService.serve.mockClear();
  });

  afterAll(async () => {
    await app.close();
  });

  it('requires authentication and denies clients on administrative routes', async () => {
    const routes: [string, string][] = [
      ['get', '/api/address/all'],
      ['get', '/api/address/id/1'],
      ['post', '/api/address'],
      ['patch', '/api/address'],
      ['get', '/api/coworker/all'],
      ['get', '/api/coworker/id/1'],
      ['post', '/api/coworker'],
      ['patch', '/api/coworker'],
      ['get', '/api/note/all'],
      ['get', '/api/note/id/1'],
      ['post', '/api/note'],
      ['patch', '/api/note'],
      ['get', '/api/pest/all'],
      ['get', '/api/pest/id/1'],
      ['post', '/api/pest'],
      ['patch', '/api/pest'],
      ['post', '/api/mission'],
      ['get', '/api/client/all?page=0&pageSize=10'],
      ['get', '/api/client/search/test'],
      ['post', '/api/client'],
      ['patch', '/api/client'],
      ['get', '/api/file/all'],
      ['get', '/api/file/id/10'],
      ['patch', '/api/file'],
      ['get', '/api/clientDocument/all'],
      ['get', '/api/clientDocument/id/1'],
      ['post', '/api/clientDocument'],
      ['patch', '/api/clientDocument'],
      ['get', '/api/serviceReports/all'],
      ['get', '/api/serviceReports/id/1'],
      ['post', '/api/serviceReports'],
      ['patch', '/api/serviceReports'],
    ];
    for (const [method, url] of routes) {
      const makeRequest = () =>
        method === 'post'
          ? http().post(url)
          : method === 'patch'
            ? http().patch(url)
            : http().get(url);
      await makeRequest().expect(401);
      await makeRequest().set('Cookie', 'wz_session=client1').expect(403);
    }
    await http()
      .get('/api/note/all')
      .set('Cookie', 'wz_session=coworker')
      .expect(200);
  });

  it('returns only the authenticated client profile and keeps full profiles for coworkers', async () => {
    await http().get('/api/client/id/1').expect(401);
    await http()
      .get('/api/client/id/1')
      .set('Cookie', 'wz_session=client1')
      .expect(200, { id: 1, missions: [], documents: [] });
    await http()
      .get('/api/client/id/2')
      .set('Cookie', 'wz_session=client1')
      .expect(404);
    expect(clients.findByPk).toHaveBeenCalledTimes(1);
    expect(clientService.findById).not.toHaveBeenCalled();
    await http()
      .get('/api/client/id/2')
      .set('Cookie', 'wz_session=client2')
      .expect(200, { id: 2, missions: [], documents: [] });
    await http()
      .get('/api/client/id/2')
      .set('Cookie', 'wz_session=coworker')
      .expect(200, { id: 2, notes: ['internal'] });
  });

  it('serves only documents and reports associated with the client', async () => {
    await http().get('/api/file/serve?id=10').expect(401);
    for (const id of [10, 20]) {
      await http()
        .get(`/api/file/serve?id=${id}`)
        .set('Cookie', 'wz_session=client1')
        .expect(200);
      await http()
        .get(`/api/file/serve?id=${id}`)
        .set('Cookie', 'wz_session=client2')
        .expect(404);
    }
    await http()
      .get('/api/file/serve?id=999')
      .set('Cookie', 'wz_session=client1')
      .expect(404);
    await http()
      .get('/api/file/serve?id=10&clientId=1')
      .set('Cookie', 'wz_session=client2')
      .expect(404);
    expect(documents.findOne).toHaveBeenCalledWith(
      expect.objectContaining({ where: { clientId: 1, fileId: 10 } }),
    );
    expect(missions.findOne).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { clientId: 1 },
        include: [
          expect.objectContaining({ where: { fileId: 20 }, required: true }),
        ],
      }),
    );
    expect(fileService.serve).not.toHaveBeenCalled();
    await http()
      .get('/api/file/serve?id=10')
      .set('Cookie', 'wz_session=coworker')
      .expect(200);
    expect(fileService.serve).toHaveBeenCalledWith(10);
  });
});
