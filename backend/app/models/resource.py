from datetime import datetime

from sqlalchemy import Column, DateTime, Enum, ForeignKey, Integer, Numeric, String
from sqlalchemy.orm import relationship

from app.database import Base


class ResourceType(str):
    SERVER = "server"
    LAPTOP = "laptop"
    SOFTWARE = "software"
    EQUIPMENT = "equipment"


class Resource(Base):
    __tablename__ = "resources"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    type = Column(
        Enum(
            ResourceType.SERVER,
            ResourceType.LAPTOP,
            ResourceType.SOFTWARE,
            ResourceType.EQUIPMENT,
            name="resource_type_enum",
        ),
        nullable=False,
    )
    department = Column(String(255), index=True, nullable=False)
    cost_per_month = Column(Numeric(12, 2), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)

    owner = relationship("User", back_populates="resources")
    cost_records = relationship("CostRecord", back_populates="resource", cascade="all, delete-orphan")
    alerts = relationship("Alert", back_populates="resource", cascade="all, delete-orphan")

