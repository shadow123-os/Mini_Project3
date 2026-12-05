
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
    ├── .env.local
    ├── .gitignore
    ├── package.json
    └── README.md

The .env.local file is created locally and is not
included in the GitHub repository.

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

Run each required backend in a separate terminal.

### OCR Backend

From the backend directory:

    .\venv\Scripts\Activate.ps1
    python -m uvicorn main:app --host 127.0.0.1 --port 8000

This local Python backend is an alternative to the
Dockerized OCR backend.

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
| Docker OCR | POST | /ocr | 8003 |

The Android emulator accesses the local backend servers
using the host address 10.0.2.2.

The default local OCR backend uses port 8000.
The Docker OCR backend is exposed on host port 8003.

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

### Build the Docker Image

Start Docker Desktop.

From the project root:

    cd backend
    docker build -t mini-project3-ocr .

### Run the Docker Container

    docker run -d -p 8003:8000 --name mini-project3-ocr-container mini-project3-ocr

The container runs the FastAPI server on internal port 8000
and exposes it on host port 8003.

### Verify the Running Container

    docker ps

### Access the API

Swagger API documentation:

    http://localhost:8003/docs

OCR endpoint:

    http://localhost:8003/ocr

Android emulator Docker OCR endpoint:

    http://10.0.2.2:8003/ocr

### Configurable OCR Endpoint

The mobile application supports a configurable OCR API
endpoint using an Expo environment variable.

Create a `.env.local` file in the project root containing:

    EXPO_PUBLIC_OCR_URL=http://10.0.2.2:8003/ocr

This configuration connects the Android emulator to the
Dockerized OCR backend without manually changing the
application source code.

Restart Expo after configuring the environment variable:

    npx expo start --clear

Without the environment variable, the application defaults
to the local Python OCR backend on port 8000.

To switch back to the local Python OCR backend, remove
the environment variable or change its value to:

    EXPO_PUBLIC_OCR_URL=http://10.0.2.2:8000/ocr

Restart Expo after changing the configuration.

The `.env.local` file is excluded from Git through
the `.gitignore` configuration.

Expo public environment variables are included in the
application bundle and should not contain secrets.

### Dependency Compatibility

During Docker testing, a compatibility issue between
FastAPI and OpenTelemetry caused HTTP 500 errors.

The issue was resolved by pinning the opentelemetry-api
dependency to version 1.45.3 in requirements.txt
and rebuilding the Docker image.

### Docker Testing Results

- Docker image successfully built.
- Docker container successfully started.
- Swagger API documentation successfully accessed.
- OCR tested using a Walmart receipt image.
- API returned HTTP status 200.
- Text was successfully extracted from the receipt.
- Configurable OCR endpoint successfully implemented.
- Android emulator successfully connected to Docker.
- Extracted text successfully displayed in the mobile application.
- Docker logs confirmed successful POST /ocr requests.

### Verify Docker Logs

    docker logs --tail 15 mini-project3-ocr-container

Successful OCR requests appear in the container logs as:

    POST /ocr HTTP/1.1 200 OK

### Stop the Docker Container

    docker stop mini-project3-ocr-container

### Restart the Docker Container

    docker start mini-project3-ocr-container

### Deployment Status

Local Docker deployment has been successfully tested.

End-to-end communication between the Android mobile
application and the Dockerized OCR backend has also
been successfully tested.

The current Docker configuration supports OCR only.
Machine learning and captioning run separately.

Cloud deployment is pending.

## Conclusion

This project demonstrates the integration of mobile
application development, optical character recognition,
image classification, image captioning, and Python APIs
within a single mobile application.

The project also demonstrates successful containerization,
local Docker deployment, configurable API endpoints,
and end-to-end communication between the mobile
application and the Dockerized OCR backend.
