import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { Category } from '../entities/category.entity';
import { SLAPolicy } from '../entities/sla-policy.entity';
import { CategoryField } from '../entities/category-field.entity';
import { CategoryIntakeResponseDto } from './dto/category-intake-response.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  /**
   * Obtiene el detalle de una categoría por ID.
   */
  async findOne(id: string): Promise<Category> {
    const category = await this.categoryRepository.findOne({
      where: { id },
      relations: ['fields', 'slaPolicy'],
    });
    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found.`);
    }
    return category;
  }

  async findAll(): Promise<Category[]> {
    return this.categoryRepository.find({
      relations: ['slaPolicy'],
      order: { name: 'ASC' },
    });
  }

  async findAllIntake(): Promise<CategoryIntakeResponseDto[]> {
    const categories = await this.categoryRepository.find({
      where: { isActive: true },
      relations: ['fields', 'slaPolicy'],
      order: { name: 'ASC' },
    });

    return categories.map((category) =>
      plainToInstance(CategoryIntakeResponseDto, category),
    );
  }
  async create(dto: CreateCategoryDto): Promise<Category> {
    const newCategory = this.categoryRepository.create({
      name: dto.name,
      description: dto.description,
      isActive: dto.isActive,
    });
    if (dto.slaPolicy) {
      newCategory.slaPolicy = plainToInstance(SLAPolicy, dto.slaPolicy);
    }

    if (dto.fields) {
      newCategory.fields = plainToInstance(CategoryField, dto.fields);
    }

    try {
      return this.categoryRepository.save(newCategory);
    } catch (error) {
      throw new BadRequestException('Ya existe una categoría con este nombre.');
      throw error;
    }
  }

  async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(id);

    Object.assign(category, dto);

    if (dto.slaPolicy) {
      const existingSla = category.slaPolicy || new SLAPolicy();
      Object.assign(existingSla, dto.slaPolicy);
      category.slaPolicy = existingSla;
    }

    if (dto.fields) {
      category.fields = plainToInstance(CategoryField, dto.fields);
    }

    return this.categoryRepository.save(category);
  }

  async remove(id: string): Promise<void> {
    const result = await this.categoryRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Category with ID ${id} not found.`);
    }
  }
}
