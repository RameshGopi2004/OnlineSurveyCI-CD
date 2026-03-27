# -------- Stage 1: Build React App --------
FROM node:20-alpine AS build
WORKDIR /app
 
# Copy package.json + lock and install dependencies
COPY package*.json ./
RUN npm install
 
# Copy all source code
COPY . .
 
# Build production bundle
RUN npm run build
 
# -------- Stage 2: Serve with NGINX --------
FROM nginx:1.25-alpine
 
# Copy build files to NGINX public directory
COPY --from=build /app/dist /usr/share/nginx/html
 
# Expose port
EXPOSE 80
 
# Start NGINX
CMD ["nginx", "-g", "daemon off;"]