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
                is_colored = max(r, g, b) - min(r, g, b) > 20
                is_black = r == 0 and g == 0 and b == 0
                if is_colored or is_black:
                    pixels[x, y] = (0, 0, 255, a)

    img.save(image_path)
    print("recolored")

recolor_to_pure_blue('app/bglogo.png')
