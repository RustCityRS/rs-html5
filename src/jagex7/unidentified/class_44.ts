import type { Packet } from '../bytepacking/Packet';
import { VarTypeEncodingKey } from '../game/runetek5/config/vartype/VarTypeEncodingKey';
import { VarLifetime } from '../game/runetek5/config/vartype/constants/VarLifetime';
import { VarTransmitLevel } from '../game/runetek5/config/vartype/constants/VarTransmitLevel';
import { class_139 } from './class_139';

// 783 obf: bootstrap.blw
export class class_44 {
    // 783 obf: bootstrap.blw._iqx
    private readonly field_3903: { method_1833: (arg0: class_44) => unknown };
    // 783 obf: bootstrap.blw._ha
    readonly myID: number;
    // 783 obf: bootstrap.blw._ird
    field_1816: unknown;
    // 783 obf: bootstrap.blw.lifetime
    lifetime: unknown;
    // 783 obf: bootstrap.blw._iqs
    field_3904: unknown;
    // 783 obf: bootstrap.blw._fzw
    field_172: unknown;
    // 783 obf: bootstrap.blw._haw
    field_174: unknown;
    // 783 obf: bootstrap.blw._iqw
    field_1815: boolean;

    // 783 obf: bootstrap.blw.<init>
    constructor(arg0: number, arg1: class_44);
    // 783 obf: bootstrap.blw.<init>
    constructor(arg0?: number, arg1?: class_44) {
        this.lifetime = VarLifetime.TEMPORARY;
        this.field_3904 = VarTransmitLevel.field_3230;

        this.field_1815 = true;
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1195 ');
        }

        this.myID = arg0;
        this.field_3903 = arg1;
    }

    // 783 obf: bootstrap.blw._iqy
    method_3756(): unknown {
        return this.field_3903;
    }

    // 783 obf: bootstrap.blw._bev
    getID(): number {
        return this.myID;
    }

    // 783 obf: bootstrap.blw._ira
    method_2477(): unknown {
        return this.field_1816;
    }

    // 783 obf: bootstrap.blw._irb
    method_2622(): unknown {
        return this.lifetime;
    }

    // 783 obf: bootstrap.blw._hdi
    method_200(): unknown {
        return this.field_174;
    }

    // 783 obf: bootstrap.blw.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === 0) {
                break;
            }
            if (var1 === VarTypeEncodingKey.field_3898.serialID) {
                const var2 = arg0.g1();
                this.field_1816 = class_139.getByID(var2);
                if (this.field_1816 === null) {
                    throw new Error('1196 ' + var2);
                }
            } else if (var1 === VarTypeEncodingKey.field_3896.serialID) {
                this.field_172 = arg0.method_190(true);
            } else if (var1 === VarTypeEncodingKey.field_3899.serialID) {
                this.lifetime = VarLifetime.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_3900.serialID) {
                this.field_3904 = VarTransmitLevel.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.field_3902.serialID) {
                this.field_174 = arg0.method_171();
            } else if (var1 === VarTypeEncodingKey.field_3901.serialID) {
                this.field_1815 = false;
            }
        }
    }

    // 783 obf: bootstrap.blw._ire
    method_1833(): unknown {
        return this.field_3903.method_1833(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
