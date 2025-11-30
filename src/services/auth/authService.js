import api from '../api/client';

// Formatear número al estándar E.164
const formatPhone = (phone) => {
  // Elimina todo excepto números y +
  let cleaned = phone.replace(/[^\d+]/g, '');
  
  // Si no empieza con +, asumimos Venezuela (+58)
  if (!cleaned.startsWith('+')) {
    if (cleaned.startsWith('0')) cleaned = '+58' + cleaned.slice(1);
    else if (cleaned.length === 10) cleaned = '+58' + cleaned;
    else cleaned = '+58' + cleaned;
  }
  
  return cleaned;
};

export const authService = {
  // Paso 1: Enviar código OTP
  sendCode: async (phoneRaw) => {
    const phone = formatPhone(phoneRaw);
    const response = await api.post('/auth/send-code', { phone });
    return response.data; // { success: true, message: "...", attempts_left?: ... }
  },

  // Paso 2: Verificar código
  verifyCode: async (phoneRaw, code) => {
    const phone = formatPhone(phoneRaw);
    const response = await api.post('/auth/verify-code', { phone, code });
    return response.data;
    // Posibles respuestas:
    // - { success: true, token: "temp_jwt...", new_user: true } → debe registrarse
    // - { success: true, token: "full_jwt...", user: {...} } → ya existe, login automático
  },

  // Paso 3: Completar registro (solo si new_user: true)
  register: async (token, userData) => {
    const response = await api.post('/auth/register', userData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data; // { token: "...", user: {...} }
  },

  // Login automático si ya existe el usuario
  loginWithToken: async (token) => {
    // El backend ya te da el token válido al verificar código
    // Solo lo guardas
    return { token };
  },
};