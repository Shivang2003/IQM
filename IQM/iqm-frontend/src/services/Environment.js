export const checkEnv = () => {
  const origin = window.location.origin;

  if (origin.includes("proj-beta")) {
    return "beta";
  } else if (origin.includes("proj-dev") || import.meta.env.DEV) {
    return "dev";
  }

  return "prod";
};

const ENV = {
  dev: {
    API_BASE_URL: import.meta.env.VITE_DEV_API_URL,
  },
  beta: {
    API_BASE_URL: import.meta.env.VITE_BETA_API_URL,
  },
  prod: {
    API_BASE_URL: import.meta.env.VITE_PROD_API_URL,
  },
};

const currentEnv = checkEnv();

const Environment = ENV[currentEnv];

export default Environment;