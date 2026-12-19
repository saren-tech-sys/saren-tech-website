from rest_framework import generics, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import ContactInquiry, Project, Service
from .serializers import ContactInquirySerializer, ProjectSerializer, ServiceSerializer


@api_view(['GET'])
def health_check(request):
    """Simple endpoint to verify frontend-backend connectivity."""
    return Response({'status': 'ok', 'service': 'SAREN TECH API'}, status=status.HTTP_200_OK)


class ServiceListView(generics.ListAPIView):
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer


class ProjectListView(generics.ListAPIView):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer


class ContactInquiryCreateView(generics.CreateAPIView):
    queryset = ContactInquiry.objects.all()
    serializer_class = ContactInquirySerializer
    throttle_scope = 'inquiries'
