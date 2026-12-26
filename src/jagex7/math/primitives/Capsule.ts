// 822 obf: bootstrap.bwr
export class Capsule {
    // 822 obf: bootstrap.bwr._giw
    readonly method_119: Float32Array;
    // 822 obf: bootstrap.bwr._giy
    readonly method_118: Float32Array;
    // 822 obf: bootstrap.bwr._gja
    radius: number;

    // 822 obf: bootstrap.bwr.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._giw
        method_119?: Float32Array;
        // 822 obf: bootstrap._giy
        method_118?: Float32Array;
        // 822 obf: bootstrap._gja
        radius?: number;
        // 822 obf: bootstrap.empty
        empty?: boolean;
    }) {
        if (arg0.method_119 === undefined || arg0.method_118 === undefined || arg0.radius === undefined) {
            if (arg0.empty === undefined) {
                throw new Error('956 ');
            } else {
                this.method_119 = new Float32Array(3);
                this.method_118 = new Float32Array(3);
                this.radius = 0;
            }
        } else {
            this.method_119 = arg0.method_119;
            this.method_118 = arg0.method_118;
            this.radius = arg0.radius;
        }
    }

    // 822 obf: bootstrap.bwr._gjc
    method_641(): Float32Array {
        return this.method_119;
    }

    // 822 obf: bootstrap.bwr._gje
    method_642(): Float32Array {
        return this.method_118;
    }

    // 822 obf: bootstrap.bwr._gjg
    method_518(): number {
        return this.radius;
    }

    // 822 obf: bootstrap.bwr._gjh
    method_643(arg0: number): void {
        this.radius = arg0;
    }

    // 822 obf: bootstrap.bwr._gjj
    method_1601(arg0: number, arg1: number): boolean {
        let var1: number;
        let var2: number;

        const var3 = this.method_118[0] - this.method_119[0];
        const var4 = this.method_118[1] - this.method_119[1];
        const var5 = var3 * var3 + var4 * var4;
        let var6 = arg0 * var3 + arg1 * var4 - (this.method_119[0] * var3 + this.method_119[1] * var4);
        if (var6 <= 0) {
            var1 = this.method_119[0] - arg0;
            var2 = this.method_119[1] - arg1;
            return var1 * var1 + var2 * var2 < this.radius * this.radius;
        }
        if (var6 > var5) {
            var1 = this.method_118[0] - arg0;
            var2 = this.method_118[1] - arg1;
            return var1 * var1 + var2 * var2 < this.radius * this.radius;
        }
        var6 = var6 / var5;
        var1 = this.method_119[0] + var3 * var6 - arg0;
        var2 = this.method_119[1] + var4 * var6 - arg1;
        return var1 * var1 + var2 * var2 < this.radius * this.radius;
    }

    // 822 obf: bootstrap.bwr._gjl
    method_1602(arg0: number[]): void {
        if (this.method_118[0] < this.method_119[0]) {
            arg0[0] = this.method_118[0] - this.radius;
            arg0[2] = this.method_119[0] + this.radius;
        } else {
            arg0[0] = this.method_119[0] - this.radius;
            arg0[2] = this.method_118[0] + this.radius;
        }
        if (this.method_118[1] < this.method_119[1]) {
            arg0[1] = this.method_118[1] - this.radius;
            arg0[3] = this.method_119[1] + this.radius;
        } else {
            arg0[1] = this.method_119[1] - this.radius;
            arg0[3] = this.method_118[1] + this.radius;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
