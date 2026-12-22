from django.contrib.auth import get_user_model
from django.core import signing
from rest_framework import authentication, exceptions

TOKEN_SALT = 'saren-tech-owner-auth'
TOKEN_MAX_AGE = 60 * 60 * 24 * 7  # 7 days


def generate_owner_token(user):
    return signing.dumps({'uid': user.pk}, salt=TOKEN_SALT)


class SignedBearerAuthentication(authentication.BaseAuthentication):
    """Stateless Bearer token authentication using Django's TimestampSigner."""

    keyword = 'Bearer'

    def authenticate(self, request):
        auth_header = authentication.get_authorization_header(request).decode('utf-8')
        if not auth_header:
            return None

        parts = auth_header.split()
        if len(parts) != 2 or parts[0].lower() != self.keyword.lower():
            return None

        token = parts[1]
        try:
            payload = signing.loads(token, salt=TOKEN_SALT, max_age=TOKEN_MAX_AGE)
        except signing.SignatureExpired:
            raise exceptions.AuthenticationFailed('Session expired. Please sign in again.')
        except signing.BadSignature:
            raise exceptions.AuthenticationFailed('Invalid authentication token.')

        User = get_user_model()
        try:
            user = User.objects.get(pk=payload.get('uid'), is_active=True)
        except User.DoesNotExist:
            raise exceptions.AuthenticationFailed('User account not found or inactive.')

        return (user, token)
