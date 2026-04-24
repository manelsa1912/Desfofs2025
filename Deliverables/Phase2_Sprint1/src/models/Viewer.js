const User = require('./User');
const RoleType = require('./RoleType');

class Viewer extends User {
  
/**
 * Constructs a new Viewer instance with the provided arguments.
 * Sets the role of the user to VIEWER.
 * @param {...any} args - User data to initialize the Viewer.
 * @constructs Viewer
 * @extends User
 */
  constructor(...args) {
    super(...args);
    this.role = RoleType.VIEWER;
  }
}
module.exports = Viewer;
