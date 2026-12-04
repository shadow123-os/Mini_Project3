# Mini Project 3 - AI Photo Processing Application

## Project Overview

This mobile application demonstrates artificial intelligence
and image processing using React Native, Expo, and Python
FastAPI backends.

## Features

### 1. Photo OCR
- Extracts text from selected images using Tesseract OCR.
- Converts images to grayscale.
- Automatically improves image contrast.
- Displays extracted text in the mobile application.

### 2. Photo Machine Learning
- Uses the pretrained MobileNetV3 Small model.
- Classifies objects in selected images.
- Displays predicted labels and confidence percentages.

### 3. Photo Captions
- Uses the pretrained BLIP image captioning model.
- Automatically generates descriptions of selected images.

### 4. User Interface
- Main menu with three AI features.
- Image selection from the photo gallery.
- Image preview and result display.
- Loading indicators.
- Back to Main Menu navigation.
- Safe area screen alignment.

## Technologies Used

- React Native
- Expo
- Expo Router
- JavaScript
- Python
- FastAPI
- Uvicorn
- Tesseract OCR
- Pillow
- PyTorch
- Torchvision
- Hugging Face Transformers
- MobileNetV3
- BLIP
- Docker

## Project Structure

    Mini_Project3/
    ├── app/
    │   ├── _layout.jsx
    │   ├── index.jsx
    │   ├── photoOCR.jsx
    │   ├── photoML.jsx
    │   └── photoCaptions.jsx
    ├── backend/
    │   ├── main.py
    │   ├── ml_model.py
    │   ├── caption_model.py
    │   ├── requirements.txt
    │   ├── requirements-ml.txt
    │   ├── Dockerfile
    │   └── .dockerignore
    ├── styles/
    │   └── styles.js
    ├── assets/
    ├── .gitignore
    ├── package.json
    └── README.md

## Installation

Install the frontend dependencies from the project root:

    npm install

Install Tesseract OCR on Windows at:

    C:\Program Files\Tesseract-OCR\tesseract.exe

Create the OCR Python environment using Python 3.14:

    cd backend
    py -3.14 -m venv venv
    .\venv\Scripts\Activate.ps1
    python -m pip install -r requirements.txt
    deactivate

Create the ML environment using Python 3.13:

    py -3.13 -m venv ml_env
    .\ml_env\Scripts\Activate.ps1
    python -m pip install -r requirements-ml.txt

## Running the Application

Run each backend in a separate terminal.

### OCR Backend

From the backend directory:

    .\venv\Scripts\Activate.ps1
    python -m uvicorn main:app --host 127.0.0.1 --port 8000

### Machine Learning Backend

From the backend directory:

    .\ml_env\Scripts\Activate.ps1
    python -m uvicorn ml_model:app --host 127.0.0.1 --port 8001

### Caption Backend

From the backend directory:

    .\ml_env\Scripts\Activate.ps1
    python -m uvicorn caption_model:app --host 127.0.0.1 --port 8002

### Mobile Application

From the main project directory:

    npx expo start

Open the application using the Android emulator.

## API Endpoints

| Feature | Method | Endpoint | Port |
|---|---|---|---|
| OCR | POST | /ocr | 8000 |
| Classification | POST | /classify | 8001 |
| Captioning | POST | /caption | 8002 |

The Android emulator accesses the local backend servers
using the host address 10.0.2.2.

## Testing

The OCR backend was tested using three Walmart receipt images:

- Full receipt image
- Medium receipt image
- Small receipt image

All three requests returned HTTP status 200.

The machine learning and captioning features were tested
using a cat image and successfully generated predictions
and a descriptive caption.

OCR recognition errors may occur depending on image quality,
text size, and layout.

## Docker Deployment

The OCR backend includes a Dockerfile and a .dockerignore
file for container-based deployment.

The Dockerfile installs Tesseract OCR and the required
Python dependencies in a Linux environment.

Docker build and cloud deployment testing are pending.

The current Docker configuration supports OCR only.
Machine learning and captioning run separately.

## Conclusion

This project demonstrates the integration of mobile
application development, optical character recognition,
image classification, image captioning, and Python APIs
within a single mobile application.