const User = require('./User');
const RoleType = require('./RoleType');

class Artist extends User {

  /**
   * Cria um novo artista com os dados fornecidos.
   * @param {...any} args - Dados do artista a criar.
   * @constructs Artist
   * @extends User
   */
  constructor(...args) {
    super(...args);
    this.role = RoleType.ARTIST;
    this.tags = [];
  }

  /**
   * Assigns a tag to the artist if it is not already included.
   * @param {Object} tag - The tag to be assigned to the artist.
   */
  assignTag(tag) {
    if (!this.tags.includes(tag)) this.tags.push(tag);
  }

  /**
   * Removes a tag from the artist if it is already included.
   * @param {number} tagID - The ID of the tag to be removed.
   */
  removeTag(tagID) {
    this.tags = this.tags.filter(t => t.tagID !== tagID);
  }
}
module.exports = Artist;
