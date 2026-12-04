
from fastapi import FastAPI, UploadFile, File, HTTPException
from transformers import BlipProcessor, BlipForConditionalGeneration
from PIL import Image
import torch
import io

app = FastAPI()

model_name = "Salesforce/blip-image-captioning-base"

processor = BlipProcessor.from_pretrained(model_name)
model = BlipForConditionalGeneration.from_pretrained(model_name)

model.eval()


@app.get("/")
def home():
    return {"message": "Photo Caption API is running"}


@app.post("/caption")
async def generate_caption(file: UploadFile = File(...)):
    try:
        contents = await file.read()

        image = Image.open(io.BytesIO(contents)).convert("RGB")

        inputs = processor(
            images=image,
            return_tensors="pt"
        )

        with torch.inference_mode():
            output = model.generate(
                **inputs,
                max_new_tokens=50
            )

        caption = processor.decode(
            output[0],
            skip_special_tokens=True
        )

        return {"caption": caption}

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )
