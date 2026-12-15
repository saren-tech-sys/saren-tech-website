from django.urls import path
from .views import (
    ContactInquiryCreateView,
    ProjectListView,
    ServiceListView,
    health_check,
)

urlpatterns = [
    path('health/', health_check, name='health-check'),
    path('services/', ServiceListView.as_view(), name='service-list'),
    path('projects/', ProjectListView.as_view(), name='project-list'),
    path('inquiries/', ContactInquiryCreateView.as_view(), name='inquiry-create'),
]
