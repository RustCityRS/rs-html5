import type { Packet } from '../../../../bytepacking/Packet';
import { AnimationConstants } from '../../../../graphics/runetek7/animation/AnimationConstants';

// 858 obf: bootstrap.bsl
export class SeqGroupType {
    // 858 obf: bootstrap.bsl._ha
    readonly myList: unknown;
    // 858 obf: bootstrap.bsl._gz
    readonly myID: number;
    // 858 obf: bootstrap.bsl._cdd
    field_1155: Float32Array | undefined;
    // 858 obf: bootstrap.bsl.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1380 ');
        }
        this.myID = arg0;
        this.myList = arg1;
        this.field_1155 = undefined;
    }

    // 858 obf: bootstrap.bsl._bfv
    getID(): number {
        return this.myID;
    }

    // 858 obf: bootstrap.bsl._cdh
    method_617(): Float32Array | undefined {
        return this.field_1155;
    }

    // 858 obf: bootstrap.bsl.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1381 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.decodeNext(arg0, var1);
        }
    }

    // 858 obf: bootstrap.bsl._yh
    decodeNext(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            const var1 = arg0.gSmart1or2();
            for (let var2 = 0; var2 < var1; var2++) {
                arg0.gSmart1or2();
            }
        } else if (arg1 === 3) {
            this.field_1155 = new Float32Array(AnimationConstants.field_268);
            const var3 = arg0.g1() / 255;
            if (var3 !== 0) {
                for (let var4 = 0; var4 < AnimationConstants.field_268; var4++) {
                    this.field_1155[var4] = var3;
                }
            }
            const var5 = arg0.gSmart1or2();
            for (let var6 = 0; var6 < var5; var6++) {
                const var7 = arg0.gSmart1or2();
                this.field_1155[var7] = arg0.g1() / 255;
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
