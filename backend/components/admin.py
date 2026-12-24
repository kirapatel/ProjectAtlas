from django.contrib import admin
from .models import Component, DesignToken


@admin.register(Component)
class ComponentAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'version', 'owner', 'status')
    list_filter = ('category', 'status')
    search_fields = ('name', 'description', 'owner')


@admin.register(DesignToken)
class DesignTokenAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'value')
    list_filter = ('category',)
    search_fields = ('name', 'description')