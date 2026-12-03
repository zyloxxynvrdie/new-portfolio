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

2. (Optional) Configure environment variables in `.env` based on `.env.example` if you want live email delivery via Resend:

```env
RESEND_API_KEY="your_resend_api_key"
CONTACT_TO_EMAIL="your_receiving_email@example.com"
```

When `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are not set, the contact form still validates inputs securely on the server and honestly informs visitors without pretending an email was sent, offering a copy-draft and `mailto:` fallback.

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
