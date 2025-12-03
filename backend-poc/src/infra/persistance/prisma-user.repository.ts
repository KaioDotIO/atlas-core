import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/infra/database/prisma.service";
import { User } from "../../modules/users/domain/entities/user.entity";
import { IUserRepository } from "../../modules/users/domain/repositories/user.repository.interface";

@Injectable()
export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(user: User): Promise<void> {
    await this.prisma.user.create({
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
      }
    })
  }

  async findByEmail(email: string): Promise<User | null> {
    console.log(this.prisma.user)
    const raw = await this.prisma.user.findUnique({ where: { email }})

    if (!raw) return null;

    return new User(raw.id, raw.name, raw.email, raw.createdAt)
  }
}