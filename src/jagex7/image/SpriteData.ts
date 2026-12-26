// 822 obf: bootstrap.bnu
export class SpriteData {
    // 822 obf: bootstrap.bnu.width
    width: number;
    // 822 obf: bootstrap.bnu.height
    height: number;
    // 822 obf: bootstrap.bnu._gey
    paddingLeft: number;
    // 822 obf: bootstrap.bnu._gfa
    paddingRight: number;
    // 822 obf: bootstrap.bnu._gfc
    paddingTop: number;
    // 822 obf: bootstrap.bnu._gfd
    paddingBottom: number;
    // 822 obf: bootstrap.bnu.image
    image: Uint8Array;

    // 822 obf: bootstrap.bnu.<init>
    constructor(arg0: {
        // 822 obf: bootstrap.width
        width: number;
        // 822 obf: bootstrap.height
        height: number;
        // 822 obf: bootstrap.image
        image: ArrayBuffer | ArrayLike<number>;
        // 822 obf: bootstrap._gey
        paddingLeft?: number;
        // 822 obf: bootstrap._gfa
        paddingRight?: number;
        // 822 obf: bootstrap._gfc
        paddingTop?: number;
        // 822 obf: bootstrap._gfd
        paddingBottom?: number;
    }) {
        if (arg0.width === undefined || arg0.height === undefined || arg0.image === undefined) {
            throw new Error('1382 ');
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

    // 822 obf: bootstrap.bnu._eku
    getWidth(): number {
        return this.width;
    }

    // 822 obf: bootstrap.bnu._ekw
    getHeight(): number {
        return this.height;
    }

    // 822 obf: bootstrap.bnu._gfh
    method_488(): { left: number; field_609: number; top: number; field_610: number } {
        return {
            left: this.paddingLeft,
            field_609: this.paddingRight,
            top: this.paddingTop,
            field_610: this.paddingBottom
        };
    }

    // 822 obf: bootstrap.bnu._gfj
    method_489(): number {
        return this.paddingLeft + this.width + this.paddingRight;
    }

    // 822 obf: bootstrap.bnu._gfk
    method_490(): number {
        return this.paddingBottom + this.height + this.paddingTop;
    }

    // 822 obf: bootstrap.bnu._bcs
    getRGBA(): unknown {
        return this.image.buffer;
    }

    // 822 obf: bootstrap.bnu._gfl
    method_491(): void {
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

    // 822 obf: bootstrap.bnu._gfn
    method_492(): void {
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
