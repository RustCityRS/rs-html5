import type { class_52 } from '../../../../unidentified/class_52';
import { CP1252 } from '../../../../core/stringtools/CP1252';

// Candidate method: _ye = decodeNext

// 822 obf: bootstrap.bah
export class QuickChatCatType {
    // 822 obf: bootstrap.bah._hg
    readonly myList: class_52;
    // 822 obf: bootstrap.bah._he
    readonly myID: number;
    // 822 obf: bootstrap.bah._mqs
    private field_3933: unknown;
    // 822 obf: bootstrap.bah._mqu
    field_3934!: Uint16Array;
    // 822 obf: bootstrap.bah._mqv
    field_3935!: Uint16Array;
    // 822 obf: bootstrap.bah._mqw
    field_3936!: Uint16Array;
    // 822 obf: bootstrap.bah._mqy
    field_3937!: Uint16Array;
    // 822 obf: bootstrap.bah._mqa
    private field_3938: boolean;
    // 822 obf: bootstrap.bah.<init>
    constructor(arg0: number, arg1: class_52) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1242 ');
        }
        this.myID = arg0;
        this.myList = arg1;

        this.field_3938 = false;
    }

    // 822 obf: bootstrap.bah._mqb
    method_3744(): unknown {
        return this.field_3933;
    }

    // 822 obf: bootstrap.bah._mqd
    method_3745(arg0: number): number {
        if (this.field_3934 === undefined) {
            return -1;
        }
        return this.field_3934[arg0];
    }

    // 822 obf: bootstrap.bah._mqe
    method_3746(arg0: number): number {
        if (this.field_3934 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_3934.length; var1++) {
            if (this.field_3935[var1] === arg0) {
                return this.field_3934[var1];
            }
        }
        return -1;
    }

    // 822 obf: bootstrap.bah._mqg
    method_3381(arg0: number): number {
        if (this.field_3936 === undefined) {
            return -1;
        }
        return this.field_3936[arg0];
    }

    // 822 obf: bootstrap.bah._mqi
    method_3747(arg0: number): number {
        if (this.field_3936 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_3936.length; var1++) {
            if (this.field_3937[var1] === arg0) {
                return this.field_3936[var1];
            }
        }
        return -1;
    }

    // 822 obf: bootstrap.bah._mqk
    method_3748(): boolean {
        return this.field_3938;
    }

    // 822 obf: bootstrap.bah._mql
    method_3749(): number {
        if (this.field_3936 === undefined) {
            return 0;
        }
        return this.field_3936.length;
    }

    // 822 obf: bootstrap.bah._mqm
    method_3750(): number {
        if (this.field_3934 === undefined) {
            return 0;
        }
        return this.field_3934.length;
    }

    // 822 obf: bootstrap.bah._mqo
    method_3751(arg0: number): number {
        if (this.field_3935 === undefined) {
            return -1;
        }
        return this.field_3935[arg0];
    }

    // 822 obf: bootstrap.bah._mqq
    method_3752(arg0: number): number {
        if (this.field_3937 === undefined) {
            return -1;
        }
        return this.field_3937[arg0];
    }

    // 822 obf: bootstrap.bah.decode
    decode(arg0: {
        // 822 obf: bootstrap._jao
        g1: () => number;

        // 822 obf: bootstrap._jbw
        method_841: () => string;

        // 822 obf: bootstrap._jar
        method_116: () => number;

        // 822 obf: bootstrap._jap
        method_131: () => number;
    }): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1243 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_2447(arg0, var1);
        }
    }

    // 822 obf: bootstrap.bah._ye
    method_2447(
        arg0: {
            // 822 obf: bootstrap._jao
            g1: () => number;

            // 822 obf: bootstrap._jbw
            method_841: () => string;

            // 822 obf: bootstrap._jar
            method_116: () => number;

            // 822 obf: bootstrap._jap
            method_131: () => number;
        },
        arg1: number
    ): void {
        if (arg1 === 1) {
            this.field_3933 = arg0.method_841();
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_3934 = new Uint16Array(var1);
            this.field_3935 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_3934[var2] = arg0.method_116();
                const var3 = arg0.method_131();
                this.field_3935[var2] = var3 === 0 ? 0 : CP1252.method_373(var3);
            }
        } else if (arg1 === 3) {
            const var4 = arg0.g1();
            this.field_3936 = new Uint16Array(var4);
            this.field_3937 = new Uint16Array(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_3936[var5] = arg0.method_116();
                const var6 = arg0.method_131();
                this.field_3937[var5] = var6 === 0 ? 0 : CP1252.method_373(var6);
            }
        } else if (arg1 === 4) {
            this.field_3938 = true;
        }
    }

    // 822 obf: bootstrap.bah._bif
    postDecode(): void {
        const var1 = this.myList.method_3738();
        if (this.myID > var1) {
            if (this.field_3936 !== undefined) {
                for (let var2 = 0; var2 < this.field_3936.length; var2++) {
                    this.field_3936[var2] += var1;
                }
            }
            if (this.field_3934 !== undefined) {
                for (let var3 = 0; var3 < this.field_3934.length; var3++) {
                    this.field_3934[var3] += var1;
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
