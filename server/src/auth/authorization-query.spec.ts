import { NotFoundException } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';
import { MODELS } from 'src/db/setup/modules';
import Client from 'src/db/objects/User/client/client.entity';
import ClientDocument from 'src/db/objects/Files/clientDocument/clientDocument.entity';
import Mission from 'src/db/objects/Mission/mission/mission.entity';
import { ClientPortalService } from 'src/db/objects/User/client/client-portal.service';
import { ClientFileService } from 'src/db/objects/Files/File/client-file.service';

function sqlText(value: unknown): string {
  if (typeof value !== 'string') throw new Error('Expected generated SQL');
  return value;
}

describe('client authorization queries', () => {
  let sequelize: Sequelize;

  beforeAll(() => {
    sequelize = new Sequelize({
      dialect: 'postgres',
      database: 'test',
      username: 'test',
      password: 'test',
      logging: false,
      models: MODELS,
    });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('projects only client-facing data from the authenticated profile', async () => {
    const query = jest
      .spyOn(sequelize, 'query')
      .mockResolvedValue(null as never);
    await expect(
      new ClientPortalService(Client).findOwn(17),
    ).rejects.toBeInstanceOf(NotFoundException);
    const sql = sqlText(query.mock.calls[0][0]);
    expect(sql).toContain('"Client"."id" = 17');
    expect(sql).not.toContain('"loginDataId"');
    expect(sql).not.toContain('"notes"');
    expect(sql).not.toContain('"coworkers"');
    expect(sql).not.toContain('"path"');
    expect(sql).not.toContain('"createdBy"');
    expect(sql).not.toContain('"updatedBy"');
    query.mockRestore();
  });

  it('checks document ownership and report ownership in generated SQL', async () => {
    const query = jest
      .spyOn(sequelize, 'query')
      .mockResolvedValue(null as never);
    await expect(
      new ClientFileService(ClientDocument, Mission).serveOwn(17, 29),
    ).rejects.toBeInstanceOf(NotFoundException);
    const documentSql = sqlText(query.mock.calls[0][0]);
    const reportSql = sqlText(query.mock.calls[1][0]);
    expect(documentSql).toContain('"ClientDocument"."clientId" = 17');
    expect(documentSql).toContain('"ClientDocument"."fileId" = 29');
    expect(reportSql).toContain('"Mission"."clientId" = 17');
    expect(reportSql).toContain('"fileId" = 29');
    expect(reportSql).toContain('INNER JOIN');
    query.mockRestore();
  });
});
