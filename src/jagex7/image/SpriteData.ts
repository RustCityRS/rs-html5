// 858 f.dfi, g.fvj, bootstrap.bmj (module 78)
export class SpriteData {
    declare paddingLeft: number;
    declare paddingRight: number;
    declare paddingTop: number;
    declare paddingBottom: number;
    declare width: any;
    declare height: any;
    declare image: Uint8Array;
    constructor(b) {
        ((this.paddingLeft = 0), (this.paddingRight = 0), (this.paddingTop = 0), (this.paddingBottom = 0));
        if (b.width !== undefined && b.height !== undefined && b.image !== undefined) {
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
            this.image = new Uint8Array(b.image);
        } else {
            throw new Error('1514 ');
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
        let paddingBottom;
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
