from datetime import datetime, date
from decimal import Decimal
from typing import Optional

from pydantic import BaseModel, EmailStr, Field


class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None


class UserCreate(UserBase):
    password: str = Field(min_length=6)


class UserRead(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class ResourceBase(BaseModel):
    name: str
    type: str
    department: str
    cost_per_month: Decimal


class ResourceCreate(ResourceBase):
    pass


class ResourceRead(ResourceBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class CostRecordBase(BaseModel):
    resource_id: int
    date: date
    cost: Decimal


class CostRecordCreate(CostRecordBase):
    pass


class CostRecordRead(CostRecordBase):
    id: int

    class Config:
        from_attributes = True


class AlertRead(BaseModel):
    id: int
    resource_id: int
    message: str
    created_at: datetime

    class Config:
        from_attributes = True

