from django.urls import path
from . import views

urlpatterns = [
    path("auth/register/", views.RegisterView.as_view(), name="register"),
    path("auth/profile/", views.profile_view, name="profile"),
    path("rooms/", views.RoomListView.as_view(), name="rooms"),
    path("rooms/<int:pk>/", views.RoomDetailView.as_view(), name="room_detail"),
    path("bookings/", views.BookingListCreateView.as_view(), name="bookings"),
    path(
        "bookings/<int:pk>/", views.BookingDetailView.as_view(), name="booking_detail"
    ),
    path(
        "rooms/<int:room_id>/reviews/",
        views.ReviewListCreateView.as_view(),
        name="reviews",
    ),
    path("contact/", views.ContactView.as_view(), name="contact"),
    path("dashboard/", views.dashboard_stats, name="dashboard"),
]
