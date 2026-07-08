from flask import Flask
from flask_restful import Api
from flask_cors import CORS

from src.api.Routes.routes import load_routes

app = Flask(__name__)

# Permitir peticiones desde el frontend
CORS(
    app,
    resources={r"/*": {"origins": "*"}}
)

api = Api(app)

# Cargar rutas del microservicio
load_routes(api)

@app.route("/")
def index():
    return {
        "service": "ws_chatbot",
        "status": "running"
    }

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5001,
        debug=False
    )