FROM node:24-bookworm-slim AS build

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

COPY next.config.mjs tsconfig.json ./
COPY scripts/ ./scripts/
COPY src/ ./src/
COPY public/ ./public/
RUN node scripts/check-assets.mjs

ARG SITE_ORIGIN=https://www.abhiniteeindia.com
ARG NEXT_PUBLIC_INQUIRY_FORM_ENDPOINT
ARG NEXT_PUBLIC_BROCHURE_DOWNLOAD_URL
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out/ /usr/share/nginx/html/
