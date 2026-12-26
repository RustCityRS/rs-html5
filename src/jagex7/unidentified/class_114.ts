import type { Packet } from '../bytepacking/Packet';
import { ScriptVarType } from '../game/runetek5/config/vartype/ScriptVarType';
import { VarTypeEncodingKey } from '../game/runetek5/config/vartype/VarTypeEncodingKey';
import { VarLifetime } from '../game/runetek5/config/vartype/constants/VarLifetime';
import { VarTransmitLevel } from '../game/runetek5/config/vartype/constants/VarTransmitLevel';

// 854 obf: bootstrap.uu
export class class_114 {
    // 854 obf: bootstrap.uu._jbz
    private readonly field_3885: { getDefaultValue: (arg0: class_114) => unknown };
    // 854 obf: bootstrap.uu._hh
    readonly myID: number;
    // 854 obf: bootstrap.uu._jcf
    field_2005: unknown;
    // 854 obf: bootstrap.uu.lifetime
    lifetime: unknown;
    // 854 obf: bootstrap.uu._jbu
    field_3886: unknown;
    // 854 obf: bootstrap.uu._gem
    field_1057: unknown;
    // 854 obf: bootstrap.uu._hhi
    field_3244: unknown;
    // 854 obf: bootstrap.uu._jby
    field_2004: boolean;

    // 854 obf: bootstrap.uu.<init>
    constructor(arg0: number, arg1: class_114);
    // 854 obf: bootstrap.uu.<init>
    constructor(arg0?: number, arg1?: class_114) {
        this.lifetime = VarLifetime.TEMPORARY;
        this.field_3886 = VarTransmitLevel.field_3214;

        this.field_2004 = true;
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1305 ');
        }

        this.myID = arg0;
        this.field_3885 = arg1;
    }

    // 854 obf: bootstrap.uu._jcb
    method_3444(): unknown {
        return this.field_3885;
    }

    // 854 obf: bootstrap.uu._bfe
    getID(): number {
        return this.myID;
    }

    // 854 obf: bootstrap.uu._jcd
    method_2967(): unknown {
        return this.field_2005;
    }

    // 854 obf: bootstrap.uu._jce
    method_2966(): unknown {
        return this.lifetime;
    }

    // 854 obf: bootstrap.uu._hjv
    method_2626(): unknown {
        return this.field_3244;
    }

    // 854 obf: bootstrap.uu.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === 0) {
                break;
            }
            if (var1 === VarTypeEncodingKey.field_3516.serialID) {
                const var2 = arg0.g1();
                this.field_2005 = ScriptVarType.getByID(var2);
                if (this.field_2005 === null) {
                    throw new Error('1306 ' + var2);
                }
            } else if (var1 === VarTypeEncodingKey.field_3514.serialID) {
                this.field_1057 = arg0.method_111(true);
            } else if (var1 === VarTypeEncodingKey.field_3517.serialID) {
                this.lifetime = VarLifetime.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_3518.serialID) {
                this.field_3886 = VarTransmitLevel.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_3520.serialID) {
                this.field_3244 = arg0.method_112();
            } else if (var1 === VarTypeEncodingKey.field_3519.serialID) {
                this.field_2004 = false;
            }
        }
    }

    // 854 obf: bootstrap.uu._jcg
    getDefaultValue(): unknown {
        return this.field_3885.getDefaultValue(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
