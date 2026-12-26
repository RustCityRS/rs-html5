import type { Packet } from '../../../../bytepacking/Packet';
import { CP1252 } from '../../../../core/stringtools/CP1252';
import { ScriptVarType } from '../vartype/ScriptVarType';

// Candidate method: _zb = decodeNext

// 831 obf: bootstrap.bbz.a
const field_6710 = 's'.charCodeAt(0);
// 831 obf: bootstrap.bbz
export class ParamType {
    // 831 obf: bootstrap.bbz._hf
    readonly myList: unknown;
    // 831 obf: bootstrap.bbz._he
    readonly myID: number;
    // 831 obf: bootstrap.bbz.type
    type!: { field_1997: string };
    // 831 obf: bootstrap.bbz._zc
    field_4149!: number;
    // 831 obf: bootstrap.bbz._yi
    private field_4150: number;
    // 831 obf: bootstrap.bbz._yk
    private field_4151: string;
    // 831 obf: bootstrap.bbz._ym
    private field_4152: boolean;

    // 831 obf: bootstrap.bbz.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._he
        myID: number;
        // 831 obf: bootstrap._hf
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('19 ');
        }
        this.myID = arg0.myID;
        this.myList = arg0.myList;

        this.field_4150 = 0;
        this.field_4151 = '';
        this.field_4152 = true;
    }

    // 831 obf: bootstrap.bbz._yn
    method_1163(this: ParamType): unknown {
        return this.type;
    }

    // 831 obf: bootstrap.bbz._yr
    method_3850(this: ParamType): number {
        return this.field_4149;
    }

    // 831 obf: bootstrap.bbz._yt
    method_2707(this: ParamType): number {
        return this.field_4150;
    }

    // 831 obf: bootstrap.bbz._yv
    method_2706(this: ParamType): string {
        return this.field_4151;
    }

    // 831 obf: bootstrap.bbz._yx
    method_3851(this: ParamType): boolean {
        return this.field_4152;
    }

    // 831 obf: bootstrap.bbz.decode
    decode(this: ParamType, arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('20 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1983(arg0, var1);
        }
    }

    // 831 obf: bootstrap.bbz._zb
    method_1983(this: ParamType, arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.field_4149 = CP1252.method_198(arg0.g1());
        } else if (arg1 === 2) {
            this.field_4150 = arg0.g4s();
        } else if (arg1 === 4) {
            this.field_4152 = false;
        } else if (arg1 === 5) {
            this.field_4151 = arg0.method_241();
        } else if (arg1 === 101) {
            this.type = ScriptVarType.getByID(arg0.method_232())!;
            if (this.type !== null) {
                this.field_4149 = this.type.field_1997.charCodeAt(0);
            }
        }
    }

    // 831 obf: bootstrap.bbz._ze
    method_2705(this: ParamType): boolean {
        return this.field_4149 === field_6710;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
