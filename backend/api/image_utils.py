from io import BytesIO
from pathlib import Path

from django.core.files.base import ContentFile
from PIL import Image, ImageOps


def compress_image_field(
    field_file,
    *,
    max_width=1400,
    max_height=1400,
    quality=82,
    force=False,
):
    """Resize and compress an ImageField upload to WebP before saving to disk."""
    if not field_file:
        return False
    if not force and getattr(field_file, '_committed', True):
        return False

    ext = Path(field_file.name).suffix.lower()
    if ext == '.svg':
        return False

    try:
        if hasattr(field_file, 'seek'):
            field_file.seek(0)
        with Image.open(field_file) as img:
            img = ImageOps.exif_transpose(img)
            if img.mode in ('RGBA', 'LA') or (
                img.mode == 'P' and 'transparency' in img.info
            ):
                img = img.convert('RGBA')
            elif img.mode != 'RGB':
                img = img.convert('RGB')

            img.thumbnail((max_width, max_height), Image.Resampling.LANCZOS)

            buffer = BytesIO()
            img.save(buffer, format='WEBP', quality=quality, method=6)
    except Exception:
        return False
    finally:
        if hasattr(field_file, 'close'):
            try:
                field_file.close()
            except Exception:
                pass

    stem = Path(field_file.name).stem
    new_name = f'{stem}.webp'
    content = ContentFile(buffer.getvalue(), name=new_name)
    field_file.save(new_name, content, save=False)
    return True
