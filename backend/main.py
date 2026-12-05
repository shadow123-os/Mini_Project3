
from fastapi import FastAPI, File, UploadFile, HTTPException
from PIL import Image, ImageOps, UnidentifiedImageError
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
    try:
        contents = await file.read()

        # Open the uploaded image
        image = Image.open(io.BytesIO(contents))

        # Correct camera image orientation
        image = ImageOps.exif_transpose(image)

        # Resize large images while preserving aspect ratio
        image.thumbnail((2000, 2000))

        # Convert image to grayscale
        image = image.convert("L")

        # Automatically improve image contrast
        image = ImageOps.autocontrast(image)

        # Extract text using improved OCR configuration
        text = pytesseract.image_to_string(
            image,
            lang="eng",
            config="--psm 6",
            timeout=15
        )

        return {"text": text}

    except UnidentifiedImageError:
        raise HTTPException(
            status_code=400,
            detail="Invalid image file."
        )

    except RuntimeError:
        raise HTTPException(
            status_code=504,
            detail="OCR processing failed or timed out."
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail="OCR processing failed."
        )
