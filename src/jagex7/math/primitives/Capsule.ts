// 780 obf: bootstrap.pj
export class Capsule {
    // 780 obf: bootstrap.pj._gcd
    readonly method_286: Float32Array;
    // 780 obf: bootstrap.pj._gcf
    readonly method_288: Float32Array;
    // 780 obf: bootstrap.pj._gcg
    field_918: number;

    // 780 obf: bootstrap.pj.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gcd
        method_286?: Float32Array;
        // 780 obf: bootstrap._gcf
        method_288?: Float32Array;
        // 780 obf: bootstrap._gcg
        field_918?: number;
        // 780 obf: bootstrap.empty
        empty?: boolean;
    }) {
        if (arg0.method_286 === undefined || arg0.method_288 === undefined || arg0.field_918 === undefined) {
            if (arg0.empty === undefined) {
                throw new Error('834 ');
            } else {
                this.method_286 = new Float32Array(3);
                this.method_288 = new Float32Array(3);
                this.field_918 = 0;
            }
        } else {
            this.method_286 = arg0.method_286;
            this.method_288 = arg0.method_288;
            this.field_918 = arg0.field_918;
        }
    }

    // 780 obf: bootstrap.pj._gch
    method_738(): Float32Array {
        return this.method_286;
    }

    // 780 obf: bootstrap.pj._gci
    method_739(): Float32Array {
        return this.method_288;
    }

    // 780 obf: bootstrap.pj._gcj
    method_646(): number {
        return this.field_918;
    }

    // 780 obf: bootstrap.pj._gck
    method_740(arg0: number): void {
        this.field_918 = arg0;
    }

    // 780 obf: bootstrap.pj._gcl
    method_741(arg0: number, arg1: number): boolean {
        let var1: number;
        let var2: number;

        const var3 = this.method_288[0] - this.method_286[0];
        const var4 = this.method_288[1] - this.method_286[1];
        const var5 = var3 * var3 + var4 * var4;
        let var6 = arg0 * var3 + arg1 * var4 - (this.method_286[0] * var3 + this.method_286[1] * var4);
        if (var6 <= 0) {
            var1 = this.method_286[0] - arg0;
            var2 = this.method_286[1] - arg1;
            return var1 * var1 + var2 * var2 < this.field_918 * this.field_918;
        }
        if (var6 > var5) {
            var1 = this.method_288[0] - arg0;
            var2 = this.method_288[1] - arg1;
            return var1 * var1 + var2 * var2 < this.field_918 * this.field_918;
        }
        var6 = var6 / var5;
        var1 = this.method_286[0] + var3 * var6 - arg0;
        var2 = this.method_286[1] + var4 * var6 - arg1;
        return var1 * var1 + var2 * var2 < this.field_918 * this.field_918;
    }

    // 780 obf: bootstrap.pj._gcn
    method_742(arg0: number[]): void {
        if (this.method_288[0] < this.method_286[0]) {
            arg0[0] = this.method_288[0] - this.field_918;
            arg0[2] = this.method_286[0] + this.field_918;
        } else {
            arg0[0] = this.method_286[0] - this.field_918;
            arg0[2] = this.method_288[0] + this.field_918;
        }
        if (this.method_288[1] < this.method_286[1]) {
            arg0[1] = this.method_288[1] - this.field_918;
            arg0[3] = this.method_286[1] + this.field_918;
        } else {
            arg0[1] = this.method_286[1] - this.field_918;
            arg0[3] = this.method_288[1] + this.field_918;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
