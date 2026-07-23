# Recipe Hub Backend

A Django REST API backend for the Recipe Hub application, enabling users to discover, create, and manage recipes with features like favorites, reviews, and ingredient tracking.

## Features

- **User Management**: Custom user authentication with email-based authentication
- **Recipe Management**: Create, read, update, and delete recipes with detailed information
- **Categories**: Organize recipes by category
- **Ingredients & Measurements**: Track ingredients with quantities and units
- **Reviews & Ratings**: Users can review and rate recipes (1-5 stars)
- **Favorites**: Save favorite recipes for quick access
- **Search & Filtering**: Search recipes by title/description and filter by category
- **JWT Authentication**: Secure token-based authentication using JWT
- **API Documentation**: Auto-generated API docs with Swagger UI

## Tech Stack

- **Framework**: Django 6.0.7
- **API**: Django REST Framework 3.17.1
- **Authentication**: Django REST Framework SimpleJWT 5.5.1
- **Database**: SQLite 3 (default)
- **CORS**: django-cors-headers 4.9.0
- **Documentation**: drf-spectacular 0.30.0
- **Image Processing**: Pillow 12.3.0

## Project Structure


## Database Models

### User
- Custom user model extending Django's AbstractUser
- Email-based authentication (USERNAME_FIELD = "email")
- Fields: username, email, bio, created_at
- Relationships: recipes (author), recipe_reviews, favorite_recipes

### Recipe
- Main recipe entity
- Fields: title, description, ingredients, instructions, prep_time, cook_time, image, created_at, updated_at
- Relationships: category (ForeignKey), author (ForeignKey to User)

### Category
- Recipe categories
- Fields: name (unique), description, created_at

### Ingredient
- Individual ingredients
- Fields: name (unique), created_at

### RecipeIngredient
- Junction table linking Recipe to Ingredient
- Fields: recipe (FK), ingredient (FK), quantity, unit
- Unique constraint: recipe + ingredient combination

### Review
- Recipe reviews and ratings
- Fields: recipe (FK), author (FK), rating (1-5), comment, created_at, updated_at
- Unique constraint: one review per user per recipe

### Favorite
- User's favorite recipes
- Fields: user (FK), recipe (FK), created_at
- Unique constraint: user + recipe combination

## Installation

### Prerequisites
- Python 3.8+
- pip

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/naominafula/Recipe-Hub-Backend.git
   cd Recipe-Hub-Backendpip install -r requirements.txt
   python manage.py migrate
   python manage.py createsuperuser
   python manage.py runserver

   API Endpoints
Authentication & Users
POST /api/users/register/ - Register a new user
POST /api/users/token/ - Obtain JWT tokens (SimpleJWT)
POST /api/users/token/refresh/ - Refresh JWT token
GET /api/users/profile/ - Get current user profile (requires authentication)
Recipes
GET /api/recipes/ - List all recipes (supports search & category filtering)
POST /api/recipes/ - Create a new recipe (requires authentication)
GET /api/recipes/{id}/ - Retrieve recipe details
PUT /api/recipes/{id}/ - Update recipe (owner only)
DELETE /api/recipes/{id}/ - Delete recipe (owner only)
POST /api/recipes/{id}/favorite/ - Add recipe to favorites (requires authentication)
DELETE /api/recipes/{id}/favorite/ - Remove from favorites (requires authentication)
Categories
GET /api/categories/ - List all categories
POST /api/categories/ - Create category
GET /api/categories/{id}/ - Get category details
PUT /api/categories/{id}/ - Update category
DELETE /api/categories/{id}/ - Delete category
Ingredients
GET /api/ingredients/ - List all ingredients
POST /api/ingredients/ - Create ingredient
GET /api/ingredients/{id}/ - Get ingredient details
PUT /api/ingredients/{id}/ - Update ingredient
DELETE /api/ingredients/{id}/ - Delete ingredient
Reviews
GET /api/reviews/ - List all reviews
POST /api/reviews/ - Create a review
GET /api/reviews/{id}/ - Get review details
PUT /api/reviews/{id}/ - Update review
DELETE /api/reviews/{id}/ - Delete review
Favorites
GET /api/favorites/ - List user's favorite recipes
POST /api/favorites/ - Add favorite
DELETE /api/favorites/{id}/ - Remove favorite
Query Parameters
Recipes Endpoint
search=<query> - Search recipes by title or description
category=<id_or_name> - Filter by category ID or name
Example:

bash
GET /api/recipes/?search=pasta&category=Italian
API Documentation
Access the interactive API documentation:

Swagger UI: http://localhost:8000/api/docs/
OpenAPI Schema: http://localhost:8000/api/schema/
CORS Configuration
Currently configured to allow requests from:

http://localhost:5173 (local frontend development)
To add more origins, update CORS_ALLOWED_ORIGINS in config/settings.py.

Authentication
The API uses JWT (JSON Web Tokens) for authentication:

Register or login to get access and refresh tokens
Include the access token in the Authorization header:
Code
Authorization: Bearer <access_token>
Use refresh token to get a new access token when it expires
Environment Configuration
Create a .env file to override default settings (optional):

Code
DEBUG=True
SECRET_KEY=your-secret-key
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173
Use python-decouple (already in requirements.txt) to load these variables.

Admin Panel
Access Django admin at http://localhost:8000/admin/ with superuser credentials.

Development
Running Tests
bash
python manage.py test
Creating Migrations
bash
python manage.py makemigrations
python manage.py migrate
Database Reset
bash
# Delete existing database
rm db.sqlite3
# Recreate database
python manage.py migrate
Security Notes
⚠️ Current Development Settings:

DEBUG = True - Never use in production
SECRET_KEY is exposed - use environment variables in production
ALLOWED_HOSTS is empty - configure for your domain in production
Production Deployment
Before deploying:

Set DEBUG = False
Use a strong, unique SECRET_KEY
Update ALLOWED_HOSTS with your domain
Use PostgreSQL instead of SQLite
Set up proper CORS origins
Use environment variables for sensitive data
Enable HTTPS
Contributing
Fork the repository
Create a feature branch (git checkout -b feature/AmazingFeature)
Commit changes (git commit -m 'Add some AmazingFeature')
Push to the branch (git push origin feature/AmazingFeature)
Open a Pull Request
License
This project is open source and available under the MIT License.

Support
For issues or questions, please create an GitHub issue in the repository.


