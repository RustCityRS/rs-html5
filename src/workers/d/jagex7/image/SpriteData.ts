// 831 obf: d.dfi
export class SpriteData {
    // 831 obf: d.dfi.width
    width: number;
    // 831 obf: d.dfi.height
    height: number;
    // 831 obf: d.dfi._ehb
    paddingLeft: number;
    // 831 obf: d.dfi._ehd
    paddingRight: number;
    // 831 obf: d.dfi._ehf
    paddingTop: number;
    // 831 obf: d.dfi._ehh
    paddingBottom: number;
    // 831 obf: d.dfi.image
    image: Uint8Array;

    // 831 obf: d.dfi.<init>
    constructor(arg0: {
        // 831 obf: d.width
        width: number;
        // 831 obf: d.height
        height: number;
        // 831 obf: d.image
        image: ArrayBuffer | ArrayLike<number>;
        // 831 obf: d._ehb
        paddingLeft?: number;
        // 831 obf: d._ehd
        paddingRight?: number;
        // 831 obf: d._ehf
        paddingTop?: number;
        // 831 obf: d._ehh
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

    // 831 obf: d.dfi._ke
    getWidth(): number {
        return this.width;
    }

    // 831 obf: d.dfi._kg
    getHeight(): number {
        return this.height;
    }

    // 831 obf: d.dfi._ehj
    method_5515(): { left: number; right: number; top: number; bottom: number } {
        return {
            left: this.paddingLeft,
            right: this.paddingRight,
            top: this.paddingTop,
            bottom: this.paddingBottom
        };
    }

    // 831 obf: d.dfi._ehk
    method_5516(): number {
        return this.paddingLeft + this.width + this.paddingRight;
    }

    // 831 obf: d.dfi._ehl
    method_5517(): number {
        return this.paddingBottom + this.height + this.paddingTop;
    }

    // 831 obf: d.dfi._wq
    getRGBA(): unknown {
        return this.image.buffer;
    }

    // 831 obf: d.dfi._ehm
    method_5518(): void {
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

    // 831 obf: d.dfi._eho
    method_5519(): void {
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
