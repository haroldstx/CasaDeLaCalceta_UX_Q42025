require("dotenv").config();

const {
  DB_USERNAME,
  DB_PASSWORD,
  DB_DATABASE,
  DB_HOST,
  POSTGRES_PORT,
  DB_DIALECT
} = process.env;

module.exports = {
  development: {
    username: DB_USERNAME || 'calcetin',
    password: DB_PASSWORD || 'calcetin2024',
    database: DB_DATABASE || 'casadelacalceta_db',
    host: DB_HOST || 'localhost',
    port: Number(POSTGRES_PORT) || 5435,
    dialect: DB_DIALECT || 'postgres',
  },
  test: {
    username: DB_USERNAME,
    password: DB_PASSWORD,
    database: DB_DATABASE,
    host: DB_HOST,
    dialect: DB_DIALECT || 'postgres'
  },
  production: {
    username: DB_USERNAME,
    password: DB_PASSWORD,
    database: DB_DATABASE,
    host: DB_HOST,
    dialect: DB_DIALECT || 'postgres'
  },
};
