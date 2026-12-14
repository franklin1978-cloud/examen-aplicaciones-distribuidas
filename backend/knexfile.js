module.exports = {
  development: {
    client: "mysql2",
    connection: {
      host: process.env.DB_HOST || "db",
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME || "pedidosr",
      ssl: undefined,
      allowPublicKeyRetrieval: true
    },
    migrations: { directory: "./migrations" },
    seeds: { directory: "./seeds" },
    pool: { min: 0, max: 10 }
  }
};
