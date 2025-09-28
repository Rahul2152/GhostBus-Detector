from random import uniform, choice

# Generate 100 buses with initial positions
buses = [
    {
        "id": i,
        "lat": 28.6139 + uniform(-0.05, 0.05),
        "lng": 77.2090 + uniform(-0.05, 0.05),
        "status": choice(["normal", "ghost"])
    }
    for i in range(1, 101)
]

def get_live_buses():
    """
    Simulate live bus movements and status changes.
    Each call slightly moves the buses and randomly updates their status.
    """
    for bus in buses:
        bus["lat"] += uniform(-0.001, 0.001)  # small random movement
        bus["lng"] += uniform(-0.001, 0.001)
        bus["status"] = choice(["normal", "ghost"])
    return buses

def get_bus_counts():
    """
    Return counts of normal, ghost, and total buses.
    """
    normal = sum(1 for bus in buses if bus["status"] == "normal")
    ghost = sum(1 for bus in buses if bus["status"] == "ghost")
    return {"normal": normal, "ghost": ghost, "total": len(buses)}
