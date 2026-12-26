import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { BaseVarType } from '../config/vartype/BaseVarType';
import { VarDomainType } from '../config/vartype/constants/VarDomainType';
import { ClientScriptOpCode } from './ClientScriptOpCode';

// 831 obf: bootstrap.yl.a
type ClientScriptAInstance = ClientScriptAInstanceImpl;
// 831 obf: bootstrap.yl.a
class ClientScriptAInstanceImpl {
    // 831 obf: bootstrap.yl.a.scriptID
    scriptID: unknown;
    // 831 obf: bootstrap.yl.a._wk
    field_2727: unknown;
    // 831 obf: bootstrap.yl.a._ul
    field_2728: ClientScriptOpCode[] | null;
    // 831 obf: bootstrap.yl.a._um
    intOperands: Int32Array | null;
    // 831 obf: bootstrap.yl.a._uo
    objectOperands: Int64Parts[] | null;
    // 831 obf: bootstrap.yl.a._wl
    private field_2729: number;
    // 831 obf: bootstrap.yl.a._wn
    private field_2730: number;
    // 831 obf: bootstrap.yl.a._wo
    private field_2731: number;
    // 831 obf: bootstrap.yl.a._wr
    private field_2732: number;
    // 831 obf: bootstrap.yl.a._ws
    private field_2733: number;
    // 831 obf: bootstrap.yl.a._wu
    private field_2734: number;
    // 831 obf: bootstrap.yl.a._wv
    private field_2735: unknown[] | null;
    // 831 obf: bootstrap.yl.a._ww
    readonly field_2736: boolean;

    // 831 obf: bootstrap.yl.a.<init>
    constructor(arg0: {
        // 831 obf: bootstrap.scriptID
        scriptID: number;
        // 831 obf: bootstrap.data
        data: Packet;
        // 831 obf: bootstrap._il
        field_1946: typeof ConfigProvider;
    }) {
        this.field_2727 = null;
        this.field_2728 = null;
        this.intOperands = null;
        this.objectOperands = null;
        this.field_2729 = 0;
        this.field_2730 = 0;
        this.field_2731 = 0;
        this.field_2732 = 0;
        this.field_2733 = 0;
        this.field_2734 = 0;
        this.field_2735 = null;
        this.field_2736 = this.load(arg0);
    }

    // 831 obf: bootstrap.yl.a.load
    load(arg0: {
        // 831 obf: bootstrap.scriptID
        scriptID: number;
        // 831 obf: bootstrap.data
        data: {
            setPos: (arg0: number) => void;
            getSize: () => number;
            method_226: () => number;
            g4: () => number;
            g1: () => number;
            g4s: () => number;
            method_241: () => unknown;
            getPos: () => number;
            method_231: () => Int64Parts;
        };
        // 831 obf: bootstrap._il
        field_1946: { method_1875: (arg0: unknown, arg1: unknown) => unknown; method_1999: (arg0: unknown) => unknown };
    }): boolean {
        let var1 = true;
        if (arg0.scriptID !== undefined && arg0.data !== undefined && arg0.field_1946 !== undefined) {
            this.scriptID = arg0.scriptID;
            const var2 = arg0.data;
            const var3 = arg0.field_1946;
            var2.setPos(var2.getSize() - 2);
            const var4 = var2.method_226();
            const var5 = var2.getSize() - 2 - var4 - 16;
            var2.setPos(var5);
            const var6 = var2.g4();
            this.field_2729 = var2.method_226();
            this.field_2730 = var2.method_226();
            this.field_2731 = var2.method_226();
            this.field_2732 = var2.method_226();
            this.field_2733 = var2.method_226();
            this.field_2734 = var2.method_226();
            const var7 = var2.g1();
            if (var7 > 0) {
                this.field_2735 = new Array<unknown>(var7);
                for (let var8 = 0; var8 < var7; var8++) {
                    let var9 = var2.method_226();
                    const var10: Record<number, number> = {};
                    this.field_2735[var8] = var10;
                    while (var9-- > 0) {
                        const var11 = var2.g4s();
                        const var12 = var2.g4s();
                        var10[var11] = var12;
                    }
                }
            }
            var2.setPos(0);
            this.field_2727 = var2.method_241();
            this.field_2728 = new Array<ClientScriptOpCode>(var6);
            let var13 = 0;
            while (var2.getPos() < var5) {
                const var14 = var2.method_226();
                if (var14 < 0 || var14 > ClientScriptOpCode.field_638) {
                    throw new Error('14 ' + var14 + '14 ' + this.field_2727);
                }
                let var15 = ClientScriptOpCode.field_285[var14];
                if (var15 === ClientScriptOpCode._push_var || var15 === ClientScriptOpCode._pop_var) {
                    const var16 = VarDomainType.getByID(var2.g1());
                    if (var16 === null) {
                        throw new Error('15 ');
                    }
                    const var17: unknown = var2.method_226();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var18 = var3.method_1875(var16, var17);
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
                        throw new Error('16 ');
                    }
                    if (var19 === BaseVarType.field_1992) {
                        if (this.intOperands === null) {
                            this.intOperands = new Int32Array(var6);
                        }
                        var15 = ClientScriptOpCode._push_constant_int;
                        this.intOperands[var13] = var2.g4s();
                    } else if (var19 === BaseVarType.field_1993) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        var15 = ClientScriptOpCode._push_long_constant;
                        this.objectOperands[var13] = var2.method_231();
                    } else if (var19 === BaseVarType.field_1994) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        this.objectOperands[var13] = var2.method_241() as Int64Parts;
                    } else if (var19 === BaseVarType.field_1995) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        throw new Error('17 ');
                    }
                } else if (var15 === ClientScriptOpCode._push_varbit || var15 === ClientScriptOpCode._pop_varbit) {
                    const var20: unknown = var2.method_226();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var21 = var3.method_1999(var20);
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

                if (var15.method_140 !== undefined) {
                    (var15.method_140 as ((arg0: number, arg1: Int32Array<ArrayBufferLike> | null) => void) & typeof var15.method_140)(
                        var13,
                        this.intOperands
                    );
                }
                this.field_2728[var13] = var15;
                var13++;
            }
        } else {
            throw new Error('18 ');
        }
        return var1;
    }

    // 831 obf: bootstrap.yl.a._xh
    method_2160(): unknown {
        return this.scriptID;
    }

    // 831 obf: bootstrap.yl.a._xj
    method_2161(): unknown {
        return this.field_2727;
    }

    // 831 obf: bootstrap.yl.a._xk
    method_2162(): ClientScriptOpCode[] | null {
        return this.field_2728;
    }

    // 831 obf: bootstrap.yl.a._xm
    method_2163(): Int32Array | null {
        return this.intOperands;
    }

    // 831 obf: bootstrap.yl.a._xo
    method_2164(): Int64Parts[] | null {
        return this.objectOperands;
    }

    // 831 obf: bootstrap.yl.a._xq
    method_2165(): number {
        return this.field_2729;
    }

    // 831 obf: bootstrap.yl.a._xr
    method_2166(): number {
        return this.field_2730;
    }

    // 831 obf: bootstrap.yl.a._xs
    method_2167(): number {
        return this.field_2731;
    }

    // 831 obf: bootstrap.yl.a._xu
    method_2168(): number {
        return this.field_2732;
    }

    // 831 obf: bootstrap.yl.a._xw
    method_2169(): number {
        return this.field_2733;
    }

    // 831 obf: bootstrap.yl.a._ye
    method_2170(): number {
        return this.field_2734;
    }

    // 831 obf: bootstrap.yl.a._yg
    method_2171(): unknown[] | null {
        return this.field_2735;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.yl
export const ClientScript = (arg0: {
    // 831 obf: bootstrap.scriptID
    scriptID: number;
    // 831 obf: bootstrap.data
    data: Packet;
    // 831 obf: bootstrap._il
    field_1946: typeof ConfigProvider;
}) => {
    const var1 = new ClientScriptAInstanceImpl(arg0);
    if (var1.field_2736) {
        return var1;
    } else {
        return null;
    }
};
