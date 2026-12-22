// 858 bootstrap.boy (module 451)
import { ClientScriptOpCode } from './ClientScriptOpCode';
import { VarDomainType } from '../config/vartype/constants/VarDomainType';
import { BaseVarType } from '../config/vartype/BaseVarType';
class ClientScriptInstance {
    member6033: any = null;
    instructions: any[] = null;
    intOperands: Int32Array = null;
    objectOperands: any[] = null;
    intLocalCount: number = 0;
    stringLocalCount: number = 0;
    longLocalCount: number = 0;
    intParameterCount: number = 0;
    stringParameterCount: number = 0;
    longParameterCount: number = 0;
    switchTables: any[] = null;
    declare member7275: any;
    declare scriptID: any;
    constructor(b) {
        this.member7275 = this.load(b);
    }
    load(h) {
        let j = true;
        if (h.scriptID !== undefined && h.data !== undefined && h.configProvider !== undefined) {
            this.scriptID = h.scriptID;
            const packet = h.data;
            const configProvider = h.configProvider;
            packet.setPos(packet.getSize() - 2);
            const q = packet.g2();
            const r = packet.getSize() - 2 - q - 16;
            packet.setPos(r);
            const g = packet.g4();
            this.intLocalCount = packet.g2();
            this.stringLocalCount = packet.g2();
            this.longLocalCount = packet.g2();
            this.intParameterCount = packet.g2();
            this.stringParameterCount = packet.g2();
            this.longParameterCount = packet.g2();
            const o = packet.g1();
            if (o > 0) {
                this.switchTables = new Array(o);
                for (let v = 0; v < o; v++) {
                    let n = packet.g2();
                    const s = {} as Record<string, any>;
                    this.switchTables[v] = s;
                    while (n-- > 0) {
                        const z = packet.g4s();
                        const y = packet.g4s();
                        s[z] = y;
                    }
                }
            }
            packet.setPos(0);
            this.member6033 = packet.gjstr();
            this.instructions = new Array(g);
            let d = 0;
            while (packet.getPos() < r) {
                const i = packet.g2();
                if (i < 0 || i > ClientScriptOpCode.maxOpcode) {
                    throw new Error('873 ' + i + '873 ' + this.member6033);
                }
                let b = ClientScriptOpCode.byId[i];
                if (b === ClientScriptOpCode._push_var || b === ClientScriptOpCode._pop_var) {
                    const byID = VarDomainType.getByID(packet.g1());
                    if (byID === null) {
                        throw new Error('874 ');
                    }
                    var u = packet.g2();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array(g);
                    }
                    const varType = configProvider.getVarType(byID, u);
                    if (varType === null) {
                        j = false;
                    }
                    this.objectOperands[d] = varType;
                    if (this.intOperands === null) {
                        this.intOperands = new Int32Array(g);
                    }
                    this.intOperands[d] = packet.g1();
                } else if (b === ClientScriptOpCode._push_constant_string) {
                    const t = BaseVarType.getByID(packet.g1());
                    if (t === null) {
                        throw new Error('875 ');
                    }
                    if (t === BaseVarType.INTEGER) {
                        if (this.intOperands === null) {
                            this.intOperands = new Int32Array(g);
                        }
                        b = ClientScriptOpCode._push_constant_int;
                        this.intOperands[d] = packet.g4s();
                    } else if (t === BaseVarType.LONG) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array(g);
                        }
                        b = ClientScriptOpCode._push_long_constant;
                        this.objectOperands[d] = packet.g8();
                    } else if (t === BaseVarType.STRING) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array(g);
                        }
                        this.objectOperands[d] = packet.gjstr();
                    } else if (t === BaseVarType.COORDFINE) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array(g);
                        }
                        throw new Error('876 ');
                    }
                } else if (b === ClientScriptOpCode._push_varbit || b === ClientScriptOpCode._pop_varbit) {
                    var u = packet.g2();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array(g);
                    }
                    const varBitType = configProvider.getVarBitType(u);
                    if (varBitType === null) {
                        j = false;
                    }
                    this.objectOperands[d] = varBitType;
                    if (this.intOperands === null) {
                        this.intOperands = new Int32Array(g);
                    }
                    this.intOperands[d] = packet.g1();
                } else {
                    if (this.intOperands === null) {
                        this.intOperands = new Int32Array(g);
                    }
                    if (b.largeOperand) {
                        this.intOperands[d] = packet.g4s();
                    } else {
                        this.intOperands[d] = packet.g1();
                    }
                }
                if (b.onDecode !== undefined) {
                    b.onDecode(d, this.intOperands);
                }
                this.instructions[d] = b;
                d++;
            }
        } else {
            throw new Error('877 ');
        }
        return j;
    }
    getScriptID() {
        return this.scriptID;
    }
    getName() {
        return this.member6033;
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
export const ClientScript = function (b) {
    const clientScriptInstance = new ClientScriptInstance(b);
    if (clientScriptInstance.member7275) {
        return clientScriptInstance;
    } else {
        return null;
    }
};
