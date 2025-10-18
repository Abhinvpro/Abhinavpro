// Mockable authentication helpers. In production, replace with AWS Amplify (Cognito).

const STORAGE_KEY = 'otp_user';

export const auth = {
  signup: async (email, name, password) => {
    const user = { userId: cryptoRandom(), email, name };
    // In real life, Cognito handles signup + email verification
    // Here we just store a placeholder user in localStorage
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    }
    return user;
  },
  login: async (email, password) => {
    // In real life, Cognito returns JWTs; here we simulate a session
    let user = null;
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(STORAGE_KEY);
      user = raw ? JSON.parse(raw) : { userId: cryptoRandom(), email, name: email.split('@')[0] };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    }
    return user;
  },
  logout: async () => {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
  },
  getCurrentUser: () => {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    }
    return null;
  },
  requestPasswordReset: async (email) => {
    // In real life, Cognito would send a reset email/code
    return { status: 'ok', message: `If an account exists for ${email}, a reset link/code has been sent.` };
  }
};

function cryptoRandom() {
  // Simple random string for mock user IDs
  return 'u_' + Math.random().toString(36).slice(2);
}
