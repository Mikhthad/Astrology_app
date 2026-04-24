from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny,IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from .models import User, UserProfile, Astrologer, Horoscope, Booking,Payment, CompatibilityReport, Notification
from .serializers import (RegisterSerializer, UserSerializer, UserProfileSerializer, 
                          HoroscopeSerializer, BookingSerializer, BookingCreateSerializer, 
                          PaymentSerializer, CompatibilitySerializer, AstrologerSerializer, NotificationSerializer)


def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return({
        'refresh' : str(refresh),
        'access' : str(refresh.access_token)
    })

def is_admin(user):
    return user.is_authenticated and user.user_type == 'ADMIN'

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data = request.data)
    if serializer.is_valid():
        user = serializer.save()
        tokens = get_tokens_for_user(user)
        return Response({
            'message' : "User register successfully",
            "tokens" : tokens
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username=username, password=password)

    if user is not None:
        tokens = get_tokens_for_user(user)
        return Response({
            'message': 'Login successful',
            'tokens': tokens,
            'user_type': user.user_type  
        }, status=status.HTTP_200_OK)

    return Response({"message": "Invalid username or password"}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST', 'PUT'])
@permission_classes([IsAuthenticated])
def user_profile(request):
    try:
        profile = request.user.profile
        serializer = UserProfileSerializer(profile, data = request.data, partial = True)
    except UserProfile.DoesNotExist:
        serializer = UserProfileSerializer(data = request.data)

    if serializer.is_valid():
        serializer.save(user = request.user)
        return Response({'message': "Profile saved successfully", "data" : serializer.data})
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_profile(request):
    try:
        profile = request.user.profile
        serializer = UserProfileSerializer(profile)
        return Response(serializer.data)
    except UserProfile.DoesNotExist:
        return Response({"error" : "Profile not found"}, status=status.HTTP_404_NOT_FOUND)
    
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def generate_horoscope(request):
    try:
        profile = request.user.profile
    except UserProfile.DoesNotExist:
        return Response({'error' : 'Please create profile first'}, status=status.HTTP_400_BAD_REQUEST)
    report_type = request.data.get('report_type', 'DAILY')
    horoscope_text = f"""
    Horoscope for {profile.full_name}
    DOB: {profile.date_of_birth}
    Today is a good day. Stay positive and focused.
    """

    horoscope = Horoscope.objects.create(
        user = request.user,
        birth_details = profile,
        report_type = report_type,
        content = horoscope_text
    )

    serializer = HoroscopeSerializer(horoscope)
    return Response({"message": "Horoscope generated", "data": serializer.data})

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_horoscopes(request):
    horoscopes = Horoscope.objects.filter(user=request.user).order_by('-created_at')
    serializer = HoroscopeSerializer(horoscopes, many=True)

    return Response(serializer.data)

# @api_view(['POST'])
# @permission_classes([IsAuthenticated])
# def create_astrologer(request):
#     if request.user.user_type != 'ASTROLOGER':
#         return Response({"error": "Only astrologers allowed"}, status=403)
#     serializer = AstrologerSerializer(data=request.data)
#     if serializer.is_valid():
#         serializer.save(user=request.user)
#         return Response(serializer.data, status=201)

#     return Response(serializer.errors, status=400)

# @api_view(['PUT'])
# @permission_classes([IsAuthenticated])
# def update_astrologer(request):
#     try:
#         astrologer = request.user.astrologer_profile
#     except Astrologer.DoesNotExist:
#         return Response({"error": "Astrologer profile not found"}, status=404)
#     serializer = AstrologerSerializer(astrologer, data=request.data, partial=True)
#     if serializer.is_valid():
#         serializer.save()
#         return Response(serializer.data)

#     return Response(serializer.errors, status=400)

@api_view(['GET'])
@permission_classes([AllowAny])
def get_astrologers(request):
    astrologers = Astrologer.objects.filter(is_available=True)
    serializer = AstrologerSerializer(astrologers, many=True)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_booking(request):
    serializer = BookingCreateSerializer(data=request.data)
    if serializer.is_valid():
        booking = serializer.save(user=request.user)
        return Response({
            "message": "Booking created",
            "data": BookingSerializer(booking).data
        }, status=201)
    
    return Response(serializer.errors, status=400)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_bookings(request):
    bookings = Booking.objects.filter(user=request.user).order_by('-created_at')
    serializer = BookingSerializer(bookings, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_booking_status(request, booking_id):
    try:
        booking = Booking.objects.get(id=booking_id)
    except Booking.DoesNotExist:
        return Response({"error": "Booking not found"}, status=404)

    status_value = request.data.get('status')

    booking.status = status_value
    booking.save()

    return Response({"message": "Status updated"})

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_payment(request):
    serializer = PaymentSerializer(data=request.data)

    if serializer.is_valid():
        payment = serializer.save(user=request.user)

        return Response({
            "message": "Payment initiated",
            "data": PaymentSerializer(payment).data
        }, status=201)

    return Response(serializer.errors, status=400)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_payments(request):
    payments = Payment.objects.filter(user=request.user)
    serializer = PaymentSerializer(payments, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_notifications(request):
    notifications = Notification.objects.filter(user=request.user).order_by('-created_at')
    serializer = NotificationSerializer(notifications, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def mark_notification_read(request, notification_id):
    try:
        notification = Notification.objects.get(
            id=notification_id,
            user=request.user
        )
    except Notification.DoesNotExist:
        return Response({"error": "Notification not found"}, status=404)
    if notification.is_read:
        return Response({"message": "Already marked as read"})
    notification.is_read = True
    notification.save()
    return Response({"message": "Marked as read"})

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_notification(request):
    if request.user.user_type != 'ADMIN':
        return Response({"error": "Admin only"}, status=403)
    serializer = NotificationSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({
            "message": "Notification created",
            "data": serializer.data
        }, status=201)
    return Response(serializer.errors, status=400)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_get_notifications(request):
    if not is_admin(request.user):
        return Response({"error": "Admin only"}, status=403)
    notifications = Notification.objects.all()
    serializer = NotificationSerializer(notifications, many=True)
    return Response(serializer.data)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def admin_delete_notification(request, notification_id):
    if not is_admin(request.user):
        return Response({"error": "Admin only"}, status=403)
    try:
        notification = Notification.objects.get(id=notification_id)
        notification.delete()
        return Response({"message": "Deleted"})
    except Notification.DoesNotExist:
        return Response({"error": "Not found"}, status=404)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_get_users(request):
    if not is_admin(request.user):
        return Response({"error": "Admin only"}, status=403)
    users = User.objects.all()
    serializer = UserSerializer(users, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def admin_update_user(request, user_id):
    if not is_admin(request.user):
        return Response({"error": "Admin only"}, status=403)
    try:
        user = User.objects.get(id=user_id)
    except User.DoesNotExist:
        return Response({"error": "User not found"}, status=404)
    serializer = UserSerializer(user, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def admin_delete_user(request, user_id):
    if not is_admin(request.user):
        return Response({"error": "Admin only"}, status=403)
    try:
        user = User.objects.get(id=user_id)
        user.delete()
        return Response({"message": "User deleted"})
    except User.DoesNotExist:
        return Response({"error": "User not found"}, status=404)
    

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def admin_create_astrologer(request):
    if not is_admin(request.user):
        return Response({"error": "Admin only"}, status=403)
    serializer = AstrologerSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)    
    return Response(serializer.errors, status=400)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_get_astrologers(request):
    if not is_admin(request.user):
        return Response({"error": "Admin only"}, status=403)
    astrologers = Astrologer.objects.all()
    serializer = AstrologerSerializer(astrologers, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def admin_update_astrologer(request, astrologer_id):
    if not is_admin(request.user):
        return Response({"error": "Admin only"}, status=403)
    try:
        astrologer = Astrologer.objects.get(id=astrologer_id)
    except Astrologer.DoesNotExist:
        return Response({"error": "Not found"}, status=404)
    serializer = AstrologerSerializer(astrologer, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def admin_delete_astrologer(request, astrologer_id):
    if not is_admin(request.user):
        return Response({"error": "Admin only"}, status=403)
    try:
        astrologer = Astrologer.objects.get(id=astrologer_id)
        astrologer.delete()
        return Response({"message": "Deleted"})
    except Astrologer.DoesNotExist:
        return Response({"error": "Not found"}, status=404)
    
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_get_bookings(request):
    if not is_admin(request.user):
        return Response({"error": "Admin only"}, status=403)
    bookings = Booking.objects.all().order_by('-created_at')
    serializer = BookingSerializer(bookings, many=True)
    return Response(serializer.data)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def admin_delete_booking(request, booking_id):
    if not is_admin(request.user):
        return Response({"error": "Admin only"}, status=403)
    try:
        booking = Booking.objects.get(id=booking_id)
        booking.delete()
        return Response({"message": "Deleted"})
    except Booking.DoesNotExist:
        return Response({"error": "Not found"}, status=404)
    
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_get_payments(request):
    if not is_admin(request.user):
        return Response({"error": "Admin only"}, status=403)
    payments = Payment.objects.all()
    serializer = PaymentSerializer(payments, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def admin_update_payment(request, payment_id):
    if not is_admin(request.user):
        return Response({"error": "Admin only"}, status=403)
    try:
        payment = Payment.objects.get(id=payment_id)
    except Payment.DoesNotExist:
        return Response({"error": "Not found"}, status=404)
    payment.status = request.data.get('status', payment.status)
    payment.save()

    return Response({"message": "Payment updated"})

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def astrologer_profile(request):

    if request.user.user_type != 'ASTROLOGER':
        return Response({"error": "Astrologer only"}, status=403)
    try:
        astrologer = request.user.astrologer_profile
        serializer = AstrologerSerializer(astrologer)
        return Response(serializer.data)
    except Astrologer.DoesNotExist:
        return Response({
            "message": "No profile yet",
            "data": None
        }, status=200)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_astrologer_profile(request):

    if request.user.user_type != 'ASTROLOGER':
        return Response({"error": "Astrologer only"}, status=403)
    try:
        astrologer = request.user.astrologer_profile
        serializer = AstrologerSerializer(
            astrologer,
            data=request.data,
            partial=True
        )
    except Astrologer.DoesNotExist:
        serializer = AstrologerSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def astrologer_bookings(request):
    if request.user.user_type != 'ASTROLOGER':
        return Response({"error": "Astrologer only"}, status=403)

    try:
        astrologer = request.user.astrologer_profile
    except:
        return Response({"error": "Profile not found"}, status=404)

    bookings = Booking.objects.filter(astrologer=astrologer).order_by('-created_at')
    serializer = BookingSerializer(bookings, many=True)

    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def astrologer_update_booking(request, booking_id):
    if request.user.user_type != 'ASTROLOGER':
        return Response({"error": "Astrologer only"}, status=403)

    try:
        astrologer = request.user.astrologer_profile
        booking = Booking.objects.get(id=booking_id, astrologer=astrologer)
    except Booking.DoesNotExist:
        return Response({"error": "Booking not found"}, status=404)

    status_value = request.data.get('status')

    booking.status = status_value
    booking.save()

    return Response({"message": "Booking updated"})

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def astrologer_payments(request):
    if request.user.user_type != 'ASTROLOGER':
        return Response({"error": "Astrologer only"}, status=403)

    try:
        astrologer = request.user.astrologer_profile
    except:
        return Response({"error": "Profile not found"}, status=404)

    payments = Payment.objects.filter(booking__astrologer=astrologer)
    serializer = PaymentSerializer(payments, many=True)

    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def astrologer_notifications(request):
    if request.user.user_type != 'ASTROLOGER':
        return Response({"error": "Astrologer only"}, status=403)

    notifications = Notification.objects.filter(user=request.user)
    serializer = NotificationSerializer(notifications, many=True)

    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def astrologer_mark_notification_read(request, notification_id):
    if request.user.user_type != 'ASTROLOGER':
        return Response({"error": "Astrologer only"}, status=403)
    try:
        notification = Notification.objects.get(
            id=notification_id,
            user=request.user
        )
    except Notification.DoesNotExist:
        return Response({"error": "Notification not found"}, status=404)
    if notification.is_read:
        return Response({"message": "Already marked as read"})
    notification.is_read = True
    notification.save()
    return Response({"message": "Marked as read"})