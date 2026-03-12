from typing import List, Tuple

from sqlalchemy.orm import Session

from app.models.resource import Resource
from app.models.user import User
from app.schemas.common import ResourceCreate
from app.utils.pagination import apply_pagination


def create_resource(db: Session, owner: User, resource_in: ResourceCreate) -> Resource:
    resource = Resource(
        name=resource_in.name,
        type=resource_in.type,
        department=resource_in.department,
        cost_per_month=resource_in.cost_per_month,
        user_id=owner.id,
    )
    db.add(resource)
    db.commit()
    db.refresh(resource)
    return resource


def list_resources(
    db: Session,
    owner: User,
    page: int,
    page_size: int,
) -> Tuple[List[Resource], int]:
    query = db.query(Resource).filter(Resource.user_id == owner.id).order_by(Resource.created_at.desc())
    return apply_pagination(query, page, page_size)


def get_resource(db: Session, owner: User, resource_id: int) -> Resource | None:
    return db.query(Resource).filter(Resource.user_id == owner.id, Resource.id == resource_id).first()


def delete_resource(db: Session, owner: User, resource_id: int) -> bool:
    resource = get_resource(db, owner, resource_id)
    if not resource:
        return False
    db.delete(resource)
    db.commit()
    return True

