import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/infra/database/prisma.module';
import { PrismaUserRepository } from '../../infra/persistance/prisma-user.repository';
import { NOTIFICATION_SERVICE } from './application/ports/notification.service.interface';
import { RegisterUserUseCase } from './application/user-cases/register-user.use-case';
import { USER_REPOSITORY } from './domain/repositories/user.repository.interface';
import { RabbitMQNotificationService } from './infra/messaging/rabbitmq-notification.service';
import { RegisterUserController } from './presentation/http/register-user.controller';

@Module({
  imports: [PrismaModule],
  controllers: [RegisterUserController],
  providers: [
    RegisterUserUseCase,
    {
      provide: USER_REPOSITORY,
      useClass: PrismaUserRepository,
    },
    {
      provide: NOTIFICATION_SERVICE,
      useClass: RabbitMQNotificationService, 
    },
  ],
})
export class UsersModule {}