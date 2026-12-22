// 858 bootstrap.jh (module 677)
import { VarLifetime } from './constants/VarLifetime';
import { VarTransmitLevel } from './constants/VarTransmitLevel';
import { VarTypeEncodingKey } from './VarTypeEncodingKey';
import { ScriptVarType } from './ScriptVarType';
export class VarType {
    declare lifetime: any;
    declare transmitlevel: any;
    declare domaindefault: boolean;
    declare myID: any;
    declare domain$1: any;
    declare scriptVarType: any;
    declare debugname: any;
    declare clientcode: any;
    constructor(myID, domain) {
        this.lifetime = VarLifetime.TEMPORARY;
        this.transmitlevel = VarTransmitLevel.NEVER;
        this.domaindefault = true;
        if (myID !== undefined && domain !== undefined) {
            this.myID = myID;
            this.domain$1 = domain;
        } else {
            throw new Error('1169 ');
        }
    }
    getDomain() {
        return this.domain$1;
    }
    getID() {
        return this.myID;
    }
    getScriptVarType() {
        return this.scriptVarType;
    }
    getLifetime() {
        return this.lifetime;
    }
    getClientCode() {
        return this.clientcode;
    }
    decode(packet) {
        while (true) {
            const opcode = packet.g1();
            if (opcode === 0) {
                break;
            }
            if (opcode === VarTypeEncodingKey.TYPE.serialID) {
                const b = packet.g1();
                this.scriptVarType = ScriptVarType.getByID(b);
                if (this.scriptVarType === null) {
                    throw new Error('1170 ' + b);
                }
            } else if (opcode === VarTypeEncodingKey.DEBUGNAME.serialID) {
                this.debugname = packet.gjstr(true);
            } else if (opcode === VarTypeEncodingKey.LIFETIME.serialID) {
                this.lifetime = VarLifetime.getByID(packet.g1());
            } else if (opcode === VarTypeEncodingKey.TRANSMITLEVEL.serialID) {
                this.transmitlevel = VarTransmitLevel.getByID(packet.g1());
            } else if (opcode === VarTypeEncodingKey.CLIENTCODE.serialID) {
                this.clientcode = packet.g2();
            } else if (opcode === VarTypeEncodingKey.DOMAINDEFAULT.serialID) {
                this.domaindefault = false;
            }
        }
    }
    getDefaultValue() {
        return this.domain$1.getDefaultValue(this);
    }
}
