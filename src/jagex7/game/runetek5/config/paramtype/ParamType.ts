// 858 bootstrap.bik (module 655)
import type { Packet } from '../../../../bytepacking/Packet';
import { CP1252 } from '../../../../core/stringtools/CP1252';
import type { ConfigTypeList } from '../ConfigTypeList';
import { ScriptVarType } from '../vartype/ScriptVarType';

const STRING_TYPE = 's'.charCodeAt(0);

export class ParamType {
    readonly myID: number;
    readonly myList: ConfigTypeList<ParamType>;

    defaultInt = 0;
    defaultStr = '';
    autoDisable = true;
    legacyType?: number;
    type?: ScriptVarType | null;

    constructor(id: number, list: ConfigTypeList<ParamType>) {
        this.myID = id;
        this.myList = list;
    }

    getType(): ScriptVarType | null | undefined {
        return this.type;
    }

    getLegacyType(): number | undefined {
        return this.legacyType;
    }

    getDefaultInt(): number {
        return this.defaultInt;
    }

    getDefaultStr(): string {
        return this.defaultStr;
    }

    shouldAutoDisable(): boolean {
        return this.autoDisable;
    }

    decode(packet: Packet): void {
        for (;;) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('879 ');
            }
            if (opcode === 0) {
                return;
            }
            this.decodeNext(packet, opcode);
        }
    }

    decodeNext(packet: Packet, opcode: number): void {
        if (opcode === 1) {
            this.legacyType = CP1252.decodeChar(packet.g1());
        } else if (opcode === 2) {
            this.defaultInt = packet.g4s();
        } else if (opcode === 4) {
            this.autoDisable = false;
        } else if (opcode === 5) {
            this.defaultStr = packet.gjstr();
        } else if (opcode === 101) {
            this.type = ScriptVarType.getByID(packet.gSmart1or2());
            if (this.type !== null) {
                this.legacyType = this.type.legacyChar.charCodeAt(0);
            }
        }
    }

    isString(): boolean {
        return this.legacyType === STRING_TYPE;
    }
}
