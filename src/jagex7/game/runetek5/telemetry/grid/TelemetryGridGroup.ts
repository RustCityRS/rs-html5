// 855 obf: bootstrap.bhx.a
const field_5997 = 30;
// 855 obf: bootstrap.bhx.b
const field_5998 = 6;
// 855 obf: bootstrap.bhx.c
const field_5999 = -1;

// 855 obf: bootstrap.bhx.d
// 855 obf: bootstrap.bhx
export class TelemetryGridGroup {
    readonly #arg0: number;
    // 855 obf: bootstrap.bhx.id
    id: number;
    readonly #method_7892: (arg0: number, arg1: number) => void;
    readonly #method_7893: (arg0: number, arg1: number) => void;
    readonly #method_7894: (arg0: number) => void;
    readonly #field_5: unknown[];
    readonly #field_6: unknown[];
    readonly #field_7: number[];
    readonly #field_8: unknown[][];

    // 855 obf: bootstrap.bhx.<init>
    constructor(arg0: number) {
        this.#arg0 = arg0;
        this.#field_5 = [];
        this.#field_6 = [];
        this.#field_7 = [];
        this.#field_8 = [];
        this.id = this.#arg0;
        this.#method_7892 = (arg0: number, arg1: number): void => {
            this.#field_6.splice(arg1, 0, this.#field_6.splice(arg0, 1)[0]);
            this.#field_7.splice(arg1, 0, this.#field_7.splice(arg0, 1)[0]);
            this.#field_8.splice(arg1, 0, this.#field_8.splice(arg0, 1)[0]);
        };
        this.#method_7893 = (arg0: number, arg1: number): void => {
            this.#field_6.splice(arg1, 0, arg0);
            this.#field_7.splice(arg1, 0, field_5999);
            const var1: unknown[] = [];
            for (let var2 = 0; var2 < this.#field_5.length; var2++) {
                var1[var2] = null;
            }
            this.#field_8.splice(arg1, 0, var1);
        };
        this.#method_7894 = (arg0: number): void => {
            this.#field_6.splice(arg0, 1);
            this.#field_7.splice(arg0, 1);
            this.#field_8.splice(arg0, 1);
        };
    }

    // 855 obf: bootstrap.bhx._uhh
    method_3165(): unknown[] {
        return this.#field_5;
    }

    // 855 obf: bootstrap.bhx._uhi
    method_3166(): unknown[] {
        return this.#field_6;
    }

    // 855 obf: bootstrap.bhx._uhj
    method_3167(arg0: number): number {
        return this.#field_6.indexOf(arg0);
    }

    // 855 obf: bootstrap.bhx._uhk
    method_3168(arg0: number): unknown {
        this.#method_7891(this.#field_6, arg0);
        return this.#field_6[arg0];
    }

    // 855 obf: bootstrap.bhx._uhl
    method_3169(arg0: number): number {
        return this.#field_5.indexOf(arg0);
    }

    // 855 obf: bootstrap.bhx._uhm
    method_3170(arg0: number): unknown {
        this.#method_7891(this.#field_5, arg0);
        return this.#field_5[arg0];
    }

    // 855 obf: bootstrap.bhx._uhn
    method_3171(arg0: number, arg1: boolean): void {
        this.#method_7891(this.#field_6, arg0);
        this.#field_7[arg0] = arg1 ? arg0 : field_5999;
    }

    // 855 obf: bootstrap.bhx._uho
    method_3172(arg0: number): boolean {
        this.#method_7891(this.#field_6, arg0);
        return this.#field_7[arg0] !== field_5999;
    }

    // 855 obf: bootstrap.bhx._uhq
    method_3173(arg0_2: number, arg1?: number): number {
        if (arg1! < -1 || arg1! > this.#field_5.length) {
            throw new Error('1577 ');
        }
        if (this.#field_5.length === field_5998) {
            throw new Error('1578 ');
        }
        if (this.method_3169(arg0_2) !== -1) {
            throw new Error('1579 ' + arg0_2 + '1579 ' + this.#arg0);
        }
        if (arg1 === undefined || arg1 === null || arg1 === -1) {
            arg1 = this.#field_5.length;
        }
        this.#field_5.splice(arg1, 0, arg0_2);
        for (let var1 = 0; var1 < this.#field_8.length; var1++) {
            const var2 = this.#field_8[var1];
            var2.splice(arg1, 0, null);
        }
        return arg1;
    }

    // 855 obf: bootstrap.bhx._uhs
    method_3174(arg0: number): void {
        this.#method_7891(this.#field_5, arg0);
        this.#field_5.splice(arg0, 1);
        for (let var1 = 0; var1 < this.#field_8.length; var1++) {
            const var2 = this.#field_8[var1];
            var2.splice(arg0, 1);
        }
    }

    // 855 obf: bootstrap.bhx._uht
    method_3175(arg0: number, arg1: number): void {
        this.#method_7891(this.#field_6, arg0);
        this.#method_7891(this.#field_6, arg1);
        if (arg1 === this.#field_6.length) {
            throw new Error('1580 ');
        }
        this.#method_7892(arg0, arg1);
        for (let var1_2 = 0; var1_2 < this.#field_7.length; var1_2++) {
            const var2 = this.#field_7[var1_2];
            if (var2 === field_5999) {
                continue;
            }
            if (var2 !== var1_2) {
                this.#field_7[var1_2] = var1_2;
            }
        }
    }

    // 855 obf: bootstrap.bhx._uhv
    method_3176(arg0_2: number, arg1?: number): number {
        if (arg1! < -1 || arg1! > this.#field_6.length) {
            throw new Error('1581 ');
        }
        if (this.#field_6.length === field_5997) {
            throw new Error('1582 ');
        }
        if (this.method_3167(arg0_2) !== -1) {
            throw new Error('1583 ' + arg0_2 + '1583 ' + this.#arg0);
        }
        if (arg1 === undefined || arg1 === -1) {
            arg1 = this.#field_6.length;
        }
        this.#method_7893(arg0_2, arg1);
        for (let var1_2 = arg1 + 1; var1_2 < this.#field_6.length; var1_2++) {
            const var2_2 = this.#field_7[var1_2];
            if (var2_2 !== field_5999 && var2_2 < var1_2) {
                this.#method_7892(var1_2, var1_2 - 1);
            }
        }
        return this.method_3167(arg0_2);
    }

    // 855 obf: bootstrap.bhx._uhx
    method_3177(arg0: number): void {
        this.#method_7891(this.#field_6, arg0);
        this.#method_7894(arg0);
        let var1_2 = arg0;
        for (let var2 = arg0; var2 < this.#field_6.length; var2++) {
            if (!this.method_3172(var2)) {
                if (var2 !== var1_2) {
                    this.#method_7892(var2, var1_2);
                }
                var1_2 = var2 + 1;
            }
        }
    }

    // 855 obf: bootstrap.bhx._uhz
    method_3178(arg0: number, arg1: number): void {
        this.#method_7891(this.#field_5, arg0);
        this.#method_7891(this.#field_5, arg1);
        if (arg1 === this.#field_5.length) {
            throw new Error('1584 ');
        }
        this.#field_5.splice(arg1, 0, this.#field_5.splice(arg0, 1)[0]);
        for (let var1 = 0; var1 < this.#field_8.length; var1++) {
            const var2 = this.#field_8[var1];
            var2.splice(arg1, 0, var2.splice(arg0, 1)[0]);
        }
    }

    // 855 obf: bootstrap.bhx._uib
    method_3179(arg0: number, arg1: number): unknown {
        this.#method_7891(this.#field_6, arg0);
        this.#method_7891(this.#field_5, arg1);
        return this.#field_8[arg0][arg1];
    }

    // 855 obf: bootstrap.bhx._uie
    method_3180(arg0: number, arg1: number, arg2?: number | null): void {
        if (arg2 === undefined) {
            throw new Error('1585 ');
        }
        this.#method_7891(this.#field_6, arg0);
        this.#method_7891(this.#field_5, arg1);
        this.#field_8[arg0][arg1] = arg2;
    }

    #method_7891(arg0: unknown[], arg1?: number): void {
        if (arg1! < 0 || arg1! >= arg0.length || arg1 === undefined || arg1 === null) {
            throw new Error('1576 ');
        }
    }
}
