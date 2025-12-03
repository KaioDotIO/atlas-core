import { Body, Controller, HttpCode, HttpStatus, Post } from "@nestjs/common";
import { CreateUserDto } from "../../application/dtos/create-user.dto";
import { RegisterUserUseCase } from "../../application/user-cases/register-user.use-case";

@Controller('users')
export class RegisterUserController {
  constructor(private readonly registerUserUseCase: RegisterUserUseCase) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async handle(@Body() body: CreateUserDto) : Promise<UserResponse> {
    const user = await this.registerUserUseCase.execute(body);

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt
    }
  }
}

interface UserResponse {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}