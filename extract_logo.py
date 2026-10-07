import re

# Read the HTML file
with open(r"C:\Users\emmid\AppData\Local\Packages\5319275A.WhatsAppDesktop_cv1g1gvanyjgm\LocalState\sessions\D452AD7D948735956055A3573F6B8D9ACE000B15\transfers\2026-41\varna-creative-agency-brochure-updated.html", "r", encoding="utf-8") as f:
    content = f.read()

# Extract logo
match = re.search(r'<img class="logo-img" src="data:image/png;base64,([^"]+)"', content)
if match:
    import base64
    img_data = base64.b64decode(match.group(1))
    with open("logo.png", "wb") as f:
        f.write(img_data)
    print("Logo extracted to logo.png")
else:
    print("Logo not found")
