from flask import Flask, request, jsonify
from flask_cors import CORS
from db import get_db

app = Flask(__name__)
CORS(app)

# ---------------- HOME ----------------
@app.route("/")
def home():
    return jsonify({"status": "Backend running successfully"})

# ---------------- PRODUCTS ----------------
@app.route("/phones", methods=["GET"])
def phones():
    try:
        db = get_db()
        cur = db.cursor(dictionary=True)
        cur.execute("SELECT * FROM phones")
        data = cur.fetchall()
        cur.close()
        db.close()
        return jsonify(data)

    except Exception as e:
        print("PHONES ERROR:", e)
        return jsonify({"error": "server error"}), 500


# ---------------- REGISTER ----------------
@app.route("/register", methods=["POST"])
def register():
    print("REGISTER API CALLED")

    try:
        data = request.json
        print("REGISTER DATA:", data)

        email = data.get("email")
        password = data.get("password")

        db = get_db()
        cur = db.cursor()

        cur.execute(
            "INSERT INTO users (email, password) VALUES (%s, %s)",
            (email, password)
        )

        db.commit()
        cur.close()
        db.close()

        print("REGISTER SUCCESS")
        return jsonify({"success": True})

    except Exception as e:
        print("REGISTER ERROR:", e)
        return jsonify({"success": False, "error": "server error"}), 500


# ---------------- LOGIN (DEBUG VERSION) ----------------
@app.route("/login", methods=["POST"])
def login():
    print("LOGIN API CALLED")

    try:
        data = request.json
        print("LOGIN DATA:", data)

        email = data.get("email")
        password = data.get("password")

        print("EMAIL:", email)
        print("PASSWORD:", password)

        db = get_db()
        cur = db.cursor(dictionary=True)

        cur.execute(
            "SELECT * FROM users WHERE email=%s AND password=%s",
            (email, password)
        )

        user = cur.fetchone()
        print("USER FOUND:", user)

        cur.close()
        db.close()

        if user:
            print("LOGIN SUCCESS")
            return jsonify({"success": True})
        else:
            print("LOGIN FAILED")
            return jsonify({"success": False})

    except Exception as e:
        print("LOGIN ERROR:", e)
        return jsonify({"success": False, "error": "server error"}), 500


if __name__ == "__main__":
    app.run(debug=True)

