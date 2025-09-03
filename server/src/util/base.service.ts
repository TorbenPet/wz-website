import { NotFoundException } from '@nestjs/common';

export class BaseService {
  protected throwIfNotFound<T>(
    entity: T | null | undefined,
    message = 'Not Found',
  ): T {
    if (!entity) {
      throw new NotFoundException(message);
    }
    return entity;
  }
}
