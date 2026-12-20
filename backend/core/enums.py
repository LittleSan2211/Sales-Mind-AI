from enum import Enum 

# --------------------------
# User Enums
# --------------------------
class UserRole(str, Enum):
    ADMIN = 'ADMIN'
    BUSINESS_USER = "BUSINESS_USER"
    MANAGER = "MANAGER"
    TEAM_MEMBER = "TEAM_MEMBER" 

class UserStatus(str, Enum):
    ACTIVE = "ACTIVE"
    INACTIVE = "INACTIVE"
    SUSPENDED = "SUSPENDED"

# --------------------------
# Team Enums
# --------------------------
class InviteStatus(str, Enum):
    PENDING = "PENDING"
    ACCEPTED = "ACCEPTED"
    EXPIRED = "EXPIRED"
    CANCELLED = "CANCELLED"

# --------------------------
# Datasets Enums
# --------------------------
class DatasetSourceType(str, Enum):
    CSV_UPLOAD = "CSV_UPLOAD"
    DIRECT_DB = "DIRECT_DB"
    GOOGLE_SHEETS = "GOOGLE_SHEETS"


class DatasetStatus(str, Enum):
    PENDING = "PENDING"
    PROCESSING = "PROCESSING"
    COMPLETED = "COMPLETED"
    FAILED = "FAILED"

# --------------------------
# ForeCast Enums
# --------------------------
class ForecastType(str, Enum):
    DAILY = "DAILY"
    WEEKLY = "WEEKLY"
    MONTHLY = "MONTHLY"
    INVENTORY = "INVENTORY"
    ANOMALY = "ANOMALY"


class ForecastModel(str, Enum):
    PROPHET = "PROPHET"
    ARIMA = "ARIMA"
    SARIMA = "SARIMA"
    XGBOOST = "XGBOOST"
    LSTM = "LSTM"
    LINEAR_REGRESSION = "LINEAR_REGRESSION"

# --------------------------
# Anomaly Enums
# --------------------------
class AnomalySeverity(str, Enum):
    LOW = "LOW"
    MEDIUM = "MEDIUM"
    HIGH = "HIGH"
    CRITICAL = "CRITICAL"

# --------------------------
# chat_message Enums
# --------------------------
class MessageSender(str, Enum):
    USER = "USER"
    ASSISTANT = "ASSISTANT"
    SYSTEM = "SYSTEM"

# --------------------------
# report Enums
# --------------------------
class ExportFormat(str, Enum):
    PDF = "PDF"
    CSV = "CSV"

# --------------------------
# async_job Enums
# --------------------------
class JobType(str, Enum):
    DATASET_PROCESSING = "DATASET_PROCESSING"
    FORECAST_GENERATION = "FORECAST_GENERATION"
    REPORT_EXPORT = "REPORT_EXPORT"
    EMBEDDING_GENERATION = "EMBEDDING_GENERATION"
    DB_SYNC = "DB_SYNC"


class JobStatus(str, Enum):
    PENDING = "PENDING"
    IN_PROGRESS = "IN_PROGRESS"
    SUCCESS = "SUCCESS"
    FAILED = "FAILED"