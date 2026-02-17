 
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
 
 
 