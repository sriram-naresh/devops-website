# Use lightweight nginx image to serve static files
FROM nginx:alpine

# Copy all project files to nginx html directory
COPY . /usr/share/nginx/html

# Expose port 80 for HTTP traffic
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
