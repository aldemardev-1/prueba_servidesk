import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoryController } from './category.controller';
import { CategoryService } from './category.service';
import { Category } from '../entities/category.entity';
import { SLAPolicy } from '../entities/sla-policy.entity';
import { CategoryField } from '../entities/category-field.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Category, SLAPolicy, CategoryField])],
  controllers: [CategoryController],
  providers: [CategoryService],
  exports: [CategoryService],
})
export class CategoryModule {}
