
from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth.models import User, Group
from .models import Profile
 
 
@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
 
        # ✅ create profile automatically
        Profile.objects.create(user=instance)
 
        # ✅ auto assign Customer group
        group, _ = Group.objects.get_or_create(name="Customer")
        instance.groups.add(group)
 
 