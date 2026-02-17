 
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.contrib.auth.models import User
from .models import Profile
 
 
# Inline profile inside user page
class ProfileInline(admin.StackedInline):
    model = Profile
    can_delete = False
    verbose_name_plural = "Profile"
 
 
class CustomUserAdmin(UserAdmin):
    inlines = (ProfileInline,)
 
 
# unregister default
admin.site.unregister(User)
 
# register new
admin.site.register(User, CustomUserAdmin)
admin.site.register(Profile)
 
 