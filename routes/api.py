from flask import Blueprint, request, jsonify
from flask_login import login_user
from extensions import csrf
from models import User, Patient, MedicalRecord, Prediction

api_bp = Blueprint("api", __name__)

@api_bp.route("/api/login", methods=["POST"])
@csrf.exempt
def api_login():
    data = request.get_json()

    user = User.query.filter_by(
        email=data["email"].lower().strip()
    ).first()

    if not user or not user.check_password(data["password"]):
        return jsonify({
            "success": False,
            "message": "Invalid email or password"
        }), 401

    login_user(user)

    return jsonify({
        "success": True,
        "role": user.role,
        "name": user.name
    })



@api_bp.route("/api/dashboard", methods=["GET"])
def dashboard():

    total_patients = Patient.query.count()
    total_doctors = User.query.filter_by(role="doctor").count()
    total_records = MedicalRecord.query.count()
    total_predictions = Prediction.query.count()

    return jsonify({
        "patients": total_patients,
        "doctors": total_doctors,
        "records": total_records,
        "predictions": total_predictions
    })