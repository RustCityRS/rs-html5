import type { Packet } from '../../../../bytepacking/Packet';
import { ScriptVarType } from './ScriptVarType';
import { VarTypeEncodingKey } from './VarTypeEncodingKey';
import { VarLifetime } from './constants/VarLifetime';
import { VarTransmitLevel } from './constants/VarTransmitLevel';

// 858 obf: bootstrap.jh
export class VarType {
    // 858 obf: bootstrap.jh._jbx
    private readonly domain$1: { getDefaultValue: (arg0: VarType) => unknown };
    // 858 obf: bootstrap.jh._gz
    readonly myID: number;
    // 858 obf: bootstrap.jh._jcc
    scriptVarType: unknown;
    // 858 obf: bootstrap.jh.lifetime
    lifetime: unknown;
    // 858 obf: bootstrap.jh._jbs
    transmitlevel: unknown;
    // 858 obf: bootstrap.jh._gdm
    debugname!: string;
    // 858 obf: bootstrap.jh._hgt
    clientcode!: number;
    // 858 obf: bootstrap.jh._jbw
    domaindefault: boolean;

    // 858 obf: bootstrap.jh.<init>
    constructor(arg0: number, arg1: VarType);
    // 858 obf: bootstrap.jh.<init>
    constructor(arg0?: number, arg1?: VarType) {
        this.lifetime = VarLifetime.TEMPORARY;
        this.transmitlevel = VarTransmitLevel.field_1602;

        this.domaindefault = true;
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1169 ');
        }

        this.myID = arg0;
        this.domain$1 = arg1;
    }

    // 858 obf: bootstrap.jh._jby
    getDomain(): unknown {
        return this.domain$1;
    }

    // 858 obf: bootstrap.jh._bfv
    getID(): number {
        return this.myID;
    }

    // 858 obf: bootstrap.jh._jbz
    getScriptVarType(): unknown {
        return this.scriptVarType;
    }

    // 858 obf: bootstrap.jh._jcb
    getLifetime(): unknown {
        return this.lifetime;
    }

    // 858 obf: bootstrap.jh._hjh
    getClientCode(): number {
        return this.clientcode;
    }

    // 858 obf: bootstrap.jh.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === 0) {
                break;
            }
            if (var1 === VarTypeEncodingKey.TYPE.serialID) {
                const var2 = arg0.g1();
                this.scriptVarType = ScriptVarType.getByID(var2);
                if (this.scriptVarType === null) {
                    throw new Error('1170 ' + var2);
                }
            } else if (var1 === VarTypeEncodingKey.DEBUGNAME.serialID) {
                this.debugname = arg0.gjstr(true);
            } else if (var1 === VarTypeEncodingKey.LIFETIME.serialID) {
                this.lifetime = VarLifetime.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.TRANSMITLEVEL.serialID) {
                this.transmitlevel = VarTransmitLevel.getByID(arg0.g1());
            } else if (var1 === VarTypeEncodingKey.CLIENTCODE.serialID) {
                this.clientcode = arg0.g2();
            } else if (var1 === VarTypeEncodingKey.DOMAINDEFAULT.serialID) {
                this.domaindefault = false;
            }
        }
    }

    // 858 obf: bootstrap.jh._jcd
    getDefaultValue(): unknown {
        return this.domain$1.getDefaultValue(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
