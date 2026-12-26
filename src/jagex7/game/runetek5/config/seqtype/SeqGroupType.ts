import type { Packet } from '../../../../bytepacking/Packet';
import { AnimationConstants } from '../../../../graphics/runetek7/animation/AnimationConstants';

// Candidate method: _yk = decodeNext

// 854 obf: bootstrap.bjr
export class SeqGroupType {
    // 854 obf: bootstrap.bjr._hj
    readonly myList: unknown;
    // 854 obf: bootstrap.bjr._hh
    readonly myID: number;
    // 854 obf: bootstrap.bjr._ccj
    field_1648: Float32Array | undefined;
    // 854 obf: bootstrap.bjr.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1516 ');
        }
        this.myID = arg0;
        this.myList = arg1;
        this.field_1648 = undefined;
    }

    // 854 obf: bootstrap.bjr._bfe
    getID(): number {
        return this.myID;
    }

    // 854 obf: bootstrap.bjr._ccn
    method_1584(): Float32Array | undefined {
        return this.field_1648;
    }

    // 854 obf: bootstrap.bjr.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1517 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_2057(arg0, var1);
        }
    }

    // 854 obf: bootstrap.bjr._yk
    method_2057(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            const var1 = arg0.method_167();
            for (let var2 = 0; var2 < var1; var2++) {
                arg0.method_167();
            }
        } else if (arg1 === 3) {
            this.field_1648 = new Float32Array(AnimationConstants.field_343);
            const var3 = arg0.g1() / 255;
            if (var3 !== 0) {
                for (let var4 = 0; var4 < AnimationConstants.field_343; var4++) {
                    this.field_1648[var4] = var3;
                }
            }
            const var5 = arg0.method_167();
            for (let var6 = 0; var6 < var5; var6++) {
                const var7 = arg0.method_167();
                this.field_1648[var7] = arg0.g1() / 255;
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
