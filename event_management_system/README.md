# Event Management System

A comprehensive Django-based Event Management System that allows you to organize and manage events efficiently.

## Features

- **Category Management**: Create and manage event categories
- **Event Management**: Add, update, delete, and view events
- **Event Tracking**: Real-time countdown timers for upcoming events
- **Priority System**: Assign and sort events by priority
- **Visual Analytics**: Chart visualization of pending events by category
- **Responsive Design**: Bootstrap-powered responsive UI
- **Admin Interface**: Django admin panel for advanced management

## Installation & Setup

### Prerequisites
- Python 3.8+
- Django 4.0+

### Installation Steps

1. **Extract the project files**
   ```bash
   unzip event_management_system.zip
   cd event_management_system
   ```

2. **Create a virtual environment (recommended)**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install Django**
   ```bash
   pip install django
   ```

4. **Run migrations**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **Create a superuser (optional)**
   ```bash
   python manage.py createsuperuser
   ```

6. **Run the development server**
   ```bash
   python manage.py runserver
   ```

7. **Access the application**
   - Open your browser and go to `http://127.0.0.1:8000/`
   - Admin panel: `http://127.0.0.1:8000/admin/`

## Usage

### Managing Categories
1. Visit the home page to see all categories
2. Click "Create Category" to add new event categories
3. Click on a category name to view its events
4. Delete categories that don't have associated events

### Managing Events
1. Click "Add New Event" from any category page
2. Fill in event details including:
   - Event name
   - Category
   - Start and end dates
   - Priority level
   - Description
   - Location
   - Organizer
3. Update or delete events as needed
4. View detailed event information in modals

### Analytics
- Click "View Event Chart" to see a visual representation of pending events by category
- Sort events by priority using the table sorting feature
- Monitor countdown timers for upcoming events

## Project Structure

```
event_management_system/
├── event_management_system/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── event_management_system_app/
│   ├── migrations/
│   ├── templates/
│   │   └── event_management_system_app/
│   │       ├── category_list.html
│   │       ├── create_category.html
│   │       ├── create_event.html
│   │       ├── update_event.html
│   │       ├── category_events.html
│   │       └── event_chart.html
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   ├── models.py
│   └── views.py
├── manage.py
└── README.md
```

## Models

### Category
- `name`: CharField - Category name

### Event
- `name`: CharField - Event name
- `category`: ForeignKey - Associated category
- `start_date`: DateTimeField - Event start date and time
- `end_date`: DateTimeField - Event end date and time
- `priority`: IntegerField - Event priority (1-10)
- `description`: TextField - Event description
- `location`: CharField - Event location
- `organizer`: CharField - Event organizer name

## Features in Detail

### Real-time Countdown
- JavaScript-powered countdown timers show time remaining until event start
- Updates every second
- Shows "Event has started" for past events

### Priority Sorting
- Click the priority column header to sort events by priority
- Higher priority events appear first

### Responsive Design
- Bootstrap 4/5 framework ensures mobile-friendly interface
- Works seamlessly across desktop, tablet, and mobile devices

### Data Validation
- Form validation ensures end dates are after start dates
- Required fields are enforced
- Category deletion prevented if events exist

## Customization

### Adding New Fields
1. Update models in `models.py`
2. Create and run migrations
3. Update forms in templates
4. Modify views to handle new fields

### Styling
- Modify Bootstrap classes in templates
- Add custom CSS for additional styling
- Customize Chart.js configuration for different chart types

## Troubleshooting

### Common Issues
1. **Migration errors**: Delete `db.sqlite3` and migration files, then re-run migrations
2. **Template not found**: Ensure templates are in the correct directory structure
3. **Static files not loading**: Run `python manage.py collectstatic` for production

### Development Tips
- Use `DEBUG = True` in settings for development
- Check Django documentation for advanced features
- Use Django shell for testing: `python manage.py shell`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For support and questions, please refer to the Django documentation or create an issue in the project repository.
