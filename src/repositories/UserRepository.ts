import User, { type IUser } from "../models/User";

class UserRepository {
  async findById(id: string) {
    return User.findById(id);
  }

  async findByAccountNumber(accountNumber: string) {
    return User.findOne({ accountNumber });
  }

  async findByIdentityNumber(identityNumber: string) {
    return User.findOne({ identityNumber });
  }

  async create(userData: IUser) {
    return User.create(userData);
  }

  async update(id: string, userData: Partial<IUser>) {
    return User.findByIdAndUpdate(id, userData, { new: true });
  }

  async delete(id: string) {
    return User.findByIdAndDelete(id);
  }
}

export default UserRepository;
