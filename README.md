# aws-static-deploy-test

A test project created from the [nuxt-aws-infra](https://github.com/Niiikhil/nuxt-aws-infra) template: a static Nuxt site deployed to S3 + CloudFront by GitHub Actions and Terraform. Its "How it works" page shows the AWS resources behind the environment you're looking at.

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static site in .output/public, as the deploy builds it
```

## Deploying

| Push to | Deploys |
|---|---|
| `nonprod` | nonprod |
| `nonprod-qa` | nonprod-qa |
| `main` | main (production) |

Or run **Actions → deploy → Run workflow** and pick an environment.

**Settings** (Settings → Secrets and variables → Actions → Variables):

| Level | Variable |
|---|---|
| Repository | `AWS_OIDC_ROLE_ARN`, `AWS_REGION`, `TF_STATE_BUCKET` |
| Environment (`nonprod`, `nonprod-qa`, `main`) | `S3_BUCKET_NAME`, `CF_DESCRIPTION` |

The first deploy of an environment creates its bucket, CloudFront distribution and function (about 5–10 minutes). Later deploys upload the new build and clear the cache. Settings, safety checks and the AWS access the role needs are described in [infra/README.md](infra/README.md).
