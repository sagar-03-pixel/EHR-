import pytest
from app import create_app
from extensions import db
from models import User, Patient, MedicalRecord, Prediction
from ai.predict import predict_disease_risk

@pytest.fixture
def app():
    app = create_app('testing')
    with app.app_context():
        db.create_all()
        yield app
        db.session.remove()
        db.drop_all()

@pytest.fixture
def client(app):
    return app.test_client()

def test_user_password_hashing(app):
    with app.app_context():
        u = User(name='Test Doctor', email='test@hospital.com', role='doctor')
        u.set_password('Secret123')
        assert u.password_hash != 'Secret123'
        assert u.check_password('Secret123') is True
        assert u.check_password('WrongPass') is False

def test_patient_bmi_calculation(app):
    with app.app_context():
        p = Patient(name='Test Patient', age=30, gender='Male', phone='1234567890', height=180.0, weight=80.0)
        # BMI = 80 / (1.8^2) = 24.69 -> 24.7
        assert p.bmi == 24.7

def test_ai_prediction_engine():
    input_data = {
        'pregnancies': 1,
        'glucose': 180,
        'blood_pressure': 90,
        'skin_thickness': 30,
        'insulin': 160,
        'bmi': 32.5,
        'diabetes_pedigree': 0.8,
        'age': 52
    }
    result = predict_disease_risk(input_data)
    assert 'result' in result
    assert 'risk_level' in result
    assert result['risk_level'] in ['Low', 'Medium', 'High']
    assert 0.0 <= result['probability'] <= 100.0

def test_login_page_loads(client):
    response = client.get('/login')
    assert response.status_code == 200
    assert b'EHR Portal Login' in response.data
