import UserRepository from "../repositories/UserRepository";
import type { IUser } from "../models/User";
import redis from "../config/redis";

class UserService {
  constructor(private userRepository: UserRepository) {}

  async findById(id: string) {
    // check cache
    const user = await redis.get(`user:${id}`);
    if (user) {
      return JSON.parse(user);
    }

    const userData = await this.userRepository.findById(id);

    if (userData) {
      await redis.set(`user:${id}`, JSON.stringify(userData), "EX", 3600);
    }

    return userData;
  }

  async findByAccountNumber(accountNumber: string) {
    // check cache
    const user = await redis.get(`user:accountNumber:${accountNumber}`);
    if (user) {
      return JSON.parse(user);
    }

    const userData =
      await this.userRepository.findByAccountNumber(accountNumber);

    if (userData) {
      await redis.set(
        `user:accountNumber:${accountNumber}`,
        JSON.stringify(userData),
        "EX",
        3600,
      );
    }

    return userData;
  }

  async findByIdentityNumber(identityNumber: string) {
    // check cache
    const user = await redis.get(`user:identityNumber:${identityNumber}`);
    if (user) {
      return JSON.parse(user);
    }
    const userData =
      await this.userRepository.findByIdentityNumber(identityNumber);

    if (userData) {
      await redis.set(
        `user:identityNumber:${identityNumber}`,
        JSON.stringify(userData),
        "EX",
        3600,
      );
    }

    return userData;
  }

  async create(userData: IUser) {
    const user = await this.userRepository.create(userData);

    return user;
  }

  async update(id: string, userData: Partial<IUser>) {
    const user = await this.userRepository.update(id, userData);

    await redis.del(`user:${id}`);
    await redis.del(`user:accountNumber:${user?.accountNumber}`);
    await redis.del(`user:identityNumber:${user?.identityNumber}`);
    return user;
  }

  async delete(id: string) {
    const user = await this.userRepository.delete(id);

    await redis.del(`user:${id}`);
    await redis.del(`user:accountNumber:${user?.accountNumber}`);
    await redis.del(`user:identityNumber:${user?.identityNumber}`);
    return user;
  }
}

export default UserService;
