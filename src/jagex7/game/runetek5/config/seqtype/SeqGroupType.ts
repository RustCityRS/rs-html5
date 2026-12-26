import type { Packet } from '../../../../bytepacking/Packet';
import { AnimationConstants } from '../../../../graphics/runetek7/animation/AnimationConstants';

// Candidate method: _xv = decodeNext

// 783 obf: bootstrap.brw
export class SeqGroupType {
    // 783 obf: bootstrap.brw._hc
    readonly field_169: unknown;
    // 783 obf: bootstrap.brw._ha
    readonly myID: number;
    // 783 obf: bootstrap.brw._cbq
    field_2498: Float32Array | undefined;
    // 783 obf: bootstrap.brw.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1407 ');
        }
        this.myID = arg0;
        this.field_169 = arg1;
        this.field_2498 = undefined;
    }

    // 783 obf: bootstrap.brw._bev
    getID(): number {
        return this.myID;
    }

    // 783 obf: bootstrap.brw._cbt
    method_2015(): Float32Array | undefined {
        return this.field_2498;
    }

    // 783 obf: bootstrap.brw.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1408 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1880(arg0, var1);
        }
    }

    // 783 obf: bootstrap.brw._xv
    method_1880(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            const var1 = arg0.method_473();
            for (let var2 = 0; var2 < var1; var2++) {
                arg0.method_473();
            }
        } else if (arg1 === 3) {
            this.field_2498 = new Float32Array(AnimationConstants.field_851);
            const var3 = arg0.g1() / 255;
            if (var3 !== 0) {
                for (let var4 = 0; var4 < AnimationConstants.field_851; var4++) {
                    this.field_2498[var4] = var3;
                }
            }
            const var5 = arg0.method_473();
            for (let var6 = 0; var6 < var5; var6++) {
                const var7 = arg0.method_473();
                this.field_2498[var7] = arg0.g1() / 255;
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
