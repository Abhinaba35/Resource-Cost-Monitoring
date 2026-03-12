from datetime import date

from sqlalchemy import Column, Date, ForeignKey, Integer, Numeric, Index
from sqlalchemy.orm import relationship

from app.database import Base


class CostRecord(Base):
    __tablename__ = "cost_records"

    id = Column(Integer, primary_key=True, index=True)
    resource_id = Column(Integer, ForeignKey("resources.id", ondelete="CASCADE"), nullable=False, index=True)
    date = Column(Date, nullable=False, index=True)
    cost = Column(Numeric(12, 2), nullable=False)

    resource = relationship("Resource", back_populates="cost_records")


Index("idx_cost_records_resource_date", CostRecord.resource_id, CostRecord.date)

