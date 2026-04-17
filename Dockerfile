# Use a stable Node.js image based on Debian (Bullseye) 
# This is necessary because Alpine doesn't have bison/flex easily available with glibc.
FROM node:18-bullseye-slim

# Install system dependencies for Flex, Bison, and GCC
RUN apt-get update && apt-get install -y \
    flex \
    bison \
    gcc \
    libc6-dev \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy the entire project
COPY . .

# Compile the Flex/Bison code
# We explicitly compile it for Linux here.
RUN cd flex_bison && \
    bison -d calc.y && \
    flex calc.l && \
    gcc calc.tab.c lex.yy.c -o calc

# Install backend dependencies
RUN cd backend && npm install

# The port our app runs on (Render provides this via PORT env var)
EXPOSE 3000

# Start the server
CMD ["node", "backend/server.js"]
