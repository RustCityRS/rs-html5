import type { class_73 } from '../../../../unidentified/class_73';
import { CP1252 } from '../../../../core/stringtools/CP1252';

// Candidate method: _yd = decodeNext

// 855 obf: bootstrap.bwg
export class QuickChatCatType {
    // 855 obf: bootstrap.bwg._hg
    readonly myList: class_73;
    // 855 obf: bootstrap.bwg._he
    readonly myID: number;
    // 855 obf: bootstrap.bwg._mvq
    private field_4005: unknown;
    // 855 obf: bootstrap.bwg._mvr
    field_4006!: Uint16Array;
    // 855 obf: bootstrap.bwg._mvt
    field_4007!: Uint16Array;
    // 855 obf: bootstrap.bwg._mvv
    field_4008!: Uint16Array;
    // 855 obf: bootstrap.bwg._mvx
    field_4009!: Uint16Array;
    // 855 obf: bootstrap.bwg._mva
    private field_4010: boolean;
    // 855 obf: bootstrap.bwg.<init>
    constructor(arg0: number, arg1: class_73) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1297 ');
        }
        this.myID = arg0;
        this.myList = arg1;

        this.field_4010 = false;
    }

    // 855 obf: bootstrap.bwg._mvc
    method_3810(): unknown {
        return this.field_4005;
    }

    // 855 obf: bootstrap.bwg._mve
    method_3813(arg0: number): number {
        if (this.field_4006 === undefined) {
            return -1;
        }
        return this.field_4006[arg0];
    }

    // 855 obf: bootstrap.bwg._mvg
    method_3809(arg0: number): number {
        if (this.field_4006 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_4006.length; var1++) {
            if (this.field_4007[var1] === arg0) {
                return this.field_4006[var1];
            }
        }
        return -1;
    }

    // 855 obf: bootstrap.bwg._mvi
    method_3608(arg0: number): number {
        if (this.field_4008 === undefined) {
            return -1;
        }
        return this.field_4008[arg0];
    }

    // 855 obf: bootstrap.bwg._mvj
    method_3808(arg0: number): number {
        if (this.field_4008 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_4008.length; var1++) {
            if (this.field_4009[var1] === arg0) {
                return this.field_4008[var1];
            }
        }
        return -1;
    }

    // 855 obf: bootstrap.bwg._mvk
    method_3912(): boolean {
        return this.field_4010;
    }

    // 855 obf: bootstrap.bwg._mvm
    method_3811(): number {
        if (this.field_4008 === undefined) {
            return 0;
        }
        return this.field_4008.length;
    }

    // 855 obf: bootstrap.bwg._mvn
    method_3814(): number {
        if (this.field_4006 === undefined) {
            return 0;
        }
        return this.field_4006.length;
    }

    // 855 obf: bootstrap.bwg._mvo
    method_3815(arg0: number): number {
        if (this.field_4007 === undefined) {
            return -1;
        }
        return this.field_4007[arg0];
    }

    // 855 obf: bootstrap.bwg._mvp
    method_3812(arg0: number): number {
        if (this.field_4009 === undefined) {
            return -1;
        }
        return this.field_4009[arg0];
    }

    // 855 obf: bootstrap.bwg.decode
    decode(arg0: {
        // 855 obf: bootstrap._jeg
        g1: () => number;

        // 855 obf: bootstrap._jfk
        method_661: () => string;

        // 855 obf: bootstrap._jei
        method_142: () => number;

        // 855 obf: bootstrap._jeh
        method_145: () => number;
    }): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1298 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1997(arg0, var1);
        }
    }

    // 855 obf: bootstrap.bwg._yd
    method_1997(
        arg0: {
            // 855 obf: bootstrap._jeg
            g1: () => number;

            // 855 obf: bootstrap._jfk
            method_661: () => string;

            // 855 obf: bootstrap._jei
            method_142: () => number;

            // 855 obf: bootstrap._jeh
            method_145: () => number;
        },
        arg1: number
    ): void {
        if (arg1 === 1) {
            this.field_4005 = arg0.method_661();
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_4006 = new Uint16Array(var1);
            this.field_4007 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_4006[var2] = arg0.method_142();
                const var3 = arg0.method_145();
                this.field_4007[var2] = var3 === 0 ? 0 : CP1252.method_623(var3);
            }
        } else if (arg1 === 3) {
            const var4 = arg0.g1();
            this.field_4008 = new Uint16Array(var4);
            this.field_4009 = new Uint16Array(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_4008[var5] = arg0.method_142();
                const var6 = arg0.method_145();
                this.field_4009[var5] = var6 === 0 ? 0 : CP1252.method_623(var6);
            }
        } else if (arg1 === 4) {
            this.field_4010 = true;
        }
    }

    // 855 obf: bootstrap.bwg._bhu
    postDecode(): void {
        const var1 = this.myList.method_3576();
        if (this.myID > var1) {
            if (this.field_4008 !== undefined) {
                for (let var2 = 0; var2 < this.field_4008.length; var2++) {
                    this.field_4008[var2] += var1;
                }
            }
            if (this.field_4006 !== undefined) {
                for (let var3 = 0; var3 < this.field_4006.length; var3++) {
                    this.field_4006[var3] += var1;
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
