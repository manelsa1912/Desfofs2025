class Comment {

  /**
   * Creates a new comment.
   * @param {number} commentID - The ID of the comment.
   * @param {number} userID - The ID of the user who created the comment.
   * @param {number} postID - The ID of the post that the comment is associated with.
   * @param {string} message - The message content of the comment.
   * @param {Date} [createdAt] - The date and time the comment was created.
   * @param {Date} [modifiedAt] - The date and time the comment was last modified.
   * @param {number} [createdBy] - The ID of the user who created the comment.
   * @param {number} [modifiedBy] - The ID of the user who last modified the comment.
   */
  constructor(commentID, userID, postID, message, createdAt, modifiedAt, createdBy, modifiedBy) {
    this.commentID = commentID;
    this.userID = userID;
    this.postID = postID;
    this.message = message;
    this.createdAt = createdAt || new Date();
    this.modifiedAt = modifiedAt || new Date();
    this.createdBy = createdBy || null;
    this.modifiedBy = modifiedBy || null;
  }
}
module.exports = Comment;
