// 789 obf: bootstrap.bpa
export class Capsule {
    // 789 obf: bootstrap.bpa._gfd
    readonly method_187: Float32Array;
    // 789 obf: bootstrap.bpa._gfe
    readonly method_186: Float32Array;
    // 789 obf: bootstrap.bpa._gfg
    field_1703: number;

    // 789 obf: bootstrap.bpa.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._gfd
        method_187?: Float32Array;
        // 789 obf: bootstrap._gfe
        method_186?: Float32Array;
        // 789 obf: bootstrap._gfg
        field_1703?: number;
        // 789 obf: bootstrap.empty
        empty?: boolean;
    }) {
        if (arg0.method_187 === undefined || arg0.method_186 === undefined || arg0.field_1703 === undefined) {
            if (arg0.empty === undefined) {
                throw new Error('648 ');
            } else {
                this.method_187 = new Float32Array(3);
                this.method_186 = new Float32Array(3);
                this.field_1703 = 0;
            }
        } else {
            this.method_187 = arg0.method_187;
            this.method_186 = arg0.method_186;
            this.field_1703 = arg0.field_1703;
        }
    }

    // 789 obf: bootstrap.bpa._gfi
    method_542(): Float32Array {
        return this.method_187;
    }

    // 789 obf: bootstrap.bpa._gfj
    method_543(): Float32Array {
        return this.method_186;
    }

    // 789 obf: bootstrap.bpa._gfk
    method_627(): number {
        return this.field_1703;
    }

    // 789 obf: bootstrap.bpa._gfm
    method_544(arg0: number): void {
        this.field_1703 = arg0;
    }

    // 789 obf: bootstrap.bpa._gfo
    method_1683(arg0: number, arg1: number): boolean {
        let var1: number;
        let var2: number;

        const var3 = this.method_186[0] - this.method_187[0];
        const var4 = this.method_186[1] - this.method_187[1];
        const var5 = var3 * var3 + var4 * var4;
        let var6 = arg0 * var3 + arg1 * var4 - (this.method_187[0] * var3 + this.method_187[1] * var4);
        if (var6 <= 0) {
            var1 = this.method_187[0] - arg0;
            var2 = this.method_187[1] - arg1;
            return var1 * var1 + var2 * var2 < this.field_1703 * this.field_1703;
        }
        if (var6 > var5) {
            var1 = this.method_186[0] - arg0;
            var2 = this.method_186[1] - arg1;
            return var1 * var1 + var2 * var2 < this.field_1703 * this.field_1703;
        }
        var6 = var6 / var5;
        var1 = this.method_187[0] + var3 * var6 - arg0;
        var2 = this.method_187[1] + var4 * var6 - arg1;
        return var1 * var1 + var2 * var2 < this.field_1703 * this.field_1703;
    }

    // 789 obf: bootstrap.bpa._gfq
    method_1684(arg0: number[]): void {
        if (this.method_186[0] < this.method_187[0]) {
            arg0[0] = this.method_186[0] - this.field_1703;
            arg0[2] = this.method_187[0] + this.field_1703;
        } else {
            arg0[0] = this.method_187[0] - this.field_1703;
            arg0[2] = this.method_186[0] + this.field_1703;
        }
        if (this.method_186[1] < this.method_187[1]) {
            arg0[1] = this.method_186[1] - this.field_1703;
            arg0[3] = this.method_187[1] + this.field_1703;
        } else {
            arg0[1] = this.method_187[1] - this.field_1703;
            arg0[3] = this.method_186[1] + this.field_1703;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
