# psycopg2-binary : it is a  postgresql driver 
# 3 parts : 
# 1. engine : establish connection between postgresql and fastapi 
# 2. session : it contain read, insert update, delete
# 3. Connection Pool : resue the previous connection instead of new connect everytime.

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from core.config import settings

DATABASE_URL = (
    f"postgresql+psycopg2://"
    f"{settings.POSTGRES_USER}:"
    f"{settings.POSTGRES_PASSWORD}@"
    f"{settings.POSTGRES_SERVER}:"
    f"{settings.POSTGRES_PORT}/"
    f"{settings.POSTGRES_DB}"
)

# preparation for cnnection database still database not connected
engine = create_engine(             
    DATABASE_URL,
    echo=settings.DATABASE_ECHO
)

# it create a new session 
SeesionLocal = sessionmaker(
    autocommit = False,
    autoflush=False,
    bind=engine                   # kis daatabase se baat karni hai 
)

db = SeesionLocal()