from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .bus_data import get_live_buses

app = FastAPI()

# Allow React frontend to fetch data
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/buses")
def read_buses():
    data = get_live_buses()
    normal_count = sum(1 for b in data if b["status"]=="normal")
    ghost_count = sum(1 for b in data if b["status"]=="ghost")
    return {
        "buses": data,
        "counts": {"normal": normal_count, "ghost": ghost_count}
    }
