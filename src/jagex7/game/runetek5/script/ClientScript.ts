// 858 bootstrap.boy (module 451)
import type { VarType } from '../config/vartype/VarType';
import type { VarBitType } from '../config/vartype/bit/VarBitType';
import type { Packet, PacketLong } from '../../../bytepacking/Packet';
import { ClientScriptOpCode } from './ClientScriptOpCode';
import { VarDomainType } from '../config/vartype/constants/VarDomainType';
import { BaseVarType } from '../config/vartype/BaseVarType';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';

export type ScriptOperand = string | PacketLong | VarType | VarBitType;

type ScriptConfigProvider = Pick<typeof ConfigProvider, 'getVarType' | 'getVarBitType'>;

interface ScriptSource {
    scriptID: number;
    data: Packet;
    configProvider: ScriptConfigProvider;
}

export class ClientScript {
    name: string | null = null;
    instructions: ClientScriptOpCode[] | null = null;
    intOperands: Int32Array | null = null;
    objectOperands: ScriptOperand[] | null = null;
    switchTables: Record<number, number>[] | null = null;
    intLocalCount = 0;
    stringLocalCount = 0;
    longLocalCount = 0;
    intParameterCount = 0;
    stringParameterCount = 0;
    longParameterCount = 0;

    constructor(readonly scriptID: number) {}

    static decode({ scriptID, data, configProvider }: ScriptSource): ClientScript | null {
        if (scriptID === undefined || data === undefined || configProvider === undefined) {
            throw new Error('877 ');
        }
        const script = new ClientScript(scriptID);
        return script.load(data, configProvider) ? script : null;
    }

    load(packet: Packet, configs: ScriptConfigProvider): boolean {
        // The final short counts the switch table bytes after the fixed 16-byte footer.
        packet.setPos(packet.getSize() - 2);
        const switchBytes = packet.g2();
        const codeEnd = packet.getSize() - 2 - switchBytes - 16;
        packet.setPos(codeEnd);
        const count = packet.g4();
        this.intLocalCount = packet.g2();
        this.stringLocalCount = packet.g2();
        this.longLocalCount = packet.g2();
        this.intParameterCount = packet.g2();
        this.stringParameterCount = packet.g2();
        this.longParameterCount = packet.g2();
        const tableCount = packet.g1();
        if (tableCount > 0) {
            this.switchTables = new Array(tableCount);
            for (let i = 0; i < tableCount; i++) {
                const table: Record<number, number> = {};
                const cases = packet.g2();
                for (let j = 0; j < cases; j++) {
                    const key = packet.g4s();
                    table[key] = packet.g4s();
                }
                this.switchTables[i] = table;
            }
        }

        packet.setPos(0);
        this.name = packet.gjstr();
        this.instructions = new Array(count);
        let ready = true;
        for (let index = 0; packet.getPos() < codeEnd; index++) {
            const opcode = packet.g2();
            if (opcode < 0 || opcode > ClientScriptOpCode.maxOpcode) {
                throw new Error('873 ' + opcode + '873 ' + this.name);
            }
            let command = ClientScriptOpCode.byId[opcode];
            if (command === ClientScriptOpCode._push_var || command === ClientScriptOpCode._pop_var) {
                const domain = VarDomainType.getByID(packet.g1());
                if (domain === null) {
                    throw new Error('874 ');
                }
                const variable = configs.getVarType(domain, packet.g2());
                this.objectOperands ??= new Array(count);
                if (variable === null) {
                    ready = false;
                } else {
                    this.objectOperands[index] = variable;
                }
                this.intOperands ??= new Int32Array(count);
                this.intOperands[index] = packet.g1();
            } else if (command === ClientScriptOpCode._push_constant_string) {
                const type = BaseVarType.getByID(packet.g1());
                if (type === null) {
                    throw new Error('875 ');
                }
                if (type === BaseVarType.INTEGER) {
                    this.intOperands ??= new Int32Array(count);
                    command = ClientScriptOpCode._push_constant_int;
                    this.intOperands[index] = packet.g4s();
                } else if (type === BaseVarType.LONG) {
                    this.objectOperands ??= new Array(count);
                    command = ClientScriptOpCode._push_long_constant;
                    this.objectOperands[index] = packet.g8();
                } else if (type === BaseVarType.STRING) {
                    this.objectOperands ??= new Array(count);
                    this.objectOperands[index] = packet.gjstr();
                } else if (type === BaseVarType.COORDFINE) {
                    throw new Error('876 ');
                }
            } else if (command === ClientScriptOpCode._push_varbit || command === ClientScriptOpCode._pop_varbit) {
                const variable = configs.getVarBitType(packet.g2());
                this.objectOperands ??= new Array(count);
                if (variable === null) {
                    ready = false;
                } else {
                    this.objectOperands[index] = variable;
                }
                this.intOperands ??= new Int32Array(count);
                this.intOperands[index] = packet.g1();
            } else {
                this.intOperands ??= new Int32Array(count);
                this.intOperands[index] = command.largeOperand ? packet.g4s() : packet.g1();
            }
            if (command.onDecode && this.intOperands !== null) {
                command.onDecode(index, this.intOperands);
            }
            this.instructions[index] = command;
        }
        return ready;
    }

    getScriptID() {
        return this.scriptID;
    }

    getName() {
        return this.name;
    }

    getInstructions() {
        return this.instructions;
    }

    getIntOperands() {
        return this.intOperands;
    }

    getObjectOperands() {
        return this.objectOperands;
    }

    getIntLocalCount() {
        return this.intLocalCount;
    }

    getStringLocalCount() {
        return this.stringLocalCount;
    }

    getLongLocalCount() {
        return this.longLocalCount;
    }

    getIntParameterCount() {
        return this.intParameterCount;
    }

    getStringParameterCount() {
        return this.stringParameterCount;
    }

    getLongParameterCount() {
        return this.longParameterCount;
    }

    getSwitchTables() {
        return this.switchTables;
    }
}
