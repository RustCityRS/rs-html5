import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import type { Packet } from '../../../bytepacking/Packet';
import type { Int64Parts } from '../../../bytepacking/Packet';
import { BaseVarType } from '../config/vartype/BaseVarType';
import { VarDomainType } from '../config/vartype/constants/VarDomainType';
import { ClientScriptOpCode } from './ClientScriptOpCode';

// 789 obf: bootstrap.fo.a
type ClientScriptAInstance = ClientScriptAInstanceImpl;
// 789 obf: bootstrap.fo.a
class ClientScriptAInstanceImpl {
    // 789 obf: bootstrap.fo.a.scriptID
    scriptID: unknown;
    // 789 obf: bootstrap.fo.a._vk
    field_1843: unknown;
    // 789 obf: bootstrap.fo.a._ti
    field_3869: ClientScriptOpCode[] | null;
    // 789 obf: bootstrap.fo.a._tj
    intOperands: Int32Array | null;
    // 789 obf: bootstrap.fo.a._tn
    objectOperands: Int64Parts[] | null;
    // 789 obf: bootstrap.fo.a._vm
    private field_3870: number;
    // 789 obf: bootstrap.fo.a._vo
    private field_3871: number;
    // 789 obf: bootstrap.fo.a._vp
    private field_3872: number;
    // 789 obf: bootstrap.fo.a._vr
    private field_3873: number;
    // 789 obf: bootstrap.fo.a._vs
    private field_3874: number;
    // 789 obf: bootstrap.fo.a._vt
    private field_3875: number;
    // 789 obf: bootstrap.fo.a._vv
    private field_3876: unknown[] | null;
    // 789 obf: bootstrap.fo.a._vx
    readonly field_3877: boolean;

    // 789 obf: bootstrap.fo.a.<init>
    constructor(arg0: {
        // 789 obf: bootstrap.scriptID
        scriptID: number;
        // 789 obf: bootstrap.data
        data: Packet;
        // 789 obf: bootstrap._ih
        field_1523: typeof ConfigProvider;
    }) {
        this.field_1843 = null;
        this.field_3869 = null;
        this.intOperands = null;
        this.objectOperands = null;
        this.field_3870 = 0;
        this.field_3871 = 0;
        this.field_3872 = 0;
        this.field_3873 = 0;
        this.field_3874 = 0;
        this.field_3875 = 0;
        this.field_3876 = null;
        this.field_3877 = this.load(arg0);
    }

    // 789 obf: bootstrap.fo.a.load
    load(arg0: {
        // 789 obf: bootstrap.scriptID
        scriptID: number;
        // 789 obf: bootstrap.data
        data: {
            setPos: (arg0: number) => void;
            getSize: () => number;
            method_46: () => number;
            g4: () => number;
            g1: () => number;
            g4s: () => number;
            method_305: () => unknown;
            getPos: () => number;
            method_295: () => Int64Parts;
        };
        // 789 obf: bootstrap._ih
        field_1523: { method_1829: (arg0: unknown, arg1: unknown) => unknown; method_1891: (arg0: unknown) => unknown };
    }): boolean {
        let var1 = true;
        if (arg0.scriptID !== undefined && arg0.data !== undefined && arg0.field_1523 !== undefined) {
            this.scriptID = arg0.scriptID;
            const var2 = arg0.data;
            const var3 = arg0.field_1523;
            var2.setPos(var2.getSize() - 2);
            const var4 = var2.method_46();
            const var5 = var2.getSize() - 2 - var4 - 16;
            var2.setPos(var5);
            const var6 = var2.g4();
            this.field_3870 = var2.method_46();
            this.field_3871 = var2.method_46();
            this.field_3872 = var2.method_46();
            this.field_3873 = var2.method_46();
            this.field_3874 = var2.method_46();
            this.field_3875 = var2.method_46();
            const var7 = var2.g1();
            if (var7 > 0) {
                this.field_3876 = new Array<unknown>(var7);
                for (let var8 = 0; var8 < var7; var8++) {
                    let var9 = var2.method_46();
                    const var10: Record<number, number> = {};
                    this.field_3876[var8] = var10;
                    while (var9-- > 0) {
                        const var11 = var2.g4s();
                        const var12 = var2.g4s();
                        var10[var11] = var12;
                    }
                }
            }
            var2.setPos(0);
            this.field_1843 = var2.method_305();
            this.field_3869 = new Array<ClientScriptOpCode>(var6);
            let var13 = 0;
            while (var2.getPos() < var5) {
                const var14 = var2.method_46();
                if (var14 < 0 || var14 > ClientScriptOpCode.field_2150) {
                    throw new Error('457 ' + var14 + '457 ' + this.field_1843);
                }
                let var15 = ClientScriptOpCode.field_2151[var14];
                if (var15 === ClientScriptOpCode._push_var || var15 === ClientScriptOpCode._pop_var) {
                    const var16 = VarDomainType.getByID(var2.g1());
                    if (var16 === null) {
                        throw new Error('458 ');
                    }
                    const var17: unknown = var2.method_46();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var18 = var3.method_1829(var16, var17);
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
                        throw new Error('459 ');
                    }
                    if (var19 === BaseVarType.field_1593) {
                        if (this.intOperands === null) {
                            this.intOperands = new Int32Array(var6);
                        }
                        var15 = ClientScriptOpCode._push_constant_int;
                        this.intOperands[var13] = var2.g4s();
                    } else if (var19 === BaseVarType.field_1594) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        var15 = ClientScriptOpCode._push_long_constant;
                        this.objectOperands[var13] = var2.method_295();
                    } else if (var19 === BaseVarType.field_1595) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        this.objectOperands[var13] = var2.method_305() as Int64Parts;
                    } else if (var19 === BaseVarType.field_1596) {
                        if (this.objectOperands === null) {
                            this.objectOperands = new Array<Int64Parts>(var6);
                        }
                        throw new Error('460 ');
                    }
                } else if (var15 === ClientScriptOpCode._push_varbit || var15 === ClientScriptOpCode._pop_varbit) {
                    const var20: unknown = var2.method_46();
                    if (this.objectOperands === null) {
                        this.objectOperands = new Array<Int64Parts>(var6);
                    }
                    const var21 = var3.method_1891(var20);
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

                if (var15.method_1944 !== undefined) {
                    (var15.method_1944 as ((arg0: number, arg1: Int32Array<ArrayBufferLike> | null) => void) & typeof var15.method_1944)(
                        var13,
                        this.intOperands
                    );
                }
                this.field_3869[var13] = var15;
                var13++;
            }
        } else {
            throw new Error('461 ');
        }
        return var1;
    }

    // 789 obf: bootstrap.fo.a._we
    method_3613(): unknown {
        return this.scriptID;
    }

    // 789 obf: bootstrap.fo.a._wg
    method_1853(): unknown {
        return this.field_1843;
    }

    // 789 obf: bootstrap.fo.a._wh
    method_3614(): ClientScriptOpCode[] | null {
        return this.field_3869;
    }

    // 789 obf: bootstrap.fo.a._wj
    method_3615(): Int32Array | null {
        return this.intOperands;
    }

    // 789 obf: bootstrap.fo.a._wl
    method_3616(): Int64Parts[] | null {
        return this.objectOperands;
    }

    // 789 obf: bootstrap.fo.a._wn
    method_3617(): number {
        return this.field_3870;
    }

    // 789 obf: bootstrap.fo.a._wo
    method_3618(): number {
        return this.field_3871;
    }

    // 789 obf: bootstrap.fo.a._wq
    method_3619(): number {
        return this.field_3872;
    }

    // 789 obf: bootstrap.fo.a._wr
    method_3620(): number {
        return this.field_3873;
    }

    // 789 obf: bootstrap.fo.a._wt
    method_3621(): number {
        return this.field_3874;
    }

    // 789 obf: bootstrap.fo.a._wv
    method_3622(): number {
        return this.field_3875;
    }

    // 789 obf: bootstrap.fo.a._ww
    method_3623(): unknown[] | null {
        return this.field_3876;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.fo
export const ClientScript = (arg0: {
    // 789 obf: bootstrap.scriptID
    scriptID: number;
    // 789 obf: bootstrap.data
    data: Packet;
    // 789 obf: bootstrap._ih
    field_1523: typeof ConfigProvider;
}) => {
    const var1 = new ClientScriptAInstanceImpl(arg0);
    if (var1.field_3877) {
        return var1;
    } else {
        return null;
    }
};
