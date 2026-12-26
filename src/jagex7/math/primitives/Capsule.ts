// 831 obf: bootstrap.mf
export class Capsule {
    // 831 obf: bootstrap.mf._gjx
    readonly method_210: Float32Array;
    // 831 obf: bootstrap.mf._gjz
    readonly method_212: Float32Array;
    // 831 obf: bootstrap.mf._gkb
    radius: number;

    // 831 obf: bootstrap.mf.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._gjx
        method_210?: Float32Array;
        // 831 obf: bootstrap._gjz
        method_212?: Float32Array;
        // 831 obf: bootstrap._gkb
        radius?: number;
        // 831 obf: bootstrap.empty
        empty?: boolean;
    }) {
        if (arg0.method_210 === undefined || arg0.method_212 === undefined || arg0.radius === undefined) {
            if (arg0.empty === undefined) {
                throw new Error('219 ');
            } else {
                this.method_210 = new Float32Array(3);
                this.method_212 = new Float32Array(3);
                this.radius = 0;
            }
        } else {
            this.method_210 = arg0.method_210;
            this.method_212 = arg0.method_212;
            this.radius = arg0.radius;
        }
    }

    // 831 obf: bootstrap.mf._gkd
    method_1008(): Float32Array {
        return this.method_210;
    }

    // 831 obf: bootstrap.mf._gkf
    method_1009(): Float32Array {
        return this.method_212;
    }

    // 831 obf: bootstrap.mf._gkh
    method_501(): number {
        return this.radius;
    }

    // 831 obf: bootstrap.mf._gki
    method_1010(arg0: number): void {
        this.radius = arg0;
    }

    // 831 obf: bootstrap.mf._gkk
    method_1702(arg0: number, arg1: number): boolean {
        let var1: number;
        let var2: number;

        const var3 = this.method_212[0] - this.method_210[0];
        const var4 = this.method_212[1] - this.method_210[1];
        const var5 = var3 * var3 + var4 * var4;
        let var6 = arg0 * var3 + arg1 * var4 - (this.method_210[0] * var3 + this.method_210[1] * var4);
        if (var6 <= 0) {
            var1 = this.method_210[0] - arg0;
            var2 = this.method_210[1] - arg1;
            return var1 * var1 + var2 * var2 < this.radius * this.radius;
        }
        if (var6 > var5) {
            var1 = this.method_212[0] - arg0;
            var2 = this.method_212[1] - arg1;
            return var1 * var1 + var2 * var2 < this.radius * this.radius;
        }
        var6 = var6 / var5;
        var1 = this.method_210[0] + var3 * var6 - arg0;
        var2 = this.method_210[1] + var4 * var6 - arg1;
        return var1 * var1 + var2 * var2 < this.radius * this.radius;
    }

    // 831 obf: bootstrap.mf._gkn
    method_1703(arg0: number[]): void {
        if (this.method_212[0] < this.method_210[0]) {
            arg0[0] = this.method_212[0] - this.radius;
            arg0[2] = this.method_210[0] + this.radius;
        } else {
            arg0[0] = this.method_210[0] - this.radius;
            arg0[2] = this.method_212[0] + this.radius;
        }
        if (this.method_212[1] < this.method_210[1]) {
            arg0[1] = this.method_212[1] - this.radius;
            arg0[3] = this.method_210[1] + this.radius;
        } else {
            arg0[1] = this.method_210[1] - this.radius;
            arg0[3] = this.method_212[1] + this.radius;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
