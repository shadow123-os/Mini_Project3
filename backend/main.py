from fastapi import FastAPI, File, UploadFile
from PIL import Image, ImageOps
import pytesseract
import io
import platform

app = FastAPI()

# Configure Tesseract for Windows
if platform.system() == "Windows":
    pytesseract.pytesseract.tesseract_cmd = (
        r"C:\Program Files\Tesseract-OCR\tesseract.exe"
    )


@app.get("/")
def home():
    return {"message": "OCR API is running"}


@app.post("/ocr")
async def ocr(file: UploadFile = File(...)):
    contents = await file.read()

    image = Image.open(io.BytesIO(contents))

    # Convert image to grayscale
    image = image.convert("L")

    # Automatically improve image contrast
    image = ImageOps.autocontrast(image)

    # Extract text using Tesseract
    text = pytesseract.image_to_string(image)

    return {"text": text}