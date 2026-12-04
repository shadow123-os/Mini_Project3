from fastapi import FastAPI, File, UploadFile
from PIL import Image
import io
import torch
from torchvision.models import (
    mobilenet_v3_small,
    MobileNet_V3_Small_Weights
)

app = FastAPI()

weights = MobileNet_V3_Small_Weights.DEFAULT
model = mobilenet_v3_small(weights=weights)
model.eval()

preprocess = weights.transforms()
categories = weights.meta["categories"]


@app.get("/")
def home():
    return {"message": "MobileNetV3 API is running"}


@app.post("/classify")
async def classify(file: UploadFile = File(...)):
    contents = await file.read()

    image = Image.open(
        io.BytesIO(contents)
    ).convert("RGB")

    input_tensor = preprocess(image).unsqueeze(0)

    with torch.inference_mode():
        output = model(input_tensor)
        probabilities = torch.softmax(output[0], dim=0)

    scores, indices = torch.topk(probabilities, 5)

    predictions = []

    for score, index in zip(scores, indices):
        predictions.append({
            "label": categories[index.item()],
            "confidence": round(score.item() * 100, 2)
        })

    return {"predictions": predictions}