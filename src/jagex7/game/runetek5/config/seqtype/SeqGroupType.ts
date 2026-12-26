import type { Packet } from '../../../../bytepacking/Packet';
import { AnimationConstants } from '../../../../graphics/runetek7/animation/AnimationConstants';

// Candidate method: _ye = decodeNext

// 822 obf: bootstrap.mk
export class SeqGroupType {
    // 822 obf: bootstrap.mk._hg
    readonly myList: unknown;
    // 822 obf: bootstrap.mk._he
    readonly myID: number;
    // 822 obf: bootstrap.mk._cbz
    field_1154: Float32Array | undefined;
    // 822 obf: bootstrap.mk.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1252 ');
        }
        this.myID = arg0;
        this.myList = arg1;
        this.field_1154 = undefined;
    }

    // 822 obf: bootstrap.mk._bfm
    getID(): number {
        return this.myID;
    }

    // 822 obf: bootstrap.mk._ccd
    method_1157(): Float32Array | undefined {
        return this.field_1154;
    }

    // 822 obf: bootstrap.mk.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1253 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_2447(arg0, var1);
        }
    }

    // 822 obf: bootstrap.mk._ye
    method_2447(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            const var1 = arg0.method_833();
            for (let var2 = 0; var2 < var1; var2++) {
                arg0.method_833();
            }
        } else if (arg1 === 3) {
            this.field_1154 = new Float32Array(AnimationConstants.field_413);
            const var3 = arg0.g1() / 255;
            if (var3 !== 0) {
                for (let var4 = 0; var4 < AnimationConstants.field_413; var4++) {
                    this.field_1154[var4] = var3;
                }
            }
            const var5 = arg0.method_833();
            for (let var6 = 0; var6 < var5; var6++) {
                const var7 = arg0.method_833();
                this.field_1154[var7] = arg0.g1() / 255;
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
