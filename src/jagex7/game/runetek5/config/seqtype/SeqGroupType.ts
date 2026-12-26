import type { Packet } from '../../../../bytepacking/Packet';
import { AnimationConstants } from '../../../../graphics/runetek7/animation/AnimationConstants';

// Candidate method: _xl = decodeNext

// 789 obf: bootstrap.bog
export class SeqGroupType {
    // 789 obf: bootstrap.bog._he
    readonly field_1624: unknown;
    // 789 obf: bootstrap.bog._hc
    readonly myID: number;
    // 789 obf: bootstrap.bog._cci
    field_590: Float32Array | undefined;
    // 789 obf: bootstrap.bog.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('945 ');
        }
        this.myID = arg0;
        this.field_1624 = arg1;
        this.field_590 = undefined;
    }

    // 789 obf: bootstrap.bog._ber
    getID(): number {
        return this.myID;
    }

    // 789 obf: bootstrap.bog._cco
    method_441(): Float32Array | undefined {
        return this.field_590;
    }

    // 789 obf: bootstrap.bog.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('946 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1887(arg0, var1);
        }
    }

    // 789 obf: bootstrap.bog._xl
    method_1887(arg0: Packet, arg1: number): void {
        if (arg1 === 2) {
            const var1 = arg0.method_296();
            for (let var2 = 0; var2 < var1; var2++) {
                arg0.method_296();
            }
        } else if (arg1 === 3) {
            this.field_590 = new Float32Array(AnimationConstants.field_634);
            const var3 = arg0.g1() / 255;
            if (var3 !== 0) {
                for (let var4 = 0; var4 < AnimationConstants.field_634; var4++) {
                    this.field_590[var4] = var3;
                }
            }
            const var5 = arg0.method_296();
            for (let var6 = 0; var6 < var5; var6++) {
                const var7 = arg0.method_296();
                this.field_590[var7] = arg0.g1() / 255;
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
