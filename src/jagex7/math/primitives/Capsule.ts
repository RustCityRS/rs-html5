// 855 obf: bootstrap.bws
export class Capsule {
    // 855 obf: bootstrap.bws._ghr
    readonly method_179: Float32Array;
    // 855 obf: bootstrap.bws._ghs
    readonly method_178: Float32Array;
    // 855 obf: bootstrap.bws._ghu
    radius: number;

    // 855 obf: bootstrap.bws.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._ghr
        method_179?: Float32Array;
        // 855 obf: bootstrap._ghs
        method_178?: Float32Array;
        // 855 obf: bootstrap._ghu
        radius?: number;
        // 855 obf: bootstrap.empty
        empty?: boolean;
    }) {
        if (arg0.method_179 === undefined || arg0.method_178 === undefined || arg0.radius === undefined) {
            if (arg0.empty === undefined) {
                throw new Error('1010 ');
            } else {
                this.method_179 = new Float32Array(3);
                this.method_178 = new Float32Array(3);
                this.radius = 0;
            }
        } else {
            this.method_179 = arg0.method_179;
            this.method_178 = arg0.method_178;
            this.radius = arg0.radius;
        }
    }

    // 855 obf: bootstrap.bws._ghv
    method_943(): Float32Array {
        return this.method_179;
    }

    // 855 obf: bootstrap.bws._ghx
    method_944(): Float32Array {
        return this.method_178;
    }

    // 855 obf: bootstrap.bws._ghy
    method_596(): number {
        return this.radius;
    }

    // 855 obf: bootstrap.bws._ghz
    method_945(arg0: number): void {
        this.radius = arg0;
    }

    // 855 obf: bootstrap.bws._gib
    method_1799(arg0: number, arg1: number): boolean {
        let var1: number;
        let var2: number;

        const var3 = this.method_178[0] - this.method_179[0];
        const var4 = this.method_178[1] - this.method_179[1];
        const var5 = var3 * var3 + var4 * var4;
        let var6 = arg0 * var3 + arg1 * var4 - (this.method_179[0] * var3 + this.method_179[1] * var4);
        if (var6 <= 0) {
            var1 = this.method_179[0] - arg0;
            var2 = this.method_179[1] - arg1;
            return var1 * var1 + var2 * var2 < this.radius * this.radius;
        }
        if (var6 > var5) {
            var1 = this.method_178[0] - arg0;
            var2 = this.method_178[1] - arg1;
            return var1 * var1 + var2 * var2 < this.radius * this.radius;
        }
        var6 = var6 / var5;
        var1 = this.method_179[0] + var3 * var6 - arg0;
        var2 = this.method_179[1] + var4 * var6 - arg1;
        return var1 * var1 + var2 * var2 < this.radius * this.radius;
    }

    // 855 obf: bootstrap.bws._gif
    method_1800(arg0: number[]): void {
        if (this.method_178[0] < this.method_179[0]) {
            arg0[0] = this.method_178[0] - this.radius;
            arg0[2] = this.method_179[0] + this.radius;
        } else {
            arg0[0] = this.method_179[0] - this.radius;
            arg0[2] = this.method_178[0] + this.radius;
        }
        if (this.method_178[1] < this.method_179[1]) {
            arg0[1] = this.method_178[1] - this.radius;
            arg0[3] = this.method_179[1] + this.radius;
        } else {
            arg0[1] = this.method_179[1] - this.radius;
            arg0[3] = this.method_178[1] + this.radius;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
