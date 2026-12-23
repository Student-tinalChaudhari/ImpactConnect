from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)

def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="WJ28@krhps",
        database="impactconnect"
    )

@app.route("/")
def home():
    return "Welcome to ImpactConnect Backend!"

@app.route("/projects")
def get_projects():
    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM projects")
    projects = cursor.fetchall()

    cursor.close()
    db.close()

    return jsonify(projects)

@app.route("/donations", methods=["POST"])
def add_donation():
    data = request.get_json()

    db = get_db_connection()
    cursor = db.cursor()

    sql = """
    INSERT INTO donations (user_id, project_id, amount)
    VALUES (%s, %s, %s)
    """

    values = (
        data["user_id"],
        data["project_id"],
        data["amount"]
    )

    cursor.execute(sql, values)
    db.commit()

    cursor.close()
    db.close()

    return jsonify({"message": "Donation saved successfully!"}), 201


if __name__ == "__main__":
    app.run(debug=True)
