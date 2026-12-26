// 855 obf: f.dfi
export class SpriteData {
    // 855 obf: f.dfi.width
    width: number;
    // 855 obf: f.dfi.height
    height: number;
    // 855 obf: f.dfi._ehb
    paddingLeft: number;
    // 855 obf: f.dfi._ehd
    paddingRight: number;
    // 855 obf: f.dfi._ehf
    paddingTop: number;
    // 855 obf: f.dfi._ehh
    paddingBottom: number;
    // 855 obf: f.dfi.image
    image: Uint8Array;

    // 855 obf: f.dfi.<init>
    constructor(arg0: {
        // 855 obf: f.width
        width: number;
        // 855 obf: f.height
        height: number;
        // 855 obf: f.image
        image: ArrayBuffer | ArrayLike<number>;
        // 855 obf: f._ehb
        paddingLeft?: number;
        // 855 obf: f._ehd
        paddingRight?: number;
        // 855 obf: f._ehf
        paddingTop?: number;
        // 855 obf: f._ehh
        paddingBottom?: number;
    }) {
        if (arg0.width === undefined || arg0.height === undefined || arg0.image === undefined) {
            throw new Error('1704 ');
        }
        this.paddingLeft = 0;
        this.paddingRight = 0;
        this.paddingTop = 0;
        this.paddingBottom = 0;
        this.width = arg0.width;
        this.height = arg0.height;
        if (arg0.paddingLeft !== undefined) {
            this.paddingLeft = arg0.paddingLeft;
        }
        if (arg0.paddingRight !== undefined) {
            this.paddingRight = arg0.paddingRight;
        }
        if (arg0.paddingTop !== undefined) {
            this.paddingTop = arg0.paddingTop;
        }
        if (arg0.paddingBottom !== undefined) {
            this.paddingBottom = arg0.paddingBottom;
        }
        this.image = new Uint8Array(arg0.image);
    }

    // 855 obf: f.dfi._ke
    getWidth(): number {
        return this.width;
    }

    // 855 obf: f.dfi._kg
    getHeight(): number {
        return this.height;
    }

    // 855 obf: f.dfi._ehj
    method_5534(): { left: number; right: number; top: number; bottom: number } {
        return {
            left: this.paddingLeft,
            right: this.paddingRight,
            top: this.paddingTop,
            bottom: this.paddingBottom
        };
    }

    // 855 obf: f.dfi._ehk
    method_5535(): number {
        return this.paddingLeft + this.width + this.paddingRight;
    }

    // 855 obf: f.dfi._internal_ehl
    _internal_ehl(): number {
        return this.paddingBottom + this.height + this.paddingTop;
    }

    // 855 obf: f.dfi._wq
    getRGBA(): unknown {
        return this.image.buffer;
    }

    // 855 obf: f.dfi._ehm
    method_5536(): void {
        let var1: number;
        const var2 = new Uint32Array(this.image.buffer);
        for (let var3 = (this.height >> 1) - 1; var3 >= 0; var3--) {
            let var4 = var3 * this.width;
            let var5 = (this.height - var3 - 1) * this.width;
            for (let var6 = -this.width; var6 < 0; var6++) {
                var1 = var2[var4];
                var2[var4] = var2[var5];
                var2[var5] = var1;
                ++var4;
                ++var5;
            }
        }
        var1 = this.paddingTop;
        this.paddingTop = this.paddingBottom;
        this.paddingBottom = var1;
    }

    // 855 obf: f.dfi._eho
    method_5537(): void {
        const var1 = new Uint32Array(this.width * this.height);
        const var2 = new Uint32Array(this.image.buffer);
        let var3 = 0;
        for (let var4 = 0; var4 < this.width; var4++) {
            for (let var5 = this.height - 1; var5 >= 0; var5--) {
                var1[var3++] = var2[var4 + var5 * this.width];
            }
        }
        this.image = new Uint8Array(var1.buffer);
        let var6 = this.paddingTop;
        this.paddingTop = this.paddingLeft;
        this.paddingLeft = this.paddingBottom;
        this.paddingBottom = this.paddingRight;
        this.paddingRight = var6;
        var6 = this.height;
        this.height = this.width;
        this.width = var6;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
