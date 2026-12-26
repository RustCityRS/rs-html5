// 858 obf: bootstrap.fb
export class Capsule {
    // 858 obf: bootstrap.fb._ggr
    readonly p1: Float32Array;
    // 858 obf: bootstrap.fb._ggs
    readonly p2: Float32Array;
    // 858 obf: bootstrap.fb._ggt
    radius: number;

    // 858 obf: bootstrap.fb.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._ggr
        p1?: Float32Array;
        // 858 obf: bootstrap._ggs
        p2?: Float32Array;
        // 858 obf: bootstrap._ggt
        radius?: number;
        // 858 obf: bootstrap.empty
        empty?: boolean;
    }) {
        if (arg0.p1 === undefined || arg0.p2 === undefined || arg0.radius === undefined) {
            if (arg0.empty === undefined) {
                throw new Error('1083 ');
            } else {
                this.p1 = new Float32Array(3);
                this.p2 = new Float32Array(3);
                this.radius = 0;
            }
        } else {
            this.p1 = arg0.p1;
            this.p2 = arg0.p2;
            this.radius = arg0.radius;
        }
    }

    // 858 obf: bootstrap.fb._ggu
    method_515(): Float32Array {
        return this.p1;
    }

    // 858 obf: bootstrap.fb._ggv
    method_516(): Float32Array {
        return this.p2;
    }

    // 858 obf: bootstrap.fb._ggx
    getRadius(): number {
        return this.radius;
    }

    // 858 obf: bootstrap.fb._ggz
    setRadius(arg0: number): void {
        this.radius = arg0;
    }

    // 858 obf: bootstrap.fb._ghb
    method_1127(arg0: number, arg1: number): boolean {
        let var1: number;
        let var2: number;

        const var3 = this.p2[0] - this.p1[0];
        const var4 = this.p2[1] - this.p1[1];
        const var5 = var3 * var3 + var4 * var4;
        let var6 = arg0 * var3 + arg1 * var4 - (this.p1[0] * var3 + this.p1[1] * var4);
        if (var6 <= 0) {
            var1 = this.p1[0] - arg0;
            var2 = this.p1[1] - arg1;
            return var1 * var1 + var2 * var2 < this.radius * this.radius;
        }
        if (var6 > var5) {
            var1 = this.p2[0] - arg0;
            var2 = this.p2[1] - arg1;
            return var1 * var1 + var2 * var2 < this.radius * this.radius;
        }
        var6 = var6 / var5;
        var1 = this.p1[0] + var3 * var6 - arg0;
        var2 = this.p1[1] + var4 * var6 - arg1;
        return var1 * var1 + var2 * var2 < this.radius * this.radius;
    }

    // 858 obf: bootstrap.fb._ghf
    method_1128(arg0: number[]): void {
        if (this.p2[0] < this.p1[0]) {
            arg0[0] = this.p2[0] - this.radius;
            arg0[2] = this.p1[0] + this.radius;
        } else {
            arg0[0] = this.p1[0] - this.radius;
            arg0[2] = this.p2[0] + this.radius;
        }
        if (this.p2[1] < this.p1[1]) {
            arg0[1] = this.p2[1] - this.radius;
            arg0[3] = this.p1[1] + this.radius;
        } else {
            arg0[1] = this.p1[1] - this.radius;
            arg0[3] = this.p2[1] + this.radius;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
