import type { Packet } from '../bytepacking/Packet';
import { VarTypeEncodingKey } from '../game/runetek5/config/vartype/VarTypeEncodingKey';
import { VarLifetime } from '../game/runetek5/config/vartype/constants/VarLifetime';
import { VarTransmitLevel } from '../game/runetek5/config/vartype/constants/VarTransmitLevel';
import { class_56 } from './class_56';

// 780 obf: bootstrap.so
export class class_156 {
    // 780 obf: bootstrap.so._irb
    private readonly field_2815: { method_1873: (arg0: class_156) => unknown };
    // 780 obf: bootstrap.so._gv
    readonly myID: number;
    // 780 obf: bootstrap.so._iri
    field_2564: unknown;
    // 780 obf: bootstrap.so.lifetime
    lifetime: unknown;
    // 780 obf: bootstrap.so._iqx
    field_2816: unknown;
    // 780 obf: bootstrap.so._gad
    field_549: unknown;
    // 780 obf: bootstrap.so._hbb
    field_2131: unknown;
    // 780 obf: bootstrap.so._ira
    field_2563: boolean;

    // 780 obf: bootstrap.so.<init>
    constructor(arg0: number, arg1: class_156);
    // 780 obf: bootstrap.so.<init>
    constructor(arg0?: number, arg1?: class_156) {
        this.lifetime = VarLifetime.TEMPORARY;
        this.field_2816 = VarTransmitLevel.field_2320;

        this.field_2563 = true;
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('919 ');
        }

        this.myID = arg0;
        this.field_2815 = arg1;
    }

    // 780 obf: bootstrap.so._ird
    method_2191(): unknown {
        return this.field_2815;
    }

    // 780 obf: bootstrap.so._bfj
    getID(): number {
        return this.myID;
    }

    // 780 obf: bootstrap.so._irf
    method_2192(): unknown {
        return this.field_2564;
    }

    // 780 obf: bootstrap.so._irh
    method_2193(): unknown {
        return this.lifetime;
    }

    // 780 obf: bootstrap.so._hdn
    method_1689(): unknown {
        return this.field_2131;
    }

    // 780 obf: bootstrap.so.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === 0) {
                break;
            }
            if (var1 === VarTypeEncodingKey.field_2655.serialID) {
                const var2 = arg0.g1();
                this.field_2564 = class_56.getByID(var2);
                if (this.field_2564 === null) {
                    throw new Error('920 ' + var2);
                }
            } else if (var1 === VarTypeEncodingKey.field_2653.serialID) {
                this.field_549 = arg0.method_315(true);
            } else if (var1 === VarTypeEncodingKey.field_2656.serialID) {
                this.lifetime = VarLifetime.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_2657.serialID) {
                this.field_2816 = VarTransmitLevel.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_2659.serialID) {
                this.field_2131 = arg0.method_69();
            } else if (var1 === VarTypeEncodingKey.field_2658.serialID) {
                this.field_2563 = false;
            }
        }
    }

    // 780 obf: bootstrap.so._irj
    method_1873(): unknown {
        return this.field_2815.method_1873(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
