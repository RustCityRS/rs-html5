import type { Packet } from '../../../../bytepacking/Packet';
import { AnimationConstants } from '../../../../graphics/runetek7/animation/AnimationConstants';

// Candidate method: _ye = decodeNext

// 780 obf: bootstrap.fk
export class SeqGroupType {
    // 780 obf: bootstrap.fk._gx
    readonly field_2127: unknown;
    // 780 obf: bootstrap.fk._gv
    readonly myID: number;
    // 780 obf: bootstrap.fk._ccd
    field_506: Float32Array | undefined;
    // 780 obf: bootstrap.fk.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1130 ');
        }
        this.myID = arg0;
        this.field_2127 = arg1;
        this.field_506 = undefined;
    }

    // 780 obf: bootstrap.fk._bfj
    getID(): number {
        return this.myID;
    }

    // 780 obf: bootstrap.fk._ccj
    method_261(): Float32Array | undefined {
        return this.field_506;
    }

    // 780 obf: bootstrap.fk.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1131 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1802(arg0, var1);
        }
    }

    // 780 obf: bootstrap.fk._ye
    method_1802(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            const var1 = arg0.method_306();
            for (let var2 = 0; var2 < var1; var2++) {
                arg0.method_306();
            }
        } else if (arg1 === 3) {
            this.field_506 = new Float32Array(AnimationConstants.field_475);
            const var3 = arg0.g1() / 255;
            if (var3 !== 0) {
                for (let var4 = 0; var4 < AnimationConstants.field_475; var4++) {
                    this.field_506[var4] = var3;
                }
            }
            const var5 = arg0.method_306();
            for (let var6 = 0; var6 < var5; var6++) {
                const var7 = arg0.method_306();
                this.field_506[var7] = arg0.g1() / 255;
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
