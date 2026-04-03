interface Config {
  serverUrl: string;
  serverPort: string;
}

export const config: Config = {
  serverUrl: import.meta.env.VITE_SERVER_URL || "http://127.0.0.1",
  serverPort: import.meta.env.VITE_SERVER_PORT || "8000",
};
