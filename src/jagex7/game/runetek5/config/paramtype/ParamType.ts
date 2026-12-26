import type { Packet } from '../../../../bytepacking/Packet';
import { CP1252 } from '../../../../core/stringtools/CP1252';
import { ScriptVarType } from '../vartype/ScriptVarType';

// Candidate method: _yk = decodeNext

// 854 obf: bootstrap.bvm.a
const field_6362 = 's'.charCodeAt(0);
// 854 obf: bootstrap.bvm
export class ParamType {
    // 854 obf: bootstrap.bvm._hj
    readonly myList: unknown;
    // 854 obf: bootstrap.bvm._hh
    readonly myID: number;
    // 854 obf: bootstrap.bvm.type
    type!: { field_1920: string };
    // 854 obf: bootstrap.bvm._yl
    field_3739!: number;
    // 854 obf: bootstrap.bvm._xt
    private field_3740: number;
    // 854 obf: bootstrap.bvm._xv
    private field_3741: string;
    // 854 obf: bootstrap.bvm._xw
    private field_3742: boolean;

    // 854 obf: bootstrap.bvm.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._hh
        myID: number;
        // 854 obf: bootstrap._hj
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1014 ');
        }
        this.myID = arg0.myID;
        this.myList = arg0.myList;

        this.field_3740 = 0;
        this.field_3741 = '';
        this.field_3742 = true;
    }

    // 854 obf: bootstrap.bvm._ye
    method_353(this: ParamType): unknown {
        return this.type;
    }

    // 854 obf: bootstrap.bvm._yf
    method_3484(this: ParamType): number {
        return this.field_3739;
    }

    // 854 obf: bootstrap.bvm._yg
    method_2237(this: ParamType): number {
        return this.field_3740;
    }

    // 854 obf: bootstrap.bvm._yh
    method_3177(this: ParamType): string {
        return this.field_3741;
    }

    // 854 obf: bootstrap.bvm._yi
    method_3485(this: ParamType): boolean {
        return this.field_3742;
    }

    // 854 obf: bootstrap.bvm.decode
    decode(this: ParamType, arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1015 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_2057(arg0, var1);
        }
    }

    // 854 obf: bootstrap.bvm._yk
    method_2057(this: ParamType, arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.field_3739 = CP1252.method_137(arg0.g1());
        } else if (arg1 === 2) {
            this.field_3740 = arg0.g4s();
        } else if (arg1 === 4) {
            this.field_3742 = false;
        } else if (arg1 === 5) {
            this.field_3741 = arg0.method_111();
        } else if (arg1 === 101) {
            this.type = ScriptVarType.getByID(arg0.method_167())!;
            if (this.type !== null) {
                this.field_3739 = this.type.field_1920.charCodeAt(0);
            }
        }
    }

    // 854 obf: bootstrap.bvm._ym
    method_3179(this: ParamType): boolean {
        return this.field_3739 === field_6362;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
