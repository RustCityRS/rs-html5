import type { class_93 } from '../../../../unidentified/class_93';
import { CP1252 } from '../../../../core/stringtools/CP1252';

// Candidate method: _yk = decodeNext

// 854 obf: bootstrap.bqo
export class QuickChatCatType {
    // 854 obf: bootstrap.bqo._hj
    readonly myList: class_93;
    // 854 obf: bootstrap.bqo._hh
    readonly myID: number;
    // 854 obf: bootstrap.bqo._mvq
    private field_3895: unknown;
    // 854 obf: bootstrap.bqo._mvs
    field_3896!: Uint16Array;
    // 854 obf: bootstrap.bqo._mvu
    field_3897!: Uint16Array;
    // 854 obf: bootstrap.bqo._mvw
    field_3898!: Uint16Array;
    // 854 obf: bootstrap.bqo._mvy
    field_3899!: Uint16Array;
    // 854 obf: bootstrap.bqo._mva
    private field_3900: boolean;
    // 854 obf: bootstrap.bqo.<init>
    constructor(arg0: number, arg1: class_93) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1506 ');
        }
        this.myID = arg0;
        this.myList = arg1;

        this.field_3900 = false;
    }

    // 854 obf: bootstrap.bqo._mvc
    method_3691(): unknown {
        return this.field_3895;
    }

    // 854 obf: bootstrap.bqo._mvd
    method_3694(arg0: number): number {
        if (this.field_3896 === undefined) {
            return -1;
        }
        return this.field_3896[arg0];
    }

    // 854 obf: bootstrap.bqo._mvf
    method_3690(arg0: number): number {
        if (this.field_3896 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_3896.length; var1++) {
            if (this.field_3897[var1] === arg0) {
                return this.field_3896[var1];
            }
        }
        return -1;
    }

    // 854 obf: bootstrap.bqo._mvh
    method_2326(arg0: number): number {
        if (this.field_3898 === undefined) {
            return -1;
        }
        return this.field_3898[arg0];
    }

    // 854 obf: bootstrap.bqo._mvi
    method_3689(arg0: number): number {
        if (this.field_3898 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_3898.length; var1++) {
            if (this.field_3899[var1] === arg0) {
                return this.field_3898[var1];
            }
        }
        return -1;
    }

    // 854 obf: bootstrap.bqo._mvj
    method_3762(): boolean {
        return this.field_3900;
    }

    // 854 obf: bootstrap.bqo._mvl
    method_3692(): number {
        if (this.field_3898 === undefined) {
            return 0;
        }
        return this.field_3898.length;
    }

    // 854 obf: bootstrap.bqo._mvn
    method_3695(): number {
        if (this.field_3896 === undefined) {
            return 0;
        }
        return this.field_3896.length;
    }

    // 854 obf: bootstrap.bqo._mvo
    method_3696(arg0: number): number {
        if (this.field_3897 === undefined) {
            return -1;
        }
        return this.field_3897[arg0];
    }

    // 854 obf: bootstrap.bqo._mvp
    method_3693(arg0: number): number {
        if (this.field_3899 === undefined) {
            return -1;
        }
        return this.field_3899[arg0];
    }

    // 854 obf: bootstrap.bqo.decode
    decode(arg0: {
        // 854 obf: bootstrap._jef
        g1: () => number;

        // 854 obf: bootstrap._jfj
        method_111: () => string;

        // 854 obf: bootstrap._jeh
        method_112: () => number;

        // 854 obf: bootstrap._jeg
        method_113: () => number;
    }): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1507 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_2057(arg0, var1);
        }
    }

    // 854 obf: bootstrap.bqo._yk
    method_2057(
        arg0: {
            // 854 obf: bootstrap._jef
            g1: () => number;

            // 854 obf: bootstrap._jfj
            method_111: () => string;

            // 854 obf: bootstrap._jeh
            method_112: () => number;

            // 854 obf: bootstrap._jeg
            method_113: () => number;
        },
        arg1: number
    ): void {
        if (arg1 === 1) {
            this.field_3895 = arg0.method_111();
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_3896 = new Uint16Array(var1);
            this.field_3897 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_3896[var2] = arg0.method_112();
                const var3 = arg0.method_113();
                this.field_3897[var2] = var3 === 0 ? 0 : CP1252.method_137(var3);
            }
        } else if (arg1 === 3) {
            const var4 = arg0.g1();
            this.field_3898 = new Uint16Array(var4);
            this.field_3899 = new Uint16Array(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_3898[var5] = arg0.method_112();
                const var6 = arg0.method_113();
                this.field_3899[var5] = var6 === 0 ? 0 : CP1252.method_137(var6);
            }
        } else if (arg1 === 4) {
            this.field_3900 = true;
        }
    }

    // 854 obf: bootstrap.bqo._bif
    postDecode(): void {
        const var1 = this.myList.method_3747();
        if (this.myID > var1) {
            if (this.field_3898 !== undefined) {
                for (let var2 = 0; var2 < this.field_3898.length; var2++) {
                    this.field_3898[var2] += var1;
                }
            }
            if (this.field_3896 !== undefined) {
                for (let var3 = 0; var3 < this.field_3896.length; var3++) {
                    this.field_3896[var3] += var1;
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
