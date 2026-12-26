import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { BaseVarType } from '../config/vartype/BaseVarType';
import { VarDomainType } from '../config/vartype/constants/VarDomainType';
import { ClientScriptOpCode } from './ClientScriptOpCode';

// 855 obf: bootstrap.rr.a
type ClientScriptAInstance = ClientScriptAInstanceImpl;
// 855 obf: bootstrap.rr.a
class ClientScriptAInstanceImpl {
    // 855 obf: bootstrap.rr.a.scriptID
    scriptID: unknown;
    // 855 obf: bootstrap.rr.a._vu
    field_2978: unknown;
    // 855 obf: bootstrap.rr.a._ub
    field_2979: ClientScriptOpCode[] | null;
    // 855 obf: bootstrap.rr.a._ud
    intOperands: Int32Array | null;
    // 855 obf: bootstrap.rr.a._ue
    objectOperands: Int64Parts[] | null;
    // 855 obf: bootstrap.rr.a._vw
    private field_2980: number;
    // 855 obf: bootstrap.rr.a._vx
    private field_2981: number;
    // 855 obf: bootstrap.rr.a._vz
    private field_2982: number;
    // 855 obf: bootstrap.rr.a._wa
    private field_2983: number;
    // 855 obf: bootstrap.rr.a._we
    private field_2984: number;
    // 855 obf: bootstrap.rr.a._wf
    private field_2985: number;
    // 855 obf: bootstrap.rr.a._wh
    private field_2986: unknown[] | null;
    // 855 obf: bootstrap.rr.a._wj
    readonly field_2987: boolean;

    // 855 obf: bootstrap.rr.a.<init>
    constructor(arg0: {
        // 855 obf: bootstrap.scriptID
        scriptID: number;
        // 855 obf: bootstrap.data
        data: Packet;
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;
    }) {
        this.field_2978 = null;
        this.field_2979 = null;
        this.intOperands = null;
        this.objectOperands = null;
        this.field_2980 = 0;
        this.field_2981 = 0;
        this.field_2982 = 0;
        this.field_2983 = 0;
        this.field_2984 = 0;
        this.field_2985 = 0;
        this.field_2986 = null;
        this.field_2987 = this.load(arg0);
    }

    // 855 obf: bootstrap.rr.a.load
    load(arg0: {
        // 855 obf: bootstrap.scriptID
        scriptID: number;
        // 855 obf: bootstrap.data
        data: {
            setPos: (arg0: number) => void;
            getSize: () => number;
            method_142: () => number;
            g4: () => number;
            g1: () => number;
            g4s: () => number;
            method_661: () => unknown;
            getPos: () => number;
            method_651: () => Int64Parts;
        };
        // 855 obf: bootstrap._il
        field_1634: { method_1999: (arg0: unknown, arg1: unknown) => unknown; method_1978: (arg0: unknown) => unknown };
    }): boolean {
        let var1 = true;
        if (arg0.scriptID !== undefined && arg0.data !== undefined && arg0.field_1634 !== undefined) {
            this.scriptID = arg0.scriptID;
            const var2 = arg0.data;
            const var3 = arg0.field_1634;
            var2.setPos(var2.getSize() - 2);
            const var4 = var2.method_142();
            const var5 = var2.getSize() - 2 - var4 - 16;
            var2.setPos(var5);
            const var6 = var2.g4();
            this.field_2980 = var2.method_142();
            this.field_2981 = var2.method_142();
            this.field_2982 = var2.method_142();
            this.field_2983 = var2.method_142();
            this.field_2984 = var2.method_142();
            this.field_2985 = var2.method_142();
            const var7 = var2.g1();
            if (var7 > 0) {
                this.field_2986 = new Array<unknown>(var7);
                for (let var8 = 0; var8 < var7; var8++) {
                    let var9 = var2.method_142();
                    const var10: Record<number, number> = {};
                    this.field_2986[var8] = var10;
                    while (var9-- > 0) {
                        const var11 = var2.g4s();
                        const var12 = var2.g4s();
                        var10[var11] = var12;
                    }
                }
            }
            var2.setPos(0);
            this.field_2978 = var2.method_661();
            this.field_2979 = new Array<ClientScriptOpCode>(var6);
            let var13 = 0;
            while (var2.getPos() < var5) {
                const var14 = var2.method_142();
                if (var14 < 0 || var14 > ClientScriptOpCode.field_2757) {
                    throw new Error('800 ' + var14 + '800 ' + this.field_2978);
                }
                let var15 = ClientScriptOpCode.field_1556[var14];
                if (var15 === ClientScriptOpCode._push_var || var15 === ClientScriptOpCode._pop_var) {
                    const var16 = VarDomainType.getByID(var2.g1());
                    if (var16 === null) {
                        throw new Error('801 ');
                    }
                    const var17: unknown = var2.method_142();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var18 = var3.method_1999(var16, var17);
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
                        throw new Error('802 ');
                    }
                    if (var19 === BaseVarType.field_2143) {
                        if (this.intOperands === null) {
                            this.intOperands = new Int32Array(var6);
                        }
                        var15 = ClientScriptOpCode._push_constant_int;
                        this.intOperands[var13] = var2.g4s();
                    } else if (var19 === BaseVarType.field_2144) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        var15 = ClientScriptOpCode._push_long_constant;
                        this.objectOperands[var13] = var2.method_651();
                    } else if (var19 === BaseVarType.field_2145) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        this.objectOperands[var13] = var2.method_661() as Int64Parts;
                    } else if (var19 === BaseVarType.field_2146) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        throw new Error('803 ');
                    }
                } else if (var15 === ClientScriptOpCode._push_varbit || var15 === ClientScriptOpCode._pop_varbit) {
                    const var20: unknown = var2.method_142();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var21 = var3.method_1978(var20);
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

                if (var15.method_2378 !== undefined) {
                    (var15.method_2378 as ((arg0: number, arg1: Int32Array<ArrayBufferLike> | null) => void) & typeof var15.method_2378)(
                        var13,
                        this.intOperands
                    );
                }
                this.field_2979[var13] = var15;
                var13++;
            }
        } else {
            throw new Error('804 ');
        }
        return var1;
    }

    // 855 obf: bootstrap.rr.a._wo
    method_2759(): unknown {
        return this.scriptID;
    }

    // 855 obf: bootstrap.rr.a._wq
    method_2760(): unknown {
        return this.field_2978;
    }

    // 855 obf: bootstrap.rr.a._wr
    method_2761(): ClientScriptOpCode[] | null {
        return this.field_2979;
    }

    // 855 obf: bootstrap.rr.a._wt
    method_2762(): Int32Array | null {
        return this.intOperands;
    }

    // 855 obf: bootstrap.rr.a._wu
    method_2763(): Int64Parts[] | null {
        return this.objectOperands;
    }

    // 855 obf: bootstrap.rr.a._wv
    method_2764(): number {
        return this.field_2980;
    }

    // 855 obf: bootstrap.rr.a._xb
    method_2765(): number {
        return this.field_2981;
    }

    // 855 obf: bootstrap.rr.a._xe
    method_2766(): number {
        return this.field_2982;
    }

    // 855 obf: bootstrap.rr.a._xf
    method_2767(): number {
        return this.field_2983;
    }

    // 855 obf: bootstrap.rr.a._xh
    method_2768(): number {
        return this.field_2984;
    }

    // 855 obf: bootstrap.rr.a._xj
    method_2769(): number {
        return this.field_2985;
    }

    // 855 obf: bootstrap.rr.a._xl
    method_2770(): unknown[] | null {
        return this.field_2986;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.rr
export const ClientScript = (arg0: {
    // 855 obf: bootstrap.scriptID
    scriptID: number;
    // 855 obf: bootstrap.data
    data: Packet;
    // 855 obf: bootstrap._il
    field_1634: typeof ConfigProvider;
}) => {
    const var1 = new ClientScriptAInstanceImpl(arg0);
    if (var1.field_2987) {
        return var1;
    } else {
        return null;
    }
};
