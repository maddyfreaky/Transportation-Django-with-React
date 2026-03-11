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
    path("api/enquiry/create/", EnquiryCreateView.as_view(), name="enquiry-create"),
    path("api/enquiry/my-enquiries/", UserEnquiryListView.as_view()),
    path("api/enquiry/all/", AllEnquiryListView.as_view()),
    path("api/enquiry/<int:pk>/", EnquiryDetailView.as_view()),
    path('api/quotations/', QuotationListCreateAPIView.as_view(), name='quotation-list-create'),
    path('api/quotations/<int:pk>/', QuotationDetailAPIView.as_view(), name='quotation-detail'),
    path("api/quotations/next-id/", NextQuotationIdAPIView.as_view(), name='Next-Quotation'),
    path('api/item-groups/', ItemGroupListCreateAPIView.as_view(), name='itemgroup-list-create'),
    path('api/item-groups/<int:pk>/', ItemGroupDetailAPIView.as_view(), name='itemgroup-detail'),

    # Item APIs
    path('api/items/', ItemListCreateAPIView.as_view(), name='item-list-create'),
    path('api/items/<int:pk>/', ItemDetailAPIView.as_view(), name='item-detail'),
    
]

