# Frontend Environment Setup

## Create .env file

Create a `.env` file in the frontend directory with the following content:

```env
# Backend API Configuration
VITE_API_BASE_URL=http://localhost:8000/api/v1

# Development Configuration
VITE_APP_NAME=InternMatch
VITE_APP_VERSION=1.0.0
```

## Instructions

1. Navigate to the frontend directory:
   ```bash
   cd /Users/kirankumar/Documents/Ai360/frontend
   ```

2. Create the .env file:
   ```bash
   touch .env
   ```

3. Add the content above to the .env file

4. Restart your frontend development server if it's running

## Environment Variables Explained

- `VITE_API_BASE_URL`: The base URL for your backend API
- `VITE_APP_NAME`: Application name
- `VITE_APP_VERSION`: Application version

Note: In Vite, environment variables must be prefixed with `VITE_` to be accessible in the frontend code.
