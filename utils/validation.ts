export const validateUsername = (username: string): { valid: boolean; error?: string } => {
  if (!username || username.trim().length === 0) {
    return { valid: false, error: 'Username tidak boleh kosong' };
  }
  
  if (username.length < 3) {
    return { valid: false, error: 'Username minimal 3 karakter' };
  }
  
  if (username.length > 20) {
    return { valid: false, error: 'Username maksimal 20 karakter' };
  }
  
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return { valid: false, error: 'Username hanya boleh huruf, angka, dan underscore' };
  }
  
  return { valid: true };
};

export const validatePassword = (password: string): { valid: boolean; error?: string } => {
  if (!password || password.length === 0) {
    return { valid: false, error: 'Password tidak boleh kosong' };
  }
  
  if (password.length < 6) {
    return { valid: false, error: 'Password minimal 6 karakter' };
  }
  
  return { valid: true };
};