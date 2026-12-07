import os

from django import template

from website.images import thumb_url

register = template.Library()


@register.filter
def thumb(field_file, width=600):
    """{{ obj.image|thumb:600 }} -> URL thumbnail WebP (fallback: URL asli)."""
    try:
        width = int(width)
    except (TypeError, ValueError):
        width = 600
    return thumb_url(field_file, width)


@register.filter
def file_ok(field_file):
    """True bila field file terisi DAN berkasnya benar-benar ada (hindari <img> 404 dari data contoh)."""
    try:
        return bool(field_file) and os.path.exists(field_file.path)
    except Exception:
        return bool(field_file)
