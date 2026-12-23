// 858 h.hbr, bootstrap.bje (module 218)
import { Packet } from '../bytepacking/Packet';
import { Zlib } from '../js5/compression/Zlib';

export class PNG {
    private readonly pixels: Uint8Array<ArrayBuffer>;
    private readonly width: number;
    private readonly height: number;

    constructor(options: { data: ArrayBuffer; member2728?: boolean }) {
        let bitsPerPixel: number;
        let al: number;
        let n: number;
        let ah: number;
        let L: number;
        let D: number;
        let palette: number[];
        let bits: number;
        let colorType: number;
        const COLORTYPE_GRAYSCALE = 0;
        const COLORTYPE_TRUECOLOR = 2;
        const COLORTYPE_INDEXED = 3;
        const COLORTYPE_GRAYSCALE_ALPHA = 4;
        const COLORTYPE_TRUECOLOR_ALPHA = 6;
        let compressionMethod: number;
        const r = 0;
        let filterMethod: number;
        const i = 0;
        let interlaceMethod: number;
        const x = 0;
        const ai = 1;
        let pixelBitlength: number;
        let pixelBytes: number;
        const FILTER_NONE = 0;
        const FILTER_SUB = 1;
        const FILTER_UP = 2;
        const FILTER_AVERAGE = 3;
        const FILTER_PAETH = 4;
        let W = false;
        const packet = new Packet(undefined, options.data);
        if (options.member2728) {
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
        let imgData: Packet | null = null;
        while (true) {
            const chunkSize = packet.g4();
            let section = '';
            for (let an = 0; an < 4; an++) {
                section += String.fromCharCode(packet.g1());
            }
            const pos = packet.getPos();
            if (section === 'IHDR') {
                this.width = packet.g4();
                this.height = packet.g4();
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
                this.pixels = new Uint8Array(this.width * this.height * 4);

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
                for (let an = 0; an < paletteSize; an++) {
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
                    const K: Packet = imgData;
                    imgData = new Packet(K.getSize() + chunkSize);
                    imgData.pArrayBuffer(K.getData(), 0, K.getSize());
                }
                imgData.pArrayBuffer(packet.getData(), packet.getPos(), chunkSize);
                packet.setPos(packet.getPos() + chunkSize);
            } else if (section === 'tRNS') {
                if (colorType === COLORTYPE_INDEXED) {
                    for (let an = 0; an < palette.length; an++) {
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
            packet.g4();
        }
        const g = new Zlib.FlateStream(new Uint8Array(imgData.getData()));
        const R = new Packet(undefined, g.getBytes().slice().buffer);
        const ab = new Uint8Array(this.width * this.height * (pixelBitlength / 8));
        let y = 0;
        let N = 0;
        while (y < this.height) {
            const filterMethod = R.g1();
            if (filterMethod === FILTER_NONE) {
                for (let an = 0; an < this.width * pixelBytes; an++) {
                    ab[N++] = R.g1();
                }
            } else if (filterMethod === FILTER_SUB) {
                for (let an = 0; an < this.width * pixelBytes; an++) {
                    al = R.g1();
                    n = an < pixelBytes ? 0 : ab[N - pixelBytes];
                    ab[N++] = (al + n) & 255;
                }
            } else if (filterMethod === FILTER_UP) {
                for (let an = 0; an < this.width * pixelBytes; an++) {
                    al = R.g1();
                    ah = y <= 0 ? 0 : ab[N - this.width * pixelBytes];
                    ab[N++] = (al + ah) & 255;
                }
            } else if (filterMethod === FILTER_AVERAGE) {
                for (let an = 0; an < this.width * pixelBytes; an++) {
                    al = R.g1();
                    n = an < pixelBytes ? 0 : ab[N - pixelBytes];
                    ah = y <= 0 ? 0 : ab[N - this.width * pixelBytes];
                    const E = Math.floor((n + ah) / 2);
                    ab[N++] = (al + E) & 255;
                }
            } else if (filterMethod === FILTER_PAETH) {
                for (let an = 0; an < this.width * pixelBytes; an++) {
                    al = R.g1();
                    n = an < pixelBytes ? 0 : ab[N - pixelBytes];
                    ah = y <= 0 ? 0 : ab[N - this.width * pixelBytes];
                    const ag = y <= 0 || an < pixelBytes ? 0 : ab[N - this.width * pixelBytes - pixelBytes];
                    const ad = n + ah - ag;
                    const J = Math.abs(ad - n);
                    const I = Math.abs(ad - ah);
                    const G = Math.abs(ad - ag);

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
        if (N !== this.width * this.height * (pixelBitlength / 8)) {
            throw new Error('1079 ' + N);
        }
        const scanlines = new Packet(undefined, ab.buffer);
        if (colorType === COLORTYPE_GRAYSCALE) {
            for (let an = 0; an < this.width * this.height; an++) {
                D = scanlines.g1();
                this.pixels[an * 4 + 0] = D;
                this.pixels[an * 4 + 1] = D;
                this.pixels[an * 4 + 2] = D;
                this.pixels[an * 4 + 3] = 255;
            }
        } else if (colorType === COLORTYPE_TRUECOLOR) {
            for (let an = 0; an < this.width * this.height; an++) {
                this.pixels[an * 4 + 0] = scanlines.g1();
                this.pixels[an * 4 + 1] = scanlines.g1();
                this.pixels[an * 4 + 2] = scanlines.g1();
                if (W && this.pixels[an * 4] === 0 && this.pixels[an * 4 + 1] === 0 && this.pixels[an * 4 + 2] === 0) {
                    this.pixels[an * 4 + 3] = 0;
                } else {
                    this.pixels[an * 4 + 3] = 255;
                }
            }
        } else if (colorType === COLORTYPE_INDEXED) {
            for (let an = 0; an < this.width * this.height; an++) {
                const V = palette[scanlines.g1()];
                if (V === undefined) {
                    throw new Error('1080 ');
                }
                this.pixels[an * 4 + 0] = (V >> 24) & 255;
                this.pixels[an * 4 + 1] = (V >> 16) & 255;
                this.pixels[an * 4 + 2] = (V >> 8) & 255;
                this.pixels[an * 4 + 3] = V & 255;
            }
        } else if (colorType === COLORTYPE_GRAYSCALE_ALPHA) {
            for (let an = 0; an < this.width * this.height; an++) {
                D = scanlines.g1();
                this.pixels[an * 4 + 0] = D;
                this.pixels[an * 4 + 1] = D;
                this.pixels[an * 4 + 2] = D;
                this.pixels[an * 4 + 3] = scanlines.g1();
            }
        } else if (colorType === COLORTYPE_TRUECOLOR_ALPHA) {
            for (let an = 0; an < this.width * this.height; an++) {
                this.pixels[an * 4 + 0] = scanlines.g1();
                this.pixels[an * 4 + 1] = scanlines.g1();
                this.pixels[an * 4 + 2] = scanlines.g1();
                this.pixels[an * 4 + 3] = scanlines.g1();
            }
        }
        if (scanlines.getPos() !== scanlines.getSize()) {
            throw new Error('1081 ');
        }
    }

    getPixels() {
        return this.pixels;
    }

    getWidth() {
        return this.width;
    }

    getHeight() {
        return this.height;
    }
}
