# SalesMind AI — Database Setup

## 1. Team Member Setup

Every team member should set up the project locally.

### Clone Repository

```bash
git clone <repository-url>
cd <project-folder>
```

### Create Virtual Environment

Windows:

```bash
python -m venv .venv
```

Activate:

```bash
.venv\Scripts\activate
```

Linux/macOS:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### PostgreSQL Setup

Every team member should have PostgreSQL installed locally.

Create the database:

```text
salesmind_db
```

Default local PostgreSQL configuration:

```text
POSTGRES_USER=postgres
POSTGRES_SERVER=localhost
POSTGRES_PORT=5432
POSTGRES_DB=salesmind_db
```

The PostgreSQL password can be different for every team member.

---

## 2. Environment Variables

Create a `.env` file inside the backend directory.

```env
PROJECT_NAME="SalesMind AI"
API_V1_STR="/api/v1"

# PostgreSQL Connection
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_local_password
POSTGRES_SERVER=localhost
POSTGRES_PORT=5432
POSTGRES_DB=salesmind_db

# Security Settings
SECRET_KEY="your-super-secret-key-change-in-production"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Important

Every team member should create their own `.env` file.

Do NOT commit `.env` to GitHub.

Add this to `.gitignore`:

```gitignore
.env
```

---

# 3. PostgreSQL + FastAPI Connection Flow

The basic connection architecture is:

```text
.env
  ↓
Application Settings
  ↓
SQLAlchemy Database URL
  ↓
SQLAlchemy Engine
  ↓
psycopg2
  ↓
PostgreSQL
  ↓
salesmind_db
```

The PostgreSQL connection URL follows this format:

```text
postgresql+psycopg2://USER:PASSWORD@HOST:PORT/DATABASE
```

Example:

```text
postgresql+psycopg2://postgres:1234@localhost:5432/salesmind_db
```

The actual password should come from `.env` and should NOT be hard-coded.

---

# 4. SQLAlchemy Engine

The SQLAlchemy Engine is responsible for communicating with PostgreSQL.

Conceptually:

```python
engine = create_engine(
    DATABASE_URL
)
```

The Engine also manages database connections and connection pooling.

---

# 5. SQLAlchemy Session

A Session is used to perform database operations.

Conceptually:

```python
SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False,
)
```

A session can then be created:

```python
db = SessionLocal()
```

The session is used for:

```text
SELECT
INSERT
UPDATE
DELETE
```

---

# 6. SQLAlchemy Base

All database models inherit from a common SQLAlchemy Base.

Example:

```python
class Base(DeclarativeBase):
    pass
```

A database model then looks like:

```python
class User(Base):
    __tablename__ = "users"
```

Because `User` inherits from `Base`, SQLAlchemy knows that it represents a database table.

The same approach is used for all SalesMind AI models.

---

# 7. Database Models

Each PostgreSQL table has a corresponding SQLAlchemy model.

Current model structure:

```text
models/
│
├── __init__.py
├── user.py
├── team.py
├── db_connection.py
├── dataset.py
├── sales_record.py
├── forecast.py
├── anomaly.py
├── chat_session.py
├── chat_message.py
├── report.py
└── async_job.py
```

All models inherit from:

```python
Base
```

Example:

```python
class User(Base):
    __tablename__ = "users"
```

---

# 8. SQLAlchemy Type Mapping

SQLAlchemy maps Python types to PostgreSQL types.

```text
Python Type          PostgreSQL Type
------------------------------------
str                  VARCHAR / TEXT
int                  INTEGER
Decimal              NUMERIC
datetime             TIMESTAMP
dict                 JSONB
uuid.UUID            UUID
```

Example:

```python
name: Mapped[str] = mapped_column(
    String(255),
    nullable=False
)
```

---

# 9. UUID Primary Keys

Most SalesMind AI tables use UUID primary keys.

Example:

```python
id: Mapped[uuid.UUID] = mapped_column(
    UUID(as_uuid=True),
    primary_key=True,
    default=uuid.uuid4,
)
```

Python generates a UUID automatically.

---

# 10. Foreign Keys

Tables are connected using Foreign Keys.

Example:

```python
user_id: Mapped[uuid.UUID] = mapped_column(
    UUID(as_uuid=True),
    ForeignKey("users.id", ondelete="CASCADE"),
    nullable=False,
)
```

This creates the relationship:

```text
user_id
   ↓
users.id
```

We use:

```text
CASCADE
SET NULL
```

depending on the relationship.

For example:

```text
team_members.owner_id → users.id
datasets.user_id → users.id
datasets.db_connection_id → db_connections.id
forecasts.dataset_id → datasets.id
```

---

# 11. Enums

Enums are used when a column should only contain a fixed set of values.

Example:

```python
class UserRole(str, Enum):
    ADMIN = "ADMIN"
    BUSINESS_USER = "BUSINESS_USER"
    TEAM_MEMBER = "TEAM_MEMBER"
```

SQLAlchemy maps these Python Enums to PostgreSQL ENUM types.

Example:

```python
role: Mapped[UserRole] = mapped_column(
    SQLEnum(UserRole),
    default=UserRole.BUSINESS_USER,
    nullable=False,
)
```

Enums used in the SalesMind AI database:

```text
UserRole
UserStatus
DatasetSourceType
DatasetStatus
ForecastType
ForecastModel
MessageSender
ExportFormat
JobType
JobStatus
AnomalySeverity
InviteStatus
```

---

# 12. JSONB

PostgreSQL JSONB is used when the stored data has a flexible structure.

Examples:

```text
datasets.schema_metadata
sales_records.additional_meta
forecasts.prediction_output
```

Example:

```python
schema_metadata: Mapped[dict | None] = mapped_column(
    JSONB,
    nullable=True,
)
```

---

# 13. Alembic Setup

Alembic is used for database schema migrations.

The overall flow is:

```text
SQLAlchemy Model
       ↓
Alembic Migration
       ↓
PostgreSQL
```

Initialize Alembic from the backend directory:

```bash
alembic init alembic
```

This creates:

```text
alembic/
├── versions/
├── env.py
├── script.py.mako
└── README
```

---

# 14. Alembic Database Configuration

Alembic needs the PostgreSQL connection URL.

The URL is created using application settings.

Conceptually:

```python
config.set_main_option(
    "sqlalchemy.url",
    DATABASE_URL,
)
```

The flow is:

```text
.env
 ↓
Settings
 ↓
DATABASE_URL
 ↓
Alembic
 ↓
PostgreSQL
```

---

# 15. Alembic + SQLAlchemy Migration Flow

Whenever a new model/table is created:

### Step 1 — Create the SQLAlchemy model

Example:

```python
class User(Base):
    __tablename__ = "users"
```

### Step 2 — Import the model

Models are imported through:

```text
models/__init__.py
```

Example:

```python
from .user import User
```

This makes the model available through:

```text
Base.metadata
```

which Alembic uses during autogeneration.

### Step 3 — Generate migration

```bash
alembic revision --autogenerate -m "create users table"
```

### Step 4 — Inspect generated migration

Always inspect the generated migration before applying it.

### Step 5 — Apply migration

```bash
alembic upgrade head
```

---

# 16. Useful Alembic Commands

Check current migration:

```bash
alembic current
```

Show migration history:

```bash
alembic history
```

Generate migration:

```bash
alembic revision --autogenerate -m "migration message"
```

Apply latest migration:

```bash
alembic upgrade head
```

Rollback one migration:

```bash
alembic downgrade -1
```

---

# 17. PostgreSQL ENUM + Alembic Issue

PostgreSQL ENUMs are database-level named types.

For example:

```text
userrole
```

is a PostgreSQL ENUM type.

The `users` table migration creates the `userrole` type.

Later, another table such as `team_members` may use the same enum.

If Alembic tries to create the same PostgreSQL ENUM again, PostgreSQL can return:

```text
DuplicateObject:
type "userrole" already exists
```

For an already-existing PostgreSQL ENUM, use:

```python
create_type=False
```

Example:

```python
postgresql.ENUM(
    "ADMIN",
    "BUSINESS_USER",
    "TEAM_MEMBER",
    name="userrole",
    create_type=False,
)
```

This tells SQLAlchemy:

```text
The PostgreSQL ENUM already exists.
Do not create it again.
Use the existing type.
```

---

# 18. Final Database Tables

The final SalesMind AI database contains 12 tables:

```text
1.  users
2.  team_members
3.  team_invites
4.  db_connections
5.  datasets
6.  sales_records
7.  forecasts
8.  anomalies
9.  chat_sessions
10. chat_messages
11. reports
12. async_jobs
```

---

# 19. How SQLAlchemy Accesses the Tables

Tables are accessed through SQLAlchemy models and database sessions.

SalesMind AI uses the modern SQLAlchemy 2.x approach.

Example:

```python
from sqlalchemy import select

stmt = select(User).where(
    User.email == email
)

result = db.execute(stmt)

user = result.scalar_one_or_none()
```

Insert example:

```python
user = User(
    name="Rahul",
    email="rahul@example.com",
    password_hash="hashed_password",
)

db.add(user)
db.commit()
db.refresh(user)
```

The application flow is:

```text
FastAPI
   ↓
Database Session
   ↓
SQLAlchemy Model / Query
   ↓
PostgreSQL
```

---

# 20. Database Schema vs Actual Data

Creating the tables does NOT mean the tables already contain business data.

At the moment, we have created the database schema:

```text
Database
   ↓
Tables
   ↓
Columns
   ↓
Constraints
   ↓
Relationships
```

Actual records will be created later through FastAPI/application logic.

For example, when a user registers:

```text
POST /auth/register
        ↓
FastAPI
        ↓
User SQLAlchemy Model
        ↓
db.add()
        ↓
db.commit()
        ↓
users table
```

---

# 21. External Customer Database

SalesMind AI will also support connecting to a customer's own database.

Example:

```text
Host: db.customer.com
Port: 5432
Database: sales
Username: analytics_user
Password: ********
```

The connection configuration is stored in:

```text
db_connections
```

The password should NOT be stored as plaintext.

The table contains:

```text
encrypted_password
```

for encrypted credentials.

---

# 22. Important External Database Connection Problem

A customer may have PostgreSQL running locally:

```text
Customer Computer

localhost:5432
      ↓
Customer PostgreSQL
```

But the SalesMind production server runs somewhere else:

```text
Internet

SalesMind Server
      ↓
FastAPI
```

The important concept is:

```text
localhost on customer's computer
        ≠
localhost on SalesMind server
```

If a customer enters:

```text
host = localhost
port = 5432
```

SalesMind's production server will try to connect to **its own localhost**, not the customer's computer.

Therefore:

```text
Credentials alone
        ≠
Network connectivity
```

The SalesMind server must be able to reach the customer's database over the network.

---

# 23. Possible Solutions for External Databases

Possible future architectures:

```text
1. Publicly reachable database
2. Cloud-hosted customer database
3. VPN / private network
4. SSH tunnel
5. SalesMind local agent
```

A possible local-agent architecture:

```text
Customer Machine
┌────────────────────────────┐
│ PostgreSQL localhost       │
│            ↑               │
│ SalesMind Agent            │
└────────────┬───────────────┘
             │ HTTPS
             ▼
       SalesMind Server
             │
             ▼
           FastAPI
```

The local agent can access the customer's local PostgreSQL because it runs on the customer's machine.

The agent then communicates with the SalesMind server using an outbound HTTPS connection.

This architecture will be designed when external database integration is implemented.

---

# 24. Security Rules

Never commit the following to Git:

```text
.env
PostgreSQL passwords
SECRET_KEY
Customer database credentials
```

Customer database passwords should never be stored as plaintext.

Use encrypted credentials for:

```text
db_connections.encrypted_password
```

Also remember:

```text
Credentials
     ≠
Network Connectivity
```

The SalesMind server must first be able to reach:

```text
host:port
```

before PostgreSQL authentication can happen.

---

# 25. Current Database Milestone

Completed:

```text
✅ PostgreSQL setup
✅ SQLAlchemy Engine
✅ SQLAlchemy Session
✅ SQLAlchemy Base
✅ SQLAlchemy Models
✅ PostgreSQL ENUMs
✅ Foreign Keys
✅ JSONB fields
✅ Alembic setup
✅ Alembic migrations
✅ 12 database tables
```

Current architecture:

```text
FastAPI
   ↓
Database Dependency
   ↓
SQLAlchemy Session
   ↓
SQLAlchemy Models / Queries
   ↓
PostgreSQL
```

Database schema changes should be performed through Alembic migrations rather than manually modifying production tables.