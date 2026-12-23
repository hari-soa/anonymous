const LOCAL_HOSTS = ["localhost", "127.0.0.1"];

export const readEnvironment = (variables: NodeJS.ProcessEnv) => {
  const host = variables.DB_HOST || "localhost";

  return {
    port: Number(variables.PORT || 4000),
    publicUrl: variables.RENDER_EXTERNAL_URL || "",
    database: {
      host,
      port: Number(variables.DB_PORT || 5432),
      user: variables.DB_USER || "postgres",
      password: variables.DB_PASSWORD || "postgres",
      database: variables.DB_NAME || "anonymous",
      ssl: !LOCAL_HOSTS.includes(host),
    },
  };
};
