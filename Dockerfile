FROM python:3.11-slim

WORKDIR /app

# Set environment variables to prevent python from buffering stdout/stderr
ENV PYTHONUNBUFFERED=1

# Install system dependencies
# libgl1-mesa-glx may be required for opencv which is often a dependency of image processing libs
RUN apt-get update && apt-get install -y \
    libgl1 \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

# Copy the application code
COPY app ./app
COPY static ./static

# Create a directory for u2net models to avoid permission issues if running as non-root later
# and to persist models if a volume is mounted
RUN mkdir -p /root/.u2net

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
