import type { Packet } from '../bytepacking/Packet';
import { VarTypeEncodingKey } from '../game/runetek5/config/vartype/VarTypeEncodingKey';
import { VarLifetime } from '../game/runetek5/config/vartype/constants/VarLifetime';
import { VarTransmitLevel } from '../game/runetek5/config/vartype/constants/VarTransmitLevel';
import { class_137 } from './class_137';

// 789 obf: bootstrap.box
export class class_72 {
    // 789 obf: bootstrap.box._itd
    private readonly field_3997: { method_1641: (arg0: class_72) => unknown };
    // 789 obf: bootstrap.box._hc
    readonly myID: number;
    // 789 obf: bootstrap.box._itk
    field_1755: unknown;
    // 789 obf: bootstrap.box.lifetime
    lifetime: unknown;
    // 789 obf: bootstrap.box._isz
    field_3998: unknown;
    // 789 obf: bootstrap.box._gcz
    field_1168: unknown;
    // 789 obf: bootstrap.box._hdg
    field_3017: unknown;
    // 789 obf: bootstrap.box._itc
    field_1754: boolean;

    // 789 obf: bootstrap.box.<init>
    constructor(arg0: number, arg1: class_72);
    // 789 obf: bootstrap.box.<init>
    constructor(arg0?: number, arg1?: class_72) {
        this.lifetime = VarLifetime.TEMPORARY;
        this.field_3998 = VarTransmitLevel.field_3110;

        this.field_1754 = true;
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('733 ');
        }

        this.myID = arg0;
        this.field_3997 = arg1;
    }

    // 789 obf: bootstrap.box._itf
    method_3740(): unknown {
        return this.field_3997;
    }

    // 789 obf: bootstrap.box._ber
    getID(): number {
        return this.myID;
    }

    // 789 obf: bootstrap.box._itg
    method_1807(): unknown {
        return this.field_1755;
    }

    // 789 obf: bootstrap.box._iti
    method_2750(): unknown {
        return this.lifetime;
    }

    // 789 obf: bootstrap.box._hfp
    method_2564(): unknown {
        return this.field_3017;
    }

    // 789 obf: bootstrap.box.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === 0) {
                break;
            }
            if (var1 === VarTypeEncodingKey.field_3492.serialID) {
                const var2 = arg0.g1();
                this.field_1755 = class_137.getByID(var2);
                if (this.field_1755 === null) {
                    throw new Error('734 ' + var2);
                }
            } else if (var1 === VarTypeEncodingKey.field_3490.serialID) {
                this.field_1168 = arg0.method_305(true);
            } else if (var1 === VarTypeEncodingKey.field_3493.serialID) {
                this.lifetime = VarLifetime.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_3494.serialID) {
                this.field_3998 = VarTransmitLevel.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_3496.serialID) {
                this.field_3017 = arg0.method_46();
            } else if (var1 === VarTypeEncodingKey.field_3495.serialID) {
                this.field_1754 = false;
            }
        }
    }

    // 789 obf: bootstrap.box._itm
    method_1641(): unknown {
        return this.field_3997.method_1641(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
