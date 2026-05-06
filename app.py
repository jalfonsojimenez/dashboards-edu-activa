from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# -----------------------------------------------------------------------------
# MOCK DATA
# -----------------------------------------------------------------------------
# Esta estructura simula lo que luego debe salir de queries reales en Flask.
# React/Vite espera una lista de objetos con estos campos.

DASHBOARD_DATA = [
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
        "resourceType": "caso",
        "topicId": "liderazgo",
        "topicName": "Liderazgo",
        "professorId": "jorge-gonzalez",
        "professorName": "Jorge Alfonso González González",
        "courseId": "liderazgo-empresarial-1",
        "courseName": "Liderazgo empresarial 1",
        "resourceId": "porcicola-a",
        "resourceName": "Porcícola A",
        "scores": [82, 79, 84, 88, 92, 76],
    },
    {
        "id": "r3",
        "resourceType": "caso",
        "topicId": "administracion",
        "topicName": "Administración",
        "professorId": "jorge-gonzalez",
        "professorName": "Jorge Alfonso González González",
        "courseId": "gestion-operativa",
        "courseName": "Gestión operativa",
        "resourceId": "arqueo-caja-v2",
        "resourceName": "Arqueo de caja V2",
        "scores": [70, 70, 70, 0, 0, 70, 70, 0, 70, 70],
    },
    {
        "id": "r4",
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
    {
        "id": "r5",
        "resourceType": "caso",
        "topicId": "administracion",
        "topicName": "Administración",
        "professorId": "maria-lopez",
        "professorName": "María Fernanda López",
        "courseId": "evaluacion-mba-ubs",
        "courseName": "Evaluación de medio término MBA/UBS",
        "resourceId": "simulacion-competencias",
        "resourceName": "Simulación para evaluación de competencias",
        "scores": [70, 45, 80, 77, 44, 30, 20, 89, 94, 24, 66],
    },
    {
        "id": "r6",
        "resourceType": "simulador",
        "topicId": "estrategia",
        "topicName": "Estrategia",
        "professorId": "carlos-ramirez",
        "professorName": "Carlos Ramírez",
        "courseId": "cadac-2026",
        "courseName": "CADAC 2026",
        "resourceId": "luxtronix-b",
        "resourceName": "Luxtronix B",
        "scores": [80, 77, 60, 33, 85, 73, 80],
    },
    {
        "id": "r7",
        "resourceType": "caso",
        "topicId": "liderazgo",
        "topicName": "Liderazgo",
        "professorId": "carlos-ramirez",
        "professorName": "Carlos Ramírez",
        "courseId": "liderazgo-equipos",
        "courseName": "Liderazgo de equipos",
        "resourceId": "muebles-valdovinos",
        "resourceName": "Muebles Valdovinos",
        "scores": [64, 68, 71, 75, 82, 78],
    },
    {
        "id": "r8",
        "resourceType": "caso",
        "topicId": "estrategia",
        "topicName": "Estrategia",
        "professorId": "ana-torres",
        "professorName": "Ana Torres",
        "courseId": "estrategia-competitiva",
        "courseName": "Estrategia competitiva",
        "resourceId": "calzamex-a",
        "resourceName": "Calzamex A",
        "scores": [91, 87, 84, 79, 88, 92, 76],
    },
    {
        "id": "r9",
        "resourceType": "caso",
        "topicId": "estrategia",
        "topicName": "Estrategia",
        "professorId": "ana-torres",
        "professorName": "Ana Torres",
        "courseId": "estrategia-competitiva",
        "courseName": "Estrategia competitiva",
        "resourceId": "calzamex-b",
        "resourceName": "Calzamex B",
        "scores": [78, 81, 84, 90, 72, 88],
    },
]


EXECUTIVE_SUMMARY_DATA = [
    {
        "id": "rep-1",
        "professorId": "jorge-gonzalez",
        "professorName": "Jorge Alfonso González González",
        "courseId": "gestion-operativa",
        "courseName": "Gestión operativa",
        "caseId": "arqueo-caja-v2",
        "caseName": "Arqueo de caja V2",
        "sections": [
            {
                "key": "introduccion",
                "title": "Introducción",
                "content": "El curso Gestión operativa presenta un análisis inicial de respuestas relacionadas con arqueo de caja, ética administrativa y toma de decisiones.",
            },
            {
                "key": "resultados-generales",
                "title": "Resultados Generales",
                "content": "Se observa participación activa, aunque el rendimiento general se concentra en niveles básicos. Conviene reforzar la aplicación de marcos teóricos y argumentación práctica.",
            },
            {
                "key": "analisis-competencias",
                "title": "Análisis por Competencias",
                "content": "Se identifican habilidades de toma de decisiones éticas, resolución de problemas y análisis de situaciones complejas. Algunos estudiantes privilegian respuestas punitivas sin suficiente análisis contextual.",
            },
            {
                "key": "conclusiones",
                "title": "Conclusiones y Recomendaciones",
                "content": "Se recomienda profundizar en ética profesional, toma de decisiones complejas y retroalimentación individualizada para mejorar el desempeño del grupo.",
            },
        ],
    },
    {
        "id": "rep-2",
        "professorId": "maria-lopez",
        "professorName": "María Fernanda López",
        "courseId": "administracion-3",
        "courseName": "Administración 3",
        "caseId": "sim-negociacion",
        "caseName": "Simulación de negociación",
        "sections": [
            {
                "key": "introduccion",
                "title": "Introducción",
                "content": "La simulación permitió observar diferencias en negociación, priorización y toma de decisiones en contexto administrativo.",
            },
            {
                "key": "observaciones",
                "title": "Observaciones Generales",
                "content": "Los estudiantes muestran variación importante en profundidad de análisis, claridad argumentativa y manejo de criterios de decisión.",
            },
            {
                "key": "conclusiones",
                "title": "Conclusiones y Recomendaciones",
                "content": "Se recomienda trabajar con criterios de decisión, estructura argumentativa y retroalimentación por competencias.",
            },
        ],
    },
    {
        "id": "rep-3",
        "professorId": "carlos-ramirez",
        "professorName": "Carlos Ramírez",
        "courseId": "cadac-2026",
        "courseName": "CADAC 2026",
        "caseId": "luxtronix-b",
        "caseName": "Luxtronix B",
        "sections": [
            {
                "key": "introduccion",
                "title": "Introducción",
                "content": "El recurso Luxtronix B permite evaluar razonamiento estratégico, análisis de información incompleta y priorización de decisiones.",
            },
            {
                "key": "resultados-generales",
                "title": "Resultados Generales",
                "content": "El grupo muestra desempeño intermedio con algunos estudiantes sobresalientes en análisis estratégico, aunque con debilidades en justificación cuantitativa.",
            },
            {
                "key": "conclusiones",
                "title": "Conclusiones y Recomendaciones",
                "content": "Se recomienda reforzar la relación entre diagnóstico, criterios de decisión y recomendaciones finales.",
            },
        ],
    },
    {
        "id": "rep-4",
        "professorId": "ana-torres",
        "professorName": "Ana Torres",
        "courseId": "estrategia-competitiva",
        "courseName": "Estrategia competitiva",
        "caseId": "calzamex-a",
        "caseName": "Calzamex A",
        "sections": [
            {
                "key": "introduccion",
                "title": "Introducción",
                "content": "El caso Calzamex A permitió analizar decisiones estratégicas en un entorno competitivo con restricciones operativas y comerciales.",
            },
            {
                "key": "resultados-generales",
                "title": "Resultados Generales",
                "content": "El grupo presenta alto desempeño general, especialmente en identificación de problemas y construcción de alternativas estratégicas.",
            },
            {
                "key": "conclusiones",
                "title": "Conclusiones y Recomendaciones",
                "content": "Se recomienda fortalecer el análisis de escenarios y la conexión entre estrategia comercial, operaciones y sostenibilidad financiera.",
            },
        ],
    },
]


# -----------------------------------------------------------------------------
# API ROUTES
# -----------------------------------------------------------------------------

@app.get("/api/health")
def health_check():
    return jsonify({"ok": True, "message": "SIEAC dashboard mock API running"})


@app.get("/api/dashboard/institution")
def dashboard_institution():
    """Datos agregados para el dashboard institucional."""
    return jsonify(DASHBOARD_DATA)


@app.get("/api/dashboard/professor/<professor_id>")
def dashboard_professor(professor_id):
    """Datos del dashboard filtrados por profesor."""
    filtered = [
        item for item in DASHBOARD_DATA
        if item["professorId"] == professor_id
    ]
    return jsonify(filtered)


@app.get("/api/executive-summary/institution")
def executive_summary_institution():
    """Resumen ejecutivo institucional con todos los profesores."""
    return jsonify(EXECUTIVE_SUMMARY_DATA)


@app.get("/api/executive-summary/professor/<professor_id>")
def executive_summary_professor(professor_id):
    """Resumen ejecutivo filtrado por profesor."""
    filtered = [
        item for item in EXECUTIVE_SUMMARY_DATA
        if item["professorId"] == professor_id
    ]
    return jsonify(filtered)


if __name__ == "__main__":
    app.run(debug=True, port=5001)
