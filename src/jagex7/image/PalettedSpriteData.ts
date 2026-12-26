// 789 obf: bootstrap.rv
export class PalettedSpriteData {
    // 789 obf: bootstrap.rv.width
    width: number;
    // 789 obf: bootstrap.rv.height
    height: number;
    // 789 obf: bootstrap.rv._gch
    paddingLeft: number;
    // 789 obf: bootstrap.rv._gcj
    paddingRight: number;
    // 789 obf: bootstrap.rv._gck
    paddingTop: number;
    // 789 obf: bootstrap.rv._gcl
    paddingBottom: number;
    // 789 obf: bootstrap.rv._gcn
    field_310: number[];
    // 789 obf: bootstrap.rv.image
    image: Uint8Array;
    // 789 obf: bootstrap.rv.alpha
    alpha!: Uint8Array;

    // 789 obf: bootstrap.rv.<init>
    constructor(arg0: PalettedSpriteData) {
        if (arg0.width === undefined || arg0.height === undefined || arg0.field_310 === undefined || arg0.image === undefined) {
            throw new Error('627 ');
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
        this.field_310 = arg0.field_310;
        this.image = arg0.image;
        if (arg0.alpha !== undefined) {
            this.alpha = arg0.alpha;
        }
    }

    // 789 obf: bootstrap.rv._eif
    getWidth(): number {
        return this.width;
    }

    // 789 obf: bootstrap.rv._eih
    getHeight(): number {
        return this.height;
    }

    // 789 obf: bootstrap.rv._gcp
    method_225(): { left: number; field_308: number; top: number; field_309: number } {
        return {
            left: this.paddingLeft,
            field_308: this.paddingRight,
            top: this.paddingTop,
            field_309: this.paddingBottom
        };
    }

    // 789 obf: bootstrap.rv._gcr
    method_230(): void {
        this.paddingLeft = this.paddingRight = this.paddingTop = this.paddingBottom = 0;
    }

    // 789 obf: bootstrap.rv._gcs
    method_226(): number {
        return this.paddingLeft + this.width + this.paddingRight;
    }

    // 789 obf: bootstrap.rv._gcu
    method_227(): number {
        return this.paddingBottom + this.height + this.paddingTop;
    }

    // 789 obf: bootstrap.rv._bbx
    getRGBA(): ArrayBuffer {
        const var1 = new Uint8Array(this.width * this.height * 4);
        for (let var2 = 0; var2 < this.width * this.height; var2++) {
            var1[var2 * 4] = (this.field_310[this.image[var2]] & 0xff0000) >>> 16;
            var1[var2 * 4 + 1] = (this.field_310[this.image[var2]] & 65280) >>> 8;
            var1[var2 * 4 + 2] = this.field_310[this.image[var2]] & 255;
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

    // 789 obf: bootstrap.rv._gcv
    method_228(): void {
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

    // 789 obf: bootstrap.rv._gcw
    method_229(): void {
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
