// 858 bootstrap.cau (module 769)
import type { Packet } from '../../../../bytepacking/Packet';
import { CP1252 } from '../../../../core/stringtools/CP1252';
import { ScriptVarType } from '../vartype/ScriptVarType';

type EnumValue = number | string;
type EnumKey = number | string;

export class EnumType {
    private inputType: ScriptVarType | null | undefined;
    private outputType: ScriptVarType | null | undefined;
    private legacyInputType: number | undefined;
    private legacyOutputType: number | undefined;
    private defaultInt: number = 0;
    private defaultString: string = 'null';
    private entries: Record<number, EnumValue> | null = null;
    private entryArray: EnumValue[] | null = null;
    private outputCount: number = 0;
    private inverse: Record<EnumValue, EnumKey[]> | null = null;

    getInputType() {
        return this.inputType;
    }

    getLegacyInputType() {
        return this.legacyInputType;
    }

    getOutputType() {
        return this.outputType;
    }

    getLegacyOutputType() {
        return this.legacyOutputType;
    }

    getOutputCount() {
        return this.outputCount;
    }

    getInt(key: number) {
        return (this.getEntry(key) ?? this.defaultInt) as number;
    }

    getOutputString(key: number) {
        return (this.getEntry(key) ?? this.defaultString) as string;
    }

    containsValue(value: EnumValue) {
        return this.getKeys(value) !== undefined;
    }

    decode(packet: Packet): void {
        for (;;) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('1791 ');
            }
            if (opcode === 0) {
                return;
            }
            this.decodeNext(packet, opcode);
        }
    }

    private decodeNext(packet: Packet, opcode: number): void {
        if (opcode === 1) {
            this.legacyInputType = CP1252.decodeChar(packet.g1());
        } else if (opcode === 2) {
            this.legacyOutputType = CP1252.decodeChar(packet.g1());
        } else if (opcode === 3) {
            this.defaultString = packet.gjstr();
        } else if (opcode === 4) {
            this.defaultInt = packet.g4s();
        } else if (opcode === 5 || opcode === 6) {
            this.outputCount = packet.g2();
            this.entries = {};
            for (let i = 0; i < this.outputCount; i++) {
                const key = packet.g4s();
                this.entries[key] = opcode === 5 ? packet.gjstr() : packet.g4s();
            }
        } else if (opcode === 7 || opcode === 8) {
            const capacity = packet.g2();
            this.outputCount = packet.g2();
            this.entryArray = new Array<EnumValue>(capacity);
            for (let i = 0; i < this.outputCount; i++) {
                const key = packet.g2();
                this.entryArray[key] = opcode === 7 ? packet.gjstr() : packet.g4s();
            }
        } else if (opcode === 101) {
            const id = packet.gSmart1or2();
            this.inputType = ScriptVarType.getByID(id);
            if (this.inputType !== null) {
                this.legacyInputType = this.inputType.legacyChar.charCodeAt(0);
            } else {
                console.log('Null input type: ' + id);
            }
        } else if (opcode === 102) {
            const id = packet.gSmart1or2();
            this.outputType = ScriptVarType.getByID(id);
            if (this.outputType !== null) {
                this.legacyOutputType = this.outputType.legacyChar.charCodeAt(0);
            } else {
                console.log('Null output type: ' + id);
            }
        }
    }

    private getEntry(key: number): EnumValue | undefined {
        if (this.entryArray === null) {
            return this.entries?.[key];
        }
        if (key < 0 || key >= this.entryArray.length) {
            return undefined;
        }
        return this.entryArray[key];
    }

    private buildInverse(): void {
        this.inverse = {};
        // The HTML5 VM receives numeric array indices but string keys for object-backed entries.
        if (this.entryArray !== null) {
            for (let key = 0; key < this.entryArray.length; key++) {
                const value = this.entryArray[key];
                if (value === undefined) {
                    continue;
                }
                (this.inverse[value] ??= []).push(key);
            }
        } else if (this.entries !== null) {
            for (const key in this.entries) {
                const value = this.entries[key];
                (this.inverse[value] ??= []).push(key);
            }
        } else {
            throw new Error('1792 ');
        }
    }

    getKeys(value: EnumValue): EnumKey[] | undefined {
        if (this.outputCount === 0) {
            return undefined;
        }
        if (this.inverse === null) {
            this.buildInverse();
        }
        return this.inverse[value];
    }
}
