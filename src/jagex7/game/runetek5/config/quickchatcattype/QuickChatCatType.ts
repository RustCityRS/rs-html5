import type { class_41 } from '../../../../unidentified/class_41';
import { CP1252 } from '../../../../core/stringtools/CP1252';

// Candidate method: _zb = decodeNext

// 831 obf: bootstrap.bol
export class QuickChatCatType {
    // 831 obf: bootstrap.bol._hf
    readonly myList: class_41;
    // 831 obf: bootstrap.bol._he
    readonly myID: number;
    // 831 obf: bootstrap.bol._mxg
    private field_2457: unknown;
    // 831 obf: bootstrap.bol._mxh
    field_2458!: Uint16Array;
    // 831 obf: bootstrap.bol._mxj
    field_2459!: Uint16Array;
    // 831 obf: bootstrap.bol._mxk
    field_2460!: Uint16Array;
    // 831 obf: bootstrap.bol._mxl
    field_2461!: Uint16Array;
    // 831 obf: bootstrap.bol._mwr
    private field_2462: boolean;
    // 831 obf: bootstrap.bol.<init>
    constructor(arg0: number, arg1: class_41) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('505 ');
        }
        this.myID = arg0;
        this.myList = arg1;

        this.field_2462 = false;
    }

    // 831 obf: bootstrap.bol._mwt
    method_1973(): unknown {
        return this.field_2457;
    }

    // 831 obf: bootstrap.bol._mwu
    method_1974(arg0: number): number {
        if (this.field_2458 === undefined) {
            return -1;
        }
        return this.field_2458[arg0];
    }

    // 831 obf: bootstrap.bol._mwv
    method_1975(arg0: number): number {
        if (this.field_2458 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_2458.length; var1++) {
            if (this.field_2459[var1] === arg0) {
                return this.field_2458[var1];
            }
        }
        return -1;
    }

    // 831 obf: bootstrap.bol._mww
    method_1976(arg0: number): number {
        if (this.field_2460 === undefined) {
            return -1;
        }
        return this.field_2460[arg0];
    }

    // 831 obf: bootstrap.bol._mwx
    method_1977(arg0: number): number {
        if (this.field_2460 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_2460.length; var1++) {
            if (this.field_2461[var1] === arg0) {
                return this.field_2460[var1];
            }
        }
        return -1;
    }

    // 831 obf: bootstrap.bol._mwy
    method_1978(): boolean {
        return this.field_2462;
    }

    // 831 obf: bootstrap.bol._mxa
    method_1979(): number {
        if (this.field_2460 === undefined) {
            return 0;
        }
        return this.field_2460.length;
    }

    // 831 obf: bootstrap.bol._mxb
    method_1980(): number {
        if (this.field_2458 === undefined) {
            return 0;
        }
        return this.field_2458.length;
    }

    // 831 obf: bootstrap.bol._mxc
    method_1981(arg0: number): number {
        if (this.field_2459 === undefined) {
            return -1;
        }
        return this.field_2459[arg0];
    }

    // 831 obf: bootstrap.bol._mxe
    method_1982(arg0: number): number {
        if (this.field_2461 === undefined) {
            return -1;
        }
        return this.field_2461[arg0];
    }

    // 831 obf: bootstrap.bol.decode
    decode(arg0: {
        // 831 obf: bootstrap._jgn
        g1: () => number;

        // 831 obf: bootstrap._jhn
        method_241: () => string;

        // 831 obf: bootstrap._jgp
        method_226: () => number;

        // 831 obf: bootstrap._jgo
        method_225: () => number;
    }): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('506 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1983(arg0, var1);
        }
    }

    // 831 obf: bootstrap.bol._zb
    method_1983(
        arg0: {
            // 831 obf: bootstrap._jgn
            g1: () => number;

            // 831 obf: bootstrap._jhn
            method_241: () => string;

            // 831 obf: bootstrap._jgp
            method_226: () => number;

            // 831 obf: bootstrap._jgo
            method_225: () => number;
        },
        arg1: number
    ): void {
        if (arg1 === 1) {
            this.field_2457 = arg0.method_241();
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_2458 = new Uint16Array(var1);
            this.field_2459 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_2458[var2] = arg0.method_226();
                const var3 = arg0.method_225();
                this.field_2459[var2] = var3 === 0 ? 0 : CP1252.method_198(var3);
            }
        } else if (arg1 === 3) {
            const var4 = arg0.g1();
            this.field_2460 = new Uint16Array(var4);
            this.field_2461 = new Uint16Array(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_2460[var5] = arg0.method_226();
                const var6 = arg0.method_225();
                this.field_2461[var5] = var6 === 0 ? 0 : CP1252.method_198(var6);
            }
        } else if (arg1 === 4) {
            this.field_2462 = true;
        }
    }

    // 831 obf: bootstrap.bol._bjc
    postDecode(): void {
        const var1 = this.myList.method_1984();
        if (this.myID > var1) {
            if (this.field_2460 !== undefined) {
                for (let var2 = 0; var2 < this.field_2460.length; var2++) {
                    this.field_2460[var2] += var1;
                }
            }
            if (this.field_2458 !== undefined) {
                for (let var3 = 0; var3 < this.field_2458.length; var3++) {
                    this.field_2458[var3] += var1;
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
