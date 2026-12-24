
from rest_framework import serializers
from .models import Component, DesignToken



class DesignTokenSerializer(serializers.ModelSerializer):

    class Meta:
        model = DesignToken
        fields = '__all__'


class ComponentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Component
        fields = '__all__'
