from flask import Flask, render_template, request, jsonify
import spacy

app = Flask(__name__)

# Load spaCy English model
nlp = spacy.load("en_core_web_sm")

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/analyze", methods=["POST"])
def analyze():
    text = request.json["text"]
    doc = nlp(text)

    entities = []
    for ent in doc.ents:
        entities.append({
            "text": ent.text,
            "label": ent.label_
        })

    return jsonify({"entities": entities})

if __name__ == "__main__":
    app.run(debug=True)