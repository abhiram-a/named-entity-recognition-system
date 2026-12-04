## 🧠 Named Entity Recognition (NER) System
A web-based Natural Language Processing (NLP) application that automatically identifies and classifies named entities from unstructured text using spaCy and Flask.

# Features
Named Entity Recognition (NER)
Real-time text analysis
Entity highlighting
Entity statistics
Tabular view of extracted entities
JSON response generation
Responsive user interface

# Technologies Used
Python
Flask
spaCy
HTML
CSS
JavaScript

# Entity Types Supported
PERSON
ORGANIZATION (ORG)
LOCATION (GPE)
DATE
MONEY

# System Workflow
User Input → Flask Backend → spaCy NLP Model → Entity Extraction → JSON Output → Results Display

# Project Structure
named-entity-recognition-system/
│
├── app.py
├── requirements.txt
├── Procfile
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── .ipynb_checkpoints/

# Example Input
Elon Musk founded SpaceX in California in 2002.

# Example Output
# Entity    	Type
Elon Musk	  PERSON
SpaceX	    ORG
California	GPE
2002	      DATE


# Applications
Information Retrieval
Business Intelligence
News Analysis
Document Processing
Chatbots
Content Analytics

# Limitations
Uses a pre-trained spaCy model
Limited support for domain-specific entities
English language focused

# Future Improvements
BERT-based NER
Multilingual Support
PDF Document Analysis
Advanced Analytics Dashboard
Custom Model Training

# Author
Om Sri Abhiram A

# GitHub: https://github.com/abhiram-a
