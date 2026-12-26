import type { Packet } from '../../../../bytepacking/Packet';
import { CP1252 } from '../../../../core/stringtools/CP1252';
import { ScriptVarType } from '../vartype/ScriptVarType';

// 858 obf: bootstrap.bik.a
const field_4656 = 's'.charCodeAt(0);
// 858 obf: bootstrap.bik
export class ParamType {
    // 858 obf: bootstrap.bik._ha
    readonly myList: unknown;
    // 858 obf: bootstrap.bik._gz
    readonly myID: number;
    // 858 obf: bootstrap.bik.type
    type!: { legacyChar: string };
    // 858 obf: bootstrap.bik._yi
    field_2151!: number;
    // 858 obf: bootstrap.bik._xr
    private defaultInt: number;
    // 858 obf: bootstrap.bik._xs
    private defaultStr: string;
    // 858 obf: bootstrap.bik._xt
    private autoDisable: boolean;

    // 858 obf: bootstrap.bik.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: number;
        // 858 obf: bootstrap._ha
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('878 ');
        }
        this.myID = arg0.myID;
        this.myList = arg0.myList;

        this.defaultInt = 0;
        this.defaultStr = '';
        this.autoDisable = true;
    }

    // 858 obf: bootstrap.bik._xu
    method_33(this: ParamType): unknown {
        return this.type;
    }

    // 858 obf: bootstrap.bik._xw
    method_2615(this: ParamType): number {
        return this.field_2151;
    }

    // 858 obf: bootstrap.bik._yb
    method_1436(this: ParamType): number {
        return this.defaultInt;
    }

    // 858 obf: bootstrap.bik._ye
    getDefaultStr(this: ParamType): string {
        return this.defaultStr;
    }

    // 858 obf: bootstrap.bik._yg
    shouldAutoDisable(this: ParamType): boolean {
        return this.autoDisable;
    }

    // 858 obf: bootstrap.bik.decode
    decode(this: ParamType, arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('879 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.decodeNext(arg0, var1);
        }
    }

    // 858 obf: bootstrap.bik._yh
    decodeNext(this: ParamType, arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.field_2151 = CP1252.decodeChar(arg0.g1());
        } else if (arg1 === 2) {
            this.defaultInt = arg0.g4s();
        } else if (arg1 === 4) {
            this.autoDisable = false;
        } else if (arg1 === 5) {
            this.defaultStr = arg0.gjstr();
        } else if (arg1 === 101) {
            this.type = ScriptVarType.getByID(arg0.gSmart1or2())!;
            if (this.type !== null) {
                this.field_2151 = this.type.legacyChar.charCodeAt(0);
            }
        }
    }

    // 858 obf: bootstrap.bik._yk
    isString(this: ParamType): boolean {
        return this.field_2151 === field_4656;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
