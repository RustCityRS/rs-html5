import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { ComponentPool } from '../../interface/ComponentPool';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ActiveComponent } from '../../../game/runetek5/script/activepointers/ActiveComponent';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 789 obf: bootstrap.bsc.e
let method_4861: (arg0: unknown) => void;

// 789 obf: bootstrap.bsc.c
let field_6276: unknown;
// 789 obf: bootstrap.bsc.d
let field_6277: {
    // 789 obf: bootstrap._kze
    getStaticComponent: (arg0: unknown) => unknown;

    // 789 obf: bootstrap._lpw
    method_1789: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
};
// 789 obf: bootstrap.bsc.f
let field_6278: {
    // 789 obf: bootstrap._odu
    method_3502: () => typeof ComponentPool;
    // 789 obf: bootstrap._ogm
    method_1782: unknown;

    // 789 obf: bootstrap._oek
    method_3190: () => unknown;

    // 789 obf: bootstrap._oel
    method_3191: (arg0: unknown) => void;

    // 789 obf: bootstrap._oid
    method_3192: () => void;

    // 789 obf: bootstrap._ogy
    method_3529: (arg0: unknown, arg1: unknown) => { method_1713: () => number };
};
// 789 obf: bootstrap.bsc.a
let field_6279: typeof ComponentPool;

// 789 obf: bootstrap.bsc.q
const method_4862 = (
    arg0: {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
        // 789 obf: bootstrap._vew
        field_2153: Int32Array;
        // 789 obf: bootstrap._td
        field_2154: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap._tv
            dotCommand: unknown;
            // 789 obf: bootstrap._dyj
            dotActiveComponent: unknown;
            // 789 obf: bootstrap._dyk
            activeComponent: unknown;
            // 789 obf: bootstrap._vew
            field_2153: Int32Array;
            // 789 obf: bootstrap._td
            field_2154: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_2902: () => unknown }).method_2902();
    const var3 = (var1 as { method_2903: () => unknown }).method_2903();
    if (arg1(var2, var3, arg0)) {
        return true;
    }
};

// 789 obf: bootstrap.bsc.j
const method_4863 = (
    arg0: {
        // 789 obf: bootstrap._vew
        field_2153: Int32Array;
        // 789 obf: bootstrap._td
        field_2154: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap._vew
            field_2153: Int32Array;
            // 789 obf: bootstrap._td
            field_2154: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6277.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    } else {
        const var3 = field_6277.method_1789(var1 >> 16, true, field_6278.method_1782);
        if (arg1(var2, var3, arg0)) {
            arg0.field_2154++;
            return true;
        }
    }
};

// 789 obf: bootstrap.bsc.i
const method_4864 = (arg0: {
    // 789 obf: bootstrap._vew
    field_2153: unknown[];
    // 789 obf: bootstrap._td
    field_2154: number;
}) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6277.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_2154++;
        return null;
    } else {
        return var2;
    }
};

// 789 obf: bootstrap.bsc.m
const method_4865 = (
    arg0: {
        // 789 obf: bootstrap._kzc
        method_3111: () => {
            method_2637: unknown;
            method_2642: (arg0: number, arg1: { method_2902: unknown }) => void;
            getParentLayerID: () => unknown;
            method_2641: (arg0: number, arg1: unknown) => void;
        }[];

        // 789 obf: bootstrap._hfh
        getInterfaceID: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: unknown,
    arg5: {
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
    }
) => {
    if (arg2 === ComponentType.field_2245) {
        throw new Error('703 ');
    }
    const var1 = arg0.method_3111()[arg1];
    if (var1.method_2637 === undefined) {
        return;
    }
    var1.method_2642(arg3, field_6279);
    const var2 = field_6279.method_2902(field_6277, arg0.getInterfaceID(), var1.getParentLayerID(), var1.getParentLayerID(), arg3, arg2);
    var1.method_2641(arg3, var2);
    let var3: ActiveComponent;
    if (arg4) {
        var3 = arg5.dotActiveComponent as ActiveComponent;
    } else {
        var3 = arg5.activeComponent as ActiveComponent;
    }
    var3.method_3112(arg0);
    var3.method_2904(var2);
};
// 789 obf: bootstrap.bsc.r
// 789 obf: bootstrap.bsc
export class InterfaceCore {
    private constructor() {}

    // 789 obf: bootstrap.bsc._bi
    static method_27(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._kze
            getStaticComponent: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._lpw
            method_1789: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg2: {
            // 789 obf: bootstrap._odu
            method_3502: () => typeof ComponentPool;
            // 789 obf: bootstrap._ogm
            method_1782: unknown;

            // 789 obf: bootstrap._oek
            method_3190: () => unknown;

            // 789 obf: bootstrap._oel
            method_3191: (arg0: unknown) => void;

            // 789 obf: bootstrap._oid
            method_3192: () => void;

            // 789 obf: bootstrap._ogy
            method_3529: (arg0: unknown, arg1: unknown) => { method_1713: () => number };
        }
    ): void {
        field_6276 = arg0;
        field_6277 = arg1;
        field_6278 = arg2;
        field_6279 = field_6278.method_3502();
    }

    // 789 obf: bootstrap.bsc._hsd
    static readonly method_3625: (
        arg0: {
            // 789 obf: bootstrap._tv
            dotCommand: unknown;
            // 789 obf: bootstrap._dyj
            dotActiveComponent: unknown;
            // 789 obf: bootstrap._dyk
            activeComponent: unknown;
            // 789 obf: bootstrap._vew
            field_2153: Int32Array;
            // 789 obf: bootstrap._td
            field_2154: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 789 obf: bootstrap._tv
                dotCommand: unknown;
                // 789 obf: bootstrap._dyj
                dotActiveComponent: unknown;
                // 789 obf: bootstrap._dyk
                activeComponent: unknown;
                // 789 obf: bootstrap._vew
                field_2153: Int32Array;
                // 789 obf: bootstrap._td
                field_2154: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4862;

    // 789 obf: bootstrap.bsc._hwt
    static method_3626(
        arg0: {
            // 789 obf: bootstrap._tv
            dotCommand: unknown;
            // 789 obf: bootstrap._dyj
            dotActiveComponent: unknown;
            // 789 obf: bootstrap._dyk
            activeComponent: unknown;
        },
        arg1: (
            arg0: { method_2614: () => HookProperties | undefined; method_2615: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 789 obf: bootstrap._tv
                dotCommand: unknown;
                // 789 obf: bootstrap._dyj
                dotActiveComponent: unknown;
                // 789 obf: bootstrap._dyk
                activeComponent: unknown;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
        const var2 = (var1 as { method_2902: () => unknown }).method_2902();
        const var3 = (var1 as { method_2903: () => unknown }).method_2903();
        let var4 = (var2 as { method_2614: () => unknown }).method_2614();
        if (var4 === undefined) {
            var4 = new HookProperties();
            (var2 as { method_2615: (arg0: unknown) => void }).method_2615(var4);
        }
        if ((arg1 as ((arg0_2: typeof var2, arg1_2: unknown, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2, var4, var3, arg0)) {
            return true;
        }
    }

    // 789 obf: bootstrap.bsc._hsf
    static readonly method_3627: (
        arg0: {
            // 789 obf: bootstrap._vew
            field_2153: Int32Array;
            // 789 obf: bootstrap._td
            field_2154: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 789 obf: bootstrap._vew
                field_2153: Int32Array;
                // 789 obf: bootstrap._td
                field_2154: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4863;

    // 789 obf: bootstrap.bsc._hwu
    static method_3628(
        arg0: {
            // 789 obf: bootstrap._vew
            field_2153: number[];
            // 789 obf: bootstrap._td
            field_2154: number;
        },
        arg1: (
            arg0: { method_2614: () => HookProperties | undefined; method_2615: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 789 obf: bootstrap._vew
                field_2153: number[];
                // 789 obf: bootstrap._td
                field_2154: number;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.field_2153[--arg0.field_2154];
        const var2 = field_6277.getStaticComponent(var1);
        if (var2 === null) {
            arg0.field_2154++;
            return true;
        } else {
            const var3 = field_6277.method_1789(var1 >> 16, true, field_6278.method_1782);
            let var4 = (var2 as typeof var2 & { method_2614: () => unknown }).method_2614();
            if (var4 === undefined) {
                var4 = new HookProperties();
                (var2 as typeof var2 & { method_2615: (arg0: unknown) => void }).method_2615(var4);
            }
            if ((arg1 as ((arg0_2: { method_2614: () => unknown; method_2615: (arg0: HookProperties) => void }, arg1_2: typeof var4, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2 as { method_2614: () => unknown; method_2615: (arg0: HookProperties) => void }, var4, var3, arg0)) {
                arg0.field_2154++;
                return true;
            }
        }
    }

    // 789 obf: bootstrap.bsc._hsg
    static readonly method_3629: (arg0: {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
    }) => {} | null | undefined = method_4864;

    // 789 obf: bootstrap.bsc._hwv
    static readonly method_3630: (
        arg0: {
            // 789 obf: bootstrap._kzc
            method_3111: () => {
                method_2637: unknown;
                method_2642: (arg0: number, arg1: { method_2902: unknown }) => void;
                getParentLayerID: () => number;
                method_2641: (arg0: number, arg1: unknown) => void;
            }[];

            // 789 obf: bootstrap._hfh
            getInterfaceID: () => number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 789 obf: bootstrap._dyj
            dotActiveComponent: unknown;
            // 789 obf: bootstrap._dyk
            activeComponent: unknown;
        }
    ) => void = method_4865;
}

// 789 obf: bootstrap.ww._qhc._bbn
ClientScriptOpCode._cc_create.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
    }
) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6277.method_1789(var1 >>> 16, false, field_6278.method_1782);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    method_4865(
        var4 as {
            // 789 obf: bootstrap._kzc
            method_3111: () => {
                method_2637: unknown;
                method_2642: (arg0: number, arg1: { method_2902: unknown }) => void;
                getParentLayerID: () => unknown;
                method_2641: (arg0: number, arg1: unknown) => void;
            }[];

            // 789 obf: bootstrap._hfh
            getInterfaceID: () => unknown;
        },
        var1 & 65535,
        var2,
        var3,
        arg0.dotCommand,
        arg0
    );
};

// 789 obf: bootstrap.ww._qhe._bbn
ClientScriptOpCode._cc_delete.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    if ((var1 as { method_2902: () => { getStaticID: () => number } }).method_2902().getStaticID() === -1) {
        if (arg0.dotCommand) {
            throw new Error('704 ');
        } else {
            throw new Error('705 ');
        }
    }
    const var2 = (var1 as { method_3113: () => unknown }).method_3113();
    (var2 as { method_2642: (arg0: unknown, arg1: unknown) => void }).method_2642(
        (var1 as { method_2902: () => { getStaticID: () => unknown } }).method_2902().getStaticID(),
        field_6279
    );
};

// 789 obf: bootstrap.ww._qhf._bbn
ClientScriptOpCode._cc_deleteall.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
) => {
    const var1 = field_6277.getStaticComponent(arg0.field_2153[--arg0.field_2154]);
    if (var1 === null) {
        arg0.field_2154++;
        return true;
    }
    if ((var1 as typeof var1 & { method_2638: unknown }).method_2638 === undefined || (var1 as typeof var1 & { method_2640: unknown }).method_2640 === undefined) {
        return;
    }
    (
        var1 as typeof var1 & {
            method_2643: (arg0: typeof ComponentPool) => void;
        }
    ).method_2643(field_6279);
};

// 789 obf: bootstrap.ww._rnf._bbn
ClientScriptOpCode._if_getnextsubid.execute = (arg0: ClientScriptState) => {
    const var1 = field_6277.getStaticComponent(arg0.field_2153[--arg0.field_2154]);
    if (var1 === null) {
        arg0.field_2154++;
        return true;
    }
    if ((var1 as typeof var1 & { method_2637: unknown }).method_2637 === undefined) {
        arg0.field_2153[arg0.field_2154++] = 0;
        return;
    }
    const var2 = (var1 as typeof var1 & { method_2637: () => unknown }).method_2637();
    if (var2 === null) {
        arg0.field_2153[arg0.field_2154++] = 0;
        return;
    }
    let var3 = (var2 as typeof var2 & { length: number }).length;
    for (let var4 = 0; var4 < (var2 as typeof var2 & { length: number }).length; var4++) {
        if ((var2 as typeof var2 & unknown[])[var4] === undefined) {
            var3 = var4;
            break;
        }
    }
    arg0.field_2153[arg0.field_2154++] = var3;
};

// 789 obf: bootstrap.ww._rle._bbn
ClientScriptOpCode._cc_getid.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_2153[arg0.field_2154++] = (var1 as { method_2902: () => { getStaticID: () => number } }).method_2902().getStaticID();
};

// 789 obf: bootstrap.ww._rjh._bbn
ClientScriptOpCode._cc_find.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
    }
): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    let var3: {
        // 789 obf: bootstrap._olb
        method_3114: (
            arg0: {
                // 789 obf: bootstrap._kze
                getStaticComponent: (arg0: unknown) => unknown;

                // 789 obf: bootstrap._lpw
                method_1789: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
            },
            arg1: number,
            arg2: number
        ) => unknown;
    };
    if (arg0.dotCommand) {
        var3 = arg0.dotActiveComponent as {
            // 789 obf: bootstrap._olb
            method_3114: (
                arg0: {
                    // 789 obf: bootstrap._kze
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 789 obf: bootstrap._lpw
                    method_1789: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    } else {
        var3 = arg0.activeComponent as {
            // 789 obf: bootstrap._olb
            method_3114: (
                arg0: {
                    // 789 obf: bootstrap._kze
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 789 obf: bootstrap._lpw
                    method_1789: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    }
    if (var2 === -1) {
        arg0.field_2153[arg0.field_2154++] = 0;
    } else {
        const var4 = var3.method_3114(field_6277, var1, var2);
        if (var4 === null) {
        }
        arg0.field_2153[arg0.field_2154++] = var4 ? 1 : 0;
    }
};

// 789 obf: bootstrap.ww._rjj._bbn
ClientScriptOpCode._if_find.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
    }
) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    let var2: ActiveComponent;
    if (arg0.dotCommand) {
        var2 = arg0.dotActiveComponent as ActiveComponent;
    } else {
        var2 = arg0.activeComponent as ActiveComponent;
    }
    const var3 = var2.method_3116(field_6277, var1);
    if (var3 === null) {
        arg0.field_2154++;
        return true;
    } else {
        arg0.field_2153[arg0.field_2154++] = var3 ? 1 : 0;
    }
};

// 789 obf: bootstrap.bsc.g
const method_4866 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4868 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4869) => void) & typeof method_4868)(
        arg0,
        arg1,
        method_4869
    );
};

// 789 obf: bootstrap.bsc.u
const method_4867 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4868 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4870) => void) & typeof method_4868)(
        arg0,
        arg1,
        method_4870
    );
};

// 789 obf: bootstrap.bsc.o
const method_4868 = (
    arg0: Component,
    arg1: {
        // 789 obf: bootstrap._kze
        getStaticComponent: (arg0: number) => {
            method_2637: () => unknown;
            method_2639: () => unknown;
            method_2640: unknown;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2634: () => unknown;
            method_2636: unknown;
        };

        // 789 obf: bootstrap._kzh
        getTopLevelComponents: () => unknown;

        // 789 obf: bootstrap._kzg
        method_3415: () => unknown;
        // 789 obf: bootstrap._kzi
        method_3416: unknown;
    },
    arg2: (
        arg0: Component,
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4:
            | {
                  method_2637: () => unknown;
                  method_2639: () => unknown;
                  method_2640: unknown;
                  getStaticChildrenWithOptionalRenderOrder: () => unknown;
                  method_2634: () => unknown;
                  method_2636: unknown;
              }
            | {
                  getStaticComponent: (arg0: number) => {
                      method_2637: () => unknown;
                      method_2639: () => unknown;
                      method_2640: unknown;
                      getStaticChildrenWithOptionalRenderOrder: () => unknown;
                      method_2634: () => unknown;
                      method_2636: unknown;
                  };
                  getTopLevelComponents: () => unknown;
                  method_3415: () => unknown;
                  method_3416: unknown;
              },
        arg5: unknown
    ) => undefined
) => {
    if (arg0 !== null) {
        const var1 = arg1.getStaticComponent(arg0.getLayerID());
        if (arg0.getStaticID() !== -1) {
            arg2(arg0, arg0.getStaticID(), var1.method_2637(), var1.method_2639(), var1, var1.method_2640);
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
            arg2(arg0, var2, var1.method_2634(), var3, var1, var1.method_2636);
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
            arg2(arg0, var4, arg1.method_3415(), var5, arg1, arg1.method_3416);
        }
    }
};

// 789 obf: bootstrap.bsc.h
const method_4869 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 789 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 789 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 789 obf: bootstrap.call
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

// 789 obf: bootstrap.bsc.b
const method_4870 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 789 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 789 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 789 obf: bootstrap.call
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

// 789 obf: bootstrap.ww._qhh._bbn
ClientScriptOpCode._if_sendtofront.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4863 as ((arg0_2: typeof arg0, arg1: typeof method_4866) => boolean | undefined) & typeof method_4863)(arg0, method_4866);

// 789 obf: bootstrap.ww._qhj._bbn
ClientScriptOpCode._cc_sendtofront.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
    }
): boolean | undefined =>
    (method_4862 as ((arg0_2: typeof arg0, arg1: typeof method_4866) => boolean | undefined) & typeof method_4862)(arg0, method_4866);

// 789 obf: bootstrap.ww._qhi._bbn
ClientScriptOpCode._if_sendtoback.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4863 as ((arg0_2: typeof arg0, arg1: typeof method_4867) => boolean | undefined) & typeof method_4863)(arg0, method_4867);

// 789 obf: bootstrap.ww._qhk._bbn
ClientScriptOpCode._cc_sendtoback.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
    }
): boolean | undefined =>
    (method_4862 as ((arg0_2: typeof arg0, arg1: typeof method_4867) => boolean | undefined) & typeof method_4862)(arg0, method_4867);

// 789 obf: bootstrap.ww._qhl._bbn
ClientScriptOpCode._if_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6277.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    } else {
        method_4861(var2);
    }
};

// 789 obf: bootstrap.ww._qhm._bbn
ClientScriptOpCode._cc_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_2902: () => unknown }).method_2902();
    method_4861(var2);
};

// 789 obf: bootstrap.bsc.e
method_4861 = (arg0: unknown): void => {
    if (field_6278.method_3190() === null) {
        field_6278.method_3191(arg0);
        field_6278.method_3192();
    }
};

// 789 obf: bootstrap.ww._rlu._bbn
ClientScriptOpCode._if_getlayer.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
) => {
    const var1 = method_4864(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_2153[arg0.field_2154++] = (var1 as typeof var1 & { method_2068: () => number }).method_2068();
    }
};

// 789 obf: bootstrap.ww._rjq._bbn
ClientScriptOpCode._cc_getlayer.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_2153[arg0.field_2154++] = (var1 as { method_2902: () => { method_2068: () => number } }).method_2902().method_2068();
};

// 789 obf: bootstrap.bsc.n
const method_4871 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._vew
        field_2153: Int32Array;
        // 789 obf: bootstrap._td
        field_2154: number;
    }
) => {
    const var1 = field_6278.method_3529(arg0, arg1);
    if (var1 === null) {
        return true;
    }
    if (var1 === undefined) {
        arg2.field_2153[arg2.field_2154++] = -1;
    } else {
        arg2.field_2153[arg2.field_2154++] = var1.method_1713();
    }
};

// 789 obf: bootstrap.ww._rlv._bbn
ClientScriptOpCode._if_getparentlayer.execute = (arg0: ClientScriptState): boolean | undefined => method_4863(arg0, method_4871);

// 789 obf: bootstrap.ww._rjs._bbn
ClientScriptOpCode._cc_getparentlayer.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
    }
): boolean | undefined => method_4862(arg0, method_4871);
