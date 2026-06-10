FROM node:20-bullseye-slim AS base
WORKDIR /app

FROM base AS deps
COPY package.json package-lock.json ./
COPY prisma ./prisma
RUN npm ci

FROM base AS builder
ARG DATABASE_URL="postgresql://postgres:password@localhost:5432/railway"
ARG NEXTAUTH_SECRET="defaultnextauthsecret0123456789"
ARG NEXTAUTH_URL="http://localhost:3000"
ARG SMTP_HOST="smtp.example.com"
ARG SMTP_PORT="587"
ARG SMTP_USER="user"
ARG SMTP_PASS="pass"
ARG SMTP_FROM="noreply@example.com"
ARG NEXT_BUILD_SKIP_VALIDATION="1"
ENV DATABASE_URL=${DATABASE_URL}
ENV NEXTAUTH_SECRET=${NEXTAUTH_SECRET}
ENV NEXTAUTH_URL=${NEXTAUTH_URL}
ENV SMTP_HOST=${SMTP_HOST}
ENV SMTP_PORT=${SMTP_PORT}
ENV SMTP_USER=${SMTP_USER}
ENV SMTP_PASS=${SMTP_PASS}
ENV SMTP_FROM=${SMTP_FROM}
ENV NEXT_BUILD_SKIP_VALIDATION=${NEXT_BUILD_SKIP_VALIDATION}
COPY --from=deps /app/node_modules ./node_modules
COPY prisma ./prisma
COPY . .
RUN npx prisma generate
RUN npm run build

FROM node:20-bullseye-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080
RUN mkdir -p public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules ./node_modules
COPY ./scripts/entrypoint.sh ./entrypoint.sh
RUN chmod +x ./entrypoint.sh

EXPOSE 8080
CMD ["./entrypoint.sh"]
