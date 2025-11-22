export const login = async (email, password) => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (!email || !password) {
    throw new Error('Please provide both email and password.');
  }

  if (password.length < 8) {
    throw new Error('Password must be at least 8 characters long.');
  }

  return {
    email,
    username: email.split('@')[0] || 'user',
    accessToken: 'demo-access-token',
    refreshToken: 'demo-refresh-token',
    idToken: 'demo-id-token',
    expiresAt: Date.now() + 60 * 60 * 1000,
  };
};

export const signup = async (email, password) => {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  if (!email || !password) {
    throw new Error('Please provide both email and password.');
  }

  if (password.length < 8) {
    throw new Error('Password must be at least 8 characters long.');
  }

  return {
    success: true,
    message: 'Signup successful! Please check your inbox to confirm your account.',
  };
};
