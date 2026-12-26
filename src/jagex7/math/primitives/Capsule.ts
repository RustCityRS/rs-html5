// 854 obf: bootstrap.bvw
export class Capsule {
    // 854 obf: bootstrap.bvw._ghz
    readonly method_149: Float32Array;
    // 854 obf: bootstrap.bvw._gib
    readonly method_151: Float32Array;
    // 854 obf: bootstrap.bvw._gic
    radius: number;

    // 854 obf: bootstrap.bvw.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._ghz
        method_149?: Float32Array;
        // 854 obf: bootstrap._gib
        method_151?: Float32Array;
        // 854 obf: bootstrap._gic
        radius?: number;
        // 854 obf: bootstrap.empty
        empty?: boolean;
    }) {
        if (arg0.method_149 === undefined || arg0.method_151 === undefined || arg0.radius === undefined) {
            if (arg0.empty === undefined) {
                throw new Error('1219 ');
            } else {
                this.method_149 = new Float32Array(3);
                this.method_151 = new Float32Array(3);
                this.radius = 0;
            }
        } else {
            this.method_149 = arg0.method_149;
            this.method_151 = arg0.method_151;
            this.radius = arg0.radius;
        }
    }

    // 854 obf: bootstrap.bvw._gie
    method_84(): Float32Array {
        return this.method_149;
    }

    // 854 obf: bootstrap.bvw._gif
    method_85(): Float32Array {
        return this.method_151;
    }

    // 854 obf: bootstrap.bvw._gig
    method_593(): number {
        return this.radius;
    }

    // 854 obf: bootstrap.bvw._gih
    method_86(arg0: number): void {
        this.radius = arg0;
    }

    // 854 obf: bootstrap.bvw._gii
    method_1541(arg0: number, arg1: number): boolean {
        let var1: number;
        let var2: number;

        const var3 = this.method_151[0] - this.method_149[0];
        const var4 = this.method_151[1] - this.method_149[1];
        const var5 = var3 * var3 + var4 * var4;
        let var6 = arg0 * var3 + arg1 * var4 - (this.method_149[0] * var3 + this.method_149[1] * var4);
        if (var6 <= 0) {
            var1 = this.method_149[0] - arg0;
            var2 = this.method_149[1] - arg1;
            return var1 * var1 + var2 * var2 < this.radius * this.radius;
        }
        if (var6 > var5) {
            var1 = this.method_151[0] - arg0;
            var2 = this.method_151[1] - arg1;
            return var1 * var1 + var2 * var2 < this.radius * this.radius;
        }
        var6 = var6 / var5;
        var1 = this.method_149[0] + var3 * var6 - arg0;
        var2 = this.method_149[1] + var4 * var6 - arg1;
        return var1 * var1 + var2 * var2 < this.radius * this.radius;
    }

    // 854 obf: bootstrap.bvw._gil
    method_1542(arg0: number[]): void {
        if (this.method_151[0] < this.method_149[0]) {
            arg0[0] = this.method_151[0] - this.radius;
            arg0[2] = this.method_149[0] + this.radius;
        } else {
            arg0[0] = this.method_149[0] - this.radius;
            arg0[2] = this.method_151[0] + this.radius;
        }
        if (this.method_151[1] < this.method_149[1]) {
            arg0[1] = this.method_151[1] - this.radius;
            arg0[3] = this.method_149[1] + this.radius;
        } else {
            arg0[1] = this.method_149[1] - this.radius;
            arg0[3] = this.method_151[1] + this.radius;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
