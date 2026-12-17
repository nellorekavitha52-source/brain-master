from flask import Flask, render_template, request, jsonify, session
import sqlite3
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = "brain_master_secret_2026"

def database():
    conn = sqlite3.connect("brainmaster.db")
    conn.row_factory = sqlite3.Row
    return conn

def create_database():
    conn = database()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS users(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT UNIQUE,
            password TEXT
        )
    """)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS results(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            score INTEGER,
            total INTEGER
        )
    """)

    conn.commit()
    conn.close()

create_database()

@app.route("/")
def home():
    if "user_id" in session:
        return render_template("index.html",
                               username=session["username"])
    return render_template("index.html", username=None)


@app.route("/signup", methods=["POST"])
def signup():
    data = request.json

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not name or not email or len(password) < 6:
        return jsonify({"message": "Enter valid details. Password needs 6 characters."}), 400

    conn = database()

    try:
        conn.execute(
            "INSERT INTO users(name,email,password) VALUES(?,?,?)",
            (name, email, generate_password_hash(password))
        )
        conn.commit()

        user = conn.execute(
            "SELECT * FROM users WHERE email=?", (email,)
        ).fetchone()

        session["user_id"] = user["id"]
        session["username"] = name

        return jsonify({"message": "Account created successfully!"})

    except sqlite3.IntegrityError:
        return jsonify({"message": "Email already registered."}), 409

    finally:
        conn.close()


@app.route("/login", methods=["POST"])
def login():
    data = request.json

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    conn = database()
    user = conn.execute(
        "SELECT * FROM users WHERE email=?", (email,)
    ).fetchone()
    conn.close()

    if user and check_password_hash(user["password"], password):
        session["user_id"] = user["id"]
        session["username"] = user["name"]

        return jsonify({
            "message": "Login successful!",
            "username": user["name"]
        })

    return jsonify({"message": "Invalid email or password."}), 401


@app.route("/logout")
def logout():
    session.clear()
    return jsonify({"message": "Logged out successfully"})


@app.route("/save-result", methods=["POST"])
def save_result():
    if "user_id" not in session:
        return jsonify({"message": "Please login"}), 401

    data = request.json

    score = int(data.get("score", 0))
    total = int(data.get("total", 0))

    if score < 0 or total < 0 or score > total:
        return jsonify({"message": "Invalid result"}), 400

    conn = database()

    conn.execute(
        "INSERT INTO results(user_id,score,total) VALUES(?,?,?)",
        (session["user_id"], score, total)
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Result saved!"})


@app.route("/my-results")
def my_results():
    if "user_id" not in session:
        return jsonify({"message": "Please login"}), 401

    conn = database()

    results = conn.execute(
        "SELECT score,total FROM results WHERE user_id=? ORDER BY id DESC",
        (session["user_id"],)
    ).fetchall()

    conn.close()

    return jsonify([dict(row) for row in results])


@app.route("/check-login")
def check_login():
    return jsonify({
        "logged_in": "user_id" in session,
        "username": session.get("username")
    })


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)