from django.contrib import admin
from .models import Room, Booking, Review, ContactMessage

admin.site.site_header = "Aurum Grand Hotel Admin"
admin.site.site_title = "Aurum Grand Admin"
admin.site.index_title = "Hotel Management"


@admin.register(Room)
class RoomAdmin(admin.ModelAdmin):
    list_display = ["name", "room_type", "price", "capacity", "is_available"]
    list_filter = ["room_type", "is_available"]
    search_fields = ["name"]
    list_editable = ["is_available", "price"]


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = [
        "id",
        "user",
        "room",
        "check_in",
        "check_out",
        "total_price",
        "status",
    ]
    list_filter = ["status"]
    list_editable = ["status"]


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ["user", "room", "rating", "created_at"]


@admin.register(ContactMessage)
class ContactAdmin(admin.ModelAdmin):
    list_display = ["name", "email", "subject", "created_at", "is_read"]
    list_editable = ["is_read"]
