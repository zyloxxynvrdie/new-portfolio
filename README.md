# PixelAayush — Personal Developer Portfolio

Personal portfolio for **PixelAayush** — Web Developer, FlaggerHost Founder, Computer Science student, and technology enthusiast from Nepal.

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, GSAP (`ScrollTrigger`), Lucide Icons
- **Backend:** Express.js (`server.ts`) with validated `/api/contact` endpoint
- **Testing:** Node built-in test runner (`node:test`) via `tsx --test`

## Running Locally

1. Install dependencies:

```bash
npm install
```

2. Configure email delivery in `.env` (or AI Studio **Secrets**) using any of the supported providers from `.env.example`:

- **Gmail SMTP (recommended for quick setup):** set `GMAIL_USER` and `GMAIL_APP_PASSWORD` (Google Account -> Security -> App Passwords).
- **Resend API:** set `RESEND_API_KEY` and `CONTACT_TO_EMAIL`.
- **Custom SMTP:** set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASS`.
- **Optional Discord notification:** set `DISCORD_WEBHOOK_URL`.

When no server mail credentials are configured yet, the contact form validates inputs securely on the server and offers direct **Compose in Gmail**, **Open Email App**, and **Copy Message** actions.

3. Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
NODE_ENV=production npm start
```

5. Run unit tests and typechecking:

```bash
npx --yes tsx --test src/utils/contactValidation.test.ts src/utils/projectFilter.test.ts
npm run lint
```
