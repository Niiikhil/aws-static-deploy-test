// The deploy workflow builds with its settings (ENVIRONMENT, S3_BUCKET_NAME,
// CF_DESCRIPTION, AWS_REGION, ...) and GitHub's run variables in the
// environment, so these values describe the exact build that is live.
const env = process.env
const sha = env.GITHUB_SHA ?? ''
const repo = env.GITHUB_REPOSITORY ?? ''
const runId = env.GITHUB_RUN_ID ?? ''
const deployEnv = env.ENVIRONMENT || 'local'
const project = env.PROJECT || repo.split('/')[1] || 'aws-static-deploy-test'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  css: ['~/assets/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'AWS static deploy test',
      meta: [
        { name: 'description', content: 'A static Nuxt site on S3 + CloudFront, deployed by GitHub Actions and Terraform.' },
        { name: 'theme-color', content: '#0b0f1a' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },

  nitro: {
    prerender: {
      // The "How it works" page links here on purpose to show the 404 page.
      ignore: ['/this-page-does-not-exist'],
    },
  },

  runtimeConfig: {
    public: {
      deployEnv,
      commitSha: sha.slice(0, 7),
      commitUrl: sha && repo ? `https://github.com/${repo}/commit/${sha}` : '',
      runUrl: runId && repo ? `https://github.com/${repo}/actions/runs/${runId}` : '',
      repoUrl: repo ? `https://github.com/${repo}` : '',
      builtAt: new Date().toISOString(),

      // This environment's wiring, shown on the "How it works" page.
      // (Deliberately not the role ARN or account ID.)
      wiring: {
        project,
        region: env.AWS_REGION || 'us-east-1',
        bucket: env.S3_BUCKET_NAME || `${project}-${deployEnv}-…`,
        cfDescription: env.CF_DESCRIPTION || `${project} - ${deployEnv}`,
        functionName: `${env.RESOURCE_NAME || `${env.PREFIX || 'nuxt'}-${project}-${deployEnv}`}-viewer-request`,
        stateKey: `${project}/${deployEnv}/terraform.tfstate`,
      },
    },
  },
})
