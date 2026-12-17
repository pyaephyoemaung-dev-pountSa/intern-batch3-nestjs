import { NestFactory } from '@nestjs/core';
import { AppModule,  } from './app.module.js';
import { NestExpressApplication } from '@nestjs/platform-express';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import * as qs from 'qs';
import { CatsController } from './cats/cats.controller.js';
import { CatsService } from './cats/cats.service.js';
import { logger } from './logger/logger.middleware.js';

async function bootstrap() {
  // const app = await NestFactory.create<NestExpressApplication>(
  //   AppModule,
  //   new FastifyAdapter({
  //     routerOptions: {
  //       querystringParser: (str)=>qs.parse(str),
  //     }
  //   }),
  //   {
  //     instrument: ObserveInstrument,
  //     routeConflictPolicy: { duplicate: 'error', shadow: 'warn' },
  //   routeResolutionStrategy: 'specificity',
  // });

  //app.set('query parser', 'extended');
  const app = await NestFactory.create({
    controllers: [CatsController],
    providers: [CatsService],
  });
  app.use(logger);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
