import { IsIn, IsOptional } from 'class-validator';

export class FilterTicketsQueryDto {
  @IsOptional()
  @IsIn(['open', 'closed'])
  status?: string;

  @IsOptional()
  @IsIn(['low', 'medium', 'high'])
  priority?: string;
}
