
import { IUser } from "../models/user.model.js";

// In-memory user database
const usersList: IUser[] = [
  { id: 1, name: "John Doe", email: "john@example.com", age: 25 },
  { id: 2, name: "Jane Doe", email: "jane@example.com", age: 22 }
];

export class UserDAL {
  static async getUsers(): Promise<IUser[]> {
    return usersList;
  }

  static async getUserById(id: number): Promise<IUser | undefined> {
    return usersList.find((user) => user.id === id);
  }

  static async createUser(user: IUser): Promise<IUser> {
    const newUser = { ...user, id: usersList.length + 1 };
    usersList.push(newUser);
    return newUser;
  }
}
