from rembg import remove
from PIL import Image
import io 
import time

def process_image(image_bytes: bytes, mode: str) -> bytes: 
    """
    Removes background from image
    mode: 'fast' (resize to 512px) or 'high-quality' (original size)
    """
    start_time = time.time()

    #1. convert bytes to PIL Image (refers to the primary object used by Python Imaging Library (Pillow))
    #to represent and manipulate an image in your code
    input_image = Image.open(io.BytesIO(image_bytes))
    original_size = input_image.size

    #handle 'Fast' mode tradeoff
    if mode == 'fast':
        #resize to max 512px width/height to speed up inference
        input_image.thumbnail((512, 512))
    
    #3. Run the model
    output_image = remove(input_image)

    #4. Convert back to bytes
    output_buffer = io.BytesIO()
    output_image.save(output_buffer, format='PNG')
    output_bytes = output_buffer.getvalue()

    #log the performance 
    duration = time.time() - start_time
    print(f"[{mode.upper()}] Input: {original_size} -> Processed: {input_image.size} | Time: {duration:.4f}s")

    return output_bytes
