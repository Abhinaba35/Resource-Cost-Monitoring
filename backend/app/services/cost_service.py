from datetime import date
from decimal import Decimal
from typing import List, Tuple

from sqlalchemy import extract, func
from sqlalchemy.orm import Session

from app.models.alert import Alert
from app.models.cost_record import CostRecord
from app.models.resource import Resource
from app.models.user import User
from app.schemas.common import CostRecordCreate
from app.utils.pagination import apply_pagination


def create_cost_record(db: Session, owner: User, cost_in: CostRecordCreate) -> CostRecord:
    resource = (
        db.query(Resource)
        .filter(Resource.id == cost_in.resource_id, Resource.user_id == owner.id)
        .first()
    )
    if not resource:
        raise ValueError("Resource not found or does not belong to the user.")

    record = CostRecord(
        resource_id=resource.id,
        date=cost_in.date,
        cost=cost_in.cost,
    )
    db.add(record)
    db.flush()

    _maybe_create_alert_for_spike(db, resource.id, cost_in.date, cost_in.cost)

    db.commit()
    db.refresh(record)
    return record


def _maybe_create_alert_for_spike(db: Session, resource_id: int, new_date: date, new_cost: Decimal) -> None:
    prev_month = new_date.month - 1 or 12
    prev_year = new_date.year if new_date.month > 1 else new_date.year - 1

    prev_record = (
        db.query(CostRecord)
        .filter(
            CostRecord.resource_id == resource_id,
            extract("year", CostRecord.date) == prev_year,
            extract("month", CostRecord.date) == prev_month,
        )
        .order_by(CostRecord.date.desc())
        .first()
    )
    if not prev_record:
        return

    if prev_record.cost and new_cost > prev_record.cost * Decimal("1.2"):
        message = (
            f"Cost spike detected: {new_cost} is more than 20% higher than "
            f"previous month ({prev_record.cost})."
        )
        alert = Alert(resource_id=resource_id, message=message)
        db.add(alert)


def list_cost_records(
    db: Session,
    owner: User,
    page: int,
    page_size: int,
) -> Tuple[List[CostRecord], int]:
    query = (
        db.query(CostRecord)
        .join(Resource, Resource.id == CostRecord.resource_id)
        .filter(Resource.user_id == owner.id)
        .order_by(CostRecord.date.desc())
    )
    return apply_pagination(query, page, page_size)


def get_monthly_costs(db: Session, owner: User):
    rows = (
        db.query(
            func.date_trunc("month", CostRecord.date).label("month"),
            func.sum(CostRecord.cost).label("total_cost"),
        )
        .join(Resource, Resource.id == CostRecord.resource_id)
        .filter(Resource.user_id == owner.id)
        .group_by(func.date_trunc("month", CostRecord.date))
        .order_by(func.date_trunc("month", CostRecord.date))
        .all()
    )
    return {row.month.strftime("%Y-%m"): float(row.total_cost) for row in rows}

