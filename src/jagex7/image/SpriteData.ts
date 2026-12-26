// 780 obf: bootstrap.bsr
export class SpriteData {
    // 780 obf: bootstrap.bsr.width
    width: number;
    // 780 obf: bootstrap.bsr.height
    height: number;
    // 780 obf: bootstrap.bsr._fzm
    paddingLeft: number;
    // 780 obf: bootstrap.bsr._fzn
    paddingRight: number;
    // 780 obf: bootstrap.bsr._fzp
    paddingTop: number;
    // 780 obf: bootstrap.bsr._fzq
    paddingBottom: number;
    // 780 obf: bootstrap.bsr.image
    image: Uint8Array;

    // 780 obf: bootstrap.bsr.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap.height
        height: number;
        // 780 obf: bootstrap.image
        image: ArrayBuffer | ArrayLike<number>;
        // 780 obf: bootstrap._fzm
        paddingLeft?: number;
        // 780 obf: bootstrap._fzn
        paddingRight?: number;
        // 780 obf: bootstrap._fzp
        paddingTop?: number;
        // 780 obf: bootstrap._fzq
        paddingBottom?: number;
    }) {
        if (arg0.width === undefined || arg0.height === undefined || arg0.image === undefined) {
            throw new Error('1249 ');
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

    // 780 obf: bootstrap.bsr._ege
    getWidth(): number {
        return this.width;
    }

    // 780 obf: bootstrap.bsr._egg
    getHeight(): number {
        return this.height;
    }

    // 780 obf: bootstrap.bsr._fzt
    method_583(): { left: number; field_830: number; top: number; field_831: number } {
        return {
            left: this.paddingLeft,
            field_830: this.paddingRight,
            top: this.paddingTop,
            field_831: this.paddingBottom
        };
    }

    // 780 obf: bootstrap.bsr._fzv
    method_584(): number {
        return this.paddingLeft + this.width + this.paddingRight;
    }

    // 780 obf: bootstrap.bsr._fzw
    method_585(): number {
        return this.paddingBottom + this.height + this.paddingTop;
    }

    // 780 obf: bootstrap.bsr._bcn
    getRGBA(): Uint8Array {
        return this.image;
    }

    // 780 obf: bootstrap.bsr._fzy
    method_586(): void {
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

    // 780 obf: bootstrap.bsr._gaa
    method_587(): void {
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
