import urllib.request
import re
# Pexels sets some protection, scrape from mixkit or coverr
url = "https://mixkit.co/free-stock-video/business/"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    # Find any video URL
    match = re.search(r'https://assets\.mixkit\.co/videos/preview/[a-zA-Z0-9-]+\.mp4', html)
    if match:
        vid_url = match.group(0)
        print(f"Downloading {vid_url}...")
        urllib.request.urlretrieve(vid_url, "public/showreel.mp4")
        print("Success")
    else:
        print("No video URL found")
except Exception as e:
    print(f"Error: {e}")
