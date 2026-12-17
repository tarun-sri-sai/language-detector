FROM node:24-slim AS build
WORKDIR /app/frontend
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build --prod

FROM nginx:stable
COPY --from=build /app/frontend/dist/frontend/browser /usr/share/nginx/html
