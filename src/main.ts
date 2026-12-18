import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { AppModule,  } from './app.module.js';
import { NestExpressApplication } from '@nestjs/platform-express';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import * as qs from 'qs';
import { CatsController } from './cats/cats.controller.js';
import { CatsService } from './cats/cats.service.js';
import { logger } from './logger/logger.middleware.js';
import { HttpExceptionFilter } from './http-exception/http-exception.filter.js';
import { AllExceptionsFilter } from './all-exceptions/all-exceptions.filter.js';

// async function bootstrap() {
//   // const app = await NestFactory.create<NestExpressApplication>(
//   //   AppModule,
//   //   new FastifyAdapter({
//   //     routerOptions: {
//   //       querystringParser: (str)=>qs.parse(str),
//   //     }
//   //   }),
//   //   {
//   //     instrument: ObserveInstrument,
//   //     routeConflictPolicy: { duplicate: 'error', shadow: 'warn' },
//   //   routeResolutionStrategy: 'specificity',
//   // });
// 
//   //app.set('query parser', 'extended');
//   const app = await NestFactory.create({
//     controllers: [CatsController],
//     providers: [CatsService],
//   });
//   app.use(logger);
//   app.useGlobalFilters(new HttpExceptionFilter());
//   await app.listen(process.env.PORT ?? 3000);
// }
// await bootstrap();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const { httpAdapter } = app.get(HttpAdapterHost);
  app.useGlobalFilters(new AllExceptionsFilter(httpAdapter));

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
