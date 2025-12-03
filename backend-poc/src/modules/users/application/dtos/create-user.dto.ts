import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateUserDto {
  @IsNotEmpty({ message: 'Name cannot be empty' })
  @IsString()
  name: string;

  @IsNotEmpty({ message: 'E-mail cannot be empty' })
  @IsEmail({}, { message: 'Please, enter a valid e-mail' })
  email: string;

  @IsNotEmpty()
  @MinLength(6, { message: 'Password must have at least 6 characters'})
  password: string;
}