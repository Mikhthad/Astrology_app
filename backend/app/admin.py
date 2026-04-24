from django.contrib import admin
from .models import (
    User, UserProfile, Horoscope, Astrologer,
    Booking, Payment, CompatibilityReport, Notification
)
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin


class UserProfileInline(admin.StackedInline):
    model = UserProfile
    can_delete = False
    extra = 0

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    inlines = (UserProfileInline,)

    list_display = ('username', 'email', 'phone', 'user_type', 'is_staff')
    list_filter = ('user_type', 'is_staff', 'is_active')
    search_fields = ('username', 'email', 'phone')
    ordering = ('username',)

    fieldsets = BaseUserAdmin.fieldsets + (
        ('Additional Info', {'fields': ('phone', 'user_type')}),
    )

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'user', 'date_of_birth', 'place_of_birth', 'created_at')
    search_fields = ('full_name', 'user__username', 'place_of_birth')
    list_filter = ('created_at',)

@admin.register(Horoscope)
class HoroscopeAdmin(admin.ModelAdmin):
    list_display = ('user', 'report_type', 'created_at')
    list_filter = ('report_type', 'created_at')
    search_fields = ('user__username', 'content')

@admin.register(Astrologer)
class AstrologerAdmin(admin.ModelAdmin):
    list_display = ('user', 'experience_years', 'price_per_session', 'is_available')
    list_filter = ('is_available',)
    search_fields = ('user__username', 'specializtion')

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('user', 'astrologer', 'booking_date', 'booking_time', 'status')
    list_filter = ('status', 'booking_date')
    search_fields = ('user__username', 'astrologer__user__username')

@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ('user', 'amount', 'status', 'transaction_id', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('user__username', 'transaction_id')

@admin.register(CompatibilityReport)
class CompatibilityReportAdmin(admin.ModelAdmin):
    list_display = ('user', 'partner_name', 'created_at')
    search_fields = ('user__username', 'partner_name')

@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = ('title', 'user', 'is_read', 'created_at')
    list_filter = ('is_read', 'created_at')
    search_fields = ('title', 'user__username')