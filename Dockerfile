FROM node:18

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all project files
COPY . .

# Build extension
RUN npm run build

# Install zip utility
RUN apt-get update && apt-get install -y zip

# Create zip from dist
RUN zip -r productivity_suite.zip dist

CMD ["echo", "Extension build and zip complete."]