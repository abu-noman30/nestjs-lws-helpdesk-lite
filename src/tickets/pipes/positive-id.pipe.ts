import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

@Injectable()
export class PositiveIdPipe implements PipeTransform {
  transform(id: number, metadata: ArgumentMetadata): number {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new BadRequestException(
        `Validation failed: ${metadata.data} must be a positive integer`,
      );
    }
    return id;
  }
}
