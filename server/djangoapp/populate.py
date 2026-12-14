from .models import CarMake, CarModel


def initiate():
    if CarMake.objects.exists():
        return

    nissan = CarMake.objects.create(
        name="NISSAN",
        description="Great cars. Japanese technology"
    )
    mercedes = CarMake.objects.create(
        name="Mercedes",
        description="Great cars. German technology"
    )
    audi = CarMake.objects.create(
        name="Audi",
        description="Great cars. German technology"
    )
    kia = CarMake.objects.create(
        name="Kia",
        description="Great cars. Korean technology"
    )
    toyota = CarMake.objects.create(
        name="Toyota",
        description="Great cars. Japanese technology"
    )

    cars = [
        ("Pathfinder", "SUV", nissan, 1),
        ("Qashqai", "SUV", nissan, 2),
        ("XTRAIL", "SUV", nissan, 3),
        ("A-Class", "SUV", mercedes, 4),
        ("C-Class", "SUV", mercedes, 5),
        ("E-Class", "SUV", mercedes, 6),
        ("A4", "SUV", audi, 7),
        ("A5", "SUV", audi, 8),
        ("A6", "SUV", audi, 9),
        ("Sorrento", "SUV", kia, 10),
        ("Carnival", "SUV", kia, 11),
        ("Cerato", "SEDAN", kia, 12),
        ("Corolla", "SEDAN", toyota, 13),
        ("Camry", "SEDAN", toyota, 14),
        ("Kluger", "SUV", toyota, 15),
    ]

    for name, car_type, make, dealer_id in cars:
        CarModel.objects.create(
            name=name,
            type=car_type,
            year=2023,
            car_make=make,
            dealer_id=dealer_id
        )