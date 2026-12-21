import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class TicketEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'varchar', length: 10 })
  priority: 'low' | 'medium' | 'high';

  @Column({ type: 'varchar', length: 10 })
  status: 'open' | 'closed';

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;
}
