FROM node:26-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG SITE_URL
ARG BASE_PATH=/
ARG PUBLIC_INDEXABLE=false
RUN SITE_URL="$SITE_URL" BASE_PATH="$BASE_PATH" PUBLIC_INDEXABLE="$PUBLIC_INDEXABLE" npm run build

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
