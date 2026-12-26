import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { BaseVarType } from '../config/vartype/BaseVarType';
import { VarDomainType } from '../config/vartype/constants/VarDomainType';
import { ClientScriptOpCode } from './ClientScriptOpCode';

// 822 obf: bootstrap.yg.a
type ClientScriptAInstance = ClientScriptAInstanceImpl;
// 822 obf: bootstrap.yg.a
class ClientScriptAInstanceImpl {
    // 822 obf: bootstrap.yg.a.scriptID
    scriptID: unknown;
    // 822 obf: bootstrap.yg.a._vr
    field_2804: unknown;
    // 822 obf: bootstrap.yg.a._ts
    field_3724: ClientScriptOpCode[] | null;
    // 822 obf: bootstrap.yg.a._tu
    intOperands: Int32Array | null;
    // 822 obf: bootstrap.yg.a._tv
    objectOperands: Int64Parts[] | null;
    // 822 obf: bootstrap.yg.a._vt
    private field_3725: number;
    // 822 obf: bootstrap.yg.a._vu
    private field_3726: number;
    // 822 obf: bootstrap.yg.a._vv
    private field_3727: number;
    // 822 obf: bootstrap.yg.a._vx
    private field_3728: number;
    // 822 obf: bootstrap.yg.a._vz
    private field_3729: number;
    // 822 obf: bootstrap.yg.a._wa
    private field_3730: number;
    // 822 obf: bootstrap.yg.a._we
    private field_3731: unknown[] | null;
    // 822 obf: bootstrap.yg.a._wg
    readonly field_3732: boolean;

    // 822 obf: bootstrap.yg.a.<init>
    constructor(arg0: {
        // 822 obf: bootstrap.scriptID
        scriptID: number;
        // 822 obf: bootstrap.data
        data: Packet;
        // 822 obf: bootstrap._ir
        field_1488: typeof ConfigProvider;
    }) {
        this.field_2804 = null;
        this.field_3724 = null;
        this.intOperands = null;
        this.objectOperands = null;
        this.field_3725 = 0;
        this.field_3726 = 0;
        this.field_3727 = 0;
        this.field_3728 = 0;
        this.field_3729 = 0;
        this.field_3730 = 0;
        this.field_3731 = null;
        this.field_3732 = this.load(arg0);
    }

    // 822 obf: bootstrap.yg.a.load
    load(arg0: {
        // 822 obf: bootstrap.scriptID
        scriptID: number;
        // 822 obf: bootstrap.data
        data: {
            setPos: (arg0: number) => void;
            getSize: () => number;
            method_116: () => number;
            g4: () => number;
            g1: () => number;
            g4s: () => number;
            method_841: () => unknown;
            getPos: () => number;
            method_832: () => Int64Parts;
        };
        // 822 obf: bootstrap._ir
        field_1488: { method_1858: (arg0: unknown, arg1: unknown) => unknown; method_2417: (arg0: unknown) => unknown };
    }): boolean {
        let var1 = true;
        if (arg0.scriptID !== undefined && arg0.data !== undefined && arg0.field_1488 !== undefined) {
            this.scriptID = arg0.scriptID;
            const var2 = arg0.data;
            const var3 = arg0.field_1488;
            var2.setPos(var2.getSize() - 2);
            const var4 = var2.method_116();
            const var5 = var2.getSize() - 2 - var4 - 16;
            var2.setPos(var5);
            const var6 = var2.g4();
            this.field_3725 = var2.method_116();
            this.field_3726 = var2.method_116();
            this.field_3727 = var2.method_116();
            this.field_3728 = var2.method_116();
            this.field_3729 = var2.method_116();
            this.field_3730 = var2.method_116();
            const var7 = var2.g1();
            if (var7 > 0) {
                this.field_3731 = new Array<unknown>(var7);
                for (let var8 = 0; var8 < var7; var8++) {
                    let var9 = var2.method_116();
                    const var10: Record<number, number> = {};
                    this.field_3731[var8] = var10;
                    while (var9-- > 0) {
                        const var11 = var2.g4s();
                        const var12 = var2.g4s();
                        var10[var11] = var12;
                    }
                }
            }
            var2.setPos(0);
            this.field_2804 = var2.method_841();
            this.field_3724 = new Array<ClientScriptOpCode>(var6);
            let var13 = 0;
            while (var2.getPos() < var5) {
                const var14 = var2.method_116();
                if (var14 < 0 || var14 > ClientScriptOpCode.field_2678) {
                    throw new Error('752 ' + var14 + '752 ' + this.field_2804);
                }
                let var15 = ClientScriptOpCode.field_2023[var14];
                if (var15 === ClientScriptOpCode._push_var || var15 === ClientScriptOpCode._pop_var) {
                    const var16 = VarDomainType.getByID(var2.g1());
                    if (var16 === null) {
                        throw new Error('753 ');
                    }
                    const var17: unknown = var2.method_116();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var18 = var3.method_1858(var16, var17);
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
                        throw new Error('754 ');
                    }
                    if (var19 === BaseVarType.field_1522) {
                        if (this.intOperands === null) {
                            this.intOperands = new Int32Array(var6);
                        }
                        var15 = ClientScriptOpCode._push_constant_int;
                        this.intOperands[var13] = var2.g4s();
                    } else if (var19 === BaseVarType.field_1523) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        var15 = ClientScriptOpCode._push_long_constant;
                        this.objectOperands[var13] = var2.method_832();
                    } else if (var19 === BaseVarType.field_1524) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        this.objectOperands[var13] = var2.method_841() as Int64Parts;
                    } else if (var19 === BaseVarType.field_1525) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        throw new Error('755 ');
                    }
                } else if (var15 === ClientScriptOpCode._push_varbit || var15 === ClientScriptOpCode._pop_varbit) {
                    const var20: unknown = var2.method_116();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var21 = var3.method_2417(var20);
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

                if (var15.method_2182 !== undefined) {
                    (var15.method_2182 as ((arg0: number, arg1: Int32Array<ArrayBufferLike> | null) => void) & typeof var15.method_2182)(
                        var13,
                        this.intOperands
                    );
                }
                this.field_3724[var13] = var15;
                var13++;
            }
        } else {
            throw new Error('756 ');
        }
        return var1;
    }

    // 822 obf: bootstrap.yg.a._wl
    method_3651(): unknown {
        return this.scriptID;
    }

    // 822 obf: bootstrap.yg.a._wn
    method_2297(): unknown {
        return this.field_2804;
    }

    // 822 obf: bootstrap.yg.a._wo
    method_3652(): ClientScriptOpCode[] | null {
        return this.field_3724;
    }

    // 822 obf: bootstrap.yg.a._wq
    method_3653(): Int32Array | null {
        return this.intOperands;
    }

    // 822 obf: bootstrap.yg.a._ws
    method_3654(): Int64Parts[] | null {
        return this.objectOperands;
    }

    // 822 obf: bootstrap.yg.a._wu
    method_3655(): number {
        return this.field_3725;
    }

    // 822 obf: bootstrap.yg.a._ww
    method_3656(): number {
        return this.field_3726;
    }

    // 822 obf: bootstrap.yg.a._xe
    method_3657(): number {
        return this.field_3727;
    }

    // 822 obf: bootstrap.yg.a._xf
    method_3658(): number {
        return this.field_3728;
    }

    // 822 obf: bootstrap.yg.a._xh
    method_3659(): number {
        return this.field_3729;
    }

    // 822 obf: bootstrap.yg.a._xi
    method_3660(): number {
        return this.field_3730;
    }

    // 822 obf: bootstrap.yg.a._xj
    method_3661(): unknown[] | null {
        return this.field_3731;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.yg
export const ClientScript = (arg0: {
    // 822 obf: bootstrap.scriptID
    scriptID: number;
    // 822 obf: bootstrap.data
    data: Packet;
    // 822 obf: bootstrap._ir
    field_1488: typeof ConfigProvider;
}) => {
    const var1 = new ClientScriptAInstanceImpl(arg0);
    if (var1.field_3732) {
        return var1;
    } else {
        return null;
    }
};
