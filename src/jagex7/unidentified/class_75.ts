import type { Packet } from '../bytepacking/Packet';
import { ScriptVarType } from '../game/runetek5/config/vartype/ScriptVarType';
import { VarTypeEncodingKey } from '../game/runetek5/config/vartype/VarTypeEncodingKey';
import { VarLifetime } from '../game/runetek5/config/vartype/constants/VarLifetime';
import { VarTransmitLevel } from '../game/runetek5/config/vartype/constants/VarTransmitLevel';

// 831 obf: bootstrap.car
export class class_75 {
    // 831 obf: bootstrap.car._jed
    private readonly field_4301: { getDefaultValue: (arg0: class_75) => unknown };
    // 831 obf: bootstrap.car._he
    readonly myID: number;
    // 831 obf: bootstrap.car._jel
    field_2126: unknown;
    // 831 obf: bootstrap.car.lifetime
    lifetime: unknown;
    // 831 obf: bootstrap.car._jdy
    field_4302: unknown;
    // 831 obf: bootstrap.car._ggu
    field_362: unknown;
    // 831 obf: bootstrap.car._hje
    field_2769: unknown;
    // 831 obf: bootstrap.car._jeb
    field_2125: boolean;

    // 831 obf: bootstrap.car.<init>
    constructor(arg0: number, arg1: class_75);
    // 831 obf: bootstrap.car.<init>
    constructor(arg0?: number, arg1?: class_75) {
        this.lifetime = VarLifetime.TEMPORARY;
        this.field_4302 = VarTransmitLevel.field_3327;

        this.field_2125 = true;
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('304 ');
        }

        this.myID = arg0;
        this.field_4301 = arg1;
    }

    // 831 obf: bootstrap.car._jef
    method_3616(): unknown {
        return this.field_4301;
    }

    // 831 obf: bootstrap.car._bgb
    getID(): number {
        return this.myID;
    }

    // 831 obf: bootstrap.car._jeh
    method_1851(): unknown {
        return this.field_2126;
    }

    // 831 obf: bootstrap.car._jej
    method_3877(): unknown {
        return this.lifetime;
    }

    // 831 obf: bootstrap.car._hlt
    method_2234(): unknown {
        return this.field_2769;
    }

    // 831 obf: bootstrap.car.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === 0) {
                break;
            }
            if (var1 === VarTypeEncodingKey.field_3177.serialID) {
                const var2 = arg0.g1();
                this.field_2126 = ScriptVarType.getByID(var2);
                if (this.field_2126 === null) {
                    throw new Error('305 ' + var2);
                }
            } else if (var1 === VarTypeEncodingKey.field_3175.serialID) {
                this.field_362 = arg0.method_241(true);
            } else if (var1 === VarTypeEncodingKey.field_3178.serialID) {
                this.lifetime = VarLifetime.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_3179.serialID) {
                this.field_4302 = VarTransmitLevel.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_3181.serialID) {
                this.field_2769 = arg0.method_226();
            } else if (var1 === VarTypeEncodingKey.field_3180.serialID) {
                this.field_2125 = false;
            }
        }
    }

    // 831 obf: bootstrap.car._jem
    getDefaultValue(): unknown {
        return this.field_4301.getDefaultValue(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
