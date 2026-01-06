from fastapi import FastAPI, UploadFile, File, Query, Response
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from app.model import process_image
import os

app = FastAPI(title = "Background Remover Service")

@app.get("/health")
def health_check(): 
    return  {"status": "operational", "service": "rembg-api"}

@app.post("/remove-bg")
async def remove_background_endpoint(
    file: UploadFile = File(...),
    mode: str = Query("fast", enum=["fast", "high-quality"], description="Tradeoff speed for quality")
):  
    #1. read the file into memory
    image_data = await file.read()
    
    # 2. Process it
    try:
        processed_image = process_image(image_data, mode)
    except Exception as e:
        return {"error": str(e)}

    # 3. Return the image directly (as a PNG response)
    return Response(content=processed_image, media_type="image/png")

# Mount static files
app.mount("/", StaticFiles(directory="static", html=True), name="static")
