// 780 obf: g.emr
export class PalettedSpriteData {
    // 780 obf: g.emr.width
    width: number;
    // 780 obf: g.emr.height
    height: number;
    // 780 obf: g.emr._ehb
    paddingLeft: number;
    // 780 obf: g.emr._ehd
    paddingRight: number;
    // 780 obf: g.emr._ehf
    paddingTop: number;
    // 780 obf: g.emr._ehh
    paddingBottom: number;
    // 780 obf: g.emr._ibd
    palette: number[];
    // 780 obf: g.emr.image
    image: Uint8Array;
    // 780 obf: g.emr.alpha
    alpha!: Uint8Array;

    // 780 obf: g.emr.<init>
    constructor(arg0: PalettedSpriteData) {
        if (arg0.width === undefined || arg0.height === undefined || arg0.palette === undefined || arg0.image === undefined) {
            throw new Error('2577 ');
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
        this.palette = arg0.palette;
        this.image = arg0.image;
        if (arg0.alpha !== undefined) {
            this.alpha = arg0.alpha;
        }
    }

    // 780 obf: g.emr._ke
    getWidth(): number {
        return this.width;
    }

    // 780 obf: g.emr._kg
    getHeight(): number {
        return this.height;
    }

    // 780 obf: g.emr._ehj
    method_6328(): { left: number; right: number; top: number; bottom: number } {
        return {
            left: this.paddingLeft,
            right: this.paddingRight,
            top: this.paddingTop,
            bottom: this.paddingBottom
        };
    }

    // 780 obf: g.emr._ibe
    method_6373(): void {
        this.paddingLeft = this.paddingRight = this.paddingTop = this.paddingBottom = 0;
    }

    // 780 obf: g.emr._ehk
    method_6329(): number {
        return this.paddingLeft + this.width + this.paddingRight;
    }

    // 780 obf: g.emr._ehl
    method_6330(): number {
        return this.paddingBottom + this.height + this.paddingTop;
    }

    // 780 obf: g.emr._wq
    getRGBA(): ArrayBuffer {
        const var1 = new Uint8Array(this.width * this.height * 4);
        for (let var2 = 0; var2 < this.width * this.height; var2++) {
            var1[var2 * 4] = (this.palette[this.image[var2]] & 0xff0000) >>> 16;
            var1[var2 * 4 + 1] = (this.palette[this.image[var2]] & 65280) >>> 8;
            var1[var2 * 4 + 2] = this.palette[this.image[var2]] & 255;
            if (this.alpha !== undefined) {
                var1[var2 * 4 + 3] = this.alpha[var2];
            } else if (this.image[var2] === 0) {
                var1[var2 * 4 + 3] = 0;
            } else {
                var1[var2 * 4 + 3] = 255;
            }
        }
        return var1.buffer;
    }

    // 780 obf: g.emr._ehm
    method_6331(): void {
        let var1: number;
        for (let var2 = (this.height >> 1) - 1; var2 >= 0; var2--) {
            let var3 = var2 * this.width;
            let var4 = (this.height - var2 - 1) * this.width;
            for (let var5 = -this.width; var5 < 0; var5++) {
                var1 = this.image[var3];
                this.image[var3] = this.image[var4];
                this.image[var4] = var1;
                if (this.alpha !== undefined) {
                    var1 = this.alpha[var3];
                    this.alpha[var3] = this.alpha[var4];
                    this.alpha[var4] = var1;
                }
                ++var3;
                ++var4;
            }
        }
        var1 = this.paddingTop;
        this.paddingTop = this.paddingBottom;
        this.paddingBottom = var1;
    }

    // 780 obf: g.emr._eho
    method_6332(): void {
        const var1 = new Uint8Array(this.width * this.height);
        let var2 = 0;
        for (let var3 = 0; var3 < this.width; var3++) {
            for (let var4 = this.height - 1; var4 >= 0; var4--) {
                var1[var2++] = this.image[var3 + var4 * this.width];
            }
        }
        const var5 = this.image;
        this.image = var1;
        if (this.alpha !== undefined) {
            var2 = 0;
            for (let var6 = 0; var6 < this.width; var6++) {
                for (let var7 = this.height - 1; var7 >= 0; var7--) {
                    var5[var2++] = this.alpha[var6 + var7 * this.width];
                }
            }
            this.alpha = var5;
        }
        let var8 = this.paddingTop;
        this.paddingTop = this.paddingLeft;
        this.paddingLeft = this.paddingBottom;
        this.paddingBottom = this.paddingRight;
        this.paddingRight = var8;
        var8 = this.height;
        this.height = this.width;
        this.width = var8;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
