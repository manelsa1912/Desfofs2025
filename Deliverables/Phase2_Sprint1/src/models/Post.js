class Post {

  /**
   * Creates a new post.
   * @param {number} postID - The ID of the post.
   * @param {number} artistID - The ID of the artist who created the post.
   * @param {string} imageURL - The URL of the post's image.
   * @param {string} caption - The caption of the post.
   * @param {Date} [createdAt] - The date and time the post was created.
   * @param {Date} [modifiedAt] - The date and time the post was last modified.
   * @param {number} [createdBy] - The ID of the user who created the post.
   * @param {number} [modifiedBy] - The ID of the user who last modified the post.
   */
  constructor(postID, artistID, imageURL, caption, createdAt, modifiedAt, createdBy, modifiedBy) {
    this.postID = postID;
    this.artistID = artistID;
    this.imageURL = imageURL;
    this.caption = caption;
    this.likes = 0;
    this.comments = [];
    this.tagList = [];
    this.reports = [];
    this.createdAt = createdAt || new Date();
    this.modifiedAt = modifiedAt || new Date();
    this.createdBy = createdBy || null;
    this.modifiedBy = modifiedBy || null;
  }

  /**
   * Increments the number of likes of the post by 1.
   */
  addLike() {
    this.likes++;
  };

  /**
   * Decrements the number of likes of the post by 1, if greater than 0.
   */
  removeLike() {
    if (this.likes > 0)
      this.likes--;
  };

  /**
   * Adds a comment to the post.
   * @param {Comment} comment - The comment to add.
   */
  addComment(comment) {
    this.comments.push(comment);
  }

  /**
   * Removes a comment from the post by its ID.
   * @param {number} commentID - The ID of the comment to remove.
   */
  removeComment(commentID) {
    this.comments = this.comments.filter(c => c.commentID !== commentID);
  }

  /**
   * Assigns a tag to the post if it is not already included.
   * @param {Object} tag - The tag to be assigned to the post.
   */
  assignTag(tag) {
    if (!this.tagList.includes(tag)) this.tagList.push(tag);
  }

  /**
   * Removes a tag from the post if it is already included.
   * @param {number} tagID - The ID of the tag to be removed.
   */
  removeTag(tagID) {
    this.tagList = this.tagList.filter(t => t.tagID !== tagID);
  }

  /**
   * Adds a report to the post.
   * @param {Object} report - The report to be added.
   */
  addReport(report) {
    this.reports.push(report);
  }

  /**
   * Removes a report from the post by its ID.
   * @param {number} reportID - The ID of the report to remove.
   */

  removeReport(reportID) {
    this.reports = this.reports.filter(r => r.reportID !== reportID);
  }
}

module.exports = Post;
