import { Module } from '@nestjs/common';
import { TemplateController } from './template.controller';
import { TemplateService } from './template.service';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [TemplateController],
  providers: [TemplateService],
  imports: [AuthModule],
})
export class TemplateModule {}
