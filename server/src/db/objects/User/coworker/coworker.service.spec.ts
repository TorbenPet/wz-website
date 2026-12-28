import { ConfigService } from '@nestjs/config';
import { getModelToken } from '@nestjs/sequelize';
import { Test } from '@nestjs/testing';
import { AuthService } from 'src/auth/auth.service';
import Address from '../address/address.entity';
import Coworker from './coworker.entity';
import { CoworkerController } from './coworker.controller';
import { CoworkerService } from './coworker.service';

describe('Coworker overview', () => {
  const model = { findAll: jest.fn() };
  let service: CoworkerService;

  beforeEach(async () => {
    model.findAll.mockReset();
    const module = await Test.createTestingModule({
      controllers: [CoworkerController],
      providers: [
        CoworkerService,
        { provide: AuthService, useValue: {} },
        { provide: ConfigService, useValue: {} },
        { provide: getModelToken(Coworker), useValue: model },
      ],
    }).compile();
    service = module.get(CoworkerService);
  });

  it('loads coworker contact fields without the full address', async () => {
    const coworkers = [{ id: 1, address: { name: 'Test' } }];
    model.findAll.mockResolvedValue(coworkers);

    await expect(service.findAll()).resolves.toEqual(coworkers);
    expect(model.findAll).toHaveBeenCalledWith({
      include: [
        { model: Address, attributes: ['name', 'email', 'phoneNumber'] },
      ],
    });
  });
});
