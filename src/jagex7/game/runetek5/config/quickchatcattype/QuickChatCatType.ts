import type { class_14 } from '../../../../unidentified/class_14';
import { CP1252 } from '../../../../core/stringtools/CP1252';

// Candidate method: _xv = decodeNext

// 783 obf: bootstrap.ik
export class QuickChatCatType {
    // 783 obf: bootstrap.ik._hc
    readonly field_169: class_14;
    // 783 obf: bootstrap.ik._ha
    readonly myID: number;
    // 783 obf: bootstrap.ik._mgx
    private field_3790: unknown;
    // 783 obf: bootstrap.ik._mgz
    field_3791!: Uint16Array;
    // 783 obf: bootstrap.ik._mha
    field_3792!: Uint16Array;
    // 783 obf: bootstrap.ik._mhc
    field_3793!: Uint16Array;
    // 783 obf: bootstrap.ik._mhd
    field_3794!: Uint16Array;
    // 783 obf: bootstrap.ik._mgg
    private field_3795: boolean;
    // 783 obf: bootstrap.ik.<init>
    constructor(arg0: number, arg1: class_14) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1397 ');
        }
        this.myID = arg0;
        this.field_169 = arg1;

        this.field_3795 = false;
    }

    // 783 obf: bootstrap.ik._mgi
    method_3475(): unknown {
        return this.field_3790;
    }

    // 783 obf: bootstrap.ik._mgj
    method_3478(arg0: number): number {
        if (this.field_3791 === undefined) {
            return -1;
        }
        return this.field_3791[arg0];
    }

    // 783 obf: bootstrap.ik._mgl
    method_3474(arg0: number): number {
        if (this.field_3791 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_3791.length; var1++) {
            if (this.field_3792[var1] === arg0) {
                return this.field_3791[var1];
            }
        }
        return -1;
    }

    // 783 obf: bootstrap.ik._mgn
    method_3447(arg0: number): number {
        if (this.field_3793 === undefined) {
            return -1;
        }
        return this.field_3793[arg0];
    }

    // 783 obf: bootstrap.ik._mgo
    method_3473(arg0: number): number {
        if (this.field_3793 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_3793.length; var1++) {
            if (this.field_3794[var1] === arg0) {
                return this.field_3793[var1];
            }
        }
        return -1;
    }

    // 783 obf: bootstrap.ik._mgq
    method_3726(): boolean {
        return this.field_3795;
    }

    // 783 obf: bootstrap.ik._mgr
    method_3476(): number {
        if (this.field_3793 === undefined) {
            return 0;
        }
        return this.field_3793.length;
    }

    // 783 obf: bootstrap.ik._mgt
    method_3479(): number {
        if (this.field_3791 === undefined) {
            return 0;
        }
        return this.field_3791.length;
    }

    // 783 obf: bootstrap.ik._mgu
    method_3480(arg0: number): number {
        if (this.field_3792 === undefined) {
            return -1;
        }
        return this.field_3792[arg0];
    }

    // 783 obf: bootstrap.ik._mgv
    method_3477(arg0: number): number {
        if (this.field_3794 === undefined) {
            return -1;
        }
        return this.field_3794[arg0];
    }

    // 783 obf: bootstrap.ik.decode
    decode(arg0: {
        // 783 obf: bootstrap._itb
        g1: () => number;

        // 783 obf: bootstrap._iuf
        method_190: () => string;

        // 783 obf: bootstrap._itd
        method_171: () => number;

        // 783 obf: bootstrap._itc
        method_189: () => number;
    }): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1398 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1880(arg0, var1);
        }
    }

    // 783 obf: bootstrap.ik._xv
    method_1880(
        arg0: {
            // 783 obf: bootstrap._itb
            g1: () => number;

            // 783 obf: bootstrap._iuf
            method_190: () => string;

            // 783 obf: bootstrap._itd
            method_171: () => number;

            // 783 obf: bootstrap._itc
            method_189: () => number;
        },
        arg1: number
    ): void {
        if (arg1 === 1) {
            this.field_3790 = arg0.method_190();
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_3791 = new Uint16Array(var1);
            this.field_3792 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_3791[var2] = arg0.method_171();
                const var3 = arg0.method_189();
                this.field_3792[var2] = var3 === 0 ? 0 : CP1252.method_442(var3);
            }
        } else if (arg1 === 3) {
            const var4 = arg0.g1();
            this.field_3793 = new Uint16Array(var4);
            this.field_3794 = new Uint16Array(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_3793[var5] = arg0.method_171();
                const var6 = arg0.method_189();
                this.field_3794[var5] = var6 === 0 ? 0 : CP1252.method_442(var6);
            }
        } else if (arg1 === 4) {
            this.field_3795 = true;
        }
    }

    // 783 obf: bootstrap.ik._bhr
    postDecode(): void {
        const var1 = this.field_169.method_3727();
        if (this.myID > var1) {
            if (this.field_3793 !== undefined) {
                for (let var2 = 0; var2 < this.field_3793.length; var2++) {
                    this.field_3793[var2] += var1;
                }
            }
            if (this.field_3791 !== undefined) {
                for (let var3 = 0; var3 < this.field_3791.length; var3++) {
                    this.field_3791[var3] += var1;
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
