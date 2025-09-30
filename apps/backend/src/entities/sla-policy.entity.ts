import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { Category } from './category.entity';

@Entity('sla_policies')
export class SLAPolicy {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;
  @Column('int')
  firstResponseTargetMinutes: number;

  @Column('int')
  resolutionTargetMinutes: number;
  @OneToOne(() => Category, (category) => category.slaPolicy)
  category: Category;
}
