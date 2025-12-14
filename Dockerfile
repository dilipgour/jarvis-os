# Use an official Bun image as a base
FROM oven/bun:latest

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and bun.lockb to leverage Docker cache
# This step installs dependencies
COPY package.json bun.lockb ./
RUN bun install --frozen-lockfile

# Copy the rest of the application code
COPY . .

# Expose the port the app runs on (Hono typically runs on 3000 by default)
EXPOSE 3000

# Command to run the application
CMD ["bun", "run", "src/index.ts"]