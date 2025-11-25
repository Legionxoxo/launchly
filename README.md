# Launchly

## Setup

### Prerequisites
- Node.js
- PostgreSQL

### Backend Setup
1. Navigate to `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file with your database URL:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/saas_launch_db
   PORT=3000
   ```
4. Run the schema script to create tables (you can use a tool like pgAdmin or psql):
   ```bash
   psql $DATABASE_URL -f schema.sql
   ```
5. Import sample data:
   ```bash
   node import.js sample_data.csv
   ```
6. Start the server:
   ```bash
   node index.js
   ```

### Frontend Setup
1. Navigate to `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Usage
- Visit `http://localhost:5173` to view the app.
- The frontend will try to fetch data from `http://localhost:3000/api/projects`.
- If the backend is not running or DB is empty, it will show mock data.
