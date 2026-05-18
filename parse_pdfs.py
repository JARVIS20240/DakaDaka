import sys
import requests
import io
from PyPDF2 import PdfReader

urls = [
    "https://ugc.production.linktr.ee/c519a751-7532-47d5-850e-9f3cc419d1df_A-la-carte-20.04-INDsgn.pdf",
    "https://ugc.production.linktr.ee/160d650b-2b77-4842-8c61-0615a2874896_Sunday-Supra-15.03.26.Canva.pdf",
    "https://ugc.production.linktr.ee/3999b722-bab5-4d90-9e32-e1bd9db6479c_DD-Lunch-Pre-theater.SetLunch-A4Menu.pdf--1-.pdf",
    "https://ugc.production.linktr.ee/1c06fc3d-0593-41c9-989d-f049cb85d6d1_DD-Supra1-6Peoplec28.04.26-New.pdf"
]

def main():
    for i, url in enumerate(urls):
        print(f"\n\n=== PDF {i + 1} ===")
        try:
            response = requests.get(url)
            response.raise_for_status()
            reader = PdfReader(io.BytesIO(response.content))
            text = ""
            for page in reader.pages:
                text += page.extract_text() + "\n"
            print(text)
        except Exception as e:
            print(f"Error parsing {url}: {e}")

if __name__ == "__main__":
    main()
