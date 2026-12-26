import type { Packet } from '../bytepacking/Packet';
import { CP1252 } from '../core/stringtools/CP1252';

// 789 obf: bootstrap.wl.a
const field_6339 = 's'.charCodeAt(0);
// 789 obf: bootstrap.wl
export class class_172 {
    // 789 obf: bootstrap.wl._he
    readonly field_1624: unknown;
    // 789 obf: bootstrap.wl._hc
    readonly myID: number;
    // 789 obf: bootstrap.wl._xn
    field_4016!: number;
    // 789 obf: bootstrap.wl._xb
    private field_4017: number;
    // 789 obf: bootstrap.wl._xe
    private field_4018: string;
    // 789 obf: bootstrap.wl._xf
    private field_4019: boolean;

    // 789 obf: bootstrap.wl.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._hc
        myID: number;
        // 789 obf: bootstrap._he
        field_1624: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_1624 === undefined) {
            throw new Error('462 ');
        }
        this.myID = arg0.myID;
        this.field_1624 = arg0.field_1624;

        this.field_4017 = 0;
        this.field_4018 = '';
        this.field_4019 = true;
    }

    // 789 obf: bootstrap.wl._xg
    method_3761(this: class_172): number {
        return this.field_4016;
    }

    // 789 obf: bootstrap.wl._xh
    method_2393(this: class_172): number {
        return this.field_4017;
    }

    // 789 obf: bootstrap.wl._xi
    method_2392(this: class_172): string {
        return this.field_4018;
    }

    // 789 obf: bootstrap.wl._xj
    method_3748(this: class_172): boolean {
        return this.field_4019;
    }

    // 789 obf: bootstrap.wl.decode
    decode(this: class_172, arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('463 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1887(arg0, var1);
        }
    }

    // 789 obf: bootstrap.wl._xl
    method_1887(this: class_172, arg0: Packet, arg1: number): void {
        if (arg1 == 1) {
            this.field_4016 = CP1252.method_266(arg0.g1());
        } else if (arg1 == 2) {
            this.field_4017 = arg0.g4s();
        } else if (arg1 == 4) {
            this.field_4019 = false;
        } else if (arg1 == 5) {
            this.field_4018 = arg0.method_305();
        }
    }

    // 789 obf: bootstrap.wl._xq
    method_2391(this: class_172): boolean {
        return this.field_4016 === field_6339;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
