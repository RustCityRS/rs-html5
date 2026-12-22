// 858 h.hbr, bootstrap.bje (module 218)
import { Packet } from '../bytepacking/Packet';
import { Zlib } from '../js5/compression/Zlib';
export function PNG(u) {
    const ae = {} as { getPixels: () => any; getWidth: () => any; getHeight: () => any };
    let pixels;
    ae.getPixels = function () {
        return pixels;
    };
    let palette;
    let width;
    ae.getWidth = function () {
        return width;
    };
    let height;
    ae.getHeight = function () {
        return height;
    };
    let bits;
    let colorType;
    const COLORTYPE_GRAYSCALE = 0;
    const COLORTYPE_TRUECOLOR = 2;
    const COLORTYPE_INDEXED = 3;
    const COLORTYPE_GRAYSCALE_ALPHA = 4;
    const COLORTYPE_TRUECOLOR_ALPHA = 6;
    let compressionMethod;
    const r = 0;
    var filterMethod: any;
    const i = 0;
    let interlaceMethod;
    const x = 0;
    const ai = 1;
    let pixelBitlength;
    let pixelBytes;
    const FILTER_NONE = 0;
    const FILTER_SUB = 1;
    const FILTER_UP = 2;
    const FILTER_AVERAGE = 3;
    const FILTER_PAETH = 4;
    let W = false;
    if (u.data !== undefined) {
        const packet = new Packet(undefined, u.data);
        if (u.member2728) {
            W = true;
        }
        packet.g1();
        const magicP = packet.g1();
        const magicN = packet.g1();
        const magicG = packet.g1();
        if (magicP !== 80 || magicN !== 78 || magicG !== 71) {
            throw new Error('1069 ');
        }
        packet.g4();
        let imgData = null;
        while (true) {
            const chunkSize = packet.g4();
            let section = '';
            for (var an = 0; an < 4; an++) {
                section += String.fromCharCode(packet.g1());
            }
            const pos = packet.getPos();
            if (section === 'IHDR') {
                width = packet.g4();
                height = packet.g4();
                bits = packet.g1();
                if (bits !== 8) {
                    throw new Error('1070 ' + bits);
                }
                colorType = packet.g1();
                compressionMethod = packet.g1();
                if (compressionMethod !== r) {
                    throw new Error('1071 ' + compressionMethod);
                }
                filterMethod = packet.g1();
                if (filterMethod !== i) {
                    throw new Error('1072 ' + filterMethod);
                }
                interlaceMethod = packet.g1();
                if (interlaceMethod !== x && interlaceMethod !== ai) {
                    throw new Error('1073 ' + interlaceMethod);
                }
                pixels = new Uint8Array(width * height * 4);
                var bitsPerPixel;
                if (colorType === COLORTYPE_GRAYSCALE) {
                    bitsPerPixel = 1;
                } else if (colorType === COLORTYPE_TRUECOLOR) {
                    bitsPerPixel = 3;
                } else if (colorType === COLORTYPE_INDEXED) {
                    bitsPerPixel = 1;
                } else if (colorType === COLORTYPE_GRAYSCALE_ALPHA) {
                    bitsPerPixel = 2;
                } else if (colorType === COLORTYPE_TRUECOLOR_ALPHA) {
                    bitsPerPixel = 4;
                }
                pixelBitlength = bitsPerPixel * bits;
                pixelBytes = pixelBitlength / 8;
            } else if (section === 'PLTE') {
                const paletteSize = chunkSize / 3;
                palette = new Array(paletteSize);
                for (var an = 0; an < paletteSize; an++) {
                    const col = packet.g3();
                    if (W && col === 0) {
                        palette[an] = 0;
                    } else {
                        palette[an] = (col << 8) | 255;
                    }
                }
            } else if (section === 'IDAT') {
                if (imgData === null) {
                    imgData = new Packet(chunkSize);
                } else {
                    const K = imgData;
                    imgData = new Packet(K.getSize() + chunkSize);
                    imgData.pArrayBuffer(K.getData(), 0, K.getSize());
                }
                imgData.pArrayBuffer(packet.getData(), packet.getPos(), chunkSize);
                packet.setPos(packet.getPos() + chunkSize);
            } else if (section === 'tRNS') {
                if (colorType === COLORTYPE_INDEXED) {
                    for (var an = 0; an < palette.length; an++) {
                        palette[an] &= 4294967040;
                        palette[an] |= packet.g1();
                    }
                } else if (colorType === COLORTYPE_TRUECOLOR) {
                    throw new Error('1074 ');
                } else if (colorType === COLORTYPE_GRAYSCALE) {
                    throw new Error('1075 ');
                } else {
                    throw new Error('1076 ');
                }
            } else if (section === 'IEND') {
                break;
            } else {
                packet.setPos(packet.getPos() + chunkSize);
            }
            if (pos + chunkSize !== packet.getPos()) {
                throw new Error('1077 ' + section);
            }
            const am = packet.g4();
        }
        const g = new Zlib.FlateStream(new Uint8Array(imgData.getData()));
        const R = new Packet(undefined, g.getBytes());
        const ab = new Uint8Array(width * height * (pixelBitlength / 8));
        let y = 0;
        let N = 0;
        while (y < height) {
            var filterMethod: any = R.g1();
            if (filterMethod === FILTER_NONE) {
                for (var an = 0; an < width * pixelBytes; an++) {
                    ab[N++] = R.g1();
                }
            } else if (filterMethod === FILTER_SUB) {
                for (var an = 0; an < width * pixelBytes; an++) {
                    var al = R.g1();
                    var n = an < pixelBytes ? 0 : ab[N - pixelBytes];
                    ab[N++] = (al + n) & 255;
                }
            } else if (filterMethod === FILTER_UP) {
                for (var an = 0; an < width * pixelBytes; an++) {
                    var al = R.g1();
                    var ah = y <= 0 ? 0 : ab[N - width * pixelBytes];
                    ab[N++] = (al + ah) & 255;
                }
            } else if (filterMethod === FILTER_AVERAGE) {
                for (var an = 0; an < width * pixelBytes; an++) {
                    var al = R.g1();
                    var n = an < pixelBytes ? 0 : ab[N - pixelBytes];
                    var ah = y <= 0 ? 0 : ab[N - width * pixelBytes];
                    const E = Math.floor((n + ah) / 2);
                    ab[N++] = (al + E) & 255;
                }
            } else if (filterMethod === FILTER_PAETH) {
                for (var an = 0; an < width * pixelBytes; an++) {
                    var al = R.g1();
                    var n = an < pixelBytes ? 0 : ab[N - pixelBytes];
                    var ah = y <= 0 ? 0 : ab[N - width * pixelBytes];
                    const ag = y <= 0 || an < pixelBytes ? 0 : ab[N - width * pixelBytes - pixelBytes];
                    const ad = n + ah - ag;
                    const J = Math.abs(ad - n);
                    const I = Math.abs(ad - ah);
                    const G = Math.abs(ad - ag);
                    var L;
                    if (J <= I && J <= G) {
                        L = n;
                    } else if (I <= G) {
                        L = ah;
                    } else {
                        L = ag;
                    }
                    ab[N++] = (al + L) & 255;
                }
            } else {
                throw new Error('1078 ' + filterMethod);
            }
            y++;
        }
        if (N !== width * height * (pixelBitlength / 8)) {
            throw new Error('1079 ' + N);
        }
        const scanlines = new Packet(undefined, ab.buffer);
        if (colorType === COLORTYPE_GRAYSCALE) {
            for (var an = 0; an < width * height; an++) {
                var D = scanlines.g1();
                pixels[an * 4 + 0] = D;
                pixels[an * 4 + 1] = D;
                pixels[an * 4 + 2] = D;
                pixels[an * 4 + 3] = 255;
            }
        } else if (colorType === COLORTYPE_TRUECOLOR) {
            for (var an = 0; an < width * height; an++) {
                pixels[an * 4 + 0] = scanlines.g1();
                pixels[an * 4 + 1] = scanlines.g1();
                pixels[an * 4 + 2] = scanlines.g1();
                if (W && pixels[an * 4] === 0 && pixels[an * 4 + 1] === 0 && pixels[an * 4 + 2] === 0) {
                    pixels[an * 4 + 3] = 0;
                } else {
                    pixels[an * 4 + 3] = 255;
                }
            }
        } else if (colorType === COLORTYPE_INDEXED) {
            for (var an = 0; an < width * height; an++) {
                const V = palette[scanlines.g1()];
                if (V === undefined) {
                    throw new Error('1080 ');
                }
                pixels[an * 4 + 0] = (V >> 24) & 255;
                pixels[an * 4 + 1] = (V >> 16) & 255;
                pixels[an * 4 + 2] = (V >> 8) & 255;
                pixels[an * 4 + 3] = V & 255;
            }
        } else if (colorType === COLORTYPE_GRAYSCALE_ALPHA) {
            for (var an = 0; an < width * height; an++) {
                var D = scanlines.g1();
                pixels[an * 4 + 0] = D;
                pixels[an * 4 + 1] = D;
                pixels[an * 4 + 2] = D;
                pixels[an * 4 + 3] = scanlines.g1();
            }
        } else if (colorType === COLORTYPE_TRUECOLOR_ALPHA) {
            for (var an = 0; an < width * height; an++) {
                pixels[an * 4 + 0] = scanlines.g1();
                pixels[an * 4 + 1] = scanlines.g1();
                pixels[an * 4 + 2] = scanlines.g1();
                pixels[an * 4 + 3] = scanlines.g1();
            }
        }
        if (scanlines.getPos() !== scanlines.getSize()) {
            throw new Error('1081 ');
        }
    } else {
        throw new Error('1082 ');
    }
    u = undefined;
    return ae;
}
