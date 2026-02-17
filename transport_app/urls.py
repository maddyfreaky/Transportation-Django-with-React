from django.urls import path
from .views import *

urlpatterns = [
    path("login/", LoginView.as_view()),
    path("refresh/", RefreshView.as_view()),
    path("logout/", LogoutView.as_view()),
    path("me/", MeView.as_view()),
    path("api/register/", RegisterAPI.as_view()),
    path('api/master-options/', MasterOptionAPIView.as_view()),
    path("api/master-options/list/", MasterOptionListAPIView.as_view()),
    path("api/master-options/bulk-upload/",MasterOptionBulkUploadAPIView.as_view(),
    ),
    path("api/master-options/list/",MasterOptionListAPIView.as_view(),name="master-options-list"
    ),
    path("api/master-options/bulk-delete/",MasterOptionBulkDeleteAPIView.as_view(),name="master-options-bulk-delete",
    ),
]

