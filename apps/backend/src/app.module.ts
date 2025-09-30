import { ConfigModule } from '@nestjs/config';

import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { runInitialSeed } from './database/seeders/initial-seed';
import { DataSource } from 'typeorm';
import { Category } from './entities/category.entity';
import { SLAPolicy } from './entities/sla-policy.entity';
import { CategoryField } from './entities/category-field.entity';
import { Ticket } from './entities/ticket.entity';
import { User } from './entities/user.entity';
import { Module } from '@nestjs/common';
import { TicketComment } from './entities/ticket-comment.entity';
import { CategoryModule } from './category/category.module';
import { TicketModule } from './ticket/ticket.module';
import { SlaModule } from './sla/sla.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      useFactory: (): TypeOrmModuleOptions => ({
        type: 'postgres',
        host: process.env.DATABASE_HOST,
        port: parseInt(process.env.DATABASE_PORT || '5432', 10),
        username: process.env.DATABASE_USER,
        password: process.env.DATABASE_PASSWORD,
        database: process.env.DATABASE_NAME,
        entities: [
          Category,
          SLAPolicy,
          CategoryField,
          Ticket,
          User,
          TicketComment,
          SLAPolicy,
        ],
        synchronize: true,
      }),
      async dataSourceFactory(options) {
        const dataSource = await new DataSource(options as any).initialize();

        const count = await dataSource.getRepository(Category).count();
        if (count === 0) {
          await runInitialSeed(dataSource);
        }
        return dataSource;
      },
    }),
    CategoryModule,
    TicketModule,
    SlaModule,
    UsersModule,
    CategoryModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
