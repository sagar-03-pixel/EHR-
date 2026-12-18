
import os
import sys

# Add the project root to Python's import path
PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

# Use production configuration
os.environ["FLASK_CONFIG"] = "production"

from app import create_app

# Vercel imports this Flask application
app = create_app("production")
