# Base image
FROM node:22-alpine

# Create app directory
WORKDIR /app

# Copy package files (including lock file for reproducibility)
COPY package.json package-lock.json ./

# Install dependencies using npm ci for faster, reliable builds
RUN npm ci --only=production && npm cache clean --force

# Copy source code
COPY . .

# Expose backend port
EXPOSE 3000

# Use non-root user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

# Start server (use 'start' for production, 'dev' for development)
CMD ["npm", "run", "start"]
