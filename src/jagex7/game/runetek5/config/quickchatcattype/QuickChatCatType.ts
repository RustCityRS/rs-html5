import type { class_138 } from '../../../../unidentified/class_138';
import { CP1252 } from '../../../../core/stringtools/CP1252';

// Candidate method: _ye = decodeNext

// 780 obf: bootstrap.bbo
export class QuickChatCatType {
    // 780 obf: bootstrap.bbo._gx
    readonly field_2127: class_138;
    // 780 obf: bootstrap.bbo._gv
    readonly myID: number;
    // 780 obf: bootstrap.bbo._mho
    private field_2312: unknown;
    // 780 obf: bootstrap.bbo._mhp
    field_2313!: Uint16Array;
    // 780 obf: bootstrap.bbo._mhr
    field_2314!: Uint16Array;
    // 780 obf: bootstrap.bbo._mhs
    field_2315!: Uint16Array;
    // 780 obf: bootstrap.bbo._mhu
    field_2316!: Uint16Array;
    // 780 obf: bootstrap.bbo._mgx
    private field_2317: boolean;
    // 780 obf: bootstrap.bbo.<init>
    constructor(arg0: number, arg1: class_138) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1120 ');
        }
        this.myID = arg0;
        this.field_2127 = arg1;

        this.field_2317 = false;
    }

    // 780 obf: bootstrap.bbo._mgz
    method_1809(): unknown {
        return this.field_2312;
    }

    // 780 obf: bootstrap.bbo._mha
    method_1810(arg0: number): number {
        if (this.field_2313 === undefined) {
            return -1;
        }
        return this.field_2313[arg0];
    }

    // 780 obf: bootstrap.bbo._mhb
    method_1811(arg0: number): number {
        if (this.field_2313 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_2313.length; var1++) {
            if (this.field_2314[var1] === arg0) {
                return this.field_2313[var1];
            }
        }
        return -1;
    }

    // 780 obf: bootstrap.bbo._mhd
    method_1812(arg0: number): number {
        if (this.field_2315 === undefined) {
            return -1;
        }
        return this.field_2315[arg0];
    }

    // 780 obf: bootstrap.bbo._mhe
    method_1813(arg0: number): number {
        if (this.field_2315 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_2315.length; var1++) {
            if (this.field_2316[var1] === arg0) {
                return this.field_2315[var1];
            }
        }
        return -1;
    }

    // 780 obf: bootstrap.bbo._mhg
    method_1814(): boolean {
        return this.field_2317;
    }

    // 780 obf: bootstrap.bbo._mhh
    method_1815(): number {
        if (this.field_2315 === undefined) {
            return 0;
        }
        return this.field_2315.length;
    }

    // 780 obf: bootstrap.bbo._mhi
    method_1816(): number {
        if (this.field_2313 === undefined) {
            return 0;
        }
        return this.field_2313.length;
    }

    // 780 obf: bootstrap.bbo._mhk
    method_1817(arg0: number): number {
        if (this.field_2314 === undefined) {
            return -1;
        }
        return this.field_2314[arg0];
    }

    // 780 obf: bootstrap.bbo._mhm
    method_1818(arg0: number): number {
        if (this.field_2316 === undefined) {
            return -1;
        }
        return this.field_2316[arg0];
    }

    // 780 obf: bootstrap.bbo.decode
    decode(arg0: {
        // 780 obf: bootstrap._itl
        g1: () => number;

        // 780 obf: bootstrap._iur
        method_315: () => string;

        // 780 obf: bootstrap._ito
        method_69: () => number;

        // 780 obf: bootstrap._itm
        method_70: () => number;
    }): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1121 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1802(arg0, var1);
        }
    }

    // 780 obf: bootstrap.bbo._ye
    method_1802(
        arg0: {
            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap._iur
            method_315: () => string;

            // 780 obf: bootstrap._ito
            method_69: () => number;

            // 780 obf: bootstrap._itm
            method_70: () => number;
        },
        arg1: number
    ): void {
        if (arg1 === 1) {
            this.field_2312 = arg0.method_315();
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_2313 = new Uint16Array(var1);
            this.field_2314 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_2313[var2] = arg0.method_69();
                const var3 = arg0.method_70();
                this.field_2314[var2] = var3 === 0 ? 0 : CP1252.method_221(var3);
            }
        } else if (arg1 === 3) {
            const var4 = arg0.g1();
            this.field_2315 = new Uint16Array(var4);
            this.field_2316 = new Uint16Array(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_2315[var5] = arg0.method_69();
                const var6 = arg0.method_70();
                this.field_2316[var5] = var6 === 0 ? 0 : CP1252.method_221(var6);
            }
        } else if (arg1 === 4) {
            this.field_2317 = true;
        }
    }

    // 780 obf: bootstrap.bbo._bii
    postDecode(): void {
        const var1 = this.field_2127.method_1819();
        if (this.myID > var1) {
            if (this.field_2315 !== undefined) {
                for (let var2 = 0; var2 < this.field_2315.length; var2++) {
                    this.field_2315[var2] += var1;
                }
            }
            if (this.field_2313 !== undefined) {
                for (let var3 = 0; var3 < this.field_2313.length; var3++) {
                    this.field_2313[var3] += var1;
                }
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
