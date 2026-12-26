import type { Packet } from '../bytepacking/Packet';
import { ScriptVarType } from '../game/runetek5/config/vartype/ScriptVarType';
import { VarTypeEncodingKey } from '../game/runetek5/config/vartype/VarTypeEncodingKey';
import { VarLifetime } from '../game/runetek5/config/vartype/constants/VarLifetime';
import { VarTransmitLevel } from '../game/runetek5/config/vartype/constants/VarTransmitLevel';

// 822 obf: bootstrap.ur
export class class_144 {
    // 822 obf: bootstrap.ur._iyi
    private readonly field_4076: { method_1568: (arg0: class_144) => unknown };
    // 822 obf: bootstrap.ur._he
    readonly myID: number;
    // 822 obf: bootstrap.ur._iyp
    field_1552: unknown;
    // 822 obf: bootstrap.ur.lifetime
    lifetime: unknown;
    // 822 obf: bootstrap.ur._iyd
    field_4077: unknown;
    // 822 obf: bootstrap.ur._gfq
    field_1292: unknown;
    // 822 obf: bootstrap.ur._hgz
    field_3185: unknown;
    // 822 obf: bootstrap.ur._iyh
    field_1551: boolean;

    // 822 obf: bootstrap.ur.<init>
    constructor(arg0: number, arg1: class_144);
    // 822 obf: bootstrap.ur.<init>
    constructor(arg0?: number, arg1?: class_144) {
        this.lifetime = VarLifetime.TEMPORARY;
        this.field_4077 = VarTransmitLevel.field_3374;

        this.field_1551 = true;
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1041 ');
        }

        this.myID = arg0;
        this.field_4076 = arg1;
    }

    // 822 obf: bootstrap.ur._iyk
    method_3875(): unknown {
        return this.field_4076;
    }

    // 822 obf: bootstrap.ur._bfm
    getID(): number {
        return this.myID;
    }

    // 822 obf: bootstrap.ur._iyl
    method_1836(): unknown {
        return this.field_1552;
    }

    // 822 obf: bootstrap.ur._iyn
    method_2984(): unknown {
        return this.lifetime;
    }

    // 822 obf: bootstrap.ur._hjp
    method_2789(): unknown {
        return this.field_3185;
    }

    // 822 obf: bootstrap.ur.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === 0) {
                break;
            }
            if (var1 === VarTypeEncodingKey.field_2842.serialID) {
                const var2 = arg0.g1();
                this.field_1552 = ScriptVarType.getByID(var2);
                if (this.field_1552 === null) {
                    throw new Error('1042 ' + var2);
                }
            } else if (var1 === VarTypeEncodingKey.field_2840.serialID) {
                this.field_1292 = arg0.method_841(true);
            } else if (var1 === VarTypeEncodingKey.field_2843.serialID) {
                this.lifetime = VarLifetime.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_2844.serialID) {
                this.field_4077 = VarTransmitLevel.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_2846.serialID) {
                this.field_3185 = arg0.method_116();
            } else if (var1 === VarTypeEncodingKey.field_2845.serialID) {
                this.field_1551 = false;
            }
        }
    }

    // 822 obf: bootstrap.ur._iyr
    method_1568(): unknown {
        return this.field_4076.method_1568(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
