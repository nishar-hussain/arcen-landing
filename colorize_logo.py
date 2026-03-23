import sys
try:
    from PIL import Image
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow"])
    from PIL import Image

def recolor_to_pure_blue(image_path):
    img = Image.open(image_path).convert('RGBA')
    width, height = img.size
    pixels = img.load()

    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            if a > 0:
                # Check if it's not a grayscale color (i.e., it has color, likely the blue icon)
                if max(r, g, b) - min(r, g, b) > 20:
                    # It's a colored pixel, change it to pure blue scaling by its intensity
                    # To keep antialiasing, we can scale by the brightness of the pixel compared to the original max component
                    l = max(r, g, b)
                    new_r = 0
                    new_g = 0
                    new_b = min(255, int(l * (255 / 229))) # assuming original blue max component was around 229
                    pixels[x, y] = (0, 0, 255, a)

    img.save(image_path)
    print("recolored")

recolor_to_pure_blue('app/bglogo.png')
