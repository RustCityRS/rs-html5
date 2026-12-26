// 780 obf: bootstrap.byt.d
// 780 obf: bootstrap.byt
export class Triangulate {
    private constructor() {}

    // 780 obf: bootstrap.byt._vzv
    static method_2147(arg0: ArrayLike<number>, arg1?: number[]): number[] {
        if (arg0.length < 6) {
            throw new Error();
        }
        if (arg0.length % 2 !== 0) {
            throw new Error();
        }
        const var1 = new Array<{ x: number; y: number; field_2751: number }>(0);
        for (let var2 = 0; var2 < arg0.length; var2 += 2) {
            var1.push({
                x: arg0[var2],
                y: arg0[var2 + 1],
                field_2751: var2 / 2
            });
        }
        if (var1[0].x === var1[var1.length - 1].x && var1[0].y === var1[var1.length - 1].y) {
            throw new Error('1528 ');
        }
        const var3 = Triangulate.#method_4461(var1);
        if (arg1 === undefined) {
            arg1 = new Array<number>(0);
        }
        let var4: boolean | undefined;
        while ((var4 = Triangulate.#method_4460(var1, arg1, var3!)) === true) {}
        if (var4 === undefined) {
            throw new Error('1529 ');
        }
        return arg1;
    }

    // 780 obf: bootstrap.byt.b
    static readonly #method_4460 = (arg0: { field_2751: number }[], arg1: number[], arg2: boolean) => {
        for (let var1 = 0; var1 < arg0.length; var1++) {
            let var2 = var1 - 1;
            const var3 = var1;
            let var4 = var1 + 1;
            if (var2 < 0) {
                var2 = arg0.length - 1;
            }
            if (var4 >= arg0.length) {
                var4 = 0;
            }
            let var5 = (method_4463 as ((arg0_2: typeof arg0, arg1: number, arg2: number, arg3: number) => number) & typeof method_4463)(
                arg0,
                var2,
                var3,
                var4
            );
            if (!arg2) {
                var5 = -var5;
            }
            if (var5 < 0) {
                let var6 = true;
                for (let var7 = 0; var7 < arg0.length && var6; var7++) {
                    if (var7 !== var2 && var7 !== var3 && var7 !== var4) {
                        var6 = !Triangulate.#method_4462(arg0, var7, var2, var3, var4);
                    }
                }
                if (var6) {
                    if (arg2) {
                        arg1.push(arg0[var4].field_2751);
                        arg1.push(arg0[var3].field_2751);
                        arg1.push(arg0[var2].field_2751);
                    } else {
                        arg1.push(arg0[var2].field_2751);
                        arg1.push(arg0[var3].field_2751);
                        arg1.push(arg0[var4].field_2751);
                    }
                    arg0.splice(var1, 1);
                    return arg0.length > 2;
                }
            }
        }
        return undefined;
    };

    // 780 obf: bootstrap.byt.c
    static readonly #method_4461 = (arg0: { x: number; y: number; field_2751: number }[]) => {
        let var1 = 0;
        let var2 = 0;
        for (let var3 = 0; var3 < arg0.length; var3++) {
            let var4 = var3 - 1;
            const var5 = var3;
            let var6 = var3 + 1;
            if (var4 < 0) {
                var4 = arg0.length - 1;
            }
            if (var6 >= arg0.length) {
                var6 = 0;
            }
            if (method_4463(arg0, var4, var5, var6) < 0) {
                var2++;
            } else {
                var1++;
            }
        }
        if (var2 > var1) {
            return true;
        } else {
            false;
        }
    };

    // 780 obf: bootstrap.byt.e
    static #method_4462(arg0: { field_2751: number }[], arg1: number, arg2: number, arg3: number, arg4: number): boolean {
        const var1 =
            (method_4463 as ((arg0_2: typeof arg0, arg1: number, arg2: number, arg3: number) => number) & typeof method_4463)(
                arg0,
                arg1,
                arg2,
                arg3
            ) < 0;
        const var2 =
            (method_4463 as ((arg0_2: typeof arg0, arg1: number, arg2: number, arg3: number) => number) & typeof method_4463)(
                arg0,
                arg1,
                arg3,
                arg4
            ) < 0;
        const var3 =
            (method_4463 as ((arg0_2: typeof arg0, arg1: number, arg2: number, arg3: number) => number) & typeof method_4463)(
                arg0,
                arg1,
                arg4,
                arg2
            ) < 0;
        return var1 === var2 && var1 === var3;
    }
}

// 780 obf: bootstrap.byt.a
const method_4463 = (arg0: { x: number; y: number }[], arg1: number, arg2: number, arg3: number): number =>
    (arg0[arg1].x - arg0[arg3].x) * (arg0[arg2].y - arg0[arg3].y) - (arg0[arg2].x - arg0[arg3].x) * (arg0[arg1].y - arg0[arg3].y);
