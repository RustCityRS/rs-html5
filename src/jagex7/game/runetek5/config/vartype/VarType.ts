// 858 bootstrap.jh (module 677)
import type { VarDomainType } from './constants/VarDomainType';
import type { Packet } from '../../../../bytepacking/Packet';
import { VarLifetime } from './constants/VarLifetime';
import { VarTransmitLevel } from './constants/VarTransmitLevel';
import { VarTypeEncodingKey } from './VarTypeEncodingKey';
import { ScriptVarType } from './ScriptVarType';

export class VarType {
    lifetime: VarLifetime | null = VarLifetime.TEMPORARY;
    transmitLevel: VarTransmitLevel | null = VarTransmitLevel.NEVER;
    domainDefault = true;
    scriptVarType: ScriptVarType | null;
    debugName: string;
    clientCode: number;

    constructor(
        private readonly id: number,
        private readonly domain: VarDomainType
    ) {}

    getDomain() {
        return this.domain;
    }

    getID() {
        return this.id;
    }

    getScriptVarType() {
        return this.scriptVarType;
    }

    getLifetime() {
        return this.lifetime;
    }

    getClientCode() {
        return this.clientCode;
    }

    decode(packet: Packet) {
        while (true) {
            const opcode = packet.g1();
            if (opcode === 0) {
                break;
            }
            if (opcode === VarTypeEncodingKey.TYPE.serialID) {
                const typeId = packet.g1();
                this.scriptVarType = ScriptVarType.getByID(typeId);
                if (this.scriptVarType === null) {
                    throw new Error('1170 ' + typeId);
                }
            } else if (opcode === VarTypeEncodingKey.DEBUGNAME.serialID) {
                this.debugName = packet.gjstr(true);
            } else if (opcode === VarTypeEncodingKey.LIFETIME.serialID) {
                this.lifetime = VarLifetime.getByID(packet.g1());
            } else if (opcode === VarTypeEncodingKey.TRANSMITLEVEL.serialID) {
                this.transmitLevel = VarTransmitLevel.getByID(packet.g1());
            } else if (opcode === VarTypeEncodingKey.CLIENTCODE.serialID) {
                this.clientCode = packet.g2();
            } else if (opcode === VarTypeEncodingKey.DOMAINDEFAULT.serialID) {
                this.domainDefault = false;
            }
        }
    }

    getDefaultValue() {
        return this.domain.getDefaultValue(this);
    }
}
