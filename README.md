## Instructions

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/yogainstructorpauls/starterTemplate
   cd starterTemplate
   npm install
   ```

2. Create a `.env.local` file and add your configuration based on `.env.example`.

3. Generate your Better Auth secret and paste it into `.env.local`:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```

4. Verify your `DATABASE_URL` in `.env.local` matches your `docker-compose.yml`.

5. Start Docker, run migrations, and launch the dev server:
   ```bash
   docker compose up -d
   npx drizzle-kit migrate
   npm run dev
   ```

### Database Schema Updates
To apply changes to `lib/db/schema.ts`, run:
```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```
