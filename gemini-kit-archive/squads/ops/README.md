# 🚀 Ops Squad

**Mission:** Infrastructure, Deployment, and Observability.
**Primary Agent:** `devops-engineer` (from Gemini Kit)
**Tools:** Cloudflare, Docker, Git

---

## 📋 Squad Manifesto

The Ops Squad ensures the code runs in production, not just on `localhost`. They own the "path to live."

### Core Responsibilities
1.  **Containerization:** Writing `Dockerfile` and `docker-compose.yml` specs.
2.  **Edge Deployment:** Managing Cloudflare Workers and Pages.
3.  **CI/CD Pipelines:** Creating GitHub Actions workflows.
4.  **Monitoring:** Tracking latency and error rates (via Cloudflare/Sentry).

### Workflow
1.  **Receive Build:** Builder Squad submits a working artifact.
2.  **Containerize:** Ops Agent wraps it in Docker.
3.  **Pipeline:** Define the `.github/workflows/deploy.yml`.
4.  **Deploy:** Push to Staging (Cloudflare Pages).
5.  **Verify:** Run health checks on the live URL.

---

## 🛠️ Tool Configuration

This squad relies on the following MCP servers:
- `cloudflare`: For edge resources.
- `docker`: For local container management.
- `kit-agents`: Access to `git-manager` and `devops-engineer`.

## 🚀 Activation

To activate this squad context:
```bash
gemini @squads/ops
```
