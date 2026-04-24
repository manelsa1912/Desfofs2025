require('dotenv').config();
const app = require('./app');
const initDatabase = require('./utils/dbInit');

const PORT = process.env.PORT || 8080;

(async () => {
  try {
    await initDatabase(); //ensure DB and tables exist before starting

    app.listen(PORT, () => {
      console.log(` Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error(' Failed to initialize database:', err);
    process.exit(1); // Stop the app if DB init fails
  }
})();
