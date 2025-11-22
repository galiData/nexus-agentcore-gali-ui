import { nanoid } from 'nanoid';

export const loadConfig = () => {
  const userPoolArn = import.meta.env.VITE_COGNITO_USER_POOL_ARN || '';
  const clientId = import.meta.env.VITE_COGNITO_CLIENT_ID || '';
  const region = import.meta.env.VITE_AWS_REGION || 'us-east-1';
  const agentRuntimeArn = import.meta.env.VITE_AGENT_RUNTIME_ARN || '';

  return {
    userPoolArn,
    clientId,
    region,
    agentRuntimeArn,
    poolName: import.meta.env.VITE_COGNITO_POOL_NAME || 'gali-agent-pool',
    clientName: import.meta.env.VITE_COGNITO_APP_CLIENT_NAME || 'gali-agent-client',
  };
};

export const configIsComplete = (config) =>
  Boolean(config.userPoolArn && config.clientId && config.agentRuntimeArn);

export const createSessionId = () => `session-${nanoid(16)}`;
