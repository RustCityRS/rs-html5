// 858 obf: bootstrap.bmj
export class SpriteData {
    // 858 obf: bootstrap.bmj.width
    width: number;
    // 858 obf: bootstrap.bmj.height
    height: number;
    // 858 obf: bootstrap.bmj._gcs
    paddingLeft: number;
    // 858 obf: bootstrap.bmj._gct
    paddingRight: number;
    // 858 obf: bootstrap.bmj._gcv
    paddingTop: number;
    // 858 obf: bootstrap.bmj._gcw
    paddingBottom: number;
    // 858 obf: bootstrap.bmj.image
    image: Uint8Array;

    // 858 obf: bootstrap.bmj.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.width
        width: number;
        // 858 obf: bootstrap.height
        height: number;
        // 858 obf: bootstrap.image
        image: ArrayBuffer | ArrayLike<number>;
        // 858 obf: bootstrap._gcs
        paddingLeft?: number;
        // 858 obf: bootstrap._gct
        paddingRight?: number;
        // 858 obf: bootstrap._gcv
        paddingTop?: number;
        // 858 obf: bootstrap._gcw
        paddingBottom?: number;
    }) {
        if (arg0.width === undefined || arg0.height === undefined || arg0.image === undefined) {
            throw new Error('1514 ');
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

    // 858 obf: bootstrap.bmj._eie
    getWidth(): number {
        return this.width;
    }

    // 858 obf: bootstrap.bmj._eig
    getHeight(): number {
        return this.height;
    }

    // 858 obf: bootstrap.bmj._gcz
    method_287(): { left: number; right: number; top: number; bottom: number } {
        return {
            left: this.paddingLeft,
            right: this.paddingRight,
            top: this.paddingTop,
            bottom: this.paddingBottom
        };
    }

    // 858 obf: bootstrap.bmj._gdc
    method_288(): number {
        return this.paddingLeft + this.width + this.paddingRight;
    }

    // 858 obf: bootstrap.bmj._gde
    method_289(): number {
        return this.paddingBottom + this.height + this.paddingTop;
    }

    // 858 obf: bootstrap.bmj._bco
    getRGBA(): unknown {
        return this.image.buffer;
    }

    // 858 obf: bootstrap.bmj._gdg
    method_290(): void {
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

    // 858 obf: bootstrap.bmj._gdi
    method_291(): void {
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
