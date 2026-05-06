## README
El dashboard se activa de la siguiente manera:

Hacer una función en python para generar las queries que se necesitan y generar array con diccionario de respuestas como viene el ejemplo:


```
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.get("/api/dashboard/institution")
def dashboard_institution():
    data = [
        {
            "id": "r1",
            "resourceType": "caso",
            "topicId": "estrategia",
            "topicName": "Estrategia",
            "professorId": "jorge-gonzalez",
            "professorName": "Jorge Alfonso González González",
            "courseId": "innovacion-estrategica",
            "courseName": "Innovación estratégica",
            "resourceId": "chateau-fonchereau",
            "resourceName": "Chateau Fonchereau",
            "scores": [45, 67, 77, 88, 90, 45, 40, 67, 80],
        },
        {
            "id": "r2",
            "resourceType": "simulador",
            "topicId": "administracion",
            "topicName": "Administración",
            "professorId": "maria-lopez",
            "professorName": "María Fernanda López",
            "courseId": "administracion-3",
            "courseName": "Administración 3",
            "resourceId": "sim-negociacion",
            "resourceName": "Simulación de negociación",
            "scores": [58, 61, 72, 74, 69, 80, 77],
        },
    ]

    return jsonify(data)


@app.get("/api/dashboard/professor/<professor_id>")
def dashboard_professor(professor_id):
    all_data = [
        {
            "id": "r1",
            "resourceType": "caso",
            "topicId": "estrategia",
            "topicName": "Estrategia",
            "professorId": "jorge-gonzalez",
            "professorName": "Jorge Alfonso González González",
            "courseId": "innovacion-estrategica",
            "courseName": "Innovación estratégica",
            "resourceId": "chateau-fonchereau",
            "resourceName": "Chateau Fonchereau",
            "scores": [45, 67, 77, 88, 90, 45, 40, 67, 80],
        }
    ]

    filtered = [
        item for item in all_data
        if item["professorId"] == professor_id
    ]

    return jsonify(filtered)


if __name__ == "__main__":
    app.run(debug=True, port=5000)
    
```

## Instalación

### Backend

cd backend

python -m venv venv

source venv/bin/activate

pip install -r requirements.txt

python app.py

### Frontend

cd frontend

npm install

npm run dev