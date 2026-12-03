## Instructions

1. Clone the repository and install dependencies:
git clone https://github.com/yogainstructorpauls/starterTemplate.git
cd starterTemplate
npm install

2. Create a `.env.local` file and add your own configuration based on `.env.example`.

3. Generate your Better Auth secret:
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
Paste it into `.env.local` in place of `YOUR_SECRET_KEY`:
BETTER_AUTH_SECRET="YOUR_SECRET_KEY"

4. Verify your `DATABASE_URL` in `.env.local` matches your `docker-compose.yml`.

5. Start Docker, run database migrations, and start the development server:
docker compose up -d
npx drizzle-kit migrate
npm run dev

### Database Schema Updates
If you make changes to `db/schema.ts`, generate and apply the new migration:
npx drizzle-kit generate
npx drizzle-kit migrate
