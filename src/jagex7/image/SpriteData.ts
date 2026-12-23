// 858 f.dfi, g.fvj, bootstrap.bmj (module 78)
export interface SpritePixels {
    width: number;
    height: number;
    image: Uint8Array;
    paddingTop?: number;
    paddingLeft?: number;
    paddingRight?: number;
    paddingBottom?: number;
}

export class SpriteData {
    paddingLeft: number;
    paddingRight: number;
    paddingTop: number;
    paddingBottom: number;
    width: number;
    height: number;
    image: Uint8Array<ArrayBuffer>;

    constructor(pixels: SpritePixels) {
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
        this.image = new Uint8Array(pixels.image);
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
        return this.image.buffer;
    }

    member601() {
        let paddingBottom: number;
        const h = new Uint32Array(this.image.buffer);
        for (let g = (this.height >> 1) - 1; g >= 0; g--) {
            let e = g * this.width;
            let d = (this.height - g - 1) * this.width;
            for (let b = -this.width; b < 0; b++) {
                paddingBottom = h[e];
                h[e] = h[d];
                h[d] = paddingBottom;
                ++e;
                ++d;
            }
        }
        paddingBottom = this.paddingTop;
        this.paddingTop = this.paddingBottom;
        this.paddingBottom = paddingBottom;
    }

    member602() {
        const c = new Uint32Array(this.width * this.height);
        const h = new Uint32Array(this.image.buffer);
        let d = 0;
        for (let b = 0; b < this.width; b++) {
            for (let g = this.height - 1; g >= 0; g--) {
                c[d++] = h[b + g * this.width];
            }
        }
        this.image = new Uint8Array(c.buffer);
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
