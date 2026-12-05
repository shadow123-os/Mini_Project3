# Mini Project 3 - AI Photo Processing Application

## Project Overview

This mobile application demonstrates artificial intelligence
and image processing using React Native, Expo, and Python
FastAPI backends.

The application integrates optical character recognition,
image classification, and automatic image captioning
within a single mobile application.

The OCR backend supports local Python execution,
Docker containerization, and cloud deployment using Render.

## Features

### 1. Photo OCR
- Extracts text from selected images using Tesseract OCR.
- Converts images to grayscale.
- Automatically improves image contrast.
- Displays extracted text in the mobile application.
- Supports configurable local, Docker, and cloud API endpoints.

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
- Render
- Git
- GitHub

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
    deactivate

The local OCR Python environment and Windows Tesseract
installation are not required when using the Dockerized
or cloud-hosted OCR backend.

## Running the Application

Run each required local backend in a separate terminal.

### OCR Backend

From the backend directory:

    .\venv\Scripts\Activate.ps1
    python -m uvicorn main:app --host 127.0.0.1 --port 8000

This local Python backend is an alternative to the
Dockerized and cloud-hosted OCR backends.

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

Press `a` in the Expo terminal to launch the application
on the Android emulator.

## API Endpoints

| Feature | Method | Endpoint | Port |
|---|---|---|---|
| Local OCR | POST | /ocr | 8000 |
| Classification | POST | /classify | 8001 |
| Captioning | POST | /caption | 8002 |
| Docker OCR | POST | /ocr | 8003 |
| Render Cloud OCR | POST | /ocr | 443 (HTTPS) |

The Android emulator accesses the local backend servers
using the host address 10.0.2.2.

The default local OCR backend uses port 8000.
The Docker OCR backend is exposed on host port 8003.
The Render cloud OCR backend is accessed using HTTPS.

## Testing

The OCR backend was tested using three Walmart receipt images:

- Full receipt image
- Medium receipt image
- Small receipt image

All three requests returned HTTP status 200.

The machine learning and captioning features were tested
using a cat image and successfully generated predictions
and a descriptive caption.

### Machine Learning Test Results

The MobileNetV3 Small model generated the following
classification results for a cat image:

| Predicted Label | Confidence |
|---|---:|
| Tiger cat | 40.81% |
| Tabby | 34.30% |
| Egyptian cat | 23.12% |
| Tiger | 0.95% |
| Lynx | 0.27% |

### Image Captioning Test Results

The BLIP image captioning model generated the following
description for the selected cat image:

    a cat sitting on the ground with its mouth open

### OCR Accuracy

OCR recognition errors may occur depending on image quality,
text size, contrast, and layout.

A successful HTTP response indicates that the API request
was processed successfully, but does not guarantee that
every character was recognized accurately.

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

Cloud deployment of the OCR backend has been successfully
completed using Render.

## Cloud Deployment on Render

The Dockerized OCR backend has been successfully deployed
to Render as a cloud-hosted web service.

This deployment allows the mobile application to access
the OCR backend over the internet without requiring
a locally running OCR Python server or Docker container.

### Deployment Configuration

| Configuration | Value |
|---|---|
| Hosting Platform | Render |
| Service Name | mini-project3-ocr |
| Source Repository | shadow123-os/Mini_Project3 |
| Runtime | Docker |
| Branch | main |
| Root Directory | backend |
| Docker Build Context | . |
| Dockerfile Path | ./Dockerfile |
| Region | Oregon (US West) |
| Instance Type | Free |
| CPU | 0.1 CPU |
| Memory | 512 MB |
| Monthly Cost | $0 |
| Health Check Path | /docs |
| Auto-Deploy | On Commit |

The Docker build context and Dockerfile path are relative
to the configured backend root directory.

### Cloud API Endpoints

Base URL:

    https://mini-project3-ocr.onrender.com

Swagger API documentation:

    https://mini-project3-ocr.onrender.com/docs

OCR endpoint:

    https://mini-project3-ocr.onrender.com/ocr

The live API and Swagger documentation can be accessed
using the following links:

- [Live OCR API](https://mini-project3-ocr.onrender.com)
- [Swagger API Documentation](https://mini-project3-ocr.onrender.com/docs)

### Verify the Cloud API

Opening the base URL in a web browser returns:

    {"message":"OCR API is running"}

This response confirms that the cloud-hosted FastAPI
application is running.

### Test the Cloud OCR Endpoint

1. Open the cloud Swagger API documentation.
2. Expand the POST /ocr endpoint.
3. Click Try it out.
4. Select an image containing text.
5. Click Execute.
6. Verify the HTTP response status and extracted text.

The cloud OCR endpoint was successfully tested using
a Walmart receipt image and returned HTTP status 200.

### Android Cloud Integration

To connect the Android application to the cloud-hosted
OCR backend, update the `.env.local` file in the project
root with:

    EXPO_PUBLIC_OCR_URL=https://mini-project3-ocr.onrender.com/ocr

Save the file and restart Expo:

    npx expo start --clear

Open the application using the Android emulator.

Navigate to the Photo OCR screen, select an image,
and press Extract Text.

The Android application sends the selected image to
the Render cloud backend using HTTPS.

The backend processes the image using Tesseract OCR
and returns the extracted text to the mobile application.

The local OCR Python server and local Docker container
are not required when using the cloud OCR endpoint.

### Cloud Testing Results

- GitHub repository successfully connected to Render.
- Docker image successfully built on Render.
- Render web service successfully deployed.
- Public API endpoint returned a successful response.
- Swagger API documentation successfully accessed.
- OCR tested using a Walmart receipt image.
- Cloud OCR API returned HTTP status 200.
- Text was successfully extracted from the receipt.
- Configurable cloud OCR endpoint successfully implemented.
- Android application successfully connected to Render.
- Extracted text successfully displayed in the mobile application.
- Render logs confirmed a successful POST /ocr request.

### Verify Render Logs

The Render application logs can be accessed through
the Render dashboard.

1. Open the Render dashboard.
2. Select the mini-project3-ocr web service.
3. Open Logs from the sidebar.
4. Perform an OCR request from the mobile application.
5. Verify the successful POST /ocr request.

The successful cloud request appeared in the Render logs as:

    POST /ocr HTTP/1.1 200 OK

The Render logs provide evidence that the cloud-hosted
backend successfully processed an OCR request.

### OCR Deployment Options

The application supports three OCR deployment configurations.

| Deployment | Android OCR Endpoint |
|---|---|
| Local Python | http://10.0.2.2:8000/ocr |
| Local Docker | http://10.0.2.2:8003/ocr |
| Render Cloud | https://mini-project3-ocr.onrender.com/ocr |

The OCR deployment can be switched by updating the
EXPO_PUBLIC_OCR_URL environment variable in `.env.local`
and restarting Expo.

No application source code changes are required when
switching between these OCR deployment options.

### Cloud Deployment Limitations

- The Render free instance may spin down after inactivity.
- Initial requests may experience delays of 50 seconds or more.
- OCR accuracy depends on image quality and text layout.
- The free instance has limited CPU and memory resources.
- Only the OCR backend is currently deployed to Render.
- Machine learning and captioning continue to run through
  separate local Python FastAPI backends.
- The mobile application requires internet access when
  using the cloud-hosted OCR backend.
- Sensitive documents should not be submitted to the public
  OCR endpoint without appropriate security controls.

## Application Architecture

The application uses a React Native and Expo frontend
that communicates with Python FastAPI backend services.

    React Native / Expo Mobile Application
                    |
                    |
          Main Menu Navigation
                    |
        +-----------+-----------+
        |           |           |
      Photo       Photo       Photo
       OCR         ML        Captions
        |           |           |
        |           |           |
     FastAPI     FastAPI     FastAPI
        |           |           |
    Tesseract   MobileNetV3    BLIP
        |
        +-- Local Python
        |
        +-- Local Docker
        |
        +-- Render Cloud

The OCR feature supports three alternative deployment
configurations.

The machine learning and captioning features communicate
with their respective local FastAPI backend services.

## Final Project Status

| Component | Status |
|---|---|
| React Native Mobile Application | Completed |
| Main Menu Navigation | Completed |
| Photo OCR | Completed |
| Photo Machine Learning | Completed |
| Photo Captions | Completed |
| Local Python Backend Integration | Completed |
| Docker Containerization | Completed |
| Android-to-Docker Integration | Completed |
| Configurable OCR Endpoint | Completed |
| Render OCR Cloud Deployment | Completed |
| Android-to-Cloud OCR Integration | Completed |
| Cloud OCR API Testing | Completed |
| Render Log Verification | Completed |
| ML Cloud Deployment | Not Implemented |
| Caption Cloud Deployment | Not Implemented |

## Conclusion

This project demonstrates the integration of mobile
application development, optical character recognition,
image classification, image captioning, and Python APIs
within a single mobile application.

The project also demonstrates successful containerization,
local Docker deployment, cloud deployment using Render,
configurable API endpoints, and end-to-end communication
between the Android mobile application and local and
cloud-hosted OCR backends.

The OCR feature supports three deployment configurations:
local Python, local Docker, and Render cloud hosting.

Machine learning and image captioning operate through
separate local Python FastAPI backends.

Successful testing demonstrates the integration of
artificial intelligence, mobile application development,
REST APIs, Docker containerization, and cloud computing
within a functional mobile application.
