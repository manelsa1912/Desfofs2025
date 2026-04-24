const mysql = require('mysql2/promise');
const config = require('./dbConfig');
const serviceDB = require('./serviceDB');

async function createDatabaseIfNotExists() {
  const connection = await mysql.createConnection({
    host: config.host,
    user: config.user,
    password: config.password
  });

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${config.database}\``);
  await connection.end();
}

async function initDatabase() {
  await createDatabaseIfNotExists();

  await serviceDB.execute(`
  CREATE TABLE IF NOT EXISTS users (
    id CHAR(36) PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('ADMIN','GUEST','VIEWER','ARTIST') DEFAULT 'GUEST'
  )
`);

await serviceDB.execute(`
  CREATE TABLE IF NOT EXISTS posts (
    id CHAR(36) PRIMARY KEY,
    user_id CHAR(36) NOT NULL,
    image_url TEXT,
    caption TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  )
`);

await serviceDB.execute(`
  CREATE TABLE IF NOT EXISTS comments (
    id CHAR(36) PRIMARY KEY,
    user_id CHAR(36) NOT NULL,
    post_id CHAR(36) NOT NULL,
    message TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
  )
`);

await serviceDB.execute(`
  CREATE TABLE IF NOT EXISTS reports (
    id CHAR(36) PRIMARY KEY,
    user_id CHAR(36) NOT NULL,
    post_id CHAR(36) NOT NULL,
    category VARCHAR(100),
    message TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
  )
`);

await serviceDB.execute(`
  CREATE TABLE IF NOT EXISTS tags (
    id CHAR(36) PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL
  )
`);

await serviceDB.execute(`
  CREATE TABLE IF NOT EXISTS blacklisted_tokens (
    id CHAR(36) PRIMARY KEY,
    token TEXT NOT NULL,
    blacklisted_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

await serviceDB.execute(`
  INSERT INTO users (id, username, email, password, role)
  SELECT UUID(), 'João Silva', 'joao@example.com', '$2b$10$d.namz4ZMSaztLk3LOXDnOXwwnzQcRGKXHndCYDZ8rpJgOmiSP/h2', 'ADMIN'
  WHERE NOT EXISTS (
    SELECT 1 FROM users WHERE username = 'João Silva' AND role = 'ADMIN'
  )
`);

  console.log(' Database and tables initialized.');
}

module.exports = initDatabase;

