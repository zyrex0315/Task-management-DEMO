# CRUD Backend - WAMP Database Setup

This guide will help you set up and connect your CRUD application to a MySQL database using WAMP server.

## Prerequisites

1. **WAMP Server** installed and running
2. **Node.js** installed
3. **npm** package manager

## Step 1: Start WAMP Server

1. Open WAMP server
2. Wait for the WAMP icon to turn green (indicating all services are running)
3. Verify MySQL is running by checking the WAMP system tray icon

## Step 2: Install Dependencies

```bash
cd backend
npm install
```

## Step 3: Set Up Database

### Option A: Automatic Setup (Recommended)
```bash
node setup-database.js
```

### Option B: Manual Setup via phpMyAdmin
1. Open your browser and go to `http://localhost/phpmyadmin`
2. Click on "New" to create a new database
3. Name it `crud_db`
4. Click "Create"
5. Select the `crud_db` database
6. Go to the "SQL" tab
7. Copy and paste the contents of `database/setup.sql`
8. Click "Go" to execute the SQL

## Step 4: Verify Database Connection

Start the backend server:
```bash
npm start
```

You should see:
```
✅ Database connected successfully!
Server running on port 5000
```

## Database Schema

### Tables Created:
- **users**: User accounts and authentication
- **profiles**: User profile information
- **tasks**: Task management data

### Sample Data:
- 3 sample users (admin, john_doe, jane_smith)
- 5 sample tasks with different statuses and priorities

## Configuration

The database configuration is in `config/database.js`:

```javascript
{
  host: 'localhost',
  user: 'root',
  password: '', // Default WAMP MySQL password
  database: 'crud_db',
  port: 3306
}
```

## Troubleshooting

### Common Issues:

1. **"Database connection failed"**
   - Make sure WAMP server is running
   - Check if MySQL service is started
   - Verify port 3306 is not blocked

2. **"Access denied for user 'root'"**
   - Default WAMP MySQL root user has no password
   - If you set a password, update it in `config/database.js`

3. **"Database 'crud_db' doesn't exist"**
   - Run the setup script: `node setup-database.js`
   - Or create the database manually in phpMyAdmin

4. **"Can't connect to MySQL server"**
   - Check if WAMP icon is green
   - Restart WAMP server
   - Check Windows services for MySQL

### Useful Commands:

```bash
# Test database connection
node -e "require('./config/database').testConnection()"

# Reset database (WARNING: This will delete all data)
node setup-database.js

# Check MySQL status in WAMP
# Right-click WAMP icon → MySQL → Service → Start/Stop
```

## API Endpoints

Once connected, your API will be available at:
- `http://localhost:5000/tasks` - Task CRUD operations
- `http://localhost:5000/users` - User management
- `http://localhost:5000/profiles` - Profile management

## Next Steps

1. Test the API endpoints using Postman or curl
2. Connect your frontend to the backend
3. Implement authentication and authorization
4. Add more features as needed

## Support

If you encounter issues:
1. Check the console output for error messages
2. Verify WAMP server status
3. Test database connection manually
4. Check Windows firewall settings 