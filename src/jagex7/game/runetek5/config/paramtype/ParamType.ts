import type { Packet } from '../../../../bytepacking/Packet';
import { CP1252 } from '../../../../core/stringtools/CP1252';
import { ScriptVarType } from '../vartype/ScriptVarType';

// Candidate method: _ye = decodeNext

// 822 obf: bootstrap.bmt.a
const field_6809 = 's'.charCodeAt(0);
// 822 obf: bootstrap.bmt
export class ParamType {
    // 822 obf: bootstrap.bmt._hg
    readonly myList: unknown;
    // 822 obf: bootstrap.bmt._he
    readonly myID: number;
    // 822 obf: bootstrap.bmt.type
    type!: { field_1527: string };
    // 822 obf: bootstrap.bmt._yg
    field_4188!: number;
    // 822 obf: bootstrap.bmt._xl
    private field_4189: number;
    // 822 obf: bootstrap.bmt._xn
    private field_4190: string;
    // 822 obf: bootstrap.bmt._xq
    private field_4191: boolean;

    // 822 obf: bootstrap.bmt.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._he
        myID: number;
        // 822 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('757 ');
        }
        this.myID = arg0.myID;
        this.myList = arg0.myList;

        this.field_4189 = 0;
        this.field_4190 = '';
        this.field_4191 = true;
    }

    // 822 obf: bootstrap.bmt._xr
    method_24(this: ParamType): unknown {
        return this.type;
    }

    // 822 obf: bootstrap.bmt._xt
    method_4024(this: ParamType): number {
        return this.field_4188;
    }

    // 822 obf: bootstrap.bmt._xu
    method_2463(this: ParamType): number {
        return this.field_4189;
    }

    // 822 obf: bootstrap.bmt._xv
    method_2462(this: ParamType): string {
        return this.field_4190;
    }

    // 822 obf: bootstrap.bmt._xw
    method_4025(this: ParamType): boolean {
        return this.field_4191;
    }

    // 822 obf: bootstrap.bmt.decode
    decode(this: ParamType, arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('758 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_2447(arg0, var1);
        }
    }

    // 822 obf: bootstrap.bmt._ye
    method_2447(this: ParamType, arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.field_4188 = CP1252.method_373(arg0.g1());
        } else if (arg1 === 2) {
            this.field_4189 = arg0.g4s();
        } else if (arg1 === 4) {
            this.field_4191 = false;
        } else if (arg1 === 5) {
            this.field_4190 = arg0.method_841();
        } else if (arg1 === 101) {
            this.type = ScriptVarType.getByID(arg0.method_833())!;
            if (this.type !== null) {
                this.field_4188 = this.type.field_1527.charCodeAt(0);
            }
        }
    }

    // 822 obf: bootstrap.bmt._yi
    method_2461(this: ParamType): boolean {
        return this.field_4188 === field_6809;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
