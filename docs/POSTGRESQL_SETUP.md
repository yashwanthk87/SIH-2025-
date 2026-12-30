Moving from SQLite to PostgreSQL

SQLite is perfectly fine for development. It's a single file, requires zero setup, and works out of the box. But when you need to handle multiple simultaneous users or deploy to production, PostgreSQL becomes the better choice.

The main issue with SQLite is concurrency. It uses file-level locking, which means only one write operation at a time. In practice, this limits you to about 10-20 concurrent users before things start to slow down. PostgreSQL handles thousands of concurrent connections without breaking a sweat.

This migration guide walks you through the switch. The good news is our codebase supports both databases already. You just change one line in your .env file and everything adapts automatically.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Installing PostgreSQL

On macOS, Homebrew makes this trivial:
```
brew install postgresql
brew services start postgresql
```

Homebrew installs PostgreSQL and starts it as a background service. It'll auto-start on system boot. Check if it's running:
```
pg_isready
```

If you see "accepting connections," you're good to go.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Automated Setup

We've included a script that handles everything. It creates the database, sets up a user with proper permissions, and updates your .env file automatically:

```
cd /Users/krishnapriyakoppolu/Desktop/AGENT
./scripts/setup_postgres.sh
```

The script creates a database called arcana_db and a user called arcana_user with a secure password. It grants all necessary privileges and writes the connection string to your .env file.

If you run this script, skip to the "Initializing Tables" section below. Everything else is done.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Manual Database Creation

If you prefer doing it manually or the script doesn't work for your setup, this is what happens under the hood.

Connect to PostgreSQL as the default user:
```
psql postgres
```

Create a dedicated user for the application:
```
CREATE USER arcana_user WITH PASSWORD 'your_secure_password';
```

Use a strong password. This is for local development, but treat it like production. Weak database passwords are how databases get compromised.

Create the database and assign ownership:
```
CREATE DATABASE arcana_db OWNER arcana_user;
```

Grant all privileges:
```
GRANT ALL PRIVILEGES ON DATABASE arcana_db TO arcana_user;
```

Exit PostgreSQL:
```
\q
```

Now update your .env file. Open it in any text editor and change the DATABASE_URL line:
```
DATABASE_URL=postgresql://arcana_user:your_secure_password@localhost:5432/arcana_db
```

Replace "your_secure_password" with whatever password you chose above.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Initializing Tables

SQLAlchemy creates the tables for you, but you need to trigger it. We have an init script that handles this:

```
python3 -m backend.init_db init
```

This reads your DATABASE_URL from .env, connects to PostgreSQL, and creates all the tables defined in database.py. You should see confirmation messages for each table created.

If you ever need to reset the database (deleting all data), run:
```
python3 -m backend.init_db reset
```

It'll ask for confirmation before wiping everything. This is destructive, so be careful.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Starting the Application

With PostgreSQL configured and tables created, start the server normally:
```
python3 -m uvicorn backend.main:app --reload --port 8000
```

The application detects you're using PostgreSQL from the DATABASE_URL and adjusts automatically. It removes SQLite-specific settings like check_same_thread and uses PostgreSQL's connection pooling.

Open your browser to http://127.0.0.1:8000 and everything should work identically to before. Your data is now in PostgreSQL instead of the SQLite file.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Switching Back to SQLite

Maybe you want to switch back for some reason. Just change DATABASE_URL in your .env:
```
DATABASE_URL=sqlite:///./data/comments.db
```

Restart the server. You're back on SQLite. The code doesn't care which database you use.

Your old SQLite data is still in data/comments.db. PostgreSQL data stays in PostgreSQL. They're completely separate. You can switch back and forth for testing without losing anything.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Migrating Existing Data

If you've accumulated data in SQLite and want to move it to PostgreSQL, you have options.

The simple approach is exporting to CSV:
```
python3 <<EOF
import sqlite3
import pandas as pd

conn = sqlite3.connect('data/comments.db')
df = pd.read_sql_query("SELECT * FROM comments", conn)
df.to_csv('comments_export.csv', index=False)
conn.close()
print(f"Exported {len(df)} comments")
EOF
```

Then import into PostgreSQL:
```
python3 <<EOF
import pandas as pd
from sqlalchemy import create_engine

df = pd.read_csv('comments_export.csv')
engine = create_engine('postgresql://arcana_user:password@localhost/arcana_db')
df.to_sql('comments', engine, if_exists='append', index=False)
print(f"Imported {len(df)} comments")
EOF
```

Replace "password" with your actual PostgreSQL password.

For most people, starting fresh with PostgreSQL is cleaner. Your old SQLite data remains in the file if you ever need to reference it.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Performance Optimization

PostgreSQL performs better when you add indexes on frequently queried columns. After migration, connect to your database:
```
psql -U arcana_user arcana_db
```

Create indexes:
```
CREATE INDEX idx_comments_clause ON comments(clause_id);
CREATE INDEX idx_comments_created ON comments(created_at);
CREATE INDEX idx_comments_intent ON comments(intent);
CREATE INDEX idx_comments_score ON comments(amendment_score);
```

Tell PostgreSQL to analyze the table for query planning:
```
ANALYZE comments;
```

Exit:
```
\q
```

These indexes dramatically speed up the stats endpoint and any queries filtering by clause, date, or score.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Useful PostgreSQL Commands

Connect to your database:
```
psql -U arcana_user arcana_db
```

List all tables:
```
\dt
```

Describe the comments table:
```
\d comments
```

See how much data you have:
```
SELECT clause_id, COUNT(*) FROM comments GROUP BY clause_id;
```

Check database size:
```
SELECT pg_size_pretty(pg_database_size('arcana_db'));
```

View active connections:
```
SELECT * FROM pg_stat_activity WHERE datname = 'arcana_db';
```

All of these commands run inside the psql terminal. Press \q to exit back to your shell.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Backing Up Your Database

PostgreSQL includes pg_dump for backups:
```
pg_dump -U arcana_user arcana_db > backup.sql
```

This creates a SQL file with complete instructions to recreate your database. Store this somewhere safe.

Restore from backup:
```
psql -U arcana_user arcana_db < backup.sql
```

For production, automate daily backups with a cron job:
```
0 2 * * * pg_dump -U arcana_user arcana_db > /backups/arcana_$(date +\%Y\%m\%d).sql
```

This backs up at 2 AM daily, with the date in the filename.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Troubleshooting Connection Issues

If you get "connection refused," PostgreSQL isn't running:
```
brew services restart postgresql  # macOS
```

If you get "authentication failed," your password is wrong. Reset it:
```
psql postgres
ALTER USER arcana_user WITH PASSWORD 'new_password';
\q
```

Update .env with the new password.

If you get "database does not exist," you skipped database creation:
```
psql postgres -c "CREATE DATABASE arcana_db OWNER arcana_user;"
```

If tables don't exist, you forgot initialization:
```
python3 -m backend.init_db init
```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Production Deployment Considerations

For production, never use localhost in your DATABASE_URL. Point to your actual database server:
```
DATABASE_URL=postgresql://user:pass@db-server.example.com:5432/arcana_db
```

Enable SSL connections when connecting over the internet:
```
DATABASE_URL=postgresql://user:pass@host:5432/db?sslmode=require
```

Configure connection pooling for high traffic:
```
DATABASE_URL=postgresql://user:pass@host:5432/db?pool_size=20&max_overflow=0
```

Set LOG_LEVEL to WARNING in production to reduce noise:
```
LOG_LEVEL=WARNING
```

Use environment variables instead of .env files on production servers. Most platforms have secrets management built in.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

What You've Accomplished

You've migrated from SQLite to PostgreSQL without changing a single line of application code. The database layer abstracts everything through SQLAlchemy.

Your application now handles concurrent users properly. You can scale horizontally by adding more application servers pointing to the same PostgreSQL instance. Database backups are straightforward with standard PostgreSQL tools.

The entire migration is reversible. Change DATABASE_URL back to SQLite and you're running on a file-based database again. This flexibility makes development and testing much easier.

PostgreSQL is production-ready, ACID-compliant, and battle-tested in some of the world's largest systems. Your policy analysis agent now has the database infrastructure to match its capabilities.
