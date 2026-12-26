// 789 obf: bootstrap.bto
export class SpriteData {
    // 789 obf: bootstrap.bto.width
    width: number;
    // 789 obf: bootstrap.bto.height
    height: number;
    // 789 obf: bootstrap.bto._gch
    paddingLeft: number;
    // 789 obf: bootstrap.bto._gcj
    paddingRight: number;
    // 789 obf: bootstrap.bto._gck
    paddingTop: number;
    // 789 obf: bootstrap.bto._gcl
    paddingBottom: number;
    // 789 obf: bootstrap.bto.image
    image: Uint8Array;

    // 789 obf: bootstrap.bto.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.width
        width: number;
        // 789 obf: bootstrap.height
        height: number;
        // 789 obf: bootstrap.image
        image: ArrayBuffer | ArrayLike<number>;
        // 789 obf: bootstrap._gch
        paddingLeft?: number;
        // 789 obf: bootstrap._gcj
        paddingRight?: number;
        // 789 obf: bootstrap._gck
        paddingTop?: number;
        // 789 obf: bootstrap._gcl
        paddingBottom?: number;
    }) {
        if (arg0.width === undefined || arg0.height === undefined || arg0.image === undefined) {
            throw new Error('1073 ');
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

    // 789 obf: bootstrap.bto._eif
    getWidth(): number {
        return this.width;
    }

    // 789 obf: bootstrap.bto._eih
    getHeight(): number {
        return this.height;
    }

    // 789 obf: bootstrap.bto._gcp
    method_225(): { left: number; field_308: number; top: number; field_309: number } {
        return {
            left: this.paddingLeft,
            field_308: this.paddingRight,
            top: this.paddingTop,
            field_309: this.paddingBottom
        };
    }

    // 789 obf: bootstrap.bto._gcs
    method_226(): number {
        return this.paddingLeft + this.width + this.paddingRight;
    }

    // 789 obf: bootstrap.bto._gcu
    method_227(): number {
        return this.paddingBottom + this.height + this.paddingTop;
    }

    // 789 obf: bootstrap.bto._bbx
    getRGBA(): Uint8Array {
        return this.image;
    }

    // 789 obf: bootstrap.bto._gcv
    method_228(): void {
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

    // 789 obf: bootstrap.bto._gcw
    method_229(): void {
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
