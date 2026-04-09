const parse = require("pg-connection-string").parse;

const { host, port, database, user, password } = parse(
  process.env.DATABASE_URL || "postgres://strapi:strapi@127.0.0.1:5432/strapi"
);

module.exports = ({ env }) => ({
  defaultConnection: "default",
  connections: {
    default: {
      connector: "bookshelf",
      settings: {
        client: "postgres",
        host,
        port,
        database,
        username: user,
        password,
        ssl: { rejectUnauthorized: false }
      },
      options: {}
    }
  }
});
