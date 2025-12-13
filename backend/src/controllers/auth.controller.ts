import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

interface User {
  id: number;
  username: string;
  password: string;
  createdAt: Date;
}

class UserStore {
  private users: User[] = [];
  private currentId = 1;

  async create(username: string, password: string): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser: User = {
      id: this.currentId++,
      username,
      password: hashedPassword,
      createdAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  findByUsername(username: string): User | undefined {
    return this.users.find(u => u.username === username);
  }

  findById(id: number): User | undefined {
    return this.users.find(u => u.id === id);
  }
}

const userStore = new UserStore();

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: 'Username y password son requeridos'
        });
      }

      if (password.length < 4) {
        return res.status(400).json({
          success: false,
          message: 'La contraseña debe tener al menos 4 caracteres'
        });
      }

      const existingUser = userStore.findByUsername(username);
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'El usuario ya existe'
        });
      }

      const newUser = await userStore.create(username, password);

      const token = jwt.sign(
        { id: newUser.id, username: newUser.username },
        process.env.JWT_SECRET || 'secret_key',
        { expiresIn: '24h' }
      );

      res.status(201).json({
        success: true,
        message: 'Usuario registrado exitosamente',
        token,
        user: {
          id: newUser.id,
          username: newUser.username
        }
      });
    } catch (error) {
      console.error('Error en register:', error);
      res.status(500).json({
        success: false,
        message: 'Error al registrar usuario',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { username, password } = req.body;

      // Validaciones
      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: 'Username y password son requeridos'
        });
      }

      // Buscar usuario
      const user = userStore.findByUsername(username);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Credenciales inválidas'
        });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({
          success: false,
          message: 'Credenciales inválidas'
        });
      }

      const token = jwt.sign(
        { id: user.id, username: user.username },
        process.env.JWT_SECRET || 'secret_key',
        { expiresIn: '24h' }
      );

      res.json({
        success: true,
        message: 'Login exitoso',
        token,
        user: {
          id: user.id,
          username: user.username
        }
      });
    } catch (error) {
      console.error('Error en login:', error);
      res.status(500).json({
        success: false,
        message: 'Error al iniciar sesión',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  static validate(req: Request, res: Response) {
    try {
      const authHeader = req.headers.authorization;
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
          success: false,
          message: 'Token no proporcionado'
        });
      }

      const token = authHeader.substring(7);
      
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'secret_key'
      ) as { id: number; username: string };

      const user = userStore.findById(decoded.id);
      
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'Usuario no encontrado'
        });
      }

      res.json({
        success: true,
        user: {
          id: user.id,
          username: user.username
        }
      });
    } catch (error) {
      console.error('Error en validate:', error);
      res.status(401).json({
        success: false,
        message: 'Token inválido o expirado'
      });
    }
  }

  static logout(req: Request, res: Response) {
   
    res.json({
      success: true,
      message: 'Sesión cerrada exitosamente'
    });
  }
}