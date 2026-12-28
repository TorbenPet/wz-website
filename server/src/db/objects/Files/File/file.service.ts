import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectConnection, InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';
import File from './entity/file.entity';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class FileService {
  constructor(
    @InjectConnection()
    private readonly sequelize: Sequelize,
    private readonly configService: ConfigService,
    @InjectModel(File)
    private readonly fileModule: typeof File,
  ) {}

  async findAll() {
    const files = await this.fileModule.findAll();
    return files;
  }

  async findById(id: number) {
    const file = await this.fileModule.findByPk(id);
    if (!file) {
      throw new NotFoundException('Schädling nicht gefunden.');
    }
    return file;
  }

  async create(fileName: string, dir: string, buffer: Buffer) {
    await fs.promises.mkdir(dir, { recursive: true });
    const writePath = path.join(dir, fileName);
    await fs.promises.writeFile(writePath, buffer);
    const file = await this.fileModule.create({ fileName, path: writePath });
    return file;
  }

  async update(id: number, data: Partial<File>) {
    const file = await this.findById(id);
    return file.update(data);
  }

  async serve(id: number) {
    const file = await this.fileModule.findByPk(id);
    if (!file) {
      throw new NotFoundException(`File with ID ${id} not found.`);
    }
    return path.resolve(file.path);
  }
}
