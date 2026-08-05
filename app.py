import os
from flask import Flask, redirect, url_for
from flask_login import current_user
from config import config
from extensions import db, login_manager, csrf
from flask_cors import CORS
import click

def create_app(config_name=None):
    if config_name is None:
        config_name = os.environ.get('FLASK_CONFIG', 'development')

    app = Flask(__name__)
    app.config.from_object(config[config_name])
    CORS(app, supports_credentials=True)

    # Initialize Extensions
    db.init_app(app)
    login_manager.init_app(app)
    csrf.init_app(app)

    # Ensure Uploads & Database folders exist
    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
    os.makedirs(os.path.join(app.root_path, 'database'), exist_ok=True)
    os.makedirs(os.path.join(app.root_path, 'trained_models'), exist_ok=True)
    os.makedirs(os.path.join(app.root_path, 'datasets'), exist_ok=True)

    # Register Blueprints
    from routes.auth import auth_bp
    from routes.admin import admin_bp
    from routes.doctor import doctor_bp
    from routes.patient import patient_bp
    from routes.medical_record import record_bp
    from routes.ai import ai_bp
    from routes.analytics import analytics_bp
    from routes.api import api_bp



    app.register_blueprint(auth_bp)
    app.register_blueprint(admin_bp)
    app.register_blueprint(doctor_bp)
    app.register_blueprint(patient_bp)
    app.register_blueprint(record_bp)
    app.register_blueprint(ai_bp)
    app.register_blueprint(analytics_bp)
    app.register_blueprint(api_bp)




    @app.route('/')
    def index():
        if current_user.is_authenticated:
            if current_user.is_admin:
                return redirect(url_for('admin.dashboard'))
            return redirect(url_for('doctor.dashboard'))
        return redirect(url_for('auth.login'))

    # CLI Commands
    @app.cli.command("seed-db")
    def seed_db_command():
        """Seeds the database with initial users, patients, and sample data."""
        with app.app_context():
            from services.seed_service import seed_database
            seed_database()
            click.echo("Database seeding complete!")

    @app.cli.command("init-db")
    def init_db_command():
        """Creates database tables."""
        with app.app_context():
            db.create_all()
            click.echo("Database tables created.")

    return app

if __name__ == '__main__':
    app = create_app()
    with app.app_context():
        db.create_all()
        # Seed automatically if database is fresh
        from models import User
        if User.query.count() == 0:
            from services.seed_service import seed_database
            seed_database()
    app.run(host='127.0.0.1', port=5000, debug=True)
