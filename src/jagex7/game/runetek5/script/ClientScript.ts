import type { VarBitType } from '../config/vartype/bit/VarBitType';
import type { VarType } from '../config/vartype/VarType';
import type { Packet, Int64Parts } from '../../../bytepacking/Packet';
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import { BaseVarType } from '../config/vartype/BaseVarType';
import { VarDomainType } from '../config/vartype/constants/VarDomainType';
import { ClientScriptOpCode } from './ClientScriptOpCode';

// 858 obf: bootstrap.boy.a
type ClientScriptAInstance = ClientScriptAInstanceImpl;
// 858 obf: bootstrap.boy.a
class ClientScriptAInstanceImpl {
    // 858 obf: bootstrap.boy.a.scriptID
    scriptID!: string;
    // 858 obf: bootstrap.boy.a._vw
    field_1455: string | null;
    // 858 obf: bootstrap.boy.a._uf
    instructions: ClientScriptOpCode[] | null;
    // 858 obf: bootstrap.boy.a._ug
    intOperands: Int32Array | null;
    // 858 obf: bootstrap.boy.a._uh
    objectOperands: (Int64Parts | string | VarType | VarBitType | null)[] | null;
    // 858 obf: bootstrap.boy.a._vx
    private intLocalCount: number;
    // 858 obf: bootstrap.boy.a._vy
    private stringLocalCount: number;
    // 858 obf: bootstrap.boy.a._wa
    private longLocalCount: number;
    // 858 obf: bootstrap.boy.a._we
    private intParameterCount: number;
    // 858 obf: bootstrap.boy.a._wg
    private stringParameterCount: number;
    // 858 obf: bootstrap.boy.a._wj
    private longParameterCount: number;
    // 858 obf: bootstrap.boy.a._wl
    private switchTables: unknown[] | null;
    // 858 obf: bootstrap.boy.a._wn
    readonly field_1612: boolean;

    // 858 obf: bootstrap.boy.a.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.scriptID
        scriptID: string;
        // 858 obf: bootstrap.data
        data: Packet;
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
    }) {
        this.field_1455 = null;
        this.instructions = null;
        this.intOperands = null;
        this.objectOperands = null;
        this.intLocalCount = 0;
        this.stringLocalCount = 0;
        this.longLocalCount = 0;
        this.intParameterCount = 0;
        this.stringParameterCount = 0;
        this.longParameterCount = 0;
        this.switchTables = null;
        this.field_1612 = this.load(arg0);
    }

    // 858 obf: bootstrap.boy.a.load
    load(arg0: {
        // 858 obf: bootstrap.scriptID
        scriptID: string;
        // 858 obf: bootstrap.data
        data: Packet;
        // 858 obf: bootstrap._ib
        configProvider: typeof ConfigProvider;
    }): boolean {
        let var1 = true;
        if (arg0.scriptID !== undefined && arg0.data !== undefined && arg0.configProvider !== undefined) {
            this.scriptID = arg0.scriptID;
            const var2 = arg0.data;
            const var3 = arg0.configProvider;
            var2.setPos(var2.getSize() - 2);
            const var4 = var2.g2();
            const var5 = var2.getSize() - 2 - var4 - 16;
            var2.setPos(var5);
            const var6 = var2.g4();
            this.intLocalCount = var2.g2();
            this.stringLocalCount = var2.g2();
            this.longLocalCount = var2.g2();
            this.intParameterCount = var2.g2();
            this.stringParameterCount = var2.g2();
            this.longParameterCount = var2.g2();
            const var7 = var2.g1();
            if (var7 > 0) {
                this.switchTables = new Array<unknown>(var7);
                for (let var8 = 0; var8 < var7; var8++) {
                    let var9 = var2.g2();
                    const var10: Record<number, number> = {};
                    this.switchTables[var8] = var10;
                    while (var9-- > 0) {
                        const var11 = var2.g4s();
                        const var12 = var2.g4s();
                        var10[var11] = var12;
                    }
                }
            }
            var2.setPos(0);
            this.field_1455 = var2.gjstr();
            this.instructions = new Array<ClientScriptOpCode>(var6);
            let var13 = 0;
            while (var2.getPos() < var5) {
                const var14 = var2.g2();
                if (var14 < 0 || var14 > ClientScriptOpCode.maxOpcode) {
                    throw new Error('873 ' + var14 + '873 ' + this.field_1455);
                }
                let var15 = ClientScriptOpCode.byId[var14];
                if (var15 === ClientScriptOpCode._push_var || var15 === ClientScriptOpCode._pop_var) {
                    const var16 = VarDomainType.getByID(var2.g1());
                    if (var16 === null) {
                        throw new Error('874 ');
                    }
                    const var17 = var2.g2();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts | string | VarType | VarBitType | null>(var6);
                    }
                    const var18 = var3.getVarType(var16, var17);
                    if (var18 === null) {
                        var1 = false;
                    }
                    this.objectOperands[var13] = var18;
                    if (this.intOperands === null) {
                        this.intOperands = new Int32Array(var6);
                    }
                    this.intOperands[var13] = var2.g1();
                } else if (var15 === ClientScriptOpCode._push_constant_string) {
                    const var19 = BaseVarType.getByID(var2.g1());
                    if (var19 === null) {
                        throw new Error('875 ');
                    }
                    if (var19 === BaseVarType.INTEGER) {
                        if (this.intOperands === null) {
                            this.intOperands = new Int32Array(var6);
                        }
                        var15 = ClientScriptOpCode._push_constant_int;
                        this.intOperands[var13] = var2.g4s();
                    } else if (var19 === BaseVarType.LONG) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts | string | VarType | VarBitType | null>(var6);
                        }
                        var15 = ClientScriptOpCode._push_long_constant;
                        this.objectOperands[var13] = var2.g8();
                    } else if (var19 === BaseVarType.STRING) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts | string | VarType | VarBitType | null>(var6);
                        }
                        this.objectOperands[var13] = var2.gjstr();
                    } else if (var19 === BaseVarType.COORDFINE) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts | string | VarType | VarBitType | null>(var6);
                        }
                        throw new Error('876 ');
                    }
                } else if (var15 === ClientScriptOpCode._push_varbit || var15 === ClientScriptOpCode._pop_varbit) {
                    const var20 = var2.g2();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts | string | VarType | VarBitType | null>(var6);
                    }
                    const var21 = var3.getVarBitType(var20);
                    if (var21 === null) {
                        var1 = false;
                    }
                    this.objectOperands[var13] = var21;
                    if (this.intOperands === null) {
                        this.intOperands = new Int32Array(var6);
                    }
                    this.intOperands[var13] = var2.g1();
                } else {
                    if (this.intOperands === null) {
                        this.intOperands = new Int32Array(var6);
                    }
                    if (var15.largeOperand) {
                        this.intOperands[var13] = var2.g4s();
                    } else {
                        this.intOperands[var13] = var2.g1();
                    }
                }

                if (var15.method_1432 !== undefined) {
                    var15.method_1432(var13, this.intOperands!);
                }
                this.instructions[var13] = var15;
                var13++;
            }
        } else {
            throw new Error('877 ');
        }
        return var1;
    }

    // 858 obf: bootstrap.boy.a._wu
    getScriptID(): string {
        return this.scriptID;
    }

    // 858 obf: bootstrap.boy.a._ww
    method_1437(): string | null {
        return this.field_1455;
    }

    // 858 obf: bootstrap.boy.a._xb
    getInstructions(): ClientScriptOpCode[] | null {
        return this.instructions;
    }

    // 858 obf: bootstrap.boy.a._xe
    getIntOperands(): Int32Array | null {
        return this.intOperands;
    }

    // 858 obf: bootstrap.boy.a._xf
    getObjectOperands(): (Int64Parts | string | VarType | VarBitType | null)[] | null {
        return this.objectOperands;
    }

    // 858 obf: bootstrap.boy.a._xh
    getIntLocalCount(): number {
        return this.intLocalCount;
    }

    // 858 obf: bootstrap.boy.a._xi
    getStringLocalCount(): number {
        return this.stringLocalCount;
    }

    // 858 obf: bootstrap.boy.a._xj
    getLongLocalCount(): number {
        return this.longLocalCount;
    }

    // 858 obf: bootstrap.boy.a._xl
    getIntParameterCount(): number {
        return this.intParameterCount;
    }

    // 858 obf: bootstrap.boy.a._xm
    getStringParameterCount(): number {
        return this.stringParameterCount;
    }

    // 858 obf: bootstrap.boy.a._xo
    getLongParameterCount(): number {
        return this.longParameterCount;
    }

    // 858 obf: bootstrap.boy.a._xq
    getSwitchTables(): unknown[] | null {
        return this.switchTables;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.boy
export const ClientScript = (arg0: {
    // 858 obf: bootstrap.scriptID
    scriptID: string;
    // 858 obf: bootstrap.data
    data: Packet;
    // 858 obf: bootstrap._ib
    configProvider: typeof ConfigProvider;
}) => {
    const var1 = new ClientScriptAInstanceImpl(arg0);
    if (var1.field_1612) {
        return var1;
    } else {
        return null;
    }
};

// 858 mapped synthetic type
export type LoadedClientScript = Pick<
    ClientScriptAInstance,
    'getInstructions' | 'getIntOperands' | 'getObjectOperands' | 'getScriptID' | 'method_1437'
>;
// 858 mapped synthetic type
export type ScriptOperands = Pick<ClientScriptAInstance, 'instructions' | 'intOperands' | 'objectOperands'>;
