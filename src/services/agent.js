const demoResponses = [
  "I'm processing your request. This is a demo response from Gali.",
  'Here is a thoughtful reply based on the prompt you just sent.',
  'Thanks for reaching out! In a real deployment, this connects to your Bedrock Agent runtime.',
];

const pickResponse = (prompt) => {
  const chosen = demoResponses[Math.floor(Math.random() * demoResponses.length)];
  return `${chosen}\n\nPrompt received: ${prompt}`;
};

export const sendAgentMessage = async (prompt, { onToken, delay = 20 }) => {
  const response = pickResponse(prompt);

  for (const char of response) {
    // simulate streaming tokens
    // eslint-disable-next-line no-await-in-loop
    await new Promise((resolve) => setTimeout(resolve, delay));
    onToken?.(char);
  }

  return response;
};
