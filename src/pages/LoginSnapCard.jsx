// EA organizer / staff login with SnapCard (single sign-in). Route /login-snapcard.
import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { APP_ENVS, getEnv, getProjectApiUrl, setEnv, setProject } from '../config';
import SnapCardLoginForm from '../features/SnapCardLogin/ui/SnapCardLoginForm';

const ENV_OPTIONS = [
  { value: APP_ENVS.LOCAL, label: 'Local' },
  { value: APP_ENVS.STAGE, label: 'Staging' },
  { value: APP_ENVS.SSO, label: 'SSO Stage' },
  { value: APP_ENVS.PROD, label: 'Production' },
];

const LoginSnapCard = () => {
  const { login, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const [env, setEnvState] = useState(getEnv);

  if (!isLoading && isAuthenticated) return <Navigate to="/" replace />;

  const pickEnv = (value) => {
    setEnv(value);
    setEnvState(value);
  };

  const handleSignedIn = (user, eaToken) => {
    setProject('EA');
    setEnv(env);
    login(user, eaToken);
    navigate('/');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-bg-secondary">
      <div className="w-full max-w-[400px] p-8 bg-bg-primary border border-border rounded-lg shadow-md animate-fade-in">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Log in with SnapCard</h1>
          <p className="text-sm text-text-secondary">EA organizer and staff login</p>
        </div>
        <div className="flex justify-center mb-4 bg-bg-tertiary p-1 rounded-lg w-fit mx-auto">
          {ENV_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => pickEnv(option.value)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium ${env === option.value ? 'bg-bg-primary text-text-primary shadow-sm' : 'text-text-secondary'}`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-text-secondary text-center mb-6 break-all">
          EA {getProjectApiUrl('EA', env)} · SnapCard {getProjectApiUrl('SC', env)}
        </p>
        <SnapCardLoginForm key={env} onSignedIn={handleSignedIn} />
        <div className="mt-8 pt-6 border-t border-border text-center flex flex-col gap-2">
          <button type="button" onClick={() => navigate('/login')} className="text-sm text-text-secondary hover:text-accent">
            Log in with password instead
          </button>
          {env === APP_ENVS.LOCAL && (
            <button type="button" onClick={() => navigate('/login-local')} className="text-sm text-text-secondary hover:text-accent">
              Change the local EA / SnapCard URLs
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginSnapCard;
