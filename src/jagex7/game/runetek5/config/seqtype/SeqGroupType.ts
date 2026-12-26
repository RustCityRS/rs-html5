import type { Packet } from '../../../../bytepacking/Packet';
import { AnimationConstants } from '../../../../graphics/runetek7/animation/AnimationConstants';

// Candidate method: _yd = decodeNext

// 855 obf: bootstrap.dq
export class SeqGroupType {
    // 855 obf: bootstrap.dq._hg
    readonly myList: unknown;
    // 855 obf: bootstrap.dq._he
    readonly myID: number;
    // 855 obf: bootstrap.dq._cbx
    field_1877: Float32Array | undefined;
    // 855 obf: bootstrap.dq.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1307 ');
        }
        this.myID = arg0;
        this.myList = arg1;
        this.field_1877 = undefined;
    }

    // 855 obf: bootstrap.dq._bfd
    getID(): number {
        return this.myID;
    }

    // 855 obf: bootstrap.dq._ccc
    method_1624(): Float32Array | undefined {
        return this.field_1877;
    }

    // 855 obf: bootstrap.dq.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1308 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1997(arg0, var1);
        }
    }

    // 855 obf: bootstrap.dq._yd
    method_1997(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            const var1 = arg0.method_652();
            for (let var2 = 0; var2 < var1; var2++) {
                arg0.method_652();
            }
        } else if (arg1 === 3) {
            this.field_1877 = new Float32Array(AnimationConstants.field_666);
            const var3 = arg0.g1() / 255;
            if (var3 !== 0) {
                for (let var4 = 0; var4 < AnimationConstants.field_666; var4++) {
                    this.field_1877[var4] = var3;
                }
            }
            const var5 = arg0.method_652();
            for (let var6 = 0; var6 < var5; var6++) {
                const var7 = arg0.method_652();
                this.field_1877[var7] = arg0.g1() / 255;
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
