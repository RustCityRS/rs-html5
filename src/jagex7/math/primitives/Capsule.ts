// 783 obf: bootstrap.dm
export class Capsule {
    // 783 obf: bootstrap.dm._gby
    readonly method_454: Float32Array;
    // 783 obf: bootstrap.dm._gbz
    readonly method_456: Float32Array;
    // 783 obf: bootstrap.dm._gcb
    field_2291: number;

    // 783 obf: bootstrap.dm.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._gby
        method_454?: Float32Array;
        // 783 obf: bootstrap._gbz
        method_456?: Float32Array;
        // 783 obf: bootstrap._gcb
        field_2291?: number;
        // 783 obf: bootstrap.empty
        empty?: boolean;
    }) {
        if (arg0.method_454 === undefined || arg0.method_456 === undefined || arg0.field_2291 === undefined) {
            if (arg0.empty === undefined) {
                throw new Error('1110 ');
            } else {
                this.method_454 = new Float32Array(3);
                this.method_456 = new Float32Array(3);
                this.field_2291 = 0;
            }
        } else {
            this.method_454 = arg0.method_454;
            this.method_456 = arg0.method_456;
            this.field_2291 = arg0.field_2291;
        }
    }

    // 783 obf: bootstrap.dm._gcc
    method_1262(): Float32Array {
        return this.method_454;
    }

    // 783 obf: bootstrap.dm._gce
    method_1263(): Float32Array {
        return this.method_456;
    }

    // 783 obf: bootstrap.dm._gcf
    method_1033(): number {
        return this.field_2291;
    }

    // 783 obf: bootstrap.dm._gcg
    method_1264(arg0: number): void {
        this.field_2291 = arg0;
    }

    // 783 obf: bootstrap.dm._gch
    method_1952(arg0: number, arg1: number): boolean {
        let var1: number;
        let var2: number;

        const var3 = this.method_456[0] - this.method_454[0];
        const var4 = this.method_456[1] - this.method_454[1];
        const var5 = var3 * var3 + var4 * var4;
        let var6 = arg0 * var3 + arg1 * var4 - (this.method_454[0] * var3 + this.method_454[1] * var4);
        if (var6 <= 0) {
            var1 = this.method_454[0] - arg0;
            var2 = this.method_454[1] - arg1;
            return var1 * var1 + var2 * var2 < this.field_2291 * this.field_2291;
        }
        if (var6 > var5) {
            var1 = this.method_456[0] - arg0;
            var2 = this.method_456[1] - arg1;
            return var1 * var1 + var2 * var2 < this.field_2291 * this.field_2291;
        }
        var6 = var6 / var5;
        var1 = this.method_454[0] + var3 * var6 - arg0;
        var2 = this.method_454[1] + var4 * var6 - arg1;
        return var1 * var1 + var2 * var2 < this.field_2291 * this.field_2291;
    }

    // 783 obf: bootstrap.dm._gcl
    method_1953(arg0: number[]): void {
        if (this.method_456[0] < this.method_454[0]) {
            arg0[0] = this.method_456[0] - this.field_2291;
            arg0[2] = this.method_454[0] + this.field_2291;
        } else {
            arg0[0] = this.method_454[0] - this.field_2291;
            arg0[2] = this.method_456[0] + this.field_2291;
        }
        if (this.method_456[1] < this.method_454[1]) {
            arg0[1] = this.method_456[1] - this.field_2291;
            arg0[3] = this.method_454[1] + this.field_2291;
        } else {
            arg0[1] = this.method_454[1] - this.field_2291;
            arg0[3] = this.method_456[1] + this.field_2291;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
