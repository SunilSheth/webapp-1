# Deploying Adornia to AWS

This describes one reasonable path to deploy the app to AWS. It is
documentation, not automation — no AWS resources are provisioned by
anything in this repo. Adjust to your team's existing conventions
(Terraform/CDK, existing VPCs, etc.).

## Components

- **Frontend** (`/frontend`) — a Next.js app, built as a standalone Docker
  image (`frontend/Dockerfile`).
- **Backend** (`/backend`) — a FastAPI service, built as a Docker image
  (`backend/Dockerfile`).
- **Database** — MongoDB. Two options:
  - **MongoDB Atlas** (recommended) — a fully managed MongoDB cluster
    outside AWS (or deployed into your AWS VPC via Atlas' AWS integration).
    Simplest to set up; just get a connection string.
  - **Amazon DocumentDB** — AWS's MongoDB-compatible service, if you need
    everything inside AWS/your VPC. Requires running it inside a VPC and
    connecting the backend via a VPC-attached compute service (DocumentDB
    has no public endpoint).
- **AI** — Azure OpenAI (cross-cloud from AWS; just needs outbound HTTPS
  from wherever the backend runs).

## Suggested AWS setup

1. **Container registry**: push both images to Amazon ECR
   (`adornia-frontend`, `adornia-backend`).

2. **Compute**: run both containers on **AWS App Runner** (simplest —
   auto-scaling, HTTPS, no cluster to manage) or **ECS Fargate** behind an
   ALB if you need more control (VPC networking, multiple services, etc.).
   - Backend service env vars: `MONGODB_URI`, `MONGODB_DB`,
     `AZURE_OPENAI_ENDPOINT`, `AZURE_OPENAI_API_KEY`,
     `AZURE_OPENAI_DEPLOYMENT`, `AZURE_OPENAI_API_VERSION`,
     `FRONTEND_ORIGINS` (set to the frontend's public URL).
   - Frontend build arg: `NEXT_PUBLIC_API_BASE_URL` set to the backend's
     public URL (must be baked in at image build time).
   - Frontend runtime env (optional): `API_INTERNAL_URL` if the frontend
     should reach the backend over a private/internal address rather than
     its public URL (e.g. an internal ALB DNS name, or an ECS Service
     Connect / App Runner private endpoint) — cheaper and lower-latency
     for server-side rendering.

3. **Secrets**: store `AZURE_OPENAI_API_KEY` and `MONGODB_URI` in **AWS
   Secrets Manager** or **SSM Parameter Store**, and inject them into the
   backend service's environment rather than setting them as plain
   environment variables in the task/service definition.

4. **DNS/TLS**: put both services behind **Route 53** + **ACM**
   certificates (App Runner and ALB both support custom domains directly).

5. **CI/CD**: build and push images on merge to main (GitHub Actions →
   ECR), then update the App Runner/ECS service to the new image tag.

## Local development

For local development without any cloud services, use Docker Compose,
which runs MongoDB, the backend, and the frontend together:

```bash
docker compose up --build
```

Then open http://localhost:3000. Set `AZURE_OPENAI_ENDPOINT`,
`AZURE_OPENAI_API_KEY`, and `AZURE_OPENAI_DEPLOYMENT` in your shell (or a
`.env` file next to `docker-compose.yml`) before running it if you want
Esha to give real AI responses; otherwise she'll show a fallback message
and everything else still works.

You can also run the frontend and backend directly without Docker — see
`frontend/README.md` and `backend/README.md`.
