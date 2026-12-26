import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { BaseVarType } from '../config/vartype/BaseVarType';
import { VarDomainType } from '../config/vartype/constants/VarDomainType';
import { ClientScriptOpCode } from './ClientScriptOpCode';

// 854 obf: bootstrap.bix.a
type ClientScriptAInstance = ClientScriptAInstanceImpl;
// 854 obf: bootstrap.bix.a
class ClientScriptAInstanceImpl {
    // 854 obf: bootstrap.bix.a.scriptID
    scriptID: unknown;
    // 854 obf: bootstrap.bix.a._vz
    field_3178: unknown;
    // 854 obf: bootstrap.bix.a._ty
    field_3294: ClientScriptOpCode[] | null;
    // 854 obf: bootstrap.bix.a._ua
    intOperands: Int32Array | null;
    // 854 obf: bootstrap.bix.a._ud
    objectOperands: Int64Parts[] | null;
    // 854 obf: bootstrap.bix.a._wb
    private field_3295: number;
    // 854 obf: bootstrap.bix.a._wd
    private field_3296: number;
    // 854 obf: bootstrap.bix.a._wf
    private field_3297: number;
    // 854 obf: bootstrap.bix.a._wg
    private field_3298: number;
    // 854 obf: bootstrap.bix.a._wh
    private field_3299: number;
    // 854 obf: bootstrap.bix.a._wj
    private field_3300: number;
    // 854 obf: bootstrap.bix.a._wl
    private field_3301: unknown[] | null;
    // 854 obf: bootstrap.bix.a._wn
    readonly field_3302: boolean;

    // 854 obf: bootstrap.bix.a.<init>
    constructor(arg0: {
        // 854 obf: bootstrap.scriptID
        scriptID: number;
        // 854 obf: bootstrap.data
        data: Packet;
        // 854 obf: bootstrap._iv
        field_1662: typeof ConfigProvider;
    }) {
        this.field_3178 = null;
        this.field_3294 = null;
        this.intOperands = null;
        this.objectOperands = null;
        this.field_3295 = 0;
        this.field_3296 = 0;
        this.field_3297 = 0;
        this.field_3298 = 0;
        this.field_3299 = 0;
        this.field_3300 = 0;
        this.field_3301 = null;
        this.field_3302 = this.load(arg0);
    }

    // 854 obf: bootstrap.bix.a.load
    load(arg0: {
        // 854 obf: bootstrap.scriptID
        scriptID: number;
        // 854 obf: bootstrap.data
        data: {
            setPos: (arg0: number) => void;
            getSize: () => number;
            method_112: () => number;
            g4: () => number;
            g1: () => number;
            g4s: () => number;
            method_111: () => unknown;
            getPos: () => number;
            method_114: () => Int64Parts;
        };
        // 854 obf: bootstrap._iv
        field_1662: { method_2061: (arg0: unknown, arg1: unknown) => unknown; method_2021: (arg0: unknown) => unknown };
    }): boolean {
        let var1 = true;
        if (arg0.scriptID !== undefined && arg0.data !== undefined && arg0.field_1662 !== undefined) {
            this.scriptID = arg0.scriptID;
            const var2 = arg0.data;
            const var3 = arg0.field_1662;
            var2.setPos(var2.getSize() - 2);
            const var4 = var2.method_112();
            const var5 = var2.getSize() - 2 - var4 - 16;
            var2.setPos(var5);
            const var6 = var2.g4();
            this.field_3295 = var2.method_112();
            this.field_3296 = var2.method_112();
            this.field_3297 = var2.method_112();
            this.field_3298 = var2.method_112();
            this.field_3299 = var2.method_112();
            this.field_3300 = var2.method_112();
            const var7 = var2.g1();
            if (var7 > 0) {
                this.field_3301 = new Array<unknown>(var7);
                for (let var8 = 0; var8 < var7; var8++) {
                    let var9 = var2.method_112();
                    const var10: Record<number, number> = {};
                    this.field_3301[var8] = var10;
                    while (var9-- > 0) {
                        const var11 = var2.g4s();
                        const var12 = var2.g4s();
                        var10[var11] = var12;
                    }
                }
            }
            var2.setPos(0);
            this.field_3178 = var2.method_111();
            this.field_3294 = new Array<ClientScriptOpCode>(var6);
            let var13 = 0;
            while (var2.getPos() < var5) {
                const var14 = var2.method_112();
                if (var14 < 0 || var14 > ClientScriptOpCode.field_2642) {
                    throw new Error('1009 ' + var14 + '1009 ' + this.field_3178);
                }
                let var15 = ClientScriptOpCode.field_2580[var14];
                if (var15 === ClientScriptOpCode._push_var || var15 === ClientScriptOpCode._pop_var) {
                    const var16 = VarDomainType.getByID(var2.g1());
                    if (var16 === null) {
                        throw new Error('1010 ');
                    }
                    const var17: unknown = var2.method_112();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var18 = var3.method_2061(var16, var17);
                    if (var18 === null) {
                        var1 = false;
                    }
                    this.objectOperands[var13] = var18 as Int64Parts;
                    if (this.intOperands === null) {
                        this.intOperands = new Int32Array(var6);
                    }
                    this.intOperands[var13] = var2.g1();
                } else if (var15 === ClientScriptOpCode._push_constant_string) {
                    const var19 = BaseVarType.getByID(var2.g1());
                    if (var19 === null) {
                        throw new Error('1011 ');
                    }
                    if (var19 === BaseVarType.field_1915) {
                        if (this.intOperands === null) {
                            this.intOperands = new Int32Array(var6);
                        }
                        var15 = ClientScriptOpCode._push_constant_int;
                        this.intOperands[var13] = var2.g4s();
                    } else if (var19 === BaseVarType.field_1916) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        var15 = ClientScriptOpCode._push_long_constant;
                        this.objectOperands[var13] = var2.method_114();
                    } else if (var19 === BaseVarType.field_1917) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        this.objectOperands[var13] = var2.method_111() as Int64Parts;
                    } else if (var19 === BaseVarType.field_1918) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        throw new Error('1012 ');
                    }
                } else if (var15 === ClientScriptOpCode._push_varbit || var15 === ClientScriptOpCode._pop_varbit) {
                    const var20: unknown = var2.method_112();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var21 = var3.method_2021(var20);
                    if (var21 === null) {
                        var1 = false;
                    }
                    this.objectOperands[var13] = var21 as Int64Parts;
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

                if (var15.method_2164 !== undefined) {
                    (var15.method_2164 as ((arg0: number, arg1: Int32Array<ArrayBufferLike> | null) => void) & typeof var15.method_2164)(
                        var13,
                        this.intOperands
                    );
                }
                this.field_3294[var13] = var15;
                var13++;
            }
        } else {
            throw new Error('1013 ');
        }
        return var1;
    }

    // 854 obf: bootstrap.bix.a._wr
    method_2719(): unknown {
        return this.scriptID;
    }

    // 854 obf: bootstrap.bix.a._wt
    method_2501(): unknown {
        return this.field_3178;
    }

    // 854 obf: bootstrap.bix.a._wv
    method_2720(): ClientScriptOpCode[] | null {
        return this.field_3294;
    }

    // 854 obf: bootstrap.bix.a._ww
    method_2721(): Int32Array | null {
        return this.intOperands;
    }

    // 854 obf: bootstrap.bix.a._xb
    method_2722(): Int64Parts[] | null {
        return this.objectOperands;
    }

    // 854 obf: bootstrap.bix.a._xe
    method_2723(): number {
        return this.field_3295;
    }

    // 854 obf: bootstrap.bix.a._xg
    method_2724(): number {
        return this.field_3296;
    }

    // 854 obf: bootstrap.bix.a._xi
    method_2725(): number {
        return this.field_3297;
    }

    // 854 obf: bootstrap.bix.a._xk
    method_2726(): number {
        return this.field_3298;
    }

    // 854 obf: bootstrap.bix.a._xm
    method_2727(): number {
        return this.field_3299;
    }

    // 854 obf: bootstrap.bix.a._xn
    method_2728(): number {
        return this.field_3300;
    }

    // 854 obf: bootstrap.bix.a._xr
    method_2729(): unknown[] | null {
        return this.field_3301;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bix
export const ClientScript = (arg0: {
    // 854 obf: bootstrap.scriptID
    scriptID: number;
    // 854 obf: bootstrap.data
    data: Packet;
    // 854 obf: bootstrap._iv
    field_1662: typeof ConfigProvider;
}) => {
    const var1 = new ClientScriptAInstanceImpl(arg0);
    if (var1.field_3302) {
        return var1;
    } else {
        return null;
    }
};
