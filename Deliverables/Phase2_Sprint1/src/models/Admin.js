const User = require('./User');
const RoleType = require('./RoleType');

class Admin extends User {

  /**
   * Creates a new Admin user.
   * @param {...any} args - Arguments to be passed to the User constructor.
   */
  constructor(...args) {
    super(...args);
    this.role = RoleType.ADMIN;
  }
}
module.exports = Admin;
