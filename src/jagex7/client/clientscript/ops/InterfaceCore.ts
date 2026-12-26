import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { ComponentPool } from '../../interface/ComponentPool';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ActiveComponent } from '../../../game/runetek5/script/activepointers/ActiveComponent';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.bau.i
let method_4958: (arg0: unknown) => void;

// 822 obf: bootstrap.bau.v
let field_6402: unknown;
// 822 obf: bootstrap.bau.d
let field_6403: {
    // 822 obf: bootstrap._ldq
    getStaticComponent: (arg0: unknown) => unknown;

    // 822 obf: bootstrap._lub
    method_1814: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
};
// 822 obf: bootstrap.bau.c
let field_6404: {
    // 822 obf: bootstrap._ole
    method_3316: () => typeof ComponentPool;
    // 822 obf: bootstrap._ons
    method_1807: unknown;

    // 822 obf: bootstrap._olq
    method_3307: () => unknown;

    // 822 obf: bootstrap._ols
    method_3321: (arg0: unknown) => void;

    // 822 obf: bootstrap._opf
    method_3366: () => void;

    // 822 obf: bootstrap._ood
    method_3351: (arg0: unknown, arg1: unknown) => { method_1738: () => number };
};
// 822 obf: bootstrap.bau.a
let field_6405: typeof ComponentPool;

// 822 obf: bootstrap.bau.u
const method_4959 = (
    arg0: {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
        // 822 obf: bootstrap._vue
        field_2679: Int32Array;
        // 822 obf: bootstrap._ti
        field_2680: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap._ud
            dotCommand: unknown;
            // 822 obf: bootstrap._ean
            dotActiveComponent: unknown;
            // 822 obf: bootstrap._eap
            activeComponent: unknown;
            // 822 obf: bootstrap._vue
            field_2679: Int32Array;
            // 822 obf: bootstrap._ti
            field_2680: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_3218: () => unknown }).method_3218();
    const var3 = (var1 as { method_3252: () => unknown }).method_3252();
    if (arg1(var2, var3, arg0)) {
        return true;
    }
};

// 822 obf: bootstrap.bau.t
const method_4960 = (
    arg0: {
        // 822 obf: bootstrap._vue
        field_2679: Int32Array;
        // 822 obf: bootstrap._ti
        field_2680: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap._vue
            field_2679: Int32Array;
            // 822 obf: bootstrap._ti
            field_2680: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6403.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    } else {
        const var3 = field_6403.method_1814(var1 >> 16, true, field_6404.method_1807);
        if (arg1(var2, var3, arg0)) {
            arg0.field_2680++;
            return true;
        }
    }
};

// 822 obf: bootstrap.bau.s
const method_4961 = (arg0: {
    // 822 obf: bootstrap._vue
    field_2679: unknown[];
    // 822 obf: bootstrap._ti
    field_2680: number;
}) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6403.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_2680++;
        return null;
    } else {
        return var2;
    }
};

// 822 obf: bootstrap.bau.e
const method_4962 = (
    arg0: {
        // 822 obf: bootstrap._ldp
        method_3145: () => {
            method_3054: unknown;
            method_3059: (arg0: number, arg1: { method_3218: unknown }) => void;
            getParentLayerID: () => unknown;
            method_3058: (arg0: number, arg1: unknown) => void;
        }[];

        // 822 obf: bootstrap._hjg
        getInterfaceID: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: unknown,
    arg5: {
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
    }
) => {
    if (arg2 === ComponentType.field_3122) {
        throw new Error('1011 ');
    }
    const var1 = arg0.method_3145()[arg1];
    if (var1.method_3054 === undefined) {
        return;
    }
    var1.method_3059(arg3, field_6405);
    const var2 = field_6405.method_3218(field_6403, arg0.getInterfaceID(), var1.getParentLayerID(), var1.getParentLayerID(), arg3, arg2);
    var1.method_3058(arg3, var2);
    let var3: ActiveComponent;
    if (arg4) {
        var3 = arg5.dotActiveComponent as ActiveComponent;
    } else {
        var3 = arg5.activeComponent as ActiveComponent;
    }
    var3.method_3677(arg0);
    var3.method_3253(var2);
};
// 822 obf: bootstrap.bau.o
// 822 obf: bootstrap.bau
export class InterfaceCore {
    private constructor() {}

    // 822 obf: bootstrap.bau._bg
    static method_1(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._ldq
            getStaticComponent: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._lub
            method_1814: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg2: {
            // 822 obf: bootstrap._ole
            method_3316: () => typeof ComponentPool;
            // 822 obf: bootstrap._ons
            method_1807: unknown;

            // 822 obf: bootstrap._olq
            method_3307: () => unknown;

            // 822 obf: bootstrap._ols
            method_3321: (arg0: unknown) => void;

            // 822 obf: bootstrap._opf
            method_3366: () => void;

            // 822 obf: bootstrap._ood
            method_3351: (arg0: unknown, arg1: unknown) => { method_1738: () => number };
        }
    ): void {
        field_6402 = arg0;
        field_6403 = arg1;
        field_6404 = arg2;
        field_6405 = field_6404.method_3316();
    }

    // 822 obf: bootstrap.bau._hwn
    static readonly method_3670: (
        arg0: {
            // 822 obf: bootstrap._ud
            dotCommand: unknown;
            // 822 obf: bootstrap._ean
            dotActiveComponent: unknown;
            // 822 obf: bootstrap._eap
            activeComponent: unknown;
            // 822 obf: bootstrap._vue
            field_2679: Int32Array;
            // 822 obf: bootstrap._ti
            field_2680: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 822 obf: bootstrap._ud
                dotCommand: unknown;
                // 822 obf: bootstrap._ean
                dotActiveComponent: unknown;
                // 822 obf: bootstrap._eap
                activeComponent: unknown;
                // 822 obf: bootstrap._vue
                field_2679: Int32Array;
                // 822 obf: bootstrap._ti
                field_2680: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4959;

    // 822 obf: bootstrap.bau._ibg
    static method_3671(
        arg0: {
            // 822 obf: bootstrap._ud
            dotCommand: unknown;
            // 822 obf: bootstrap._ean
            dotActiveComponent: unknown;
            // 822 obf: bootstrap._eap
            activeComponent: unknown;
        },
        arg1: (
            arg0: { method_2844: () => HookProperties | undefined; method_2845: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 822 obf: bootstrap._ud
                dotCommand: unknown;
                // 822 obf: bootstrap._ean
                dotActiveComponent: unknown;
                // 822 obf: bootstrap._eap
                activeComponent: unknown;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
        const var2 = (var1 as { method_3218: () => unknown }).method_3218();
        const var3 = (var1 as { method_3252: () => unknown }).method_3252();
        let var4 = (var2 as { method_2844: () => unknown }).method_2844();
        if (var4 === undefined) {
            var4 = new HookProperties();
            (var2 as { method_2845: (arg0: unknown) => void }).method_2845(var4);
        }
        if ((arg1 as ((arg0_2: typeof var2, arg1_2: unknown, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2, var4, var3, arg0)) {
            return true;
        }
    }

    // 822 obf: bootstrap.bau._hwo
    static readonly method_3672: (
        arg0: {
            // 822 obf: bootstrap._vue
            field_2679: Int32Array;
            // 822 obf: bootstrap._ti
            field_2680: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 822 obf: bootstrap._vue
                field_2679: Int32Array;
                // 822 obf: bootstrap._ti
                field_2680: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4960;

    // 822 obf: bootstrap.bau._ibi
    static method_3673(
        arg0: {
            // 822 obf: bootstrap._vue
            field_2679: number[];
            // 822 obf: bootstrap._ti
            field_2680: number;
        },
        arg1: (
            arg0: { method_2844: () => HookProperties | undefined; method_2845: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 822 obf: bootstrap._vue
                field_2679: number[];
                // 822 obf: bootstrap._ti
                field_2680: number;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.field_2679[--arg0.field_2680];
        const var2 = field_6403.getStaticComponent(var1);
        if (var2 === null) {
            arg0.field_2680++;
            return true;
        } else {
            const var3 = field_6403.method_1814(var1 >> 16, true, field_6404.method_1807);
            let var4 = (var2 as typeof var2 & { method_2844: () => unknown }).method_2844();
            if (var4 === undefined) {
                var4 = new HookProperties();
                (var2 as typeof var2 & { method_2845: (arg0: unknown) => void }).method_2845(var4);
            }
            if ((arg1 as ((arg0_2: { method_2844: () => unknown; method_2845: (arg0: HookProperties) => void }, arg1_2: typeof var4, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2 as { method_2844: () => unknown; method_2845: (arg0: HookProperties) => void }, var4, var3, arg0)) {
                arg0.field_2680++;
                return true;
            }
        }
    }

    // 822 obf: bootstrap.bau._hwq
    static readonly method_3674: (arg0: {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
    }) => {} | null | undefined = method_4961;

    // 822 obf: bootstrap.bau._ibj
    static readonly method_3675: (
        arg0: {
            // 822 obf: bootstrap._ldp
            method_3145: () => {
                method_3054: unknown;
                method_3059: (arg0: number, arg1: { method_3218: unknown }) => void;
                getParentLayerID: () => number;
                method_3058: (arg0: number, arg1: unknown) => void;
            }[];

            // 822 obf: bootstrap._hjg
            getInterfaceID: () => number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 822 obf: bootstrap._ean
            dotActiveComponent: unknown;
            // 822 obf: bootstrap._eap
            activeComponent: unknown;
        }
    ) => void = method_4962;
}

// 822 obf: bootstrap.wt._qqm._bcg
ClientScriptOpCode._cc_create.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
    }
) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6403.method_1814(var1 >>> 16, false, field_6404.method_1807);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    method_4962(
        var4 as {
            // 822 obf: bootstrap._ldp
            method_3145: () => {
                method_3054: unknown;
                method_3059: (arg0: number, arg1: { method_3218: unknown }) => void;
                getParentLayerID: () => unknown;
                method_3058: (arg0: number, arg1: unknown) => void;
            }[];

            // 822 obf: bootstrap._hjg
            getInterfaceID: () => unknown;
        },
        var1 & 65535,
        var2,
        var3,
        arg0.dotCommand,
        arg0
    );
};

// 822 obf: bootstrap.wt._qqn._bcg
ClientScriptOpCode._cc_delete.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    if ((var1 as { method_3218: () => { getStaticID: () => number } }).method_3218().getStaticID() === -1) {
        if (arg0.dotCommand) {
            throw new Error('1012 ');
        } else {
            throw new Error('1013 ');
        }
    }
    const var2 = (var1 as { method_3678: () => unknown }).method_3678();
    (var2 as { method_3059: (arg0: unknown, arg1: unknown) => void }).method_3059(
        (var1 as { method_3218: () => { getStaticID: () => unknown } }).method_3218().getStaticID(),
        field_6405
    );
};

// 822 obf: bootstrap.wt._qqp._bcg
ClientScriptOpCode._cc_deleteall.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
) => {
    const var1 = field_6403.getStaticComponent(arg0.field_2679[--arg0.field_2680]);
    if (var1 === null) {
        arg0.field_2680++;
        return true;
    }
    if ((var1 as typeof var1 & { method_3055: unknown }).method_3055 === undefined || (var1 as typeof var1 & { method_3057: unknown }).method_3057 === undefined) {
        return;
    }
    (
        var1 as typeof var1 & {
            method_3060: (arg0: typeof ComponentPool) => void;
        }
    ).method_3060(field_6405);
};

// 822 obf: bootstrap.wt._rxp._bcg
ClientScriptOpCode._if_getnextsubid.execute = (arg0: ClientScriptState) => {
    const var1 = field_6403.getStaticComponent(arg0.field_2679[--arg0.field_2680]);
    if (var1 === null) {
        arg0.field_2680++;
        return true;
    }
    if ((var1 as typeof var1 & { method_3054: unknown }).method_3054 === undefined) {
        arg0.field_2679[arg0.field_2680++] = 0;
        return;
    }
    const var2 = (var1 as typeof var1 & { method_3054: () => unknown }).method_3054();
    if (var2 === null) {
        arg0.field_2679[arg0.field_2680++] = 0;
        return;
    }
    let var3 = (var2 as typeof var2 & { length: number }).length;
    for (let var4 = 0; var4 < (var2 as typeof var2 & { length: number }).length; var4++) {
        if ((var2 as typeof var2 & unknown[])[var4] === undefined) {
            var3 = var4;
            break;
        }
    }
    arg0.field_2679[arg0.field_2680++] = var3;
};

// 822 obf: bootstrap.wt._rvq._bcg
ClientScriptOpCode._cc_getid.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_2679[arg0.field_2680++] = (var1 as { method_3218: () => { getStaticID: () => number } }).method_3218().getStaticID();
};

// 822 obf: bootstrap.wt._rtr._bcg
ClientScriptOpCode._cc_find.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
    }
): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    let var3: {
        // 822 obf: bootstrap._osj
        method_3676: (
            arg0: {
                // 822 obf: bootstrap._ldq
                getStaticComponent: (arg0: unknown) => unknown;

                // 822 obf: bootstrap._lub
                method_1814: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
            },
            arg1: number,
            arg2: number
        ) => unknown;
    };
    if (arg0.dotCommand) {
        var3 = arg0.dotActiveComponent as {
            // 822 obf: bootstrap._osj
            method_3676: (
                arg0: {
                    // 822 obf: bootstrap._ldq
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 822 obf: bootstrap._lub
                    method_1814: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    } else {
        var3 = arg0.activeComponent as {
            // 822 obf: bootstrap._osj
            method_3676: (
                arg0: {
                    // 822 obf: bootstrap._ldq
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 822 obf: bootstrap._lub
                    method_1814: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    }
    if (var2 === -1) {
        arg0.field_2679[arg0.field_2680++] = 0;
    } else {
        const var4 = var3.method_3676(field_6403, var1, var2);
        if (var4 === null) {
        }
        arg0.field_2679[arg0.field_2680++] = var4 ? 1 : 0;
    }
};

// 822 obf: bootstrap.wt._rtt._bcg
ClientScriptOpCode._if_find.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
    }
) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    let var2: ActiveComponent;
    if (arg0.dotCommand) {
        var2 = arg0.dotActiveComponent as ActiveComponent;
    } else {
        var2 = arg0.activeComponent as ActiveComponent;
    }
    const var3 = var2.method_3679(field_6403, var1);
    if (var3 === null) {
        arg0.field_2680++;
        return true;
    } else {
        arg0.field_2679[arg0.field_2680++] = var3 ? 1 : 0;
    }
};

// 822 obf: bootstrap.bau.j
const method_4963 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4965 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4966) => void) & typeof method_4965)(
        arg0,
        arg1,
        method_4966
    );
};

// 822 obf: bootstrap.bau.r
const method_4964 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4965 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4967) => void) & typeof method_4965)(
        arg0,
        arg1,
        method_4967
    );
};

// 822 obf: bootstrap.bau.n
const method_4965 = (
    arg0: Component,
    arg1: {
        // 822 obf: bootstrap._ldq
        getStaticComponent: (arg0: number) => {
            method_3054: () => unknown;
            method_3056: () => unknown;
            method_3057: unknown;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_3051: () => unknown;
            method_3053: unknown;
        };

        // 822 obf: bootstrap._lds
        getTopLevelComponents: () => unknown;

        // 822 obf: bootstrap._ldr
        method_3146: () => unknown;
        // 822 obf: bootstrap._ldu
        method_3147: unknown;
    },
    arg2: (
        arg0: Component,
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4:
            | {
                  method_3054: () => unknown;
                  method_3056: () => unknown;
                  method_3057: unknown;
                  getStaticChildrenWithOptionalRenderOrder: () => unknown;
                  method_3051: () => unknown;
                  method_3053: unknown;
              }
            | {
                  getStaticComponent: (arg0: number) => {
                      method_3054: () => unknown;
                      method_3056: () => unknown;
                      method_3057: unknown;
                      getStaticChildrenWithOptionalRenderOrder: () => unknown;
                      method_3051: () => unknown;
                      method_3053: unknown;
                  };
                  getTopLevelComponents: () => unknown;
                  method_3146: () => unknown;
                  method_3147: unknown;
              },
        arg5: unknown
    ) => undefined
) => {
    if (arg0 !== null) {
        const var1 = arg1.getStaticComponent(arg0.getLayerID());
        if (arg0.getStaticID() !== -1) {
            arg2(arg0, arg0.getStaticID(), var1.method_3054(), var1.method_3056(), var1, var1.method_3057);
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
            arg2(arg0, var2, var1.method_3051(), var3, var1, var1.method_3053);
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
            arg2(arg0, var4, arg1.method_3146(), var5, arg1, arg1.method_3147);
        }
    }
};

// 822 obf: bootstrap.bau.k
const method_4966 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 822 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 822 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 822 obf: bootstrap.call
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

// 822 obf: bootstrap.bau.b
const method_4967 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 822 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 822 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 822 obf: bootstrap.call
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

// 822 obf: bootstrap.wt._qqs._bcg
ClientScriptOpCode._if_sendtofront.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4960 as ((arg0_2: typeof arg0, arg1: typeof method_4963) => boolean | undefined) & typeof method_4960)(arg0, method_4963);

// 822 obf: bootstrap.wt._qqv._bcg
ClientScriptOpCode._cc_sendtofront.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
    }
): boolean | undefined =>
    (method_4959 as ((arg0_2: typeof arg0, arg1: typeof method_4963) => boolean | undefined) & typeof method_4959)(arg0, method_4963);

// 822 obf: bootstrap.wt._qqt._bcg
ClientScriptOpCode._if_sendtoback.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4960 as ((arg0_2: typeof arg0, arg1: typeof method_4964) => boolean | undefined) & typeof method_4960)(arg0, method_4964);

// 822 obf: bootstrap.wt._qqx._bcg
ClientScriptOpCode._cc_sendtoback.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
    }
): boolean | undefined =>
    (method_4959 as ((arg0_2: typeof arg0, arg1: typeof method_4964) => boolean | undefined) & typeof method_4959)(arg0, method_4964);

// 822 obf: bootstrap.wt._qqy._bcg
ClientScriptOpCode._if_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6403.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    } else {
        method_4958(var2);
    }
};

// 822 obf: bootstrap.wt._qra._bcg
ClientScriptOpCode._cc_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_3218: () => unknown }).method_3218();
    method_4958(var2);
};

// 822 obf: bootstrap.bau.i
method_4958 = (arg0: unknown): void => {
    if (field_6404.method_3307() === null) {
        field_6404.method_3321(arg0);
        field_6404.method_3366();
    }
};

// 822 obf: bootstrap.wt._rwg._bcg
ClientScriptOpCode._if_getlayer.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
) => {
    const var1 = method_4961(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_2679[arg0.field_2680++] = (var1 as typeof var1 & { method_2788: () => number }).method_2788();
    }
};

// 822 obf: bootstrap.wt._ruf._bcg
ClientScriptOpCode._cc_getlayer.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_2679[arg0.field_2680++] = (var1 as { method_3218: () => { method_2788: () => number } }).method_3218().method_2788();
};

// 822 obf: bootstrap.bau.m
const method_4968 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._vue
        field_2679: Int32Array;
        // 822 obf: bootstrap._ti
        field_2680: number;
    }
) => {
    const var1 = field_6404.method_3351(arg0, arg1);
    if (var1 === null) {
        return true;
    }
    if (var1 === undefined) {
        arg2.field_2679[arg2.field_2680++] = -1;
    } else {
        arg2.field_2679[arg2.field_2680++] = var1.method_1738();
    }
};

// 822 obf: bootstrap.wt._rwi._bcg
ClientScriptOpCode._if_getparentlayer.execute = (arg0: ClientScriptState): boolean | undefined => method_4960(arg0, method_4968);

// 822 obf: bootstrap.wt._rug._bcg
ClientScriptOpCode._cc_getparentlayer.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
    }
): boolean | undefined => method_4959(arg0, method_4968);
