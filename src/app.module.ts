import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { CatsController } from './cats/cats.controller.js';
import { UsersController } from './users/users.controller.js';
import { AdminController } from './admin/admin.controller.js';
import { CatsService } from './cats/cats.service.js';
import { CatsModule } from './cats/cats.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com
    ObserveModule.forRoot({
      appKey: 'YOUR_APP_KEY',
      appSecret: 'YOUR_APP_SECRET',
      serviceId: 'intern-bacth3-nestjs',
    }),
    AuthModule,
    CatsModule,
  ],
  controllers: [AppController, CatsController, UsersController, AdminController],
  providers: [AppService, CatsService],
})
export class AppModule {}
