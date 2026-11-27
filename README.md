## instructions
clone https://github.com/yogainstructorpauls/starterTemplate
then do: cd my-app
then run: npm install
create a .env.local file and add your own configuration of the .env.example file
start docker: docker compose up -d
run database migrations: npx drizzle-kit migrate
start the development server: npm run dev

if you change in db/schema.ts do: npx drizzle-kit generate
and then: npx drizzle-kit migrate

generate you betterAuth secret with: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"  
then paste it into the .env.local here instead of the secret key BETTER_AUTH_SECRET="YOUR_SECRET_KEY"