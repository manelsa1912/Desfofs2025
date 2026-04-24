# Data Flow

**Description**: Detailed documentation of the data flows in the system, including Data Flow Diagrams (DFD) at levels 0, 1, and, when applicable, level 2+.

---


## Introduction

In this section, we will expose how the system manipulates and process the data, which external entities are going to be interacting with the system, and the data storages which the system will interact with. We will describe how this agents will interact between them we are going to be able to see stuff as the levels of trust of the entities, trust boundaries, critical points of the flow, and some more relevant information to have a wide sight of where we can start working when we begin the security analysis and improval of the system.

## DFDs (Data Flow Diagrams)

Some previous notes:
-  The Tag management for Artist profiles is considered an Update Profile action for level 0 and 1
-  The Post Tags, Reports and Comments are considered as a post property so they're treated as an Update Post action for level 0 and 1

### DFD Level 0

For the Level 0 diagram we want just an **easy readable view** of the **main interactions of the entities with the system**, so we display all the system as a whole, big process that communicates with all of them.
Also, the *database* entity represents **all databases as one**.

![Diagram 0](<Diagrams/DFD Level 0.png>)
### DFD Level 1

In the Level 1 diagram, we have disglosed the system as a **bunch of subprocess**. Besides they are still **very abstract and wide open**, this is useful to have a **brief view of the system insights** without being overwhelmed. We have also separated the *database* of the Level 0 in the **real separated databases**.

![Diagram 1](<Diagrams/DFD Level 1.png>)

### DFD Level 2

For the last diagram, we disglosed all the big process, mainly the **Manage Post** process into all the possible actions and deeper process. 

![Diagram 2](<Diagrams/DFD Level 2.png>)

## STRIDE

### Introduction

In this part, we are gonna focus on **identifing the main assets** of the system, to know what we have to focus more on protect; define the **trust levels** for each user rol type and others external entities, to limit the actions of each user; identify the **trust boundaries** in the DFDs, exposing then the privilege of each process and its capabilities to access the system.

### External Dependencies

| ID | Description |
| -- | ----------- |
|  1 |  **Node.js** : Used to develop our web server |
| 2  |  **MySQL** : Used to manage our databases |
| 3  | **Private connection** between *databases* and *web server*|
| 4 | **Postman** & **Swagger** : Used for testing and debugging |

Notes:
- 4: Only relevant on the developing and debugging environment. E.g. *An error in this dependencies can cause to think the system works securely and correctly when is not.*

### Trust Levels

| ID  | Name | Description |
| --  | ---- | ----------- |
|  1  |  Guest                          |   A guest user that has not account in the profile database          |              
|  2  |   User with wrong credentials   |   A registered user without the correct credentials          |              
|  3  |   Viewer                          |   A registered user with a Viewer rol type          |              
|  4  |   Artist                        |   A registered user with an Artist rol type         |              
|  5  |   Admin                         |   A registered user with an Admin rol type         |              

### Entry Points

| ID | Name | Description | Trust Levels |
| -- | ---- | ----------- | ------------ |
|  1  |  Main Page    |   The first page you see once you first enter the web          |     (1)Guest,(2)User without creds,(3) Viewer, (4)Artist, (5)Admin         |
|  2  |    Login Page  |      The login section to access to any account       |       (1)Guest,(2)User without creds, (3)Viewer, (4)Artist, (5)Admin        |
|  2.1  |  Authentication function    |     The function/s called once the credentials are introduced        |     (2)User without creds, (3)Viewer, (4)Artist, (5)Admin          |
| 3   |  Post search page |The page where all post will be fetched and displayed  | (3)Viewer |
|  4  |  Artist control pannel    |  The main page of the Artists, where all the artist specific actions will be avaliable           |     (4)Artist         |
| 5   |  Admin control pannel |The main page of the Admins, where all the admin specific actions will be avaliable | (5)Admin|

### Trust Boundaries

The trust boundaries are added to the diagrams as discontinued lines, for clarity. They indicate the frontiers where we pass from a level of access or trust level to another, and are crucial points for attackers.

The trust boundaries are included in the Level 1+ diagrams, because the Level 0 is too simple to include them.

### Assets

| ID | Name | Description | Trust Levels |
| -- | ---- | ----------- | ------------ |
| **1** | **Assets relating to Users of any type**          |  |  |
| 1.1  | User Login Credentials                   | |(3)Viewer,(4)Artist,(5)Admin  |
| 1.1.1  | Viewer Login Credentials                   |  |(3)Viewer  |
|  1.1.2 | Artist Login Credentials                   |  | (4)Artist |
| 1.1.3  | Admin Login Credentials                   |  | (5)Admin |
|  1.2 | Users Profile Data                   | All personal data stored in the profile database | (5)Admin |
|  1.2.1| Own User Profile Data                 | |(3)Viewer,(4)Artist,(5)Admin|
|  1.3 | Users activity record    | All activity from logins, post viewed, searched, post created, liked, deleted... | (5)Admin |
| **2** | **Assets relating to the website**                |  |  |
|  2.1 | User login session                         |  | (3)Viewer,(4)Artist,(5)Admin |
| 2.2  | Ability to create users                   |  |  (5)Admin|
| 2.3  | Ability to delete/manipulate others users post           |  | (5)Admin |
