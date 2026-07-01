# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-02-14

### Added
- New endpoint `POST /api/cpa-lookup` for Postal Code (CPA) lookup.
- `cpa.service.js` for scraping Correo Argentino's CPA form.
- `cpa.controller.js` and `cpa.routes.js` for the new CPA functionality.
- Updated Swagger documentation to include the new CPA endpoint.
- Added unit tests for the CPA lookup functionality.
- Updated `README.md` with instructions and examples for the CPA endpoint.

## [1.0.0] - 2026-02-14

### Added
- Initial version of the Correo Argentino Tracking API.
- `GET /api/tracking/:codigo` endpoint for fetching shipment status.
- Scraping service for the public Correo Argentino website.
- Optional caching layer with Redis.
- Rate limiting to prevent abuse.
- Centralized error handling.
- Professional logging with Winston.
- Docker support with `Dockerfile` and `docker-compose.yml`.
- API documentation with Swagger at `/api-docs`.
- Unit tests with Jest and Supertest.
- Complete CI/CD pipeline with GitHub Actions (Lint, Test, Build, Deploy).
- `README.md` with full setup and usage instructions.
- `LICENSE` file (MIT).
- `CHANGELOG.md` to track project changes.
- `.gitignore` for a Node.js project.
- Code linting with ESLint and Airbnb style guide.
