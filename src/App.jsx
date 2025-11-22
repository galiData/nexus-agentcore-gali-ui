import React, { useMemo, useState } from 'react';
import GaliLogin from './components/GaliLogin.jsx';
import GaliChat from './components/GaliChat.jsx';
import ConfigNotice from './components/ConfigNotice.jsx';
import { login, signup } from './services/auth.js';
import { configIsComplete, loadConfig } from './utils/config.js';

export default function App() {
  const config = useMemo(() => loadConfig(), []);
  const [user, setUser] = useState(null);

  const handleLogin = async (email, password) => {
    const authenticatedUser = await login(email, password);
    setUser(authenticatedUser);
    return authenticatedUser;
  };

  const handleSignup = async (email, password) => signup(email, password);

  const handleLogout = () => setUser(null);

  const showConfigNotice = !configIsComplete(config);

  if (!user) {
    return (
      <>
        {showConfigNotice && <ConfigNotice config={config} />}
        <GaliLogin onLogin={handleLogin} onSignup={handleSignup} />
      </>
    );
  }

  return <GaliChat user={user} onLogout={handleLogout} config={config} />;
}
