import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { BaseVarType } from '../config/vartype/BaseVarType';
import { VarDomainType } from '../config/vartype/constants/VarDomainType';
import { ClientScriptOpCode } from './ClientScriptOpCode';

// 783 obf: bootstrap.yx.a
type ClientScriptAInstance = ClientScriptAInstanceImpl;
// 783 obf: bootstrap.yx.a
class ClientScriptAInstanceImpl {
    // 783 obf: bootstrap.yx.a.scriptID
    scriptID: unknown;
    // 783 obf: bootstrap.yx.a._vs
    field_3009: unknown;
    // 783 obf: bootstrap.yx.a._ts
    field_3010: ClientScriptOpCode[] | null;
    // 783 obf: bootstrap.yx.a._tu
    intOperands: Int32Array | null;
    // 783 obf: bootstrap.yx.a._tw
    objectOperands: Int64Parts[] | null;
    // 783 obf: bootstrap.yx.a._vt
    private field_3011: number;
    // 783 obf: bootstrap.yx.a._vv
    private field_3012: number;
    // 783 obf: bootstrap.yx.a._vw
    private field_3013: number;
    // 783 obf: bootstrap.yx.a._vx
    private field_3014: number;
    // 783 obf: bootstrap.yx.a._vz
    private field_3015: number;
    // 783 obf: bootstrap.yx.a._wb
    private field_3016: number;
    // 783 obf: bootstrap.yx.a._wd
    private field_3017: unknown[] | null;
    // 783 obf: bootstrap.yx.a._wf
    readonly field_3018: boolean;

    // 783 obf: bootstrap.yx.a.<init>
    constructor(arg0: {
        // 783 obf: bootstrap.scriptID
        scriptID: number;
        // 783 obf: bootstrap.data
        data: Packet;
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;
    }) {
        this.field_3009 = null;
        this.field_3010 = null;
        this.intOperands = null;
        this.objectOperands = null;
        this.field_3011 = 0;
        this.field_3012 = 0;
        this.field_3013 = 0;
        this.field_3014 = 0;
        this.field_3015 = 0;
        this.field_3016 = 0;
        this.field_3017 = null;
        this.field_3018 = this.load(arg0);
    }

    // 783 obf: bootstrap.yx.a.load
    load(arg0: {
        // 783 obf: bootstrap.scriptID
        scriptID: number;
        // 783 obf: bootstrap.data
        data: {
            setPos: (arg0: number) => void;
            getSize: () => number;
            method_171: () => number;
            g4: () => number;
            g1: () => number;
            g4s: () => number;
            method_190: () => unknown;
            getPos: () => number;
            method_472: () => Int64Parts;
        };
        // 783 obf: bootstrap._ie
        field_2052: { method_1884: (arg0: unknown, arg1: unknown) => unknown; method_1839: (arg0: unknown) => unknown };
    }): boolean {
        let var1 = true;
        if (arg0.scriptID !== undefined && arg0.data !== undefined && arg0.field_2052 !== undefined) {
            this.scriptID = arg0.scriptID;
            const var2 = arg0.data;
            const var3 = arg0.field_2052;
            var2.setPos(var2.getSize() - 2);
            const var4 = var2.method_171();
            const var5 = var2.getSize() - 2 - var4 - 16;
            var2.setPos(var5);
            const var6 = var2.g4();
            this.field_3011 = var2.method_171();
            this.field_3012 = var2.method_171();
            this.field_3013 = var2.method_171();
            this.field_3014 = var2.method_171();
            this.field_3015 = var2.method_171();
            this.field_3016 = var2.method_171();
            const var7 = var2.g1();
            if (var7 > 0) {
                this.field_3017 = new Array<unknown>(var7);
                for (let var8 = 0; var8 < var7; var8++) {
                    let var9 = var2.method_171();
                    const var10: Record<number, number> = {};
                    this.field_3017[var8] = var10;
                    while (var9-- > 0) {
                        const var11 = var2.g4s();
                        const var12 = var2.g4s();
                        var10[var11] = var12;
                    }
                }
            }
            var2.setPos(0);
            this.field_3009 = var2.method_190();
            this.field_3010 = new Array<ClientScriptOpCode>(var6);
            let var13 = 0;
            while (var2.getPos() < var5) {
                const var14 = var2.method_171();
                if (var14 < 0 || var14 > ClientScriptOpCode.field_819) {
                    throw new Error('919 ' + var14 + '919 ' + this.field_3009);
                }
                let var15 = ClientScriptOpCode.field_820[var14];
                if (var15 === ClientScriptOpCode._push_var || var15 === ClientScriptOpCode._pop_var) {
                    const var16 = VarDomainType.getByID(var2.g1());
                    if (var16 === null) {
                        throw new Error('920 ');
                    }
                    const var17: unknown = var2.method_171();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var18 = var3.method_1884(var16, var17);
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
                        throw new Error('921 ');
                    }
                    if (var19 === BaseVarType.field_1786) {
                        if (this.intOperands === null) {
                            this.intOperands = new Int32Array(var6);
                        }
                        var15 = ClientScriptOpCode._push_constant_int;
                        this.intOperands[var13] = var2.g4s();
                    } else if (var19 === BaseVarType.field_1787) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        var15 = ClientScriptOpCode._push_long_constant;
                        this.objectOperands[var13] = var2.method_472();
                    } else if (var19 === BaseVarType.field_1788) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        this.objectOperands[var13] = var2.method_190() as Int64Parts;
                    } else if (var19 === BaseVarType.field_1789) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        throw new Error('922 ');
                    }
                } else if (var15 === ClientScriptOpCode._push_varbit || var15 === ClientScriptOpCode._pop_varbit) {
                    const var20: unknown = var2.method_171();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var21 = var3.method_1839(var20);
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

                if (var15.method_644 !== undefined) {
                    (var15.method_644 as ((arg0: number, arg1: Int32Array<ArrayBufferLike> | null) => void) & typeof var15.method_644)(
                        var13,
                        this.intOperands
                    );
                }
                this.field_3010[var13] = var15;
                var13++;
            }
        } else {
            throw new Error('923 ');
        }
        return var1;
    }

    // 783 obf: bootstrap.yx.a._wj
    method_2507(): unknown {
        return this.scriptID;
    }

    // 783 obf: bootstrap.yx.a._wk
    method_2508(): unknown {
        return this.field_3009;
    }

    // 783 obf: bootstrap.yx.a._wl
    method_2509(): ClientScriptOpCode[] | null {
        return this.field_3010;
    }

    // 783 obf: bootstrap.yx.a._wn
    method_2510(): Int32Array | null {
        return this.intOperands;
    }

    // 783 obf: bootstrap.yx.a._wo
    method_2511(): Int64Parts[] | null {
        return this.objectOperands;
    }

    // 783 obf: bootstrap.yx.a._wq
    method_2512(): number {
        return this.field_3011;
    }

    // 783 obf: bootstrap.yx.a._wr
    method_2513(): number {
        return this.field_3012;
    }

    // 783 obf: bootstrap.yx.a._wt
    method_2514(): number {
        return this.field_3013;
    }

    // 783 obf: bootstrap.yx.a._wv
    method_2515(): number {
        return this.field_3014;
    }

    // 783 obf: bootstrap.yx.a._xe
    method_2516(): number {
        return this.field_3015;
    }

    // 783 obf: bootstrap.yx.a._xf
    method_2517(): number {
        return this.field_3016;
    }

    // 783 obf: bootstrap.yx.a._xh
    method_2518(): unknown[] | null {
        return this.field_3017;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.yx
export const ClientScript = (arg0: {
    // 783 obf: bootstrap.scriptID
    scriptID: number;
    // 783 obf: bootstrap.data
    data: Packet;
    // 783 obf: bootstrap._ie
    field_2052: typeof ConfigProvider;
}) => {
    const var1 = new ClientScriptAInstanceImpl(arg0);
    if (var1.field_3018) {
        return var1;
    } else {
        return null;
    }
};
