#!/bin/bash

# ARCANA PostgreSQL Setup Script
# This script creates a PostgreSQL database for ARCANA

echo "🔧 ARCANA PostgreSQL Setup"
echo "=========================="
echo ""

# Database configuration
DB_NAME="arcana_db"
DB_USER="arcana_user"
DB_PASSWORD="arcana_secure_2024"
DB_HOST="localhost"
DB_PORT="5432"

echo "This script will:"
echo "1. Create PostgreSQL database: $DB_NAME"
echo "2. Create PostgreSQL user: $DB_USER"
echo "3. Grant permissions"
echo "4. Update .env file"
echo ""

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed!"
    echo ""
    echo "Install PostgreSQL:"
    echo "  macOS: brew install postgresql"
    echo "  Ubuntu: sudo apt-get install postgresql postgresql-contrib"
    echo ""
    exit 1
fi

# Check if PostgreSQL is running
if ! pg_isready -q; then
    echo "❌ PostgreSQL is not running!"
    echo ""
    echo "Start PostgreSQL:"
    echo "  macOS: brew services start postgresql"
    echo "  Ubuntu: sudo service postgresql start"
    echo ""
    exit 1
fi

echo "✅ PostgreSQL is installed and running"
echo ""

# Create database and user
echo "Creating database and user..."
echo ""

# Run as postgres user
psql postgres <<EOF
-- Drop existing database and user if they exist
DROP DATABASE IF EXISTS $DB_NAME;
DROP USER IF EXISTS $DB_USER;

-- Create new user
CREATE USER $DB_USER WITH PASSWORD '$DB_PASSWORD';

-- Create database
CREATE DATABASE $DB_NAME OWNER $DB_USER;

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE $DB_NAME TO $DB_USER;

\q
EOF

if [ $? -eq 0 ]; then
    echo "✅ Database created successfully!"
    echo ""
    
    # Update .env file
    DATABASE_URL="postgresql://$DB_USER:$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME"
    
    if [ -f .env ]; then
        # Update existing .env
        if grep -q "DATABASE_URL" .env; then
            # Replace existing DATABASE_URL
            sed -i.bak "s|DATABASE_URL=.*|DATABASE_URL=$DATABASE_URL|" .env
            echo "✅ Updated .env file"
        else
            # Add DATABASE_URL
            echo "DATABASE_URL=$DATABASE_URL" >> .env
            echo "✅ Added DATABASE_URL to .env"
        fi
    else
        # Create new .env
        cp .env.example .env
        sed -i.bak "s|DATABASE_URL=.*|DATABASE_URL=$DATABASE_URL|" .env
        echo "✅ Created .env file"
    fi
    
    echo ""
    echo "📝 Database Configuration:"
    echo "  Database: $DB_NAME"
    echo "  User: $DB_USER"
    echo "  Password: $DB_PASSWORD"
    echo "  Host: $DB_HOST"
    echo "  Port: $DB_PORT"
    echo ""
    echo "Connection String:"
    echo "  $DATABASE_URL"
    echo ""
    echo "✅ Setup complete! You can now run:"
    echo "  python3 -m uvicorn backend.main:app --reload --port 8000"
else
    echo "❌ Failed to create database"
    exit 1
fi
