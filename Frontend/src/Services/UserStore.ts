import { User } from "../types/User";

export class UserStore {
  private static users: User[] = [];

  static create(user: Partial<User>): User {
    console.log("🌐 [HTTP SIMULATION] POST /api/users - Creating new user");
    
    // Aplicar valores por defecto (simulando decorador WithDefaults)
    const userWithDefaults = {
      id: user.id || Date.now(),
      username: user.username || 'user_' + Date.now(),
      password: user.password || 'defaultPassword123',
      name: user.name || "",
      role: user.role || "user",
      createdAt: user.createdAt || new Date(),
      ...user
    };
    
    // Validar que el usuario no tenga campos vacíos
    if (!userWithDefaults.username || !userWithDefaults.password) {
      throw new Error("Username y password son obligatorios");
    }

    // Validar que no exista un usuario con el mismo nombre
    if (this.findByName(userWithDefaults.username)) {
      throw new Error(`El usuario ${userWithDefaults.username} ya existe`);
    }

    const newUser: User = {
      id: userWithDefaults.id,
      username: userWithDefaults.username,
      password: userWithDefaults.password,
      name: userWithDefaults.name,
      role: userWithDefaults.role,
      createdAt: userWithDefaults.createdAt
    };

    this.users.push(newUser);
    console.log("✅ [HTTP SIMULATION] POST /api/users - User created successfully");
    return newUser;
  }

  static findByName(username: string): User | null {
    console.log("🌐 [HTTP SIMULATION] GET /api/users/search - Finding user by name");
    const user = this.users.find(u => u.username === username) || null;
    console.log(user ? "✅ [HTTP SIMULATION] User found" : "❌ [HTTP SIMULATION] User not found");
    return user;
  }

  static findById(id: number): User | null {
    console.log("🌐 [HTTP SIMULATION] GET /api/users/:id - Finding user by ID");
    const user = this.users.find(u => u.id === id) || null;
    console.log(user ? "✅ [HTTP SIMULATION] User found" : "❌ [HTTP SIMULATION] User not found");
    return user;
  }

  static getAll(): User[] {
    console.log("🌐 [HTTP SIMULATION] GET /api/users - Getting all users");
    const users = [...this.users];
    console.log(`✅ [HTTP SIMULATION] Retrieved ${users.length} users`);
    return users;
  }

  static delete(username: string): boolean {
    console.log("🌐 [HTTP SIMULATION] DELETE /api/users/:username - Deleting user");
    const index = this.users.findIndex(u => u.username === username);
    if (index === -1) {
      console.log("❌ [HTTP SIMULATION] User not found for deletion");
      return false;
    }
    this.users.splice(index, 1);
    console.log("✅ [HTTP SIMULATION] User deleted successfully");
    return true;
  }

  static update(username: string, updatedData: Partial<User>): User | null {
    console.log("🌐 [HTTP SIMULATION] PATCH /api/users/:username - Updating user");
    const user = this.findByName(username);
    if (!user) {
      console.log("❌ [HTTP SIMULATION] User not found for update");
      return null;
    }

    Object.assign(user, updatedData);
    user.updatedAt = new Date();
    console.log("✅ [HTTP SIMULATION] User updated successfully");
    return user;
  }
}