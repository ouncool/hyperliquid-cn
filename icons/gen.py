import struct, zlib

def make_png(size, r, g, b):
    """Generate a simple solid-color PNG"""
    def chunk(ctype, data):
        c = ctype + data
        return struct.pack('>I', len(data)) + c + struct.pack('>I', zlib.crc32(c) & 0xFFFFFFFF)
    
    header = b'\x89PNG\r\n\x1a\n'
    ihdr = chunk(b'IHDR', struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0))
    raw = b''
    for y in range(size):
        raw += b'\x00' + bytes([r, g, b]) * size
    idat = chunk(b'IDAT', zlib.compress(raw))
    iend = chunk(b'IEND', b'')
    return header + ihdr + idat + iend

# Dark teal background with "中" concept - use a simple color
for sz, fname in [(16, 'icon16.png'), (48, 'icon48.png'), (128, 'icon128.png')]:
    data = make_png(sz, 30, 60, 80)
    with open(f'icons/{fname}', 'wb') as f:
        f.write(data)
    print(f'Created icons/{fname} ({len(data)} bytes)')
