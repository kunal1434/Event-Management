from django.test import TestCase
from django.urls import reverse
from .models import Category, Event
from django.utils import timezone
from datetime import timedelta


class CategoryModelTest(TestCase):
    def test_category_creation(self):
        category = Category.objects.create(name="Test Category")
        self.assertEqual(category.name, "Test Category")
        self.assertEqual(str(category), "Test Category")


class EventModelTest(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")

    def test_event_creation(self):
        start_date = timezone.now() + timedelta(days=1)
        end_date = start_date + timedelta(hours=2)

        event = Event.objects.create(
            name="Test Event",
            category=self.category,
            start_date=start_date,
            end_date=end_date,
            priority=1,
            description="Test Description",
            location="Test Location",
            organizer="Test Organizer"
        )

        self.assertEqual(event.name, "Test Event")
        self.assertEqual(event.category, self.category)
        self.assertEqual(str(event), "Test Event")


class ViewsTest(TestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Test Category")

    def test_category_list_view(self):
        response = self.client.get(reverse('category_list'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Test Category")

    def test_create_category_view(self):
        response = self.client.get(reverse('create_category'))
        self.assertEqual(response.status_code, 200)

    def test_category_events_view(self):
        response = self.client.get(reverse('category_events', args=[self.category.id]))
        self.assertEqual(response.status_code, 200)
