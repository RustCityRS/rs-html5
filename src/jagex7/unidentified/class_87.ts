import type { Packet } from '../bytepacking/Packet';
import { ScriptVarType } from '../game/runetek5/config/vartype/ScriptVarType';
import { VarTypeEncodingKey } from '../game/runetek5/config/vartype/VarTypeEncodingKey';
import { VarLifetime } from '../game/runetek5/config/vartype/constants/VarLifetime';
import { VarTransmitLevel } from '../game/runetek5/config/vartype/constants/VarTransmitLevel';

// 855 obf: bootstrap.jn
export class class_87 {
    // 855 obf: bootstrap.jn._jca
    private readonly field_2997: { getDefaultValue: (arg0: class_87) => unknown };
    // 855 obf: bootstrap.jn._he
    readonly myID: number;
    // 855 obf: bootstrap.jn._jcf
    field_2255: unknown;
    // 855 obf: bootstrap.jn.lifetime
    lifetime: unknown;
    // 855 obf: bootstrap.jn._jbu
    field_2998: unknown;
    // 855 obf: bootstrap.jn._geh
    field_1116: unknown;
    // 855 obf: bootstrap.jn._hhr
    field_2375: unknown;
    // 855 obf: bootstrap.jn._jby
    field_2254: boolean;

    // 855 obf: bootstrap.jn.<init>
    constructor(arg0: number, arg1: class_87);
    // 855 obf: bootstrap.jn.<init>
    constructor(arg0?: number, arg1?: class_87) {
        this.lifetime = VarLifetime.TEMPORARY;
        this.field_2998 = VarTransmitLevel.field_2249;

        this.field_2254 = true;
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1096 ');
        }

        this.myID = arg0;
        this.field_2997 = arg1;
    }

    // 855 obf: bootstrap.jn._jcc
    method_2773(): unknown {
        return this.field_2997;
    }

    // 855 obf: bootstrap.jn._bfd
    getID(): number {
        return this.myID;
    }

    // 855 obf: bootstrap.jn._jcd
    method_2774(): unknown {
        return this.field_2255;
    }

    // 855 obf: bootstrap.jn._jce
    method_2775(): unknown {
        return this.lifetime;
    }

    // 855 obf: bootstrap.jn._hkk
    method_2110(): unknown {
        return this.field_2375;
    }

    // 855 obf: bootstrap.jn.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === 0) {
                break;
            }
            if (var1 === VarTypeEncodingKey.field_2990.serialID) {
                const var2 = arg0.g1();
                this.field_2255 = ScriptVarType.getByID(var2);
                if (this.field_2255 === null) {
                    throw new Error('1097 ' + var2);
                }
            } else if (var1 === VarTypeEncodingKey.field_2988.serialID) {
                this.field_1116 = arg0.method_661(true);
            } else if (var1 === VarTypeEncodingKey.field_2991.serialID) {
                this.lifetime = VarLifetime.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_2992.serialID) {
                this.field_2998 = VarTransmitLevel.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_2994.serialID) {
                this.field_2375 = arg0.method_142();
            } else if (var1 === VarTypeEncodingKey.field_2993.serialID) {
                this.field_2254 = false;
            }
        }
    }

    // 855 obf: bootstrap.jn._jch
    getDefaultValue(): unknown {
        return this.field_2997.getDefaultValue(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
