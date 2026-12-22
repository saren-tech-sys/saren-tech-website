from django.contrib.auth import authenticate
from rest_framework import generics, permissions, status
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response
from .authentication import SignedBearerAuthentication, generate_owner_token
from .models import (
    ClientReview,
    ContactInquiry,
    FAQItem,
    Project,
    Service,
    SiteSettings,
    TeamMember,
)
from .serializers import (
    ClientReviewSerializer,
    ContactInquirySerializer,
    FAQItemSerializer,
    ProjectSerializer,
    ServiceSerializer,
    SiteSettingsSerializer,
    TeamMemberSerializer,
)


class IsOwnerStaff(permissions.BasePermission):
    """Allow access only to authenticated staff/admin users."""

    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)


@api_view(['GET'])
def health_check(request):
    """Simple endpoint to verify frontend-backend connectivity."""
    return Response({'status': 'ok', 'service': 'SAREN TECH API'}, status=status.HTTP_200_OK)


@api_view(['POST'])
def owner_login(request):
    """Authenticate an owner/staff user and return a signed Bearer token."""
    username = (request.data.get('username') or '').strip()
    password = request.data.get('password') or ''

    if not username or not password:
        return Response(
            {'detail': 'Username and password are required.'},
            status=status.HTTP_400_BAD_REQUEST,
        )

    user = authenticate(request, username=username, password=password)
    if not user or not user.is_staff:
        return Response(
            {'detail': 'Invalid owner credentials.'},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    token = generate_owner_token(user)
    return Response(
        {
            'access': token,
            'user': {
                'id': user.pk,
                'username': user.username,
                'email': user.email,
                'is_staff': user.is_staff,
            },
        },
        status=status.HTTP_200_OK,
    )


@api_view(['GET'])
@authentication_classes([SignedBearerAuthentication])
@permission_classes([IsOwnerStaff])
def owner_me(request):
    user = request.user
    return Response(
        {
            'id': user.pk,
            'username': user.username,
            'email': user.email,
            'is_staff': user.is_staff,
        },
        status=status.HTTP_200_OK,
    )


@api_view(['GET'])
@authentication_classes([SignedBearerAuthentication])
@permission_classes([IsOwnerStaff])
def owner_overview(request):
    return Response(
        {
            'total_inquiries': ContactInquiry.objects.count(),
            'unresolved_inquiries': ContactInquiry.objects.filter(is_resolved=False).count(),
            'total_projects': Project.objects.count(),
            'featured_projects': Project.objects.filter(featured=True).count(),
            'active_services': Service.objects.filter(is_active=True).count(),
            'total_services': Service.objects.count(),
            'published_reviews': ClientReview.objects.filter(is_published=True).count(),
            'total_reviews': ClientReview.objects.count(),
            'active_team': TeamMember.objects.filter(is_active=True).count(),
            'total_faqs': FAQItem.objects.filter(is_active=True).count(),
        },
        status=status.HTTP_200_OK,
    )


# Public Read Endpoints
class ServiceListView(generics.ListAPIView):
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer


class ProjectListView(generics.ListAPIView):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer


class ClientReviewListView(generics.ListAPIView):
    queryset = ClientReview.objects.filter(is_published=True)
    serializer_class = ClientReviewSerializer


class TeamMemberListView(generics.ListAPIView):
    queryset = TeamMember.objects.filter(is_active=True)
    serializer_class = TeamMemberSerializer


class FAQListView(generics.ListAPIView):
    queryset = FAQItem.objects.filter(is_active=True)
    serializer_class = FAQItemSerializer


@api_view(['GET'])
def public_site_settings(request):
    settings_obj, _ = SiteSettings.objects.get_or_create(pk=1)
    return Response(SiteSettingsSerializer(settings_obj).data, status=status.HTTP_200_OK)


class ContactInquiryCreateView(generics.CreateAPIView):
    queryset = ContactInquiry.objects.all()
    serializer_class = ContactInquirySerializer
    throttle_scope = 'inquiries'


# Owner Protected CRUD Endpoints
class OwnerInquiryListView(generics.ListAPIView):
    authentication_classes = [SignedBearerAuthentication]
    permission_classes = [IsOwnerStaff]
    queryset = ContactInquiry.objects.all()
    serializer_class = ContactInquirySerializer


class OwnerInquiryDetailView(generics.RetrieveUpdateDestroyAPIView):
    authentication_classes = [SignedBearerAuthentication]
    permission_classes = [IsOwnerStaff]
    queryset = ContactInquiry.objects.all()
    serializer_class = ContactInquirySerializer


class OwnerProjectListCreateView(generics.ListCreateAPIView):
    authentication_classes = [SignedBearerAuthentication]
    permission_classes = [IsOwnerStaff]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer


class OwnerProjectDetailView(generics.RetrieveUpdateDestroyAPIView):
    authentication_classes = [SignedBearerAuthentication]
    permission_classes = [IsOwnerStaff]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer


class OwnerServiceListCreateView(generics.ListCreateAPIView):
    authentication_classes = [SignedBearerAuthentication]
    permission_classes = [IsOwnerStaff]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer


class OwnerServiceDetailView(generics.RetrieveUpdateDestroyAPIView):
    authentication_classes = [SignedBearerAuthentication]
    permission_classes = [IsOwnerStaff]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer


class OwnerReviewListCreateView(generics.ListCreateAPIView):
    authentication_classes = [SignedBearerAuthentication]
    permission_classes = [IsOwnerStaff]
    queryset = ClientReview.objects.all()
    serializer_class = ClientReviewSerializer


class OwnerReviewDetailView(generics.RetrieveUpdateDestroyAPIView):
    authentication_classes = [SignedBearerAuthentication]
    permission_classes = [IsOwnerStaff]
    queryset = ClientReview.objects.all()
    serializer_class = ClientReviewSerializer


class OwnerTeamListCreateView(generics.ListCreateAPIView):
    authentication_classes = [SignedBearerAuthentication]
    permission_classes = [IsOwnerStaff]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    queryset = TeamMember.objects.all()
    serializer_class = TeamMemberSerializer


class OwnerTeamDetailView(generics.RetrieveUpdateDestroyAPIView):
    authentication_classes = [SignedBearerAuthentication]
    permission_classes = [IsOwnerStaff]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    queryset = TeamMember.objects.all()
    serializer_class = TeamMemberSerializer


class OwnerFAQListCreateView(generics.ListCreateAPIView):
    authentication_classes = [SignedBearerAuthentication]
    permission_classes = [IsOwnerStaff]
    queryset = FAQItem.objects.all()
    serializer_class = FAQItemSerializer


class OwnerFAQDetailView(generics.RetrieveUpdateDestroyAPIView):
    authentication_classes = [SignedBearerAuthentication]
    permission_classes = [IsOwnerStaff]
    queryset = FAQItem.objects.all()
    serializer_class = FAQItemSerializer


@api_view(['GET', 'PUT', 'PATCH'])
@authentication_classes([SignedBearerAuthentication])
@permission_classes([IsOwnerStaff])
def owner_site_settings(request):
    settings_obj, _ = SiteSettings.objects.get_or_create(pk=1)
    if request.method == 'GET':
        return Response(SiteSettingsSerializer(settings_obj).data, status=status.HTTP_200_OK)

    serializer = SiteSettingsSerializer(settings_obj, data=request.data, partial=True)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data, status=status.HTTP_200_OK)
