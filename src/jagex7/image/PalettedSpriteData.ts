// 858 f.dwj, g.emr, bootstrap.hv (module 79)
import type { SpritePixels } from './SpriteData';

export interface PalettedSpritePixels extends SpritePixels {
    palette: number[];
    alpha?: Uint8Array;
}

export class PalettedSpriteData {
    paddingLeft: number;
    paddingRight: number;
    paddingTop: number;
    paddingBottom: number;
    width: number;
    height: number;

    readonly palette: number[];

    image: Uint8Array;
    alpha: Uint8Array | undefined;

    constructor(pixels: PalettedSpritePixels) {
        ((this.paddingLeft = 0), (this.paddingRight = 0), (this.paddingTop = 0), (this.paddingBottom = 0));
        this.width = pixels.width;
        this.height = pixels.height;
        if (pixels.paddingLeft !== undefined) {
            this.paddingLeft = pixels.paddingLeft;
        }
        if (pixels.paddingRight !== undefined) {
            this.paddingRight = pixels.paddingRight;
        }
        if (pixels.paddingTop !== undefined) {
            this.paddingTop = pixels.paddingTop;
        }
        if (pixels.paddingBottom !== undefined) {
            this.paddingBottom = pixels.paddingBottom;
        }
        this.palette = pixels.palette;
        this.image = pixels.image;
        if (pixels.alpha !== undefined) {
            this.alpha = pixels.alpha;
        }
    }

    getWidth() {
        return this.width;
    }

    getHeight() {
        return this.height;
    }

    member595() {
        return {
            left: this.paddingLeft,
            right: this.paddingRight,
            top: this.paddingTop,
            bottom: this.paddingBottom
        };
    }

    clearPadding(): void {
        this.paddingLeft = this.paddingRight = this.paddingTop = this.paddingBottom = 0;
    }

    member598() {
        return this.paddingLeft + this.width + this.paddingRight;
    }

    member599() {
        return this.paddingBottom + this.height + this.paddingTop;
    }

    getRGBA() {
        const b = new Uint8Array(this.width * this.height * 4);
        for (let c = 0; c < this.width * this.height; c++) {
            b[c * 4] = (this.palette[this.image[c]] & 16711680) >>> 16;
            b[c * 4 + 1] = (this.palette[this.image[c]] & 65280) >>> 8;
            b[c * 4 + 2] = this.palette[this.image[c]] & 255;
            if (this.alpha !== undefined) {
                b[c * 4 + 3] = this.alpha[c];
            } else if (this.image[c] === 0) {
                b[c * 4 + 3] = 0;
            } else {
                b[c * 4 + 3] = 255;
            }
        }
        return b.buffer;
    }

    member601() {
        let paddingBottom: number;
        for (let g = (this.height >> 1) - 1; g >= 0; g--) {
            let e = g * this.width;
            let d = (this.height - g - 1) * this.width;
            for (let b = -this.width; b < 0; b++) {
                paddingBottom = this.image[e];
                this.image[e] = this.image[d];
                this.image[d] = paddingBottom;
                if (this.alpha !== undefined) {
                    paddingBottom = this.alpha[e];
                    this.alpha[e] = this.alpha[d];
                    this.alpha[d] = paddingBottom;
                }
                ++e;
                ++d;
            }
        }
        paddingBottom = this.paddingTop;
        this.paddingTop = this.paddingBottom;
        this.paddingBottom = paddingBottom;
    }

    member602() {
        const image = new Uint8Array(this.width * this.height);
        let d = 0;
        for (let b = 0; b < this.width; b++) {
            for (let h = this.height - 1; h >= 0; h--) {
                image[d++] = this.image[b + h * this.width];
            }
        }
        const alpha = this.image;
        this.image = image;
        if (this.alpha !== undefined) {
            d = 0;
            for (let b = 0; b < this.width; b++) {
                for (let h = this.height - 1; h >= 0; h--) {
                    alpha[d++] = this.alpha[b + h * this.width];
                }
            }
            this.alpha = alpha;
        }
        let height = this.paddingTop;
        this.paddingTop = this.paddingLeft;
        this.paddingLeft = this.paddingBottom;
        this.paddingBottom = this.paddingRight;
        this.paddingRight = height;
        height = this.height;
        this.height = this.width;
        this.width = height;
    }
}
