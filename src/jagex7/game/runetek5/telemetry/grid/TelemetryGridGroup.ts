// 858 obf: bootstrap.we.a
const field_4957 = 10;
// 858 obf: bootstrap.we.b
const field_4958 = 8;
// 858 obf: bootstrap.we.c
const field_4959 = -1;

// 858 obf: bootstrap.we.d
// 858 obf: bootstrap.we
export class TelemetryGridGroup {
    readonly #arg0: number;
    // 858 obf: bootstrap.we.id
    id: number;
    readonly #method_6694: (arg0: number, arg1: number) => void;
    readonly #method_6695: (arg0: number, arg1: number) => void;
    readonly #method_6696: (arg0: number) => void;
    readonly #field_5: unknown[];
    readonly #field_6: unknown[];
    readonly #field_7: number[];
    readonly #field_8: unknown[][];

    // 858 obf: bootstrap.we.<init>
    constructor(arg0: number) {
        this.#arg0 = arg0;
        this.#field_5 = [];
        this.#field_6 = [];
        this.#field_7 = [];
        this.#field_8 = [];
        this.id = this.#arg0;
        this.#method_6694 = (arg0: number, arg1: number): void => {
            this.#field_6.splice(arg1, 0, this.#field_6.splice(arg0, 1)[0]);
            this.#field_7.splice(arg1, 0, this.#field_7.splice(arg0, 1)[0]);
            this.#field_8.splice(arg1, 0, this.#field_8.splice(arg0, 1)[0]);
        };
        this.#method_6695 = (arg0: number, arg1: number): void => {
            this.#field_6.splice(arg1, 0, arg0);
            this.#field_7.splice(arg1, 0, field_4959);
            const var1: unknown[] = [];
            for (let var2 = 0; var2 < this.#field_5.length; var2++) {
                var1[var2] = null;
            }
            this.#field_8.splice(arg1, 0, var1);
        };
        this.#method_6696 = (arg0: number): void => {
            this.#field_6.splice(arg0, 1);
            this.#field_7.splice(arg0, 1);
            this.#field_8.splice(arg0, 1);
        };
    }

    // 858 obf: bootstrap.we._uft
    method_2493(): unknown[] {
        return this.#field_5;
    }

    // 858 obf: bootstrap.we._ufu
    method_2489(): unknown[] {
        return this.#field_6;
    }

    // 858 obf: bootstrap.we._ufw
    method_2490(arg0: number): number {
        return this.#field_6.indexOf(arg0);
    }

    // 858 obf: bootstrap.we._ufx
    method_2491(arg0: number): unknown {
        this.#method_6693(this.#field_6, arg0);
        return this.#field_6[arg0];
    }

    // 858 obf: bootstrap.we._ufy
    method_2494(arg0: number): number {
        return this.#field_5.indexOf(arg0);
    }

    // 858 obf: bootstrap.we._uga
    method_2495(arg0: number): unknown {
        this.#method_6693(this.#field_5, arg0);
        return this.#field_5[arg0];
    }

    // 858 obf: bootstrap.we._ugb
    method_2771(arg0: number, arg1: boolean): void {
        this.#method_6693(this.#field_6, arg0);
        this.#field_7[arg0] = arg1 ? arg0 : field_4959;
    }

    // 858 obf: bootstrap.we._ugd
    method_2492(arg0: number): boolean {
        this.#method_6693(this.#field_6, arg0);
        return this.#field_7[arg0] !== field_4959;
    }

    // 858 obf: bootstrap.we._uge
    method_2772(arg0_2: number, arg1?: number): number {
        if (arg1! < -1 || arg1! > this.#field_5.length) {
            throw new Error('1650 ');
        }
        if (this.#field_5.length === field_4958) {
            throw new Error('1651 ');
        }
        if (this.method_2494(arg0_2) !== -1) {
            throw new Error('1652 ' + arg0_2 + '1652 ' + this.#arg0);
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

    // 858 obf: bootstrap.we._ugf
    method_2773(arg0: number): void {
        this.#method_6693(this.#field_5, arg0);
        this.#field_5.splice(arg0, 1);
        for (let var1 = 0; var1 < this.#field_8.length; var1++) {
            const var2 = this.#field_8[var1];
            var2.splice(arg0, 1);
        }
    }

    // 858 obf: bootstrap.we._ugg
    method_2774(arg0: number, arg1: number): void {
        this.#method_6693(this.#field_6, arg0);
        this.#method_6693(this.#field_6, arg1);
        if (arg1 === this.#field_6.length) {
            throw new Error('1653 ');
        }
        this.#method_6694(arg0, arg1);
        for (let var1_2 = 0; var1_2 < this.#field_7.length; var1_2++) {
            const var2 = this.#field_7[var1_2];
            if (var2 === field_4959) {
                continue;
            }
            if (var2 !== var1_2) {
                this.#field_7[var1_2] = var1_2;
            }
        }
    }

    // 858 obf: bootstrap.we._ugi
    method_2775(arg0_2: number, arg1?: number): number {
        if (arg1! < -1 || arg1! > this.#field_6.length) {
            throw new Error('1654 ');
        }
        if (this.#field_6.length === field_4957) {
            throw new Error('1655 ');
        }
        if (this.method_2490(arg0_2) !== -1) {
            throw new Error('1656 ' + arg0_2 + '1656 ' + this.#arg0);
        }
        if (arg1 === undefined || arg1 === -1) {
            arg1 = this.#field_6.length;
        }
        this.#method_6695(arg0_2, arg1);
        for (let var1_2 = arg1 + 1; var1_2 < this.#field_6.length; var1_2++) {
            const var2_2 = this.#field_7[var1_2];
            if (var2_2 !== field_4959 && var2_2 < var1_2) {
                this.#method_6694(var1_2, var1_2 - 1);
            }
        }
        return this.method_2490(arg0_2);
    }

    // 858 obf: bootstrap.we._ugk
    method_2776(arg0: number): void {
        this.#method_6693(this.#field_6, arg0);
        this.#method_6696(arg0);
        let var1_2 = arg0;
        for (let var2 = arg0; var2 < this.#field_6.length; var2++) {
            if (!this.method_2492(var2)) {
                if (var2 !== var1_2) {
                    this.#method_6694(var2, var1_2);
                }
                var1_2 = var2 + 1;
            }
        }
    }

    // 858 obf: bootstrap.we._ugm
    method_2777(arg0: number, arg1: number): void {
        this.#method_6693(this.#field_5, arg0);
        this.#method_6693(this.#field_5, arg1);
        if (arg1 === this.#field_5.length) {
            throw new Error('1657 ');
        }
        this.#field_5.splice(arg1, 0, this.#field_5.splice(arg0, 1)[0]);
        for (let var1 = 0; var1 < this.#field_8.length; var1++) {
            const var2 = this.#field_8[var1];
            var2.splice(arg1, 0, var2.splice(arg0, 1)[0]);
        }
    }

    // 858 obf: bootstrap.we._ugn
    method_2496(arg0: number, arg1: number): unknown {
        this.#method_6693(this.#field_6, arg0);
        this.#method_6693(this.#field_5, arg1);
        return this.#field_8[arg0][arg1];
    }

    // 858 obf: bootstrap.we._ugp
    method_2778(arg0: number, arg1: number, arg2?: number | null): void {
        if (arg2 === undefined) {
            throw new Error('1658 ');
        }
        this.#method_6693(this.#field_6, arg0);
        this.#method_6693(this.#field_5, arg1);
        this.#field_8[arg0][arg1] = arg2;
    }

    #method_6693(arg0: unknown[], arg1?: number): void {
        if (arg1! < 0 || arg1! >= arg0.length || arg1 === undefined || arg1 === null) {
            throw new Error('1649 ');
        }
    }
}
