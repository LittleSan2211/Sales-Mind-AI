from sqlalchemy.orm import DeclarativeBase

class Base(DeclarativeBase):   # parent class for every class 
    pass                       # by which sqlalchemy consider class as table of database