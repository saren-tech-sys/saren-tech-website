from django.db import models
from .image_utils import compress_image_field


class Service(models.Model):
    title = models.CharField(max_length=150)
    slug = models.SlugField(unique=True)
    visual_label = models.CharField(max_length=60, blank=True)
    short_description = models.TextField()
    features = models.TextField(blank=True)
    tags = models.CharField(max_length=300, blank=True)
    image = models.ImageField(upload_to='services/', blank=True, null=True)
    image_url = models.URLField(blank=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', 'id']

    def save(self, *args, **kwargs):
        compress_image_field(self.image, max_width=1200, max_height=1200)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class Project(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    category = models.CharField(max_length=100)
    summary = models.TextField()
    client_name = models.CharField(max_length=150, blank=True)
    tech_stack = models.CharField(max_length=300, blank=True)
    thumbnail = models.ImageField(upload_to='projects/', blank=True, null=True)
    thumbnail_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)
    featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        compress_image_field(self.thumbnail, max_width=1600, max_height=1200)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class ContactInquiry(models.Model):
    name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    service_interest = models.CharField(max_length=150, blank=True)
    message = models.TextField()
    is_resolved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'Contact inquiries'

    def __str__(self):
        return f'{self.name} ({self.email})'


class ClientReview(models.Model):
    client_name = models.CharField(max_length=120)
    role = models.CharField(max_length=120)
    rating = models.PositiveSmallIntegerField(default=5)
    quote = models.TextField()
    is_published = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', '-created_at']

    def __str__(self):
        return f'{self.client_name} - {self.role}'


class TeamMember(models.Model):
    name = models.CharField(max_length=120)
    designation = models.CharField(max_length=140)
    description = models.TextField()
    skills = models.CharField(max_length=300, blank=True)
    image = models.ImageField(upload_to='team/', blank=True, null=True)
    image_url = models.URLField(blank=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        compress_image_field(self.image, max_width=900, max_height=900)
        super().save(*args, **kwargs)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return f'{self.name} ({self.designation})'


class FAQItem(models.Model):
    question = models.CharField(max_length=255)
    answer = models.TextField()
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return self.question


class SiteSettings(models.Model):
    email = models.EmailField(default='info.sarentechnology@zohomail.in')
    whatsapp_number = models.CharField(max_length=30, blank=True)
    instagram_url = models.URLField(blank=True, default='https://www.instagram.com/saren_tech/')
    linkedin_url = models.URLField(blank=True)
    facebook_url = models.URLField(blank=True)
    x_url = models.URLField(blank=True)
    youtube_url = models.URLField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = 'Site settings'

    def __str__(self):
        return f'Site Settings ({self.email})'
