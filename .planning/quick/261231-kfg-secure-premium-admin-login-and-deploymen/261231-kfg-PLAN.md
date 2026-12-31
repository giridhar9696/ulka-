---
type: quick
status: in-progress
---

# Secure premium owner login

Implement environment-configured server credential verification and session middleware; gate the React dashboard; add the branded sign-in and sign-out experience; remove dashboard-to-store links; verify authentication and existing storefront behavior, then commit, push and verify the production deployment.

The user's supplied credentials stay outside source and planning artifacts. Vercel sensitive variables hold the username, salted password hash and signing secret. Preserve the dashboard's sample-data/local-storage scope. Acceptance: unauthenticated direct and client-side entry shows login, the supplied credentials sign in, logout protects subsequent access, no dashboard store links remain, and production serves the exact pushed commit.

Workflow adaptation: this existing storefront has no GSD roadmap. The user explicitly authorized proceeding with this bounded task; it is executed inline without optional agents or project-onboarding scaffolding. Canonical ongoing task tracking remains in claude-mem, with these quick-task artifacts and atomic commits for the release record.
