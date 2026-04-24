class Tag {
  
  /**
   * Creates a new tag with the given tag ID and name.
   * @param {number} tagID - The ID of the tag.
   * @param {string} name - The name of the tag.
   * @param {Date} [createdAt] - The date and time the tag was created.
   * @param {Date} [modifiedAt] - The date and time the tag was last modified.
   * @param {number} [createdBy] - The ID of the user who created the tag.
   * @param {number} [modifiedBy] - The ID of the user who last modified the tag.
   */
  constructor(tagID, name, createdAt, modifiedAt, createdBy, modifiedBy) {
    this.tagID = tagID;
    this.name = name;
    this.createdAt = createdAt || new Date();
    this.modifiedAt = modifiedAt || new Date();
    this.createdBy = createdBy || null;
    this.modifiedBy = modifiedBy || null;
  }

  /**
   * Edits the tag's name.
   * @param {string} name - The new name of the tag.
   */
  editTag(name) {
    this.name = name;
    this.modifiedAt = new Date();
  }
}
module.exports = Tag;
