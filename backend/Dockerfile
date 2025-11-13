# Use small Node.js base
FROM node:20-alpine AS base

# Install dependencies efficiently
WORKDIR /app
COPY package*.json ./
RUN npm install

# Copy app files
COPY . .

EXPOSE 4000
CMD ["npm", "run", "dev"]