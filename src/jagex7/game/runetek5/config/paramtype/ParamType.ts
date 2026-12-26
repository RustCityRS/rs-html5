import type { Packet } from '../../../../bytepacking/Packet';
import { CP1252 } from '../../../../core/stringtools/CP1252';
import { ScriptVarType } from '../vartype/ScriptVarType';

// Candidate method: _yd = decodeNext

// 855 obf: bootstrap.caw.a
const field_6713 = 's'.charCodeAt(0);
// 855 obf: bootstrap.caw
export class ParamType {
    // 855 obf: bootstrap.caw._hg
    readonly myList: unknown;
    // 855 obf: bootstrap.caw._he
    readonly myID: number;
    // 855 obf: bootstrap.caw.type
    type!: { field_2168: string };
    // 855 obf: bootstrap.caw._yf
    field_4011!: number;
    // 855 obf: bootstrap.caw._xm
    private field_4012: number;
    // 855 obf: bootstrap.caw._xo
    private field_4013: string;
    // 855 obf: bootstrap.caw._xq
    private field_4014: boolean;

    // 855 obf: bootstrap.caw.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._he
        myID: number;
        // 855 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('805 ');
        }
        this.myID = arg0.myID;
        this.myList = arg0.myList;

        this.field_4012 = 0;
        this.field_4013 = '';
        this.field_4014 = true;
    }

    // 855 obf: bootstrap.caw._xs
    method_1145(this: ParamType): unknown {
        return this.type;
    }

    // 855 obf: bootstrap.caw._xt
    method_3914(this: ParamType): number {
        return this.field_4011;
    }

    // 855 obf: bootstrap.caw._xv
    method_1386(this: ParamType): number {
        return this.field_4012;
    }

    // 855 obf: bootstrap.caw._xw
    method_3486(this: ParamType): string {
        return this.field_4013;
    }

    // 855 obf: bootstrap.caw._yb
    method_3449(this: ParamType): boolean {
        return this.field_4014;
    }

    // 855 obf: bootstrap.caw.decode
    decode(this: ParamType, arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('806 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1997(arg0, var1);
        }
    }

    // 855 obf: bootstrap.caw._yd
    method_1997(this: ParamType, arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.field_4011 = CP1252.method_623(arg0.g1());
        } else if (arg1 === 2) {
            this.field_4012 = arg0.g4s();
        } else if (arg1 === 4) {
            this.field_4014 = false;
        } else if (arg1 === 5) {
            this.field_4013 = arg0.method_661();
        } else if (arg1 === 101) {
            this.type = ScriptVarType.getByID(arg0.method_652())!;
            if (this.type !== null) {
                this.field_4011 = this.type.field_2168.charCodeAt(0);
            }
        }
    }

    // 855 obf: bootstrap.caw._yh
    method_3485(this: ParamType): boolean {
        return this.field_4011 === field_6713;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
