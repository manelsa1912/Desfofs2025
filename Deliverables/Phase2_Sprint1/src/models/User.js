const RoleType = require('./RoleType');

class User {

  /**
   * Creates a new user with the specified ID, username, email, password, and role.
   * @param {number} userID - The ID of the user to be created.
   * @param {string} username - The username of the user to be created.
   * @param {string} email - The email of the user to be created.
   * @param {string} password - The password of the user to be created.
   * @param {RoleType} role - The role of the user to be created.
   * @param {Date} createdAt - The date and time the user was created.
   * @param {Date} modifiedAt - The date and time the user was last modified.
   * @param {number} createdBy - The ID of the user who created the user.
   * @param {number} modifiedBy - The ID of the user who last modified the user.
   */
  constructor(userID, username, email, password, role, createdAt, modifiedAt, createdBy, modifiedBy) {
    this.userID = userID;
    this.username = username;
    this.email = email;
    this.password = password;
    this.role = role || RoleType.GUEST;
    this.createdAt = createdAt || new Date();
    this.modifiedAt = modifiedAt || new Date();
    this.createdBy = createdBy || null;
    this.modifiedBy = modifiedBy || null;
  }

  /**
   * Edits the user with the specified information.
   * @param {string} [username] - The new username of the user.
   * @param {string} [email] - The new email of the user.
   * @param {string} [password] - The new password of the user.
   * @param {RoleType} [role] - The new role of the user.
   */
  editUser(username, email, password, role) {
    if (username) this.username = username;
    if (email) this.email = email;
    if (password) this.password = password;
    if (role) this.role = role;
    this.modifiedAt = new Date();
  }

  /**
   * Checks if the user's role is ADMIN.
   * @returns {boolean} True if the user's role is ADMIN, otherwise false.
   */
  isAdmin() { 
    return this.role === RoleType.ADMIN; 
  }

  /**
   * Checks if the user's role is ARTIST.
   * @returns {boolean} True if the user's role is ARTIST, otherwise false.
   */
  isArtist() { 
    return this.role === RoleType.ARTIST; 
  }

  /**
   * Checks if the user's role is VIEWER.
   * @returns {boolean} True if the user's role is VIEWER, otherwise false.
   */
  isViewer() { 
    return this.role === RoleType.VIEWER; 
  }
}

module.exports = User;
