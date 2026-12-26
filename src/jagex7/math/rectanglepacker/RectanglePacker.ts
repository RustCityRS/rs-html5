// 780 obf: bootstrap.bpk
export class RectanglePacker {
    readonly #field_1 = 0;
    readonly #field_2 = 1;
    readonly #field_3 = 2;
    readonly #field_4 = 3;
    readonly #field_5: number;
    readonly #field_6: number;
    #field_7: number;
    #field_8 = -1;
    readonly #field_9;
    readonly #field_10;
    readonly #method_7447;

    // 780 obf: bootstrap.bpk.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.width
        width: number;
        // 780 obf: bootstrap.height
        height: number;
    }) {
        if (arg0.width === undefined || arg0.height === undefined) {
            throw new Error('1068 ');
        }
        this.#field_9 = new Array<number[] | undefined>(0);
        this.#field_10 = new Array<number[] | undefined>(0);

        this.#field_5 = arg0.width;
        this.#field_6 = arg0.height;
        this.#field_7 = arg0.width * arg0.height;
        this.#field_9.push([0, 0, arg0.width, arg0.height]);
        this.#method_7447 = (): number => this.#field_7 / (this.#field_5 * this.#field_6);
    }

    // 780 obf: bootstrap.bpk._lfj
    method_903(arg0: number, arg1: number): { x: number; y: number; w: number; field_1050: number; id: number } | null {
        const var1_2 = this.#method_7446(arg0, arg1);
        if (var1_2 === -1) {
            return null;
        }
        const var2_2 = this.#field_9[var1_2];
        const var3_2 = var2_2![this.#field_3] - arg0;
        const var4_2 = var2_2![this.#field_4] - arg1;
        let var5: number[] | undefined = undefined;
        let var6: number[] | undefined = undefined;
        if (var3_2 < var4_2) {
            if (var3_2 > 0) {
                var5 = [var2_2![this.#field_1] + arg0, var2_2![this.#field_2], var2_2![this.#field_3] - arg0, arg1];
            }
            if (var4_2 > 0) {
                var6 = [var2_2![this.#field_1], var2_2![this.#field_2] + arg1, var2_2![this.#field_3], var2_2![this.#field_4] - arg1];
            }
        } else {
            if (var3_2 > 0) {
                var5 = [var2_2![this.#field_1] + arg0, var2_2![this.#field_2], var2_2![this.#field_3] - arg0, var2_2![this.#field_4]];
            }
            if (var4_2 > 0) {
                var6 = [var2_2![this.#field_1], var2_2![this.#field_2] + arg1, arg0, var2_2![this.#field_4] - arg1];
            }
        }
        this.#field_9.splice(var1_2, 1);
        if (var5 !== undefined) {
            this.#field_9.push(var5);
        }
        if (var6 !== undefined) {
            this.#field_9.push(var6);
        }
        var2_2![this.#field_3] = arg0;
        var2_2![this.#field_4] = arg1;
        this.#field_10[++this.#field_8] = var2_2;
        this.#field_7 -= arg0 * arg1;
        return {
            x: var2_2![this.#field_1],
            y: var2_2![this.#field_2],
            w: var2_2![this.#field_3],
            field_1050: var2_2![this.#field_4],
            id: this.#field_8
        };
    }

    // 780 obf: bootstrap.bpk._lfl
    method_904(arg0: number): void {
        this.#field_9.unshift([
            this.#field_10[arg0]![this.#field_1],
            this.#field_10[arg0]![this.#field_2],
            this.#field_10[arg0]![this.#field_3],
            this.#field_10[arg0]![this.#field_4]
        ]);
        this.#field_7 += this.#field_10[arg0]![this.#field_3] * this.#field_10[arg0]![this.#field_4];
        delete this.#field_10[arg0];
    }

    // 780 obf: bootstrap.bpk._lfm
    method_905(): { x: number; y: number; w: number; field_1050: number }[] {
        const var1_2 = new Array<{ x: number; y: number; w: number; field_1050: number }>(0);
        for (let var2_2 = 0; var2_2 < this.#field_9.length; var2_2++) {
            const var3_2 = this.#field_9[var2_2]![this.#field_3] / this.#field_5;
            const var4_2 = this.#field_9[var2_2]![this.#field_4] / this.#field_6;
            const var5_2 = this.#field_9[var2_2]![this.#field_1] / this.#field_5;
            const var6_2 = (this.#field_6 - this.#field_9[var2_2]![this.#field_2]) / this.#field_6 - var4_2;
            var1_2.push({
                x: var5_2,
                y: var6_2,
                w: var3_2,
                field_1050: var4_2
            });
        }
        return var1_2;
    }

    // 780 obf: bootstrap.bpk._lfo
    method_906(arg0: number[]): { x: number; y: number; w: number; field_1050: number }[] {
        const var1_2 = new Array<{ x: number; y: number; w: number; field_1050: number }>(0);
        for (let var2_2 = 0; var2_2 < arg0.length; var2_2++) {
            const var3_2 = this.#field_10[arg0[var2_2]]![this.#field_3] / this.#field_5;
            const var4_2 = this.#field_10[arg0[var2_2]]![this.#field_4] / this.#field_6;
            const var5_2 = this.#field_10[arg0[var2_2]]![this.#field_1] / this.#field_5;
            const var6_2 = (this.#field_6 - this.#field_10[arg0[var2_2]]![this.#field_2]) / this.#field_6 - var4_2;
            var1_2.push({
                x: var5_2,
                y: var6_2,
                w: var3_2,
                field_1050: var4_2
            });
        }
        return var1_2;
    }

    // 780 obf: bootstrap.bpk._lfq
    method_907(): number {
        let var1 = 0;
        let var2 = 0;
        for (let var3_2 = 0; var3_2 < this.#field_9.length; var3_2++) {
            if (this.#field_9[var3_2] !== undefined) {
                const var4_2 = this.#field_9[var3_2]![this.#field_3];
                const var5_2 = this.#field_9[var3_2]![this.#field_4];
                var1 += var4_2 * var5_2;
                var2 += var4_2 * var5_2 * Math.min(var4_2, var5_2);
            }
        }
        let var6_2 = 0;
        for (let var7 = 0; var7 < this.#field_10.length; var7++) {
            if (this.#field_10[var7] !== undefined) {
                const var8 = this.#field_10[var7]![this.#field_3];
                const var9_2 = this.#field_10[var7]![this.#field_4];
                var6_2 += var8 * var9_2;
            }
        }
        const var10_2 = var1 * Math.min(this.#field_5, this.#field_6);
        return (var10_2 / var2) * this.#method_7447();
    }

    #method_7446(arg0: number, arg1: number): number {
        let var1 = Infinity;
        let var2 = -1;
        for (let var3_2 = 0; var3_2 < this.#field_9.length; var3_2++) {
            const var4_2 = this.#field_9[var3_2];
            const var5 = var4_2![this.#field_3] - arg0;
            const var6 = var4_2![this.#field_4] - arg1;
            if (var5 === 0 && var6 === 0) {
                return var3_2;
            }
            const var7 = Math.min(var5, var6);
            if (var7 < 0) {
                continue;
            }
            if (var7 < var1) {
                var1 = var7;
                var2 = var3_2;
            }
        }
        return var2;
    }
}
