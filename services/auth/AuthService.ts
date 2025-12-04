import { User, AuthUser } from '../../types';
import { AsyncStorageService } from '../storage/AsyncStorageService';

const USERS_KEY = 'users';
const CURRENT_USER_KEY = 'current_user';

export class AuthService {
  static async register(username: string, password: string): Promise<{ success: boolean; error?: string }> {
    try {
      const users = await AsyncStorageService.getItem<Record<string, User>>(USERS_KEY) || {};
      
      if (users[username]) {
        return { success: false, error: 'Username sudah terdaftar' };
      }

      users[username] = {
        username,
        password,
        createdAt: new Date().toISOString(),
      };

      await AsyncStorageService.setItem(USERS_KEY, users);
      await AsyncStorageService.setItem(CURRENT_USER_KEY, username);

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Terjadi kesalahan saat registrasi' };
    }
  }

  static async login(username: string, password: string): Promise<{ success: boolean; error?: string }> {
    try {
      const users = await AsyncStorageService.getItem<Record<string, User>>(USERS_KEY) || {};
      
      if (!users[username]) {
        return { success: false, error: 'Username tidak ditemukan' };
      }

      if (users[username].password !== password) {
        return { success: false, error: 'Password salah' };
      }

      await AsyncStorageService.setItem(CURRENT_USER_KEY, username);
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Terjadi kesalahan saat login' };
    }
  }

  static async logout(): Promise<boolean> {
    return await AsyncStorageService.removeItem(CURRENT_USER_KEY);
  }

  static async getCurrentUser(): Promise<string | null> {
    return await AsyncStorageService.getItem<string>(CURRENT_USER_KEY);
  }

  static async isAuthenticated(): Promise<boolean> {
    const user = await this.getCurrentUser();
    return user !== null;
  }
}