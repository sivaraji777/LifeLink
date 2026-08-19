# LifeLink Development Rules

## Project

This project is being transformed from DonorSync into LifeLink.

LifeLink is a real-time emergency blood matching platform.

Core flow:

Emergency request
→ blood compatibility
→ donor eligibility
→ location matching
→ donor ranking
→ donor notification
→ donor acceptance
→ hospital confirmation
→ completion

## Architecture

Keep the existing:

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Firebase/Firestore
- reusable components
- role portal architecture

Do not rewrite the application from scratch.

## Roles

LifeLink has four roles:

- Patient
- Donor
- Hospital
- Organisation

## Product priorities

1. Emergency blood requests
2. Blood compatibility
3. Donor eligibility
4. GPS/location matching
5. Smart donor ranking
6. Real-time request status
7. Donor notifications
8. Donor accept/decline
9. Hospital confirmation

Lower priority:

- Community
- Fundraising
- Camps
- Volunteers
- Chatbot

## Development rules

1. Do not make large changes without explaining them.
2. Do not delete existing functionality without approval.
3. Do not rewrite the application from scratch.
4. Inspect dependencies before modifying files.
5. Do not create duplicate Firebase initialization.
6. Never hardcode secrets or API keys.
7. Do not expose donor phone numbers publicly.
8. Do not expose exact donor home locations publicly.
9. Keep business logic outside page components.
10. Use reusable TypeScript types.
11. Prefer existing shadcn/ui components.
12. Maintain mobile responsiveness.
13. Do not install libraries unless necessary.
14. Test changes before moving to the next feature.
15. Keep changes small and reversible.
16. Do not use fake authentication in production flows.
17. Before large changes, list the files that will be modified.
18. Ask for approval before destructive changes.

## Healthcare

LifeLink is a hackathon prototype.

Blood compatibility and donor eligibility rules must be configurable and require clinical validation before real-world deployment.