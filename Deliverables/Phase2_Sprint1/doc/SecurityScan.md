# Audits
To scan the currently vulnerabilities in our dependencies and code we implemented an action using Github workflows called /workflows/security_audit.yml 
It triggers every time anyone does a push or pull request. The steps done by the action are the following:
- Checkout Code
    - Pulls the repository code into the GitHub Actions runner.
- Setup Node.js Environment
    - Sets up Node.js version 18 so the project can run and tools like npm can be used.
- Install Dependencies
    - Installs all project dependencies (npm install) in the specified source directory.
- Run ESLint (Static Code Analysis)
    - Installs ESLint and eslint-plugin-security.
    - Runs static code analysis to detect insecure patterns in source code.
- Run npm audit (Vulnerability Scan)
    - Scans installed dependencies for known vulnerabilities.
    - Exports results in JSON format to audit-results.json.
- Upload npm audit Results
    - Stores the audit report as an artifact (npm-audit-results) for later review.
- Install Python Environment
    - Sets up Python (required for nodejsscan tool).
- Run nodejsscan (Security Scan for Node.js Apps)
    - Scans the source code for security issues like insecure function use, unsafe config, etc.
    - Outputs a report (nodejsscan-report.json).
- Upload nodejsscan Report
    - Saves the security scan report as an artifact for download and documentation.

Summarizing, this automates:
- Static code analysis
- Dependency vulnerability scanning
- Node.js-specific security scanning
- Stores the performed scans output as Github Artifacts
# Dependabot Alerts

- GitHub will automatically scan package.json and package-lock.json generated with the audits looking for vulnerabilities or outdated dependencies.
- When it detects a vulnerable or outdated package, it will open a pull request.
- Alerts are located in Repo → Security → Dependabot Alerts.