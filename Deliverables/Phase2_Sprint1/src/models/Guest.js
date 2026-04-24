const User = require('./User');
const RoleType = require('./RoleType');

class Guest extends User {

  /**
   * Creates a new guest with the specified args.
   * @param {...any} args - The args to be passed to the User constructor.
   */
  constructor(...args) {
    super(...args);
    this.role = RoleType.GUEST;
  }
}
module.exports = Guest;
