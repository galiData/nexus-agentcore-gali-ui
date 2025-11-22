import React from 'react';

export default function ConfigNotice({ config }) {
  return (
    <div className="max-w-4xl mx-auto p-6 text-left">
      <div className="bg-slate-800/80 backdrop-blur-xl border border-blue-500/30 rounded-3xl p-6 shadow-2xl text-white space-y-4">
        <h2 className="text-2xl font-bold">Cognito configuration not found</h2>
        <p className="text-blue-200">
          The React app mirrors the Streamlit experience. Provide Cognito and Agent runtime details
          via environment variables so the production backend can authenticate users and route
          prompts correctly.
        </p>

        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-slate-900/60 border border-blue-500/20 rounded-2xl p-4">
            <h3 className="text-lg font-semibold mb-2">Expected environment</h3>
            <ul className="list-disc list-inside text-blue-100 space-y-1">
              <li>VITE_COGNITO_USER_POOL_ARN</li>
              <li>VITE_COGNITO_CLIENT_ID</li>
              <li>VITE_AWS_REGION</li>
              <li>VITE_AGENT_RUNTIME_ARN</li>
            </ul>
          </div>
          <div className="bg-slate-900/60 border border-blue-500/20 rounded-2xl p-4">
            <h3 className="text-lg font-semibold mb-2">Defaults detected</h3>
            <p className="text-blue-100 whitespace-pre-wrap break-words">
              {JSON.stringify(config, null, 2)}
            </p>
          </div>
        </div>

        <div className="space-y-2 text-sm text-blue-100">
          <p className="font-semibold">How to fix:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Create or reuse the Cognito user pool and client used by the Streamlit app.</li>
            <li>Deploy your Bedrock Agent runtime so you have an agent runtime ARN.</li>
            <li>Create a <code>.env</code> file with the variables above and restart <code>npm run dev</code>.</li>
          </ol>
          <p>
            This React build keeps the UX ready while you wire the real AWS pieces. Until then,
            the app runs in demo mode with simulated authentication and agent replies.
          </p>
        </div>
      </div>
    </div>
  );
}
