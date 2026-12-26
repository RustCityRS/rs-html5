// 854 obf: bootstrap.ng.a
const field_6233 = 30;
// 854 obf: bootstrap.ng.b
const field_6234 = 6;
// 854 obf: bootstrap.ng.c
const field_6235 = -1;

// 854 obf: bootstrap.ng.d
// 854 obf: bootstrap.ng
export class TelemetryGridGroup {
    readonly #arg0: number;
    // 854 obf: bootstrap.ng.id
    id: number;
    readonly #method_7896: (arg0: number, arg1: number) => void;
    readonly #method_7897: (arg0: number, arg1: number) => void;
    readonly #method_7898: (arg0: number) => void;
    readonly #field_5: unknown[];
    readonly #field_6: unknown[];
    readonly #field_7: number[];
    readonly #field_8: unknown[][];

    // 854 obf: bootstrap.ng.<init>
    constructor(arg0: number) {
        this.#arg0 = arg0;
        this.#field_5 = [];
        this.#field_6 = [];
        this.#field_7 = [];
        this.#field_8 = [];
        this.id = this.#arg0;
        this.#method_7896 = (arg0: number, arg1: number): void => {
            this.#field_6.splice(arg1, 0, this.#field_6.splice(arg0, 1)[0]);
            this.#field_7.splice(arg1, 0, this.#field_7.splice(arg0, 1)[0]);
            this.#field_8.splice(arg1, 0, this.#field_8.splice(arg0, 1)[0]);
        };
        this.#method_7897 = (arg0: number, arg1: number): void => {
            this.#field_6.splice(arg1, 0, arg0);
            this.#field_7.splice(arg1, 0, field_6235);
            const var1: unknown[] = [];
            for (let var2 = 0; var2 < this.#field_5.length; var2++) {
                var1[var2] = null;
            }
            this.#field_8.splice(arg1, 0, var1);
        };
        this.#method_7898 = (arg0: number): void => {
            this.#field_6.splice(arg0, 1);
            this.#field_7.splice(arg0, 1);
            this.#field_8.splice(arg0, 1);
        };
    }

    // 854 obf: bootstrap.ng._uhl
    method_3006(): unknown[] {
        return this.#field_5;
    }

    // 854 obf: bootstrap.ng._uhm
    method_3002(): unknown[] {
        return this.#field_6;
    }

    // 854 obf: bootstrap.ng._uhn
    method_3003(arg0: number): number {
        return this.#field_6.indexOf(arg0);
    }

    // 854 obf: bootstrap.ng._uho
    method_3004(arg0: number): unknown {
        this.#method_7895(this.#field_6, arg0);
        return this.#field_6[arg0];
    }

    // 854 obf: bootstrap.ng._uhq
    method_3007(arg0: number): number {
        return this.#field_5.indexOf(arg0);
    }

    // 854 obf: bootstrap.ng._uhs
    method_3008(arg0: number): unknown {
        this.#method_7895(this.#field_5, arg0);
        return this.#field_5[arg0];
    }

    // 854 obf: bootstrap.ng._uht
    method_3270(arg0: number, arg1: boolean): void {
        this.#method_7895(this.#field_6, arg0);
        this.#field_7[arg0] = arg1 ? arg0 : field_6235;
    }

    // 854 obf: bootstrap.ng._uhu
    method_3005(arg0: number): boolean {
        this.#method_7895(this.#field_6, arg0);
        return this.#field_7[arg0] !== field_6235;
    }

    // 854 obf: bootstrap.ng._uhv
    method_3271(arg0_2: number, arg1?: number): number {
        if (arg1! < -1 || arg1! > this.#field_5.length) {
            throw new Error('1786 ');
        }
        if (this.#field_5.length === field_6234) {
            throw new Error('1787 ');
        }
        if (this.method_3007(arg0_2) !== -1) {
            throw new Error('1788 ' + arg0_2 + '1788 ' + this.#arg0);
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

    // 854 obf: bootstrap.ng._uhx
    method_3272(arg0: number): void {
        this.#method_7895(this.#field_5, arg0);
        this.#field_5.splice(arg0, 1);
        for (let var1 = 0; var1 < this.#field_8.length; var1++) {
            const var2 = this.#field_8[var1];
            var2.splice(arg0, 1);
        }
    }

    // 854 obf: bootstrap.ng._uhz
    method_3273(arg0: number, arg1: number): void {
        this.#method_7895(this.#field_6, arg0);
        this.#method_7895(this.#field_6, arg1);
        if (arg1 === this.#field_6.length) {
            throw new Error('1789 ');
        }
        this.#method_7896(arg0, arg1);
        for (let var1_2 = 0; var1_2 < this.#field_7.length; var1_2++) {
            const var2 = this.#field_7[var1_2];
            if (var2 === field_6235) {
                continue;
            }
            if (var2 !== var1_2) {
                this.#field_7[var1_2] = var1_2;
            }
        }
    }

    // 854 obf: bootstrap.ng._uia
    method_3274(arg0_2: number, arg1?: number): number {
        if (arg1! < -1 || arg1! > this.#field_6.length) {
            throw new Error('1790 ');
        }
        if (this.#field_6.length === field_6233) {
            throw new Error('1791 ');
        }
        if (this.method_3003(arg0_2) !== -1) {
            throw new Error('1792 ' + arg0_2 + '1792 ' + this.#arg0);
        }
        if (arg1 === undefined || arg1 === -1) {
            arg1 = this.#field_6.length;
        }
        this.#method_7897(arg0_2, arg1);
        for (let var1_2 = arg1 + 1; var1_2 < this.#field_6.length; var1_2++) {
            const var2_2 = this.#field_7[var1_2];
            if (var2_2 !== field_6235 && var2_2 < var1_2) {
                this.#method_7896(var1_2, var1_2 - 1);
            }
        }
        return this.method_3003(arg0_2);
    }

    // 854 obf: bootstrap.ng._uic
    method_3275(arg0: number): void {
        this.#method_7895(this.#field_6, arg0);
        this.#method_7898(arg0);
        let var1_2 = arg0;
        for (let var2 = arg0; var2 < this.#field_6.length; var2++) {
            if (!this.method_3005(var2)) {
                if (var2 !== var1_2) {
                    this.#method_7896(var2, var1_2);
                }
                var1_2 = var2 + 1;
            }
        }
    }

    // 854 obf: bootstrap.ng._uif
    method_3276(arg0: number, arg1: number): void {
        this.#method_7895(this.#field_5, arg0);
        this.#method_7895(this.#field_5, arg1);
        if (arg1 === this.#field_5.length) {
            throw new Error('1793 ');
        }
        this.#field_5.splice(arg1, 0, this.#field_5.splice(arg0, 1)[0]);
        for (let var1 = 0; var1 < this.#field_8.length; var1++) {
            const var2 = this.#field_8[var1];
            var2.splice(arg1, 0, var2.splice(arg0, 1)[0]);
        }
    }

    // 854 obf: bootstrap.ng._uih
    method_3009(arg0: number, arg1: number): unknown {
        this.#method_7895(this.#field_6, arg0);
        this.#method_7895(this.#field_5, arg1);
        return this.#field_8[arg0][arg1];
    }

    // 854 obf: bootstrap.ng._uii
    method_3277(arg0: number, arg1: number, arg2?: number | null): void {
        if (arg2 === undefined) {
            throw new Error('1794 ');
        }
        this.#method_7895(this.#field_6, arg0);
        this.#method_7895(this.#field_5, arg1);
        this.#field_8[arg0][arg1] = arg2;
    }

    #method_7895(arg0: unknown[], arg1?: number): void {
        if (arg1! < 0 || arg1! >= arg0.length || arg1 === undefined || arg1 === null) {
            throw new Error('1785 ');
        }
    }
}
