import type { Packet } from '../bytepacking/Packet';
import { CP1252 } from '../core/stringtools/CP1252';

// 783 obf: bootstrap.ju.a
const field_5537 = 's'.charCodeAt(0);
// 783 obf: bootstrap.ju
export class class_128 {
    // 783 obf: bootstrap.ju._hc
    readonly field_169: unknown;
    // 783 obf: bootstrap.ju._ha
    readonly myID: number;
    // 783 obf: bootstrap.ju._yd
    field_2680!: number;
    // 783 obf: bootstrap.ju._xj
    private field_2681: number;
    // 783 obf: bootstrap.ju._xl
    private field_2682: string;
    // 783 obf: bootstrap.ju._xm
    private field_2683: boolean;

    // 783 obf: bootstrap.ju.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._ha
        myID: number;
        // 783 obf: bootstrap._hc
        field_169: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_169 === undefined) {
            throw new Error('924 ');
        }
        this.myID = arg0.myID;
        this.field_169 = arg0.field_169;

        this.field_2681 = 0;
        this.field_2682 = '';
        this.field_2683 = true;
    }

    // 783 obf: bootstrap.ju._xn
    method_2264(this: class_128): number {
        return this.field_2680;
    }

    // 783 obf: bootstrap.ju._xr
    method_2265(this: class_128): number {
        return this.field_2681;
    }

    // 783 obf: bootstrap.ju._xs
    method_2266(this: class_128): string {
        return this.field_2682;
    }

    // 783 obf: bootstrap.ju._xt
    method_2267(this: class_128): boolean {
        return this.field_2683;
    }

    // 783 obf: bootstrap.ju.decode
    decode(this: class_128, arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('925 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1880(arg0, var1);
        }
    }

    // 783 obf: bootstrap.ju._xv
    method_1880(this: class_128, arg0: Packet, arg1: number): void {
        if (arg1 == 1) {
            this.field_2680 = CP1252.method_442(arg0.g1());
        } else if (arg1 == 2) {
            this.field_2681 = arg0.g4s();
        } else if (arg1 == 4) {
            this.field_2683 = false;
        } else if (arg1 == 5) {
            this.field_2682 = arg0.method_190();
        }
    }

    // 783 obf: bootstrap.ju._ye
    method_2268(this: class_128): boolean {
        return this.field_2680 === field_5537;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
