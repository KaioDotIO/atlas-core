import { User } from "../entities/user.entity";

export interface IUserRepository {
  save(user: User): Promise<void>;
  findByEmail(email: string) : Promise<User | null>
}

export const USER_REPOSITORY = 'USER_REPOSITORY'