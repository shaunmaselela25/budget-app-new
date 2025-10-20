# Use official Python image
FROM python:3.10-slim

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Set work directory
WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the entire project
COPY . .

# Expose port for container (optional but informative)
EXPOSE 8000

# Run Django app using Gunicorn
CMD ["gunicorn", "budget_app.wsgi:application", "--bind", "0.0.0.0:8000"]
