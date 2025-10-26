const parseEnv = () => {
  const envVars = Object.entries(process.env);
  const filteredVars = envVars.filter(([key]) => key.startsWith("RSS_"));
  const result = filteredVars.map(([key, value]) => `${key}=${value}`).join("; ");

  console.log(result);
};

parseEnv();
