import os
import joblib
import numpy as np
from ai.preprocessing import clean_input_features

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
MODEL_PATH = os.path.join(BASE_DIR, 'trained_models', 'model.pkl')
SCALER_PATH = os.path.join(BASE_DIR, 'trained_models', 'scaler.pkl')

_model = None
_scaler = None

def get_model_and_scaler():
    global _model, _scaler
    if _model is None or _scaler is None:
        if not os.path.exists(MODEL_PATH) or not os.path.exists(SCALER_PATH):
            from ai.train_model import train_and_save_model
            train_and_save_model()
        _model = joblib.load(MODEL_PATH)
        _scaler = joblib.load(SCALER_PATH)
    return _model, _scaler

def predict_disease_risk(input_dict):
    """
    Accepts dictionary of input features:
    - pregnancies, glucose, blood_pressure, skin_thickness, insulin, bmi, diabetes_pedigree, age
    Returns dictionary with:
    - result: 'Diabetic' / 'Non-Diabetic'
    - risk_level: 'Low', 'Medium', 'High'
    - probability: float percentage (0-100)
    - recommendation: str
    """
    model, scaler = get_model_and_scaler()
    features = clean_input_features(input_dict)
    scaled_features = scaler.transform(features)

    prob_array = model.predict_proba(scaled_features)[0] # [prob_class_0, prob_class_1]
    positive_prob = float(prob_array[1]) * 100.0
    predicted_class = int(model.predict(scaled_features)[0])

    if positive_prob < 35.0:
        risk_level = 'Low'
        result = 'Non-Diabetic'
        recommendation = 'Low Diabetes Risk detected. Maintain a healthy balanced diet, exercise regularly (at least 150 mins/week), and schedule annual routine physical exams.'
    elif positive_prob < 65.0:
        risk_level = 'Medium'
        result = 'Moderate Risk / Pre-Diabetic'
        recommendation = 'Moderate Risk detected. Recommend Fasting Blood Sugar (FBS) & Oral Glucose Tolerance Test (OGTT), dietary modifications to reduce refined sugars, and weight management consultation.'
    else:
        risk_level = 'High'
        result = 'Diabetic Risk'
        recommendation = 'High Diabetes Risk detected! Recommend immediate HbA1c testing, comprehensive metabolic panel, strict dietary controls, and consultation with an endocrinologist.'

    return {
        'result': result,
        'risk_level': risk_level,
        'probability': round(positive_prob, 1),
        'recommendation': recommendation
    }
