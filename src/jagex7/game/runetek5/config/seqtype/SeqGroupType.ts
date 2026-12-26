import type { Packet } from '../../../../bytepacking/Packet';
import { AnimationConstants } from '../../../../graphics/runetek7/animation/AnimationConstants';

// Candidate method: _zb = decodeNext

// 831 obf: bootstrap.btm
export class SeqGroupType {
    // 831 obf: bootstrap.btm._hf
    readonly myList: unknown;
    // 831 obf: bootstrap.btm._he
    readonly myID: number;
    // 831 obf: bootstrap.btm._cdd
    field_1618: Float32Array | undefined;
    // 831 obf: bootstrap.btm.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('515 ');
        }
        this.myID = arg0;
        this.myList = arg1;
        this.field_1618 = undefined;
    }

    // 831 obf: bootstrap.btm._bgb
    getID(): number {
        return this.myID;
    }

    // 831 obf: bootstrap.btm._cdg
    method_1187(): Float32Array | undefined {
        return this.field_1618;
    }

    // 831 obf: bootstrap.btm.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('516 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1983(arg0, var1);
        }
    }

    // 831 obf: bootstrap.btm._zb
    method_1983(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            const var1 = arg0.method_232();
            for (let var2 = 0; var2 < var1; var2++) {
                arg0.method_232();
            }
        } else if (arg1 === 3) {
            this.field_1618 = new Float32Array(AnimationConstants.field_943);
            const var3 = arg0.g1() / 255;
            if (var3 !== 0) {
                for (let var4 = 0; var4 < AnimationConstants.field_943; var4++) {
                    this.field_1618[var4] = var3;
                }
            }
            const var5 = arg0.method_232();
            for (let var6 = 0; var6 < var5; var6++) {
                const var7 = arg0.method_232();
                this.field_1618[var7] = arg0.g1() / 255;
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
