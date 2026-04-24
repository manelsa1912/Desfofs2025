class Report {

  /**
   * Creates a new report.
   * @param {number} reportID - The ID of the report.
   * @param {number} postID - The ID of the post associated with the report.
   * @param {number} userID - The ID of the user who created the report.
   * @param {string} category - The category of the report.
   * @param {string} message - The message content of the report.
   * @param {Date} [createdAt] - The date and time the report was created.
   * @param {Date} [modifiedAt] - The date and time the report was last modified.
   * @param {number} [createdBy] - The ID of the user who created the report.
   * @param {number} [modifiedBy] - The ID of the user who last modified the report.
   */
  constructor(reportID, postID, userID, category, message, createdAt, modifiedAt, createdBy, modifiedBy) {
    this.reportID = reportID;
    this.postID = postID;
    this.userID = userID;
    this.category = category;
    this.message = message;
    this.createdAt = createdAt || new Date();
    this.modifiedAt = modifiedAt || new Date();
    this.createdBy = createdBy || null;
    this.modifiedBy = modifiedBy || null;
  }
}
module.exports = Report;
