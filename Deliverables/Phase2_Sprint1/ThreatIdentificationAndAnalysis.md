# Threat Identification and Analysis

**Description**: Identification of the main threats using the STRIDE model, with details of attack vectors and threat agents applied to each element of the DFD.

The STRIDE model helps identify potential security threats across different components of the system. It covers six key threat types: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege. Below is a detailed description of the most relevant threats for the platform, applied to the system’s main data flow elements.

**External Entity – Users (Admin, Artist, Viewer)**

Spoofing: An attacker could impersonate a legitimate user, such as an admin or artist, by exploiting weak login mechanisms or using stolen credentials.

- Attack vector: brute-force login attempts, phishing, or credential reuse.

- Threat agent: external attacker.

Repudiation: Users may deny having performed certain actions, such as publishing inappropriate content or sending reports. If the system lacks sufficient logging or traceability, this behavior becomes difficult to track.

- Attack vector: insufficient audit trails or lack of request logging.

- Threat agent: malicious registered user.


**Process – Authentication System**

Spoofing: An attacker may bypass authentication by exploiting insecure session handling or poorly protected credentials.

- Attack vector: SQL injection, cookie theft, session hijacking.

- Threat agent: external attacker.

Tampering: There is a risk of attackers altering session tokens or user credentials during or after authentication.

- Attack vector: man-in-the-middle (MITM) attacks, cookie manipulation.

- Threat agent: external attacker on an insecure connection.

Denial of Service: The authentication system could be overloaded by automated bots sending repeated login requests.

- Attack vector: credential stuffing, brute-force bots, login flooding.

- Threat agent: automated external bots.

**Data Store – User Profiles and Posts**

Information Disclosure: Sensitive user information or unpublished posts could be exposed due to poor access controls or API vulnerabilities.

- Attack vector: direct access to unsecured API endpoints, IDOR (Insecure Direct Object References).

- Threat agent: external attacker or unauthorized internal user.

Tampering: A user could intentionally alter another user’s profile or content, especially if backend validation is weak.

- Attack vector: forged requests, direct API manipulation, missing authorization checks.

- Threat agent: malicious user exploiting client-side tools.

**Data Flow – Post Creation, Commenting, Liking, Reporting**

Tampering: There is a risk of users injecting malicious code or modifying post content to affect the platform or other users.

- Attack vector: XSS (cross-site scripting) in post/comment inputs, direct manipulation of HTTP requests.

- Threat agent: malicious viewer or artist.

Information Disclosure: Unauthorized users might gain access to unpublished or restricted posts or reports.

- Attack vector: browsing exposed endpoints or guessing predictable URLs.

- Threat agent: external user without proper permissions.

Denial of Service: Attackers may automate the creation of spam content (e.g., mass comments, reports) to overload the system or make moderation difficult.

- Attack vector: spam bots, scripts exploiting public endpoints.

- Threat agent: external attacker using automation.

**Process – Admin Panel and Artist Approval**

Elevation of Privilege: A lower-privileged user could attempt to gain admin-level access by exploiting backend weaknesses.

- Attack vector: privilege escalation via broken access controls or parameter tampering.

- Threat agent: internal user with malicious intent.

Tampering: Attackers could interfere with the artist approval process or force unauthorized changes through API manipulation.

- Attack vector: forged requests or manipulating the admin interface via dev tools.

- Threat agent: malicious user with some system knowledge.

