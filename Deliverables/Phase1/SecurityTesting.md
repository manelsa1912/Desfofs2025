# Security Testing

This section defines the security testing methodology applied to the online art gallery platform, ensuring all identified security requirements are properly verified and validated. The focus is on structured testing against potential abuse scenarios, threat models, and architectural integrity, based on OWASP ASVS and industry standards.

---

## 1. Security Testing Methodology

We will adopt a layered security testing approach that includes:

- **Static Application Security Testing (SAST):** Analyzing source code to detect vulnerabilities early (e.g., input validation, insecure dependencies).
- **Dynamic Application Security Testing (DAST):** Running tests on the application while operational to find runtime issues (e.g., authentication flaws, access control issues).
- **Penetration Testing:** Simulating attacks to evaluate system resilience.
- **Manual Code Reviews:** Focused on security-critical components (e.g., authentication, session management).
- **Automated Dependency Scanning:** Ensuring third-party components are up to date and vulnerability-free.

---

## 2. Abuse Cases

Abuse cases identify how the system might be misused or attacked. The following have been defined:
<!-- Deixei comentado n queria apagar
| Role     | Abuse Case                                        | Mitigation/Test | 
|----------|---------------------------------------------------|-----------------|
| Guest    | Attempt to inject malicious scripts in comments   | Input validation & output encoding | 
| Viewer   | Repeated brute-force login attempts               | Rate limiting & account lockout |
| Artist   | Attempt to escalate privileges via manipulated requests | Access control enforcement |
| Admin    | Deletion of legitimate reports unintentionally    | Confirmation dialogs & audit logs |
| External | API scraping or data harvesting                   | Rate limiting, CAPTCHA, and token verification |
-->
<!-- Considerei "Attacker" quando nao fazia sentido meter uma role existente, por exemplo nao faz muito sentido dizer que um guest vai roubar um computador que tem uma sessao iniciada -->
| Role     | Abuse Case                                                           | Mitigation/Test | Attack Vectors |
|----------|----------------------------------------------------------------------|-----------------|----------------|
|Attacker  | Injection attacks on input fields (SQL, NoSQL, Os commands, etc.)    |Input Validation, least privilege access| Unvalidadted Inputs|
|Attacker  | Use common username/password combinations to gain access to someone's account (dictionary attack)|Require minimum password strength and ban common passwords|Common Passwords |
|Attacker  | Gain access to a device with an ongoing session or saved credentials|Session timeout after a time period, 2FA|Stolen device|
|Attacker  | Repeated brute-force login attempts | Rate limiting, account lockout, require stronger passwords|Weak Passwords
|Attacker  | Send phishing links through user generated content (posts & comments) | Sanitize links, warn users when leaving the page, 2FA | Phising attacks through user content|
|Attacker  | DDoS | Rate limiting, CAPTCHAs, logging to find source | High frequency requests
|Artist    | Attempt to upload malicious files as images | Restrict file types, validate uploaded files | Unvalidated file uploads|
|Artist    | Spam posting|Rate limiting|No rate limiting
|Artist    | Upload oversized files, wasting server resources | Limit upload sizes | Unrestricted file uploads 
|Viewer    | Create multiple fake accounts to manipulate likes | Require unique identifier to sign up (e.g. phone number, email) | Easy account creation
|Guest     | API scraping and data harvesting | Rate limiting, CAPTCHA | API Scraping


---

## 3. Threat Modeling Review Process

Threat modeling is performed using the STRIDE framework (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege). The review includes:

- Identification of system assets and entry points
- Mapping of threats per user role and system component
- Definition of mitigations aligned with architecture and business logic
- Regular threat model reviews during sprint planning and feature integration

