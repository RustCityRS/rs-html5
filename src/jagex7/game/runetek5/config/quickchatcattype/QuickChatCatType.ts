import type { class_81 } from '../../../../unidentified/class_81';
import { CP1252 } from '../../../../core/stringtools/CP1252';

// Candidate method: _xl = decodeNext

// 789 obf: bootstrap.hd
export class QuickChatCatType {
    // 789 obf: bootstrap.hd._he
    readonly field_1624: class_81;
    // 789 obf: bootstrap.hd._hc
    readonly myID: number;
    // 789 obf: bootstrap.hd._mlt
    private field_3853: unknown;
    // 789 obf: bootstrap.hd._mlv
    field_3854!: Uint16Array;
    // 789 obf: bootstrap.hd._mlx
    field_3855!: Uint16Array;
    // 789 obf: bootstrap.hd._mly
    field_3856!: Uint16Array;
    // 789 obf: bootstrap.hd._mma
    field_3857!: Uint16Array;
    // 789 obf: bootstrap.hd._mlf
    private field_3858: boolean;
    // 789 obf: bootstrap.hd.<init>
    constructor(arg0: number, arg1: class_81) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('935 ');
        }
        this.myID = arg0;
        this.field_1624 = arg1;

        this.field_3858 = false;
    }

    // 789 obf: bootstrap.hd._mlh
    method_3595(): unknown {
        return this.field_3853;
    }

    // 789 obf: bootstrap.hd._mli
    method_3596(arg0: number): number {
        if (this.field_3854 === undefined) {
            return -1;
        }
        return this.field_3854[arg0];
    }

    // 789 obf: bootstrap.hd._mlj
    method_3597(arg0: number): number {
        if (this.field_3854 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_3854.length; var1++) {
            if (this.field_3855[var1] === arg0) {
                return this.field_3854[var1];
            }
        }
        return -1;
    }

    // 789 obf: bootstrap.hd._mll
    method_3598(arg0: number): number {
        if (this.field_3856 === undefined) {
            return -1;
        }
        return this.field_3856[arg0];
    }

    // 789 obf: bootstrap.hd._mlm
    method_3599(arg0: number): number {
        if (this.field_3856 === undefined) {
            return -1;
        }
        for (let var1 = 0; var1 < this.field_3856.length; var1++) {
            if (this.field_3857[var1] === arg0) {
                return this.field_3856[var1];
            }
        }
        return -1;
    }

    // 789 obf: bootstrap.hd._mln
    method_3600(): boolean {
        return this.field_3858;
    }

    // 789 obf: bootstrap.hd._mlo
    method_3601(): number {
        if (this.field_3856 === undefined) {
            return 0;
        }
        return this.field_3856.length;
    }

    // 789 obf: bootstrap.hd._mlp
    method_3602(): number {
        if (this.field_3854 === undefined) {
            return 0;
        }
        return this.field_3854.length;
    }

    // 789 obf: bootstrap.hd._mlq
    method_3603(arg0: number): number {
        if (this.field_3855 === undefined) {
            return -1;
        }
        return this.field_3855[arg0];
    }

    // 789 obf: bootstrap.hd._mls
    method_3604(arg0: number): number {
        if (this.field_3857 === undefined) {
            return -1;
        }
        return this.field_3857[arg0];
    }

    // 789 obf: bootstrap.hd.decode
    decode(arg0: {
        // 789 obf: bootstrap._ivn
        g1: () => number;

        // 789 obf: bootstrap._iwq
        method_305: () => string;

        // 789 obf: bootstrap._ivq
        method_46: () => number;

        // 789 obf: bootstrap._ivp
        method_48: () => number;
    }): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('936 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1887(arg0, var1);
        }
    }

    // 789 obf: bootstrap.hd._xl
    method_1887(
        arg0: {
            // 789 obf: bootstrap._ivn
            g1: () => number;

            // 789 obf: bootstrap._iwq
            method_305: () => string;

            // 789 obf: bootstrap._ivq
            method_46: () => number;

            // 789 obf: bootstrap._ivp
            method_48: () => number;
        },
        arg1: number
    ): void {
        if (arg1 === 1) {
            this.field_3853 = arg0.method_305();
        } else if (arg1 === 2) {
            const var1 = arg0.g1();
            this.field_3854 = new Uint16Array(var1);
            this.field_3855 = new Uint16Array(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_3854[var2] = arg0.method_46();
                const var3 = arg0.method_48();
                this.field_3855[var2] = var3 === 0 ? 0 : CP1252.method_266(var3);
            }
        } else if (arg1 === 3) {
            const var4 = arg0.g1();
            this.field_3856 = new Uint16Array(var4);
            this.field_3857 = new Uint16Array(var4);
            for (let var5 = 0; var5 < var4; var5++) {
                this.field_3856[var5] = arg0.method_46();
                const var6 = arg0.method_48();
                this.field_3857[var5] = var6 === 0 ? 0 : CP1252.method_266(var6);
            }
        } else if (arg1 === 4) {
            this.field_3858 = true;
        }
    }

    // 789 obf: bootstrap.hd._bhq
    postDecode(): void {
        const var1 = this.field_1624.method_3605();
        if (this.myID > var1) {
            if (this.field_3856 !== undefined) {
                for (let var2 = 0; var2 < this.field_3856.length; var2++) {
                    this.field_3856[var2] += var1;
                }
            }
            if (this.field_3854 !== undefined) {
                for (let var3 = 0; var3 < this.field_3854.length; var3++) {
                    this.field_3854[var3] += var1;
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
