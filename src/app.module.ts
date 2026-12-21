import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { z } from 'zod';
import { RequestLoggerMiddleware } from './common/request-logger.middleware.js';
import { TicketEntity } from './tickets/entities/ticket.entity.js';
import { TicketsModule } from './tickets/tickets.module.js';

export const APP_NAME = 'nestjs-lws-helpdesk-lite';
export const APP_LOGGER = 'nestjs-lws-helpdesk-lite';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'db-helpdesk-lite',
      entities: [TicketEntity], // array of entity classes or paths to entity files
      synchronize: true, // set to false in production
    }),

    ConfigModule.forRoot({
      validationSchema: z.object({
        PORT: z.coerce.number().int().positive().default(3000),
      }),
    }),

    TicketsModule,
  ],
  providers: [
    {
      provide: APP_NAME,
      useValue: { name: APP_NAME, version: '1.0.0' },
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestLoggerMiddleware).forRoutes('*');
  }
}
