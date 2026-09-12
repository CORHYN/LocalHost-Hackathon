from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.auth.router import router as auth_router
from src.config import settings
from src.dashboard.router import router as dashboard_router
from src.database import connect, disconnect
from src.messages.router import router as messages_router
from src.patients.router import router as patients_router
from src.submissions.router import router as submissions_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    connect()
    yield
    disconnect()


app = FastAPI(title="PhysioTrack API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(patients_router)
app.include_router(submissions_router)
app.include_router(messages_router)
app.include_router(dashboard_router)


@app.get("/health")
async def health():
    return {"status": "ok"}
