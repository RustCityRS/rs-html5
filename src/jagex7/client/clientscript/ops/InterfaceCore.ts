import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { ComponentPool } from '../../interface/ComponentPool';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ActiveComponent } from '../../../game/runetek5/script/activepointers/ActiveComponent';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.rv.e
let method_4953: (arg0: unknown) => void;

// 855 obf: bootstrap.rv.v
let field_6355: unknown;
// 855 obf: bootstrap.rv.d
let field_6356: {
    // 855 obf: bootstrap._liv
    getStaticComponent: (arg0: unknown) => unknown;

    // 855 obf: bootstrap._lzd
    method_1305: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
};
// 855 obf: bootstrap.rv.g
let field_6357: {
    // 855 obf: bootstrap._osh
    method_3304: () => typeof ComponentPool;
    // 855 obf: bootstrap._ovq
    method_2776: unknown;

    // 855 obf: bootstrap._oti
    method_1251: () => unknown;

    // 855 obf: bootstrap._otk
    method_1252: (arg0: unknown) => void;

    // 855 obf: bootstrap._oxf
    method_1253: () => void;

    // 855 obf: bootstrap._owb
    method_1306: (arg0: unknown, arg1: unknown) => { method_1293: () => number };
};
// 855 obf: bootstrap.rv.b
let field_6358: typeof ComponentPool;

// 855 obf: bootstrap.rv.a
const method_4954 = (
    arg0: {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
        // 855 obf: bootstrap._whe
        field_2758: Int32Array;
        // 855 obf: bootstrap._tu
        field_2759: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap._uj
            dotCommand: unknown;
            // 855 obf: bootstrap._iff
            dotActiveComponent: unknown;
            // 855 obf: bootstrap._ifg
            activeComponent: unknown;
            // 855 obf: bootstrap._whe
            field_2758: Int32Array;
            // 855 obf: bootstrap._tu
            field_2759: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_1247: () => unknown }).method_1247();
    const var3 = (var1 as { method_1260: () => unknown }).method_1260();
    if (arg1(var2, var3, arg0)) {
        return true;
    }
};

// 855 obf: bootstrap.rv.u
const method_4955 = (
    arg0: {
        // 855 obf: bootstrap._whe
        field_2758: Int32Array;
        // 855 obf: bootstrap._tu
        field_2759: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap._whe
            field_2758: Int32Array;
            // 855 obf: bootstrap._tu
            field_2759: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6356.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    } else {
        const var3 = field_6356.method_1305(var1 >> 16, true, field_6357.method_2776);
        if (arg1(var2, var3, arg0)) {
            arg0.field_2759++;
            return true;
        }
    }
};

// 855 obf: bootstrap.rv.t
const method_4956 = (arg0: {
    // 855 obf: bootstrap._whe
    field_2758: unknown[];
    // 855 obf: bootstrap._tu
    field_2759: number;
}) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6356.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_2759++;
        return null;
    } else {
        return var2;
    }
};

// 855 obf: bootstrap.rv.n
const method_4957 = (
    arg0: {
        // 855 obf: bootstrap._lit
        method_2777: () => {
            method_2834: unknown;
            method_2839: (arg0: number, arg1: { method_1247: unknown }) => void;
            getParentLayerID: () => unknown;
            method_2838: (arg0: number, arg1: unknown) => void;
        }[];

        // 855 obf: bootstrap._hjz
        getInterfaceID: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: unknown,
    arg5: {
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
    }
) => {
    if (arg2 === ComponentType.field_1617) {
        throw new Error('1066 ');
    }
    const var1 = arg0.method_2777()[arg1];
    if (var1.method_2834 === undefined) {
        return;
    }
    var1.method_2839(arg3, field_6358);
    const var2 = field_6358.method_1247(field_6356, arg0.getInterfaceID(), var1.getParentLayerID(), var1.getParentLayerID(), arg3, arg2);
    var1.method_2838(arg3, var2);
    let var3: ActiveComponent;
    if (arg4) {
        var3 = arg5.dotActiveComponent as ActiveComponent;
    } else {
        var3 = arg5.activeComponent as ActiveComponent;
    }
    var3.method_2778(arg0);
    var3.method_1261(var2);
};
// 855 obf: bootstrap.rv.m
// 855 obf: bootstrap.rv
export class InterfaceCore {
    private constructor() {}

    // 855 obf: bootstrap.rv._bg
    static method_1(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._liv
            getStaticComponent: (arg0: unknown) => unknown;

            // 855 obf: bootstrap._lzd
            method_1305: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg2: {
            // 855 obf: bootstrap._osh
            method_3304: () => typeof ComponentPool;
            // 855 obf: bootstrap._ovq
            method_2776: unknown;

            // 855 obf: bootstrap._oti
            method_1251: () => unknown;

            // 855 obf: bootstrap._otk
            method_1252: (arg0: unknown) => void;

            // 855 obf: bootstrap._oxf
            method_1253: () => void;

            // 855 obf: bootstrap._owb
            method_1306: (arg0: unknown, arg1: unknown) => { method_1293: () => number };
        }
    ): void {
        field_6355 = arg0;
        field_6356 = arg1;
        field_6357 = arg2;
        field_6358 = field_6357.method_3304();
    }

    // 855 obf: bootstrap.rv._iai
    static readonly method_3665: (
        arg0: {
            // 855 obf: bootstrap._uj
            dotCommand: unknown;
            // 855 obf: bootstrap._iff
            dotActiveComponent: unknown;
            // 855 obf: bootstrap._ifg
            activeComponent: unknown;
            // 855 obf: bootstrap._whe
            field_2758: Int32Array;
            // 855 obf: bootstrap._tu
            field_2759: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 855 obf: bootstrap._uj
                dotCommand: unknown;
                // 855 obf: bootstrap._iff
                dotActiveComponent: unknown;
                // 855 obf: bootstrap._ifg
                activeComponent: unknown;
                // 855 obf: bootstrap._whe
                field_2758: Int32Array;
                // 855 obf: bootstrap._tu
                field_2759: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4954;

    // 855 obf: bootstrap.rv._ifc
    static method_3666(
        arg0: {
            // 855 obf: bootstrap._uj
            dotCommand: unknown;
            // 855 obf: bootstrap._iff
            dotActiveComponent: unknown;
            // 855 obf: bootstrap._ifg
            activeComponent: unknown;
        },
        arg1: (
            arg0: { method_1257: () => HookProperties | undefined; method_2160: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 855 obf: bootstrap._uj
                dotCommand: unknown;
                // 855 obf: bootstrap._iff
                dotActiveComponent: unknown;
                // 855 obf: bootstrap._ifg
                activeComponent: unknown;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
        const var2 = (var1 as { method_1247: () => unknown }).method_1247();
        const var3 = (var1 as { method_1260: () => unknown }).method_1260();
        let var4 = (var2 as { method_1257: () => unknown }).method_1257();
        if (var4 === undefined) {
            var4 = new HookProperties();
            (var2 as { method_2160: (arg0: unknown) => void }).method_2160(var4);
        }
        if ((arg1 as ((arg0_2: typeof var2, arg1_2: unknown, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2, var4, var3, arg0)) {
            return true;
        }
    }

    // 855 obf: bootstrap.rv._iak
    static readonly method_3667: (
        arg0: {
            // 855 obf: bootstrap._whe
            field_2758: Int32Array;
            // 855 obf: bootstrap._tu
            field_2759: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 855 obf: bootstrap._whe
                field_2758: Int32Array;
                // 855 obf: bootstrap._tu
                field_2759: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4955;

    // 855 obf: bootstrap.rv._ife
    static method_3668(
        arg0: {
            // 855 obf: bootstrap._whe
            field_2758: number[];
            // 855 obf: bootstrap._tu
            field_2759: number;
        },
        arg1: (
            arg0: { method_1257: () => HookProperties | undefined; method_2160: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 855 obf: bootstrap._whe
                field_2758: number[];
                // 855 obf: bootstrap._tu
                field_2759: number;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.field_2758[--arg0.field_2759];
        const var2 = field_6356.getStaticComponent(var1);
        if (var2 === null) {
            arg0.field_2759++;
            return true;
        } else {
            const var3 = field_6356.method_1305(var1 >> 16, true, field_6357.method_2776);
            let var4 = (var2 as typeof var2 & { method_1257: () => unknown }).method_1257();
            if (var4 === undefined) {
                var4 = new HookProperties();
                (var2 as typeof var2 & { method_2160: (arg0: unknown) => void }).method_2160(var4);
            }
            if ((arg1 as ((arg0_2: { method_1257: () => unknown; method_2160: (arg0: HookProperties) => void }, arg1_2: typeof var4, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2 as { method_1257: () => unknown; method_2160: (arg0: HookProperties) => void }, var4, var3, arg0)) {
                arg0.field_2759++;
                return true;
            }
        }
    }

    // 855 obf: bootstrap.rv._ial
    static readonly method_3669: (arg0: {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
    }) => {} | null | undefined = method_4956;

    // 855 obf: bootstrap.rv._ifi
    static readonly method_3670: (
        arg0: {
            // 855 obf: bootstrap._lit
            method_2777: () => {
                method_2834: unknown;
                method_2839: (arg0: number, arg1: { method_1247: unknown }) => void;
                getParentLayerID: () => number;
                method_2838: (arg0: number, arg1: unknown) => void;
            }[];

            // 855 obf: bootstrap._hjz
            getInterfaceID: () => number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 855 obf: bootstrap._iff
            dotActiveComponent: unknown;
            // 855 obf: bootstrap._ifg
            activeComponent: unknown;
        }
    ) => void = method_4957;
}

// 855 obf: bootstrap.cbk._qzn._bbz
ClientScriptOpCode._cc_create.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
    }
) => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = field_6356.method_1305(var1 >>> 16, false, field_6357.method_2776);
    if (var4 === null) {
        arg0.field_2759 += 3;
        return true;
    }
    method_4957(
        var4 as {
            // 855 obf: bootstrap._lit
            method_2777: () => {
                method_2834: unknown;
                method_2839: (arg0: number, arg1: { method_1247: unknown }) => void;
                getParentLayerID: () => unknown;
                method_2838: (arg0: number, arg1: unknown) => void;
            }[];

            // 855 obf: bootstrap._hjz
            getInterfaceID: () => unknown;
        },
        var1 & 65535,
        var2,
        var3,
        arg0.dotCommand,
        arg0
    );
};

// 855 obf: bootstrap.cbk._qzo._bbz
ClientScriptOpCode._cc_delete.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    if ((var1 as { method_1247: () => { getStaticID: () => number } }).method_1247().getStaticID() === -1) {
        if (arg0.dotCommand) {
            throw new Error('1067 ');
        } else {
            throw new Error('1068 ');
        }
    }
    const var2 = (var1 as { method_2779: () => unknown }).method_2779();
    (var2 as { method_2839: (arg0: unknown, arg1: unknown) => void }).method_2839(
        (var1 as { method_1247: () => { getStaticID: () => unknown } }).method_1247().getStaticID(),
        field_6358
    );
};

// 855 obf: bootstrap.cbk._qzq._bbz
ClientScriptOpCode._cc_deleteall.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    const var1 = field_6356.getStaticComponent(arg0.field_2758[--arg0.field_2759]);
    if (var1 === null) {
        arg0.field_2759++;
        return true;
    }
    if ((var1 as typeof var1 & { method_2835: unknown }).method_2835 === undefined || (var1 as typeof var1 & { method_2837: unknown }).method_2837 === undefined) {
        return;
    }
    (
        var1 as typeof var1 & {
            method_2840: (arg0: typeof ComponentPool) => void;
        }
    ).method_2840(field_6358);
};

// 855 obf: bootstrap.cbk._shf._bbz
ClientScriptOpCode._if_getnextsubid.execute = (arg0: ClientScriptState) => {
    const var1 = field_6356.getStaticComponent(arg0.field_2758[--arg0.field_2759]);
    if (var1 === null) {
        arg0.field_2759++;
        return true;
    }
    if ((var1 as typeof var1 & { method_2834: unknown }).method_2834 === undefined) {
        arg0.field_2758[arg0.field_2759++] = 0;
        return;
    }
    const var2 = (var1 as typeof var1 & { method_2834: () => unknown }).method_2834();
    if (var2 === null) {
        arg0.field_2758[arg0.field_2759++] = 0;
        return;
    }
    let var3 = (var2 as typeof var2 & { length: number }).length;
    for (let var4 = 0; var4 < (var2 as typeof var2 & { length: number }).length; var4++) {
        if ((var2 as typeof var2 & unknown[])[var4] === undefined) {
            var3 = var4;
            break;
        }
    }
    arg0.field_2758[arg0.field_2759++] = var3;
};

// 855 obf: bootstrap.cbk._sfb._bbz
ClientScriptOpCode._cc_getid.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_2758[arg0.field_2759++] = (var1 as { method_1247: () => { getStaticID: () => number } }).method_1247().getStaticID();
};

// 855 obf: bootstrap.cbk._sdg._bbz
ClientScriptOpCode._cc_find.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
    }
): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    let var3: {
        // 855 obf: bootstrap._pai
        method_2780: (
            arg0: {
                // 855 obf: bootstrap._liv
                getStaticComponent: (arg0: unknown) => unknown;

                // 855 obf: bootstrap._lzd
                method_1305: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
            },
            arg1: number,
            arg2: number
        ) => unknown;
    };
    if (arg0.dotCommand) {
        var3 = arg0.dotActiveComponent as {
            // 855 obf: bootstrap._pai
            method_2780: (
                arg0: {
                    // 855 obf: bootstrap._liv
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 855 obf: bootstrap._lzd
                    method_1305: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    } else {
        var3 = arg0.activeComponent as {
            // 855 obf: bootstrap._pai
            method_2780: (
                arg0: {
                    // 855 obf: bootstrap._liv
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 855 obf: bootstrap._lzd
                    method_1305: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    }
    if (var2 === -1) {
        arg0.field_2758[arg0.field_2759++] = 0;
    } else {
        const var4 = var3.method_2780(field_6356, var1, var2);
        if (var4 === null) {
        }
        arg0.field_2758[arg0.field_2759++] = var4 ? 1 : 0;
    }
};

// 855 obf: bootstrap.cbk._sdh._bbz
ClientScriptOpCode._if_find.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
    }
) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    let var2: ActiveComponent;
    if (arg0.dotCommand) {
        var2 = arg0.dotActiveComponent as ActiveComponent;
    } else {
        var2 = arg0.activeComponent as ActiveComponent;
    }
    const var3 = var2.method_2782(field_6356, var1);
    if (var3 === null) {
        arg0.field_2759++;
        return true;
    } else {
        arg0.field_2758[arg0.field_2759++] = var3 ? 1 : 0;
    }
};

// 855 obf: bootstrap.rv.h
const method_4958 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4960 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4961) => void) & typeof method_4960)(
        arg0,
        arg1,
        method_4961
    );
};

// 855 obf: bootstrap.rv.q
const method_4959 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4960 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4962) => void) & typeof method_4960)(
        arg0,
        arg1,
        method_4962
    );
};

// 855 obf: bootstrap.rv.k
const method_4960 = (
    arg0: Component,
    arg1: {
        // 855 obf: bootstrap._liv
        getStaticComponent: (arg0: number) => {
            method_2834: () => unknown;
            method_2836: () => unknown;
            method_2837: unknown;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2831: () => unknown;
            method_2833: unknown;
        };

        // 855 obf: bootstrap._liy
        getTopLevelComponents: () => unknown;

        // 855 obf: bootstrap._lix
        method_3262: () => unknown;
        // 855 obf: bootstrap._lja
        method_3263: unknown;
    },
    arg2: (
        arg0: Component,
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4:
            | {
                  method_2834: () => unknown;
                  method_2836: () => unknown;
                  method_2837: unknown;
                  getStaticChildrenWithOptionalRenderOrder: () => unknown;
                  method_2831: () => unknown;
                  method_2833: unknown;
              }
            | {
                  getStaticComponent: (arg0: number) => {
                      method_2834: () => unknown;
                      method_2836: () => unknown;
                      method_2837: unknown;
                      getStaticChildrenWithOptionalRenderOrder: () => unknown;
                      method_2831: () => unknown;
                      method_2833: unknown;
                  };
                  getTopLevelComponents: () => unknown;
                  method_3262: () => unknown;
                  method_3263: unknown;
              },
        arg5: unknown
    ) => undefined
) => {
    if (arg0 !== null) {
        const var1 = arg1.getStaticComponent(arg0.getLayerID());
        if (arg0.getStaticID() !== -1) {
            arg2(arg0, arg0.getStaticID(), var1.method_2834(), var1.method_2836(), var1, var1.method_2837);
        } else if (var1 !== undefined) {
            let var2 = 0;
            const var3: unknown[] = var1.getStaticChildrenWithOptionalRenderOrder() as unknown[];
            for (; var2 < var3.length; var2++) {
                if (var3[var2] === arg0) {
                    break;
                }
            }
            if (var2 >= var3.length) {
                return;
            }
            arg2(arg0, var2, var1.method_2831(), var3, var1, var1.method_2833);
        } else {
            let var4 = 0;
            const var5: unknown[] = arg1.getTopLevelComponents() as unknown[];
            for (; var4 < var5.length; var4++) {
                if (var5[var4] === arg0) {
                    break;
                }
            }
            if (var4 >= var5.length) {
                return;
            }
            arg2(arg0, var4, arg1.method_3262(), var5, arg1, arg1.method_3263);
        }
    }
};

// 855 obf: bootstrap.rv.i
const method_4961 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 855 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 855 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 855 obf: bootstrap.call
        call: (arg0: unknown, arg1: unknown[]) => void;
    }
) => {
    if (arg2 === arg3) {
        arg3 = new Array<unknown>();
        arg3 = arg3.concat(arg2.slice(0, arg1));
        arg3 = arg3.concat(arg2.slice(arg1 + 1, arg2.length));
        arg3.push(arg0);
        arg5.call(arg4, arg3);
    } else {
        let var1 = 0;
        for (; var1 < arg3.length; var1++) {
            if (arg3[var1] === arg0) {
                break;
            }
        }
        if (var1 >= arg3.length) {
            return;
        }
        arg3.splice(var1, 1);
        arg3.push(arg0);
    }
};

// 855 obf: bootstrap.rv.c
const method_4962 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 855 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 855 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 855 obf: bootstrap.call
        call: (arg0: unknown, arg1: unknown[]) => void;
    }
) => {
    if (arg2 === arg3) {
        arg3 = new Array<unknown>();
        arg3.push(arg0);
        arg3 = arg3.concat(arg2.slice(0, arg1));
        arg3 = arg3.concat(arg2.slice(arg1 + 1, arg2.length));
        arg5.call(arg4, arg3);
    } else {
        let var1 = 0;
        for (; var1 < arg3.length; var1++) {
            if (arg3[var1] === arg0) {
                break;
            }
        }
        if (var1 >= arg3.length) {
            return;
        }
        arg3.unshift(arg0);
        arg3.splice(var1 + 1, 1);
    }
};

// 855 obf: bootstrap.cbk._qzt._bbz
ClientScriptOpCode._if_sendtofront.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4955 as ((arg0_2: typeof arg0, arg1: typeof method_4958) => boolean | undefined) & typeof method_4955)(arg0, method_4958);

// 855 obf: bootstrap.cbk._qzw._bbz
ClientScriptOpCode._cc_sendtofront.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
    }
): boolean | undefined =>
    (method_4954 as ((arg0_2: typeof arg0, arg1: typeof method_4958) => boolean | undefined) & typeof method_4954)(arg0, method_4958);

// 855 obf: bootstrap.cbk._qzv._bbz
ClientScriptOpCode._if_sendtoback.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4955 as ((arg0_2: typeof arg0, arg1: typeof method_4959) => boolean | undefined) & typeof method_4955)(arg0, method_4959);

// 855 obf: bootstrap.cbk._qzy._bbz
ClientScriptOpCode._cc_sendtoback.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
    }
): boolean | undefined =>
    (method_4954 as ((arg0_2: typeof arg0, arg1: typeof method_4959) => boolean | undefined) & typeof method_4954)(arg0, method_4959);

// 855 obf: bootstrap.cbk._qzz._bbz
ClientScriptOpCode._if_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6356.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    } else {
        method_4953(var2);
    }
};

// 855 obf: bootstrap.cbk._raa._bbz
ClientScriptOpCode._cc_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_1247: () => unknown }).method_1247();
    method_4953(var2);
};

// 855 obf: bootstrap.rv.e
method_4953 = (arg0: unknown): void => {
    if (field_6357.method_1251() === null) {
        field_6357.method_1252(arg0);
        field_6357.method_1253();
    }
};

// 855 obf: bootstrap.cbk._sfu._bbz
ClientScriptOpCode._if_getlayer.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    const var1 = method_4956(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_2758[arg0.field_2759++] = (var1 as typeof var1 & { method_2109: () => number }).method_2109();
    }
};

// 855 obf: bootstrap.cbk._sdq._bbz
ClientScriptOpCode._cc_getlayer.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_2758[arg0.field_2759++] = (var1 as { method_1247: () => { method_2109: () => number } }).method_1247().method_2109();
};

// 855 obf: bootstrap.rv.j
const method_4963 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._whe
        field_2758: Int32Array;
        // 855 obf: bootstrap._tu
        field_2759: number;
    }
) => {
    const var1 = field_6357.method_1306(arg0, arg1);
    if (var1 === null) {
        return true;
    }
    if (var1 === undefined) {
        arg2.field_2758[arg2.field_2759++] = -1;
    } else {
        arg2.field_2758[arg2.field_2759++] = var1.method_1293();
    }
};

// 855 obf: bootstrap.cbk._sfw._bbz
ClientScriptOpCode._if_getparentlayer.execute = (arg0: ClientScriptState): boolean | undefined => method_4955(arg0, method_4963);

// 855 obf: bootstrap.cbk._sds._bbz
ClientScriptOpCode._cc_getparentlayer.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
    }
): boolean | undefined => method_4954(arg0, method_4963);
