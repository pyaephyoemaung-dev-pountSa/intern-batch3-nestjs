import { APP_FILTER } from '@nestjs/core';
import { Module } from '@nestjs/core/internal';
import { HttpExceptionFilter } from './http-exception/http-exception.filter.js';
// import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
// import { createObserveModule } from '@nestjs/observe';
// import { AppController } from './app.controller.js';
// import { AppService } from './app.service.js';
// import { AuthModule } from './auth/auth.module.js';
// import { CatsController } from './cats/cats.controller.js';
// import { UsersController } from './users/users.controller.js';
// import { AdminController } from './admin/admin.controller.js';
// import { CatsService } from './cats/cats.service.js';
// import { CatsModule } from './cats/cats.module.js';
// import { FeatureFlagsModule } from './feature-flags/feature-flags.module.js';
// import { CoreModule } from './core/core.module.js';
// import { LoggerMiddleware } from './logger/logger.middleware.js';
//
// export const { ObserveModule, ObserveInstrument } = createObserveModule();
//
// @Module({
//   imports: [
//     // Distributed tracing, auto-correlated logs, request/job metrics, error
//     // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com
//     ObserveModule.forRoot({
//       appKey: 'YOUR_APP_KEY',
//       appSecret: 'YOUR_APP_SECRET',
//       serviceId: 'intern-bacth3-nestjs',
//     }),
//     AuthModule,
//     CatsModule,
//     FeatureFlagsModule,
//     CoreModule,
//   ],
//   controllers: [AppController, CatsController, UsersController, AdminController],
//   providers: [AppService, CatsService],
//   FeatureFlagsModule.forRoot({
//     newCheckout: true,
//     betaDashboard:false
//   })
// })
// export class AppModule implements NestModule{
//   configure(consumer: MiddlewareConsumer) {
//     consumer.apply(LoggerMiddleware).forRoutes({ path: 'cats', method: RequestMethod.ALL});
//   }
// }

// import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
// import { CatsModule } from './cats/cats.module.js';
// import { CatsController } from './cats/cats.controller.js';
// import { logger } from './logger/logger.middleware.js';
//
//
// @Module({
//   imports: [CatsModule],
// })
// export class AppModule implements NestModule {
//   configure(consumer: MiddlewareConsumer) {
//     consumer
//       .apply(cors(),helmet(),logger)
//       .forRoutes(CatsController);
//   }
// }

@Module({
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}
