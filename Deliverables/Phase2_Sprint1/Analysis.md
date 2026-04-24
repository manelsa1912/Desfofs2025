# Analysis

This section presents a comprehensive analysis of the online art gallery platform, detailing its overall system structure, architectural design, and core domain model. The focus is on providing a clear description of all major components and their interactions, ensuring a good understanding of the platform’s functionality and organization.

## System Overview

The online art gallery platform is an application designed to facilitate the sharing and management of artistic content in a secure and engaging environment. The platform aims to connect artists with a broad audience, enabling creative expression and community interaction while maintaining high standards of content quality and user safety.

### Main User Roles

The system supports four distinct user roles, each with specific permissions and responsibilities:

- **Admin**: Manages user accounts, reviews and moderates content and handles reports of inappropriate material.
- **Artist**: Registers and manages a personal profile, creates and manages posts, defines artistic tags and interacts with the audience.
- **Viewer**: Explores and filters posts, likes and comments on posts, reports content if necessary and manages a personal profile.
- **Guest**: Browses and filters public content without registration, with limited interaction capabilities.

### Architectural Approach

The system is implemented using a layered architecture that separates concerns across four main layers:

- **Controller Layer**: Handles incoming requests and user interactions.
- **Service Layer**: Contains the business logic and enforces platform rules.
- **Repository Layer**: Manages data persistence and retrieval.
- **Domain Layer**: Defines the core entities and their relationships.

## Domain Model

The following domain model represents the core concepts and relationships of a social media platform focused on artistic content sharing. The model is structured around several main entities: **User**, **Post**, **Tag**, **Comment**, and **Report**. Each entity is defined by relevant attributes and associations, reflecting the requirements and business logic of the application.

### User Hierarchy

**User** is the base class, containing common attributes such as userID, username, email, password, role (of type RoleType) and audit fields (createdAt, modifiedAt, createdBy, modifiedBy).

The user hierarchy is specialized into four subclasses:
  - **Admin**: Represents users with administrative privileges.
  - **Artist**: Represents users who can create posts and manage tags. Each artist manages a list of tags and is associated with multiple posts.
  - **Viewer**: Represents users who can view posts.
  - **Guest**: Represents users with limited access.

The **RoleType** enumeration defines the possible user roles: ADMIN, ARTIST, VIEWER, and GUEST.

### Content and Interaction

- **Post**: Represents artistic content created by artists. Each post includes attributes such as postID, artistID, imageURL, caption, likes and audit fields. Posts are associated with multiple comments, tags and reports.
- **Tag**: Used to categorize posts. Each tag has a unique tagID, a name and audit fields. Tags are managed by artists and can be associated with multiple posts.
- **Comment**: Represents user feedback on posts. Each comment is linked to a specific post and user, and includes a message and audit fields.
- **Report**: Used for content moderation. Each report is linked to a specific post and user, and includes a category, message and audit fields.

### Relationships

**Inheritance**: Admin, Artist, Viewer and Guest all inherit from User.

**Associations**:
  - An Artist manages multiple Tags and creates multiple Posts.
  - A Post can have multiple Tags, Comments and Reports.
  - A Tag can be associated with multiple Posts.
  - A Comment is linked to one Post and one User.
  - A Report is linked to one Post and one User.
  - A Viewer can see multiple Posts.

### Multiplicities

- One Artist can manage zero or more Tags and Posts.
- One Post can have zero or more Comments, Tags and Reports.
- One Tag can be associated with zero or more Posts.
- One Comment and one Report are each associated with exactly one Post and one User.

![Domain Model](https://github.com/user-attachments/assets/10123c58-516a-4c79-92ff-fb00a4cf0cea)

## Class Diagram

The provided class diagram follows a layered architecture, divided into four main components: **Controller**, **Service**, **Repository** and **Domain**. Below is a detailed description of each layer and its main classes:

---

### **1. Controller Layer**

This layer is responsible for receiving user requests and forwarding them to the appropriate service layer. The main classes are:

- **ReportController**: Manages reports (create, update, delete).
- **PostController**: Manages posts (create, update, delete, listing).
- **TagController**: Manages tags (create, update, delete).
- **CommentController**: Manages comments (create, update, delete).
- **UserController**: Manages users (create, update, delete, password changes).
- **AuthController**: Manages authentication (login, logout, registration).

---

### **2. Service Layer**

Contains the business logic of the application, acting as an intermediary between controllers and repositories:

- **ReportService**: Logic for handling reports.
- **PostService**: Logic for handling posts.
- **TagService**: Logic for handling tags.
- **CommentService**: Logic for handling comments.
- **UserService**: Logic for handling users.
- **AuthService**: Logic for authentication.

---

### **3. Repository Layer**

Responsible for accessing and manipulating persisted data:

- **ReportRepository**: Methods to fetch, save and remove reports.
- **PostRepository**: Methods to fetch, save and remove posts.
- **TagRepository**: Methods to fetch, save and remove tags.
- **CommentRepository**: Methods to fetch, save and remove comments.
- **UserRepository**: Methods to fetch, save and remove users.

---

### **4. Domain Layer**

Represents the main entities of the system and their relationships:

| Class | Main Attributes/Associations | Methods |
| :-- | :-- | :-- |
| **User** | userID, username, email, password, role, creation/modification dates | User(), editUser(), removeUser(), isAdmin(), isArtist(), isViewer() |
| **Admin** | Inherits from User |  |
| **Artist** | Inherits from User, list of Tags | assignTag(), removeTag() |
| **Viewer** | Inherits from User |  |
| **Guest** | Inherits from User |  |
| **Post** | postID, artistID, imageURL, caption, list of comments, list of tags | Post(), editPost(), removePost(), addLike(), removeLike(), addComment(), removeComment(), assignTag(), removeTag(), addReport(), editReport(), removeReport() |
| **Tag** | tagID, name, creation/modification dates | Tag(), editTag(), removeTag() |
| **Comment** | commentID, userID, postID, message, creation/modification dates | Comment() |
| **Report** | reportID, userID, postID, category, message, creation/modification dates | Report() |
| **RoleType** | Enum: ADMIN, ARTIST, VIEWER, GUEST |  |

![ClassDiagram](https://github.com/user-attachments/assets/47f03fa1-bdb4-449a-b7c2-6c8127ad04a9)

## Deployment Diagram

The deployment diagram illustrates the physical deployment architecture of the online art gallery platform. The system is composed of several main components:

- User Client: Accesses the application securely via HTTPS through a web browser.
- GitHub & GitHub Actions: The project’s source code is stored on GitHub. GitHub Actions is used as the CI/CD orchestrator, automatically building, testing, and deploying the application whenever changes are pushed to the repository.
- Backend & Database: Both the backend application (Node.js/Express) and the MySQL database run locally, each on their respective ports (8080 for the backend and 3306 for the database). The backend is the only component exposed to external connections from the User Client; the database is accessible exclusively by the backend.
- Swagger: Provides an interactive API documentation and testing interface, accessible at http://localhost:8080/api-docs, allowing users and developers to explore and interact with the backend endpoints locally.

![Physical View](https://github.com/user-attachments/assets/adea91c8-aab1-4fd2-8d87-f913c8eb0ae7)

## Functional Requirements
This section outlines the functional requirements of the software system, which define the core features and capabilities the software must provide to meet the needs of its users. These requirements focus on what the system should do in the point of view of each user role.

### **Auth – User Authentication Endpoints**

- **POST /auth/register**
Registers a new user by providing a username, email, and password.
- **POST /auth/login**
Authenticates a user with username and password, returning an authentication token if successful.
- **POST /auth/logout**
Logs out the currently authenticated user, invalidating their session or token.

### **Comments – Comment Management Endpoints**

- **POST /comments/post**
Creates a new comment on a post.
- **PUT /comments/edit**
Edits an existing comment. Only the comment’s author or an admin can perform this action.
- **DELETE /comments/delete**
Deletes a comment. Only the comment’s author or an admin can perform this action.

### **Posts – Post Management Endpoints**

- **POST /posts/post**
Creates a new post. Only authenticated users with the "ARTIST" role can create posts.
- **PUT /posts/put**
Edits an existing post. Only the post’s author or an admin can perform this action.
- **DELETE /posts/delete**
Deletes a post. Only the post’s author or an admin can perform this action.
- **GET /posts/post/{postID}**
Retrieves a specific post by its unique ID.

![Screenshot 2025-05-24 224629](https://github.com/user-attachments/assets/afd4f512-c232-41c6-b893-7ecca72ede0f)

### **Reports – Report Management Endpoints**

- **POST /reports/post**
Submits a new report.
- **PUT /reports/edit**
Edits an existing report. Only the report’s author or an admin can perform this action.
- **DELETE /reports/delete**
Deletes a report. Only the report’s author or an admin can perform this action.

### **Tags – Tag Management Endpoints**

- **POST /tags/post**
Creates a new tag for categorizing posts or artworks. Requires authentication.
- **PUT /tags/put**
Edits an existing tag.
- **DELETE /tags/delete**
Deletes a tag.

### **Users – User Management Endpoints**

- **POST /users/post**
Creates a new user. Used by admins to add users directly.
- **PUT /users/edit**
Edits user information (such as username, email or password).
- **PUT /users/editAdmin**
Allows an admin to edit another user’s information or privileges.
- **DELETE /users/delete**
Deletes a user from the system.

![Screenshot 2025-05-24 224649](https://github.com/user-attachments/assets/8786e437-ca61-4840-a71e-be7e4dd94752)
