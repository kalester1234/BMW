from PIL import Image
import numpy as np

img = Image.open('/Users/intern/.gemini/antigravity-ide/brain/c2b31e26-4121-455c-801e-8c91d3520bfe/bmw_green_1783680655947.png').convert("RGBA")

# Crop out the studio lights. Let's guess bounding box for the car: 
# The car occupies the center. The image is 1024x1024.
img = img.crop((120, 280, 904, 760))

data = np.array(img)
r, g, b, a = data.T

# Identify green screen pixels
# Green > Red + threshold and Green > Blue + threshold
green_mask = (g > r + 30) & (g > b + 30) & (g > 80)

# Make green pixels transparent
data[..., -1][green_mask.T] = 0

img_out = Image.fromarray(data)
img_out.save('/Users/intern/Desktop/vasanth/bmw/public/bmw-back.png')
print("Processed and saved as bmw-back.png")
