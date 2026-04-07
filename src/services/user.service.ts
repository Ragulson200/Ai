
import { UserDAL } from "../dal/user.dal.js";
import { IUser } from "../models/user.model.js";

export class UserService {
  static async getAllUsers(): Promise<IUser[]> {
    return await UserDAL.getUsers();
  }

  static async getUserById(id: number): Promise<IUser | null> {
    const user = await UserDAL.getUserById(id);
    if (!user) {
      return null;
    }
    return user;
  }

  static async createNewUser(userData: IUser): Promise<IUser> {
    // Perform any business logic here (e.g. check if email already exists, apply business rules)
    if (!userData.email.includes("@")) {
      throw new Error("Invalid email format");
    }
    return await UserDAL.createUser(userData);
  }
}
