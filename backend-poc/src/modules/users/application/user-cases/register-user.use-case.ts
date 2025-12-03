import { ConflictException, Inject, Injectable } from "@nestjs/common";
import { randomUUID } from "node:crypto";
import { User } from "../../domain/entities/user.entity";
import type { IUserRepository } from "../../domain/repositories/user.repository.interface";
import { USER_REPOSITORY } from "../../domain/repositories/user.repository.interface";
import { CreateUserDto } from "../dtos/create-user.dto";
import type { INotificationService } from "../ports/notification.service.interface";
import { NOTIFICATION_SERVICE } from "../ports/notification.service.interface";

@Injectable()
export class RegisterUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(NOTIFICATION_SERVICE)
    private readonly notificationService: INotificationService,
  ){}

  async execute(input: CreateUserDto) : Promise<User> {
    const existingUser = await this.userRepository.findByEmail(input.email)
    if(existingUser) {
      throw new ConflictException('User already exists')
    }

    const newUser = new User(randomUUID(), input.name, input.email, new Date())

    await this.userRepository.save(newUser)
    await this.notificationService.notifyUserCreated(newUser.email, newUser.email)

    return newUser
  }
}