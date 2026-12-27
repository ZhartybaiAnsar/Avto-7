from dataclasses import dataclass
from datetime import date, timedelta

from django.shortcuts import render
from django.utils.timezone import localdate


@dataclass(frozen=True)
class Car:
    id: str
    brand: str
    model: str
    year: int
    price: int
    city: str
    kind: str
    image: str
    gearbox: str = "Автомат"
    seats: int = 5

    @property
    def daily_rate(self):
        return f"{self.price:,}".replace(",", " ")


CITIES = ["Астана", "Көкшетау", "Қарағанды"]
CATEGORIES = ["Кроссовер", "Седан"]
CARS = [
    Car("ast-rav", "Toyota", "RAV4", 2024, 28000, "Астана", "Кроссовер", "rav"),
    Car("ast-kia", "Kia", "Sportage", 2023, 25000, "Астана", "Кроссовер", "kia"),
    Car("ast-cam", "Toyota", "Camry", 2024, 22000, "Астана", "Седан", "camry"),
    Car("kok-rav", "Toyota", "RAV4", 2023, 26000, "Көкшетау", "Кроссовер", "rav"),
    Car("kok-kia", "Kia", "Sportage", 2024, 25500, "Көкшетау", "Кроссовер", "kia"),
    Car("kok-cam", "Toyota", "Camry", 2023, 21000, "Көкшетау", "Седан", "camry"),
    Car("kar-rav", "Toyota", "RAV4", 2022, 24000, "Қарағанды", "Кроссовер", "rav"),
    Car("kar-kia", "Kia", "Sportage", 2022, 23500, "Қарағанды", "Кроссовер", "kia"),
    Car("kar-cam", "Toyota", "Camry", 2022, 20000, "Қарағанды", "Седан", "camry"),
]


def trip_dates(params):
    today = localdate()
    start = params.get("start", (today + timedelta(days=1)).isoformat())
    end = params.get("end", (today + timedelta(days=4)).isoformat())
    error = ""
    try:
        pickup, dropoff = date.fromisoformat(start), date.fromisoformat(end)
        if pickup < today:
            error = "Алу күні бүгіннен ерте болмауы керек."
        elif dropoff <= pickup:
            error = "Қайтару күнін алу күнінен кейін таңдаңыз."
    except ValueError:
        error = "Алу және қайтару күндерін толық көрсетіңіз."
    return {"today": today.isoformat(), "start": start, "end": end, "error": error}


def home(request):
    return render(request, "home.html", {
        **trip_dates({}), "city": CITIES[0], "cities": CITIES, "cars": CARS[:3],
    })


def fleet(request):
    params = request.GET
    trip = trip_dates(params)
    query = params.get("q", "").strip()
    city = params.get("city", "")
    category = params.get("category", "")
    cars = [
        car for car in CARS
        if (not city or car.city == city)
        and (not category or car.kind == category)
        and query.casefold() in f"{car.brand} {car.model}".casefold()
    ]
    return render(request, "fleet.html", {
        **trip, "cars": [] if trip["error"] else cars, "cities": CITIES,
        "city": city, "categories": CATEGORIES, "category": category, "query": query,
    })
