// 858 f.dwj, g.emr, bootstrap.hv (module 79)
export class PalettedSpriteData {
    declare paddingLeft: number;
    declare paddingRight: number;
    declare paddingTop: number;
    declare paddingBottom: number;
    declare width: any;
    declare height: any;
    declare palette: any;
    declare image: any;
    declare alpha: any;
    constructor(b) {
        ((this.paddingLeft = 0), (this.paddingRight = 0), (this.paddingTop = 0), (this.paddingBottom = 0));
        if (b.width !== undefined && b.height !== undefined && b.palette !== undefined && b.image !== undefined) {
            this.width = b.width;
            this.height = b.height;
            if (b.paddingLeft !== undefined) {
                this.paddingLeft = b.paddingLeft;
            }
            if (b.paddingRight !== undefined) {
                this.paddingRight = b.paddingRight;
            }
            if (b.paddingTop !== undefined) {
                this.paddingTop = b.paddingTop;
            }
            if (b.paddingBottom !== undefined) {
                this.paddingBottom = b.paddingBottom;
            }
            this.palette = b.palette;
            this.image = b.image;
            if (b.alpha !== undefined) {
                this.alpha = b.alpha;
            }
        } else {
            throw new Error('1059 ');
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
    member604() {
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
        let paddingBottom;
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
        for (var b = 0; b < this.width; b++) {
            for (var h = this.height - 1; h >= 0; h--) {
                image[d++] = this.image[b + h * this.width];
            }
        }
        const alpha = this.image;
        this.image = image;
        if (this.alpha !== undefined) {
            d = 0;
            for (var b = 0; b < this.width; b++) {
                for (var h = this.height - 1; h >= 0; h--) {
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
