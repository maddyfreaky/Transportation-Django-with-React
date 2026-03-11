 
from django.db import models
from django.contrib.auth.models import User
 
 
class Profile(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="profile"
    )
 
    company = models.CharField(max_length=30)
    contact = models.CharField(max_length=15)
    address = models.TextField()
 
    def __str__(self):
        return self.user.username
 


 
class MasterOption(models.Model):
 
    TYPE_CHOICES = [
        ('port', 'Port'),
        ('airport', 'Airport'),
        ('cfs', 'CFS'),
        ('service', 'Service'),
        ('packing', 'Packing'),
        ('container', 'Container'),
        ('incoterms', 'Incoterms'),
    ]
 
    type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    value = models.CharField(max_length=100)
 
    # who created
    created_by = models.ForeignKey(User, on_delete=models.CASCADE)
 
    # when created
    created_at = models.DateTimeField(auto_now_add=True)
 
    def __str__(self):
        return self.value
 
 
 





class Enquiry(models.Model):

    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("review", "Review Pending"),
        ("accepted", "Accepted"),
        ("rejected", "Rejected"),
    ]

    enquiry_number = models.CharField(max_length=30, unique=True, null= True, blank= True)

    service = models.CharField(max_length=50)
    nature = models.CharField(max_length=50)
    transport = models.CharField(max_length=50)

    created_by = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="enquiries",
        null= True,
        blank= True

    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="pending",
        null= True,
        blank= True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    organization = models.CharField(max_length=255, blank=True, null=True)
    contact_name = models.CharField(max_length=255)
    job_title = models.CharField(max_length=255, blank=True, null=True)
    mobile = models.CharField(max_length=20)
    email = models.EmailField()
    whatsapp = models.CharField(max_length=20, blank=True, null=True)
    city = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return self.enquiry_number
 

class Routing(models.Model):
    enquiry = models.ForeignKey(Enquiry, related_name="routing", on_delete=models.CASCADE)
    loading = models.CharField(max_length=200)
    discharge = models.CharField(max_length=200)

class Cargo(models.Model):
    enquiry = models.ForeignKey(Enquiry, related_name="cargo", on_delete=models.CASCADE)

    commodity = models.CharField(max_length=200)
    cargo_type = models.CharField(max_length=100)
    packages = models.IntegerField()
    packing_type = models.CharField(max_length=100)

    no_of_container = models.IntegerField(null=True, blank=True)
    container_type = models.CharField(max_length=100, null=True, blank=True)

    gross = models.FloatField(null=True, blank=True)
    net = models.FloatField(null=True, blank=True)

    dimension_unit = models.CharField(max_length=20)
    length = models.FloatField()
    breadth = models.FloatField()
    height = models.FloatField()
    volume = models.FloatField()

    remarks = models.TextField(null=True, blank=True)



class ShippingInfo(models.Model):

    enquiry = models.OneToOneField(
        "Enquiry",
        on_delete=models.CASCADE,
        related_name="shipping_info"
    )

    place_of_receipt = models.CharField(max_length=255, null=True, blank=True)

    incoterms = models.CharField(max_length=50, null=True, blank=True)

    pickup_cfs = models.CharField(max_length=255, null=True, blank=True)

    consignee_category = models.CharField(max_length=100, null=True, blank=True)

    clearance_type = models.CharField(max_length=100, null=True, blank=True)

    airline_name = models.CharField(max_length=255, null=True, blank=True)

    liner_name = models.CharField(max_length=255, null=True, blank=True)

    pickup_location = models.CharField(max_length=255, null=True, blank=True)

    pickup_zip = models.CharField(max_length=50, null=True, blank=True)

    pickup_address = models.TextField(null=True, blank=True)

    pickup_contact = models.CharField(max_length=100, null=True, blank=True)

    delivery_location = models.CharField(max_length=255, null=True, blank=True)

    delivery_zip = models.CharField(max_length=50, null=True, blank=True)

    delivery_address = models.TextField(null=True, blank=True)

    delivery_contact = models.CharField(max_length=100, null=True, blank=True)

    def __str__(self):
        return f"Shipping Info - {self.enquiry.enquiry_number}"
    

class Quotation(models.Model):
    # quotation_id = models.CharField(max_length=20, unique=True, editable=False)
    # created_by = models.ForeignKey(User, on_delete=models.CASCADE)
    # created_at = models.DateTimeField(auto_now_add=True)
    # quotation=models.CharField(max_length=255)
    vendor_name = models.CharField(max_length=255)
    date = models.DateField()
    expiry_date = models.DateField()
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    rate = models.TextField(blank=True)
    item = models.TextField(blank=True)
    unit_of_measure=models.TextField(blank=True)
    import uuid

    # quotation_id = models.UUIDField(
    #     default=uuid.uuid4,
    #     editable=False,
    #     unique=True
    # )
    quotation_id = models.CharField(max_length=5, unique=True, editable=False)    
    created_at = models.DateTimeField(auto_now_add=True)
    created_by = models.CharField(max_length=100, default="Admin")
    def save(self, *args, **kwargs):

        if not self.quotation_id:
            last = Quotation.objects.order_by('-quotation_id').first()

            if last:
                new_id = int(last.quotation_id) + 1
            else:
                new_id = 10000   # Start from 10000

            if new_id > 99999:
                raise ValueError("Quotation ID limit reached (99999)")

            self.quotation_id = str(new_id)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.quotation_id
    
class ItemGroup(models.Model):
    group_name = models.CharField(max_length=200)
    hsn_sac = models.CharField(max_length=50, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.group_name

class Item(models.Model):
    item_code = models.CharField(max_length=100)
    item_name = models.CharField(max_length=200)

    item_group = models.ForeignKey(
        ItemGroup,
        on_delete=models.CASCADE,
        related_name="items"
    )

    hsn_sac = models.CharField(max_length=50, blank=True, null=True)

    default_uom = models.CharField(max_length=50)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.item_name
