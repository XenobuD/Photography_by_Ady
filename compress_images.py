#!/usr/bin/env python3
"""
Script pentru comprimarea automată a imaginilor statice
Reduce dimensiunea pozelor din Imagini/, Add la index/, image 4 slider/
"""

from PIL import Image
import os
import sys

# Configurare
MAX_WIDTH = 2000  # Lățime maximă
QUALITY = 85  # Calitate JPEG (1-100)
MAX_SIZE_MB = 5  # Dimensiune maximă țintă în MB

# Foldere de procesat
FOLDERS = [
    'Imagini',
    'Add la index',
    'image 4 slider',
    'Imagini Despre',
    'Flip Image'
]

def compress_image(image_path):
    """Comprimă o imagine dacă este prea mare"""
    try:
        # Verifică dimensiunea fișierului
        file_size_mb = os.path.getsize(image_path) / (1024 * 1024)

        if file_size_mb < MAX_SIZE_MB:
            print(f"OK: {image_path} ({file_size_mb:.2f}MB)")
            return

        print(f"Comprimare: {image_path} ({file_size_mb:.2f}MB)...")

        # Deschide imaginea
        img = Image.open(image_path)

        # Convertește RGBA în RGB dacă e necesar
        if img.mode in ('RGBA', 'LA', 'P'):
            background = Image.new('RGB', img.size, (255, 255, 255))
            if img.mode == 'P':
                img = img.convert('RGBA')
            background.paste(img, mask=img.split()[-1] if img.mode == 'RGBA' else None)
            img = background

        # Redimensionează dacă e prea mare
        if img.width > MAX_WIDTH:
            ratio = MAX_WIDTH / img.width
            new_height = int(img.height * ratio)
            img = img.resize((MAX_WIDTH, new_height), Image.Resampling.LANCZOS)

        # Salvează cu comprimare
        img.save(image_path, 'JPEG', quality=QUALITY, optimize=True)

        new_size_mb = os.path.getsize(image_path) / (1024 * 1024)
        print(f"Succes: {file_size_mb:.2f}MB -> {new_size_mb:.2f}MB")

    except Exception as e:
        print(f"Eroare la {image_path}: {e}")

def main():
    """Procesează toate imaginile din folderele specificate"""
    print("Comprimare imagini statice pentru Photography by Ady\n")

    # Verifică dacă există Pillow
    try:
        from PIL import Image
    except ImportError:
        print("Pillow nu este instalat!")
        print("Ruleaza: pip install Pillow")
        sys.exit(1)

    total_processed = 0

    for folder in FOLDERS:
        folder_path = os.path.join(os.getcwd(), folder)

        if not os.path.exists(folder_path):
            print(f"Folder inexistent: {folder}")
            continue

        print(f"\nProcesare folder: {folder}")

        for root, _, files in os.walk(folder_path):
            for file in files:
                if file.lower().endswith(('.jpg', '.jpeg', '.png')):
                    image_path = os.path.join(root, file)
                    compress_image(image_path)
                    total_processed += 1

    print(f"\nFinalizat! {total_processed} imagini procesate.")

if __name__ == '__main__':
    main()
