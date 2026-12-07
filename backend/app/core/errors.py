"""
Domain-level errors and FastAPI exception handlers.

Keep domain code free of FastAPI imports where possible;
handlers translate domain errors into HTTP responses.
"""
from __future__ import annotations

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException


class AppError(Exception):
    """Base application error."""

    def __init__(self, message: str = "Application error", code: str = "app_error"):
        self.message = message
        self.code = code
        super().__init__(message)


class NotFoundError(AppError):
    def __init__(self, message: str = "Resource not found"):
        super().__init__(message=message, code="not_found")


class ConflictError(AppError):
    def __init__(self, message: str = "Conflict"):
        super().__init__(message=message, code="conflict")


class UnauthorizedError(AppError):
    def __init__(self, message: str = "Unauthorized"):
        super().__init__(message=message, code="unauthorized")


class ForbiddenError(AppError):
    def __init__(self, message: str = "Forbidden"):
        super().__init__(message=message, code="forbidden")


class ValidationAppError(AppError):
    def __init__(self, message: str = "Validation failed"):
        super().__init__(message=message, code="validation_error")


def _error_body(code: str, message: str, request_id: str | None = None) -> dict:
    body: dict = {"error": {"code": code, "message": message}}
    if request_id:
        body["request_id"] = request_id
    return body


def register_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(NotFoundError)
    async def not_found_handler(request: Request, exc: NotFoundError):
        rid = getattr(request.state, "request_id", None)
        return JSONResponse(status_code=404, content=_error_body(exc.code, exc.message, rid))

    @app.exception_handler(ConflictError)
    async def conflict_handler(request: Request, exc: ConflictError):
        rid = getattr(request.state, "request_id", None)
        return JSONResponse(status_code=409, content=_error_body(exc.code, exc.message, rid))

    @app.exception_handler(UnauthorizedError)
    async def unauthorized_handler(request: Request, exc: UnauthorizedError):
        rid = getattr(request.state, "request_id", None)
        return JSONResponse(
            status_code=401,
            content=_error_body(exc.code, exc.message, rid),
            headers={"WWW-Authenticate": "Bearer"},
        )

    @app.exception_handler(ForbiddenError)
    async def forbidden_handler(request: Request, exc: ForbiddenError):
        rid = getattr(request.state, "request_id", None)
        return JSONResponse(status_code=403, content=_error_body(exc.code, exc.message, rid))

    @app.exception_handler(ValidationAppError)
    async def validation_app_handler(request: Request, exc: ValidationAppError):
        rid = getattr(request.state, "request_id", None)
        return JSONResponse(status_code=422, content=_error_body(exc.code, exc.message, rid))

    @app.exception_handler(AppError)
    async def app_error_handler(request: Request, exc: AppError):
        rid = getattr(request.state, "request_id", None)
        return JSONResponse(status_code=400, content=_error_body(exc.code, exc.message, rid))

    @app.exception_handler(RequestValidationError)
    async def request_validation_handler(request: Request, exc: RequestValidationError):
        rid = getattr(request.state, "request_id", None)
        return JSONResponse(
            status_code=422,
            content={
                "error": {
                    "code": "request_validation_error",
                    "message": "Request validation failed",
                    "details": exc.errors(),
                },
                "request_id": rid,
            },
        )

    @app.exception_handler(StarletteHTTPException)
    async def http_exception_handler(request: Request, exc: StarletteHTTPException):
        rid = getattr(request.state, "request_id", None)
        detail = exc.detail if isinstance(exc.detail, str) else str(exc.detail)
        return JSONResponse(
            status_code=exc.status_code,
            content=_error_body("http_error", detail, rid),
        )
