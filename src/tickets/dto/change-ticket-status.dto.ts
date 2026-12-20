import { IsIn, IsNotEmpty } from 'class-validator';

export class ChangeTicketStatusDto {
  @IsNotEmpty()
  @IsIn(['open', 'closed'])
  status: 'open' | 'closed';
}
