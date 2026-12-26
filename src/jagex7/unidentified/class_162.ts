import type { Packet } from '../bytepacking/Packet';
import { CP1252 } from '../core/stringtools/CP1252';

// 780 obf: bootstrap.wg.a
const field_5396 = 's'.charCodeAt(0);
// 780 obf: bootstrap.wg
export class class_162 {
    // 780 obf: bootstrap.wg._gx
    readonly field_2127: unknown;
    // 780 obf: bootstrap.wg._gv
    readonly myID: number;
    // 780 obf: bootstrap.wg._yg
    field_2660!: number;
    // 780 obf: bootstrap.wg._xo
    private field_2661: number;
    // 780 obf: bootstrap.wg._xq
    private field_2662: string;
    // 780 obf: bootstrap.wg._xr
    private field_2663: boolean;

    // 780 obf: bootstrap.wg.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gv
        myID: number;
        // 780 obf: bootstrap._gx
        field_2127: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_2127 === undefined) {
            throw new Error('648 ');
        }
        this.myID = arg0.myID;
        this.field_2127 = arg0.field_2127;

        this.field_2661 = 0;
        this.field_2662 = '';
        this.field_2663 = true;
    }

    // 780 obf: bootstrap.wg._xt
    method_1985(this: class_162): number {
        return this.field_2660;
    }

    // 780 obf: bootstrap.wg._xv
    method_1986(this: class_162): number {
        return this.field_2661;
    }

    // 780 obf: bootstrap.wg._xw
    method_1987(this: class_162): string {
        return this.field_2662;
    }

    // 780 obf: bootstrap.wg._yd
    method_1988(this: class_162): boolean {
        return this.field_2663;
    }

    // 780 obf: bootstrap.wg.decode
    decode(this: class_162, arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('649 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1802(arg0, var1);
        }
    }

    // 780 obf: bootstrap.wg._ye
    method_1802(this: class_162, arg0: Packet, arg1: number): void {
        if (arg1 == 1) {
            this.field_2660 = CP1252.method_221(arg0.g1());
        } else if (arg1 == 2) {
            this.field_2661 = arg0.g4s();
        } else if (arg1 == 4) {
            this.field_2663 = false;
        } else if (arg1 == 5) {
            this.field_2662 = arg0.method_315();
        }
    }

    // 780 obf: bootstrap.wg._yh
    method_1989(this: class_162): boolean {
        return this.field_2660 === field_5396;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
