from django.db import models


class Component(models.Model):

    CATEGORY_CHOICES = [
        ('Buttons', 'Buttons'),
        ('Forms', 'Forms'),
        ('Navigation', 'Navigation'),
        ('Cards', 'Cards'),
        ('Modals', 'Modals'),
        ('Other', 'Other'),
    ]

    STATUS_CHOICES = [
        ('Draft', 'Draft'),
        ('Pending Review', 'Pending Review'),
        ('Published', 'Published'),
        ('Rejected', 'Rejected'),
    ]

    name = models.CharField(max_length=150)
    description = models.TextField()
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    version = models.CharField(max_length=20, default='1.0.0')
    owner = models.CharField(max_length=100)

    status = models.CharField(
        max_length=30,
        choices=STATUS_CHOICES,
        default='Draft'
    )
    usage_guidelines = models.TextField(blank=True)
    code_example = models.TextField(blank=True)
    accessibility_guidelines = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class DesignToken(models.Model):

    CATEGORY_CHOICES = [
        ('Colors', 'Colors'),
        ('Typography', 'Typography'),
        ('Spacing', 'Spacing'),
        ('Radius', 'Radius'),
        ('Shadows', 'Shadows'),
    ]

    name = models.CharField(max_length=100)
    category = models.CharField(
        max_length=30,
        choices=CATEGORY_CHOICES
    )
    value = models.CharField(max_length=150)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name
