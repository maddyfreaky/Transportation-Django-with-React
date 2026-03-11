from datetime import datetime
from .models import Enquiry


def generate_enquiry_number():

    today = datetime.today()

    year = today.year
    month = today.month

    if month >= 4:
        start_year = year
        end_year = year + 1
    else:
        start_year = year - 1
        end_year = year

    fy = f"{str(start_year)[-2:]}{str(end_year)[-2:]}"

    last_enquiry = Enquiry.objects.filter(
        enquiry_number__contains=f"ENQ-{fy}"
    ).order_by("-id").first()

    if last_enquiry:
        last_number = int(last_enquiry.enquiry_number.split("-")[-1])
        new_number = last_number + 1
    else:
        new_number = 1

    return f"ENQ-{fy}-{str(new_number).zfill(5)}"