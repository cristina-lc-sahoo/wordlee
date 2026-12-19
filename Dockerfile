
# Use a lightweight Python base image
FROM python:3.11-slim

# Set the working directory inside the container
WORKDIR /app

# Copy application files into the container
COPY app/ ./app/
COPY web/ ./web/
COPY words/ ./words/

# Install FastAPI and the Uvicorn server
RUN pip install --no-cache-dir fastapi uvicorn

# Make the application available on port 8000
EXPOSE 8000

# Start the FastAPI application
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]

