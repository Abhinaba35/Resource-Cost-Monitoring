import os
from typing import Any, Dict

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.database import Base, engine
from app.routers import auth, resources, analytics, alerts, cost_records


def create_app() -> FastAPI:
    Base.metadata.create_all(bind=engine)

    app = FastAPI(
        title="Resource Cost Monitoring Platform",
        version="1.0.0",
        description="API for tracking and analyzing resource costs.",
    )

    origins_env = os.getenv("CORS_ORIGINS", "")
    if origins_env:
        origins = [o.strip() for o in origins_env.split(",") if o.strip()]
    else:
        origins = ["*"]

    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(request: Request, exc: RequestValidationError):
        return JSONResponse(
            status_code=422,
            content={
                "detail": exc.errors(),
                "body": exc.body,
            },
        )

    @app.get("/health", tags=["health"])
    async def health_check() -> Dict[str, Any]:
        return {"status": "ok"}

    app.include_router(auth.router)
    app.include_router(resources.router)
    app.include_router(cost_records.router)
    app.include_router(analytics.router)
    app.include_router(alerts.router)

    return app


app = create_app()

