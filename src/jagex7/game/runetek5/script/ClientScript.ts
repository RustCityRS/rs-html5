import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { BaseVarType } from '../config/vartype/BaseVarType';
import { VarDomainType } from '../config/vartype/constants/VarDomainType';
import { ClientScriptOpCode } from './ClientScriptOpCode';

// 780 obf: bootstrap.ic.a
type ClientScriptAInstance = ClientScriptAInstanceImpl;
// 780 obf: bootstrap.ic.a
class ClientScriptAInstanceImpl {
    // 780 obf: bootstrap.ic.a.scriptID
    scriptID: unknown;
    // 780 obf: bootstrap.ic.a._vu
    field_3173: unknown;
    // 780 obf: bootstrap.ic.a._tp
    field_3467: ClientScriptOpCode[] | null;
    // 780 obf: bootstrap.ic.a._tv
    intOperands: Int32Array | null;
    // 780 obf: bootstrap.ic.a._ub
    objectOperands: Int64Parts[] | null;
    // 780 obf: bootstrap.ic.a._vw
    private field_3468: number;
    // 780 obf: bootstrap.ic.a._vx
    private field_3469: number;
    // 780 obf: bootstrap.ic.a._vy
    private field_3470: number;
    // 780 obf: bootstrap.ic.a._wa
    private field_3471: number;
    // 780 obf: bootstrap.ic.a._wb
    private field_3472: number;
    // 780 obf: bootstrap.ic.a._wd
    private field_3473: number;
    // 780 obf: bootstrap.ic.a._wf
    private field_3474: unknown[] | null;
    // 780 obf: bootstrap.ic.a._wh
    readonly field_3475: boolean;

    // 780 obf: bootstrap.ic.a.<init>
    constructor(arg0: {
        // 780 obf: bootstrap.scriptID
        scriptID: number;
        // 780 obf: bootstrap.data
        data: Packet;
        // 780 obf: bootstrap._ib
        field_1427: typeof ConfigProvider;
    }) {
        this.field_3173 = null;
        this.field_3467 = null;
        this.intOperands = null;
        this.objectOperands = null;
        this.field_3468 = 0;
        this.field_3469 = 0;
        this.field_3470 = 0;
        this.field_3471 = 0;
        this.field_3472 = 0;
        this.field_3473 = 0;
        this.field_3474 = null;
        this.field_3475 = this.load(arg0);
    }

    // 780 obf: bootstrap.ic.a.load
    load(arg0: {
        // 780 obf: bootstrap.scriptID
        scriptID: number;
        // 780 obf: bootstrap.data
        data: {
            setPos: (arg0: number) => void;
            getSize: () => number;
            method_69: () => number;
            g4: () => number;
            g1: () => number;
            g4s: () => number;
            method_315: () => unknown;
            getPos: () => number;
            method_305: () => Int64Parts;
        };
        // 780 obf: bootstrap._ib
        field_1427: { method_1975: (arg0: unknown, arg1: unknown) => unknown; method_1921: (arg0: unknown) => unknown };
    }): boolean {
        let var1 = true;
        if (arg0.scriptID !== undefined && arg0.data !== undefined && arg0.field_1427 !== undefined) {
            this.scriptID = arg0.scriptID;
            const var2 = arg0.data;
            const var3 = arg0.field_1427;
            var2.setPos(var2.getSize() - 2);
            const var4 = var2.method_69();
            const var5 = var2.getSize() - 2 - var4 - 16;
            var2.setPos(var5);
            const var6 = var2.g4();
            this.field_3468 = var2.method_69();
            this.field_3469 = var2.method_69();
            this.field_3470 = var2.method_69();
            this.field_3471 = var2.method_69();
            this.field_3472 = var2.method_69();
            this.field_3473 = var2.method_69();
            const var7 = var2.g1();
            if (var7 > 0) {
                this.field_3474 = new Array<unknown>(var7);
                for (let var8 = 0; var8 < var7; var8++) {
                    let var9 = var2.method_69();
                    const var10: Record<number, number> = {};
                    this.field_3474[var8] = var10;
                    while (var9-- > 0) {
                        const var11 = var2.g4s();
                        const var12 = var2.g4s();
                        var10[var11] = var12;
                    }
                }
            }
            var2.setPos(0);
            this.field_3173 = var2.method_315();
            this.field_3467 = new Array<ClientScriptOpCode>(var6);
            let var13 = 0;
            while (var2.getPos() < var5) {
                const var14 = var2.method_69();
                if (var14 < 0 || var14 > ClientScriptOpCode.field_1997) {
                    throw new Error('643 ' + var14 + '643 ' + this.field_3173);
                }
                let var15 = ClientScriptOpCode.field_1492[var14];
                if (var15 === ClientScriptOpCode._push_var || var15 === ClientScriptOpCode._pop_var) {
                    const var16 = VarDomainType.getByID(var2.g1());
                    if (var16 === null) {
                        throw new Error('644 ');
                    }
                    const var17: unknown = var2.method_69();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var18 = var3.method_1975(var16, var17);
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
                        throw new Error('645 ');
                    }
                    if (var19 === BaseVarType.field_2537) {
                        if (this.intOperands === null) {
                            this.intOperands = new Int32Array(var6);
                        }
                        var15 = ClientScriptOpCode._push_constant_int;
                        this.intOperands[var13] = var2.g4s();
                    } else if (var19 === BaseVarType.field_2538) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        var15 = ClientScriptOpCode._push_long_constant;
                        this.objectOperands[var13] = var2.method_305();
                    } else if (var19 === BaseVarType.field_2539) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        this.objectOperands[var13] = var2.method_315() as Int64Parts;
                    } else if (var19 === BaseVarType.field_2540) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        throw new Error('646 ');
                    }
                } else if (var15 === ClientScriptOpCode._push_varbit || var15 === ClientScriptOpCode._pop_varbit) {
                    const var20: unknown = var2.method_69();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var21 = var3.method_1921(var20);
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

                if (var15.method_1551 !== undefined) {
                    (var15.method_1551 as ((arg0: number, arg1: Int32Array<ArrayBufferLike> | null) => void) & typeof var15.method_1551)(
                        var13,
                        this.intOperands
                    );
                }
                this.field_3467[var13] = var15;
                var13++;
            }
        } else {
            throw new Error('647 ');
        }
        return var1;
    }

    // 780 obf: bootstrap.ic.a._wn
    method_3131(): unknown {
        return this.scriptID;
    }

    // 780 obf: bootstrap.ic.a._wr
    method_2834(): unknown {
        return this.field_3173;
    }

    // 780 obf: bootstrap.ic.a._ws
    method_3132(): ClientScriptOpCode[] | null {
        return this.field_3467;
    }

    // 780 obf: bootstrap.ic.a._wt
    method_3133(): Int32Array | null {
        return this.intOperands;
    }

    // 780 obf: bootstrap.ic.a._wv
    method_3134(): Int64Parts[] | null {
        return this.objectOperands;
    }

    // 780 obf: bootstrap.ic.a._ww
    method_3135(): number {
        return this.field_3468;
    }

    // 780 obf: bootstrap.ic.a._xb
    method_3136(): number {
        return this.field_3469;
    }

    // 780 obf: bootstrap.ic.a._xf
    method_3137(): number {
        return this.field_3470;
    }

    // 780 obf: bootstrap.ic.a._xh
    method_3138(): number {
        return this.field_3471;
    }

    // 780 obf: bootstrap.ic.a._xj
    method_3139(): number {
        return this.field_3472;
    }

    // 780 obf: bootstrap.ic.a._xl
    method_3140(): number {
        return this.field_3473;
    }

    // 780 obf: bootstrap.ic.a._xm
    method_3141(): unknown[] | null {
        return this.field_3474;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.ic
export const ClientScript = (arg0: {
    // 780 obf: bootstrap.scriptID
    scriptID: number;
    // 780 obf: bootstrap.data
    data: Packet;
    // 780 obf: bootstrap._ib
    field_1427: typeof ConfigProvider;
}) => {
    const var1 = new ClientScriptAInstanceImpl(arg0);
    if (var1.field_3475) {
        return var1;
    } else {
        return null;
    }
};
