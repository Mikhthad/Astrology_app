from rest_framework import serializers
from .models import User, UserProfile, AbstractUser, Horoscope,Astrologer, Booking, Payment, CompatibilityReport, Notification
from django.contrib.auth.password_validation import validate_password

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'phone', 'user_type']

class RegisterSerializer(serializers.ModelSerializer):
    user_type = serializers.ChoiceField(choices=['USER', 'ASTROLOGER'])
    password = serializers.CharField(write_only = True, required = True, validators=[validate_password])
    class Meta:
        model = User
        fields = ['username', 'email', 'phone', 'password', 'user_type']

    def create(self, validate_data):
        user = User.objects.create_user(
            username=validate_data['username'],
            email=validate_data['email'],
            phone = validate_data['phone'],
            password= validate_data['password']
        )
        return user
    
class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = '__all__'
        read_only_fields = ['user']

class HoroscopeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Horoscope
        fields = '__all__'

class AstrologerSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Astrologer
        fields = '__all__'

class BookingSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    astrologer = AstrologerSerializer(read_only=True)

    class Meta:
        model = Booking
        fields = '__all__'

class BookingCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = ['astrologer', 'booking_date', 'booking_time']

class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = '__all__'

class CompatibilitySerializer(serializers.ModelSerializer):
    class Meta:
        model = CompatibilityReport
        fields = '__all__'

class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = '__all__'