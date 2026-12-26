// 854 obf: bootstrap.bwa
export class SpriteData {
    // 854 obf: bootstrap.bwa.width
    width: number;
    // 854 obf: bootstrap.bwa.height
    height: number;
    // 854 obf: bootstrap.bwa._gds
    paddingLeft: number;
    // 854 obf: bootstrap.bwa._gdt
    paddingRight: number;
    // 854 obf: bootstrap.bwa._gdv
    paddingTop: number;
    // 854 obf: bootstrap.bwa._gdw
    paddingBottom: number;
    // 854 obf: bootstrap.bwa.image
    image: Uint8Array;

    // 854 obf: bootstrap.bwa.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.width
        width: number;
        // 854 obf: bootstrap.height
        height: number;
        // 854 obf: bootstrap.image
        image: ArrayBuffer | ArrayLike<number>;
        // 854 obf: bootstrap._gds
        paddingLeft?: number;
        // 854 obf: bootstrap._gdt
        paddingRight?: number;
        // 854 obf: bootstrap._gdv
        paddingTop?: number;
        // 854 obf: bootstrap._gdw
        paddingBottom?: number;
    }) {
        if (arg0.width === undefined || arg0.height === undefined || arg0.image === undefined) {
            throw new Error('1650 ');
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

    // 854 obf: bootstrap.bwa._eil
    getWidth(): number {
        return this.width;
    }

    // 854 obf: bootstrap.bwa._eim
    getHeight(): number {
        return this.height;
    }

    // 854 obf: bootstrap.bwa._gdz
    method_548(): { left: number; field_684: number; top: number; field_685: number } {
        return {
            left: this.paddingLeft,
            field_684: this.paddingRight,
            top: this.paddingTop,
            field_685: this.paddingBottom
        };
    }

    // 854 obf: bootstrap.bwa._gec
    method_549(): number {
        return this.paddingLeft + this.width + this.paddingRight;
    }

    // 854 obf: bootstrap.bwa._gee
    method_550(): number {
        return this.paddingBottom + this.height + this.paddingTop;
    }

    // 854 obf: bootstrap.bwa._bcl
    getRGBA(): unknown {
        return this.image.buffer;
    }

    // 854 obf: bootstrap.bwa._geg
    method_551(): void {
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

    // 854 obf: bootstrap.bwa._gei
    method_552(): void {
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
