const mysql = require('mysql2/promise');
const config = require('./dbConfig');

const pool = mysql.createPool({
    host: config.host,
    user: config.user,
    password: config.password,
    database: config.database,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });



const serviceDB = {
  async execute(query, params = []) {
    const [result] = await pool.execute(query, params);
    return result;
  },

  async getJson(query, params = []) {
    const [rows] = await pool.execute(query, params);
    return rows;
  }
};

module.exports = serviceDB;
