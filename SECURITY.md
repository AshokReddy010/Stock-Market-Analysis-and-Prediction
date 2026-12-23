# Security

This is a portfolio project. It stores only the accounts people create in it, with bcrypt-hashed passwords; it
holds no real financial or personal data.

## Reporting a problem

Please report a vulnerability privately through GitHub's
[security advisory form](https://github.com/AshokReddy010/Stock-Market-Analysis-and-Prediction/security/advisories/new)
rather than in a public issue. I aim to reply within a week.

## What is in place

- **Authentication:** JWTs signed with a secret read from the environment (the API refuses to start in production
  without one), bcrypt password hashes, unique usernames, an 8-character minimum, and admin rights that only an
  existing admin can grant.
- **Supply chain:** `pip-audit` on both API dependency sets and `npm audit` on the web app's production packages, on
  every pull request and every week ([security.yml](.github/workflows/security.yml)); CodeQL static analysis for
  Python and JavaScript; weekly Dependabot updates that must pass CI before merging.
- **Secrets:** none in the repository; `backend/.env.example` lists the variables to set.
