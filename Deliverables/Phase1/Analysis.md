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

![ClassDiagram](https://github.com/user-attachments/assets/87a0568a-25dc-4486-b0d4-8b5a780bc22f)

## Functional Requirements
This section outlines the functional requirements of the software system, which define the core features and capabilities the software must provide to meet the needs of its users. These requirements focus on what the system should do in the point of view of each user role.

**Admin**
- As an Admin, I want to log in, so that I can securely access the administrative functions of the system.
- As an Admin, I want to log out, so that I can securely end my session.
- As an Admin, I want to create custom posts with the top posts from each tag, so that I can highlight popular content.
- As an Admin, I want to approve artist registrations, so that only verified artists can publish content.
- As an Admin, I want to manage artist profiles (create, read, update, delete), so that I can maintain a trusted artist community.
- As an Admin, I want to manage all posts in the system (create, read, update, delete), so that content stays relevant and appropriate.
- As an Admin, I want to review and manage post reports, so that I can address inappropriate or reported content effectively.

**Artist**
- As an Artist, I want to log in, so that I can access my profile and manage my content.
- As an Artist, I want to log out, so that I can safely end my session.
- As an Artist, I want to manage my personal profile details, so that I can present myself accurately to viewers.
- As an Artist, I want to define my artistic style (tag), so that my content can reach my target audience.
- As an Artist, I want to manage my own posts (create, read, update, delete), so that I can showcase and update my work.

**Viewer**
- As a Viewer, I want to log in, so that I can personalize my experience and interact with content.
- As a Viewer, I want to log out, so that I can securely end my session.
- As a Viewer, I want to manage my profile details, so that I can keep my personal information up to date.
- As a Viewer, I want to view posts, so that I can explore content from various artists.
- As a Viewer, I want to filter posts by tag, so that I can find content that matches my interests.
- As a Viewer, I want to like posts, so that I can support the content I enjoy.
- As a Viewer, I want to comment on posts, so that I can engage in discussions or provide feedback.
- As a Viewer, I want to report posts by selecting a category and providing a message, so that I can help maintain a safe environment.

**Guest**
- As a Guest, I want to view posts, so that I can explore the platform’s content without needing to register.
- As a Guest, I want to filter posts by tag, so that I can find content that matches my interests even without an account.



