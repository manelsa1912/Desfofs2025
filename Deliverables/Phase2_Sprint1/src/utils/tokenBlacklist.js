const serviceDB = require('./serviceDB'); 

const { v4: uuidv4 } = require('uuid');

module.exports = {
  async add(token) {
    const id = uuidv4();
    const query = `INSERT INTO blacklisted_tokens (id, token) VALUES (?, ?)`;
    await serviceDB.execute(query, [id, token]);
  },

  async isBlacklisted(token) {
    const query = `SELECT id FROM blacklisted_tokens WHERE token = ? LIMIT 1`;
    const result = await serviceDB.getJson(query, [token]);
    return result.length > 0;
  }
};

