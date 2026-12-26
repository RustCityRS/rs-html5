import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { ComponentPool } from '../../interface/ComponentPool';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ActiveComponent } from '../../../game/runetek5/script/activepointers/ActiveComponent';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.jo.h
let method_4784: (arg0: unknown) => void;

// 854 obf: bootstrap.jo.r
let field_5992: unknown;
// 854 obf: bootstrap.jo.u
let field_5993: {
    // 854 obf: bootstrap._lij
    getStaticComponent: (arg0: unknown) => unknown;

    // 854 obf: bootstrap._lzc
    method_2733: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
};
// 854 obf: bootstrap.jo.s
let field_5994: {
    // 854 obf: bootstrap._oqz
    method_2732: () => typeof ComponentPool;
    // 854 obf: bootstrap._oul
    method_2734: unknown;

    // 854 obf: bootstrap._osb
    method_2735: () => unknown;

    // 854 obf: bootstrap._osd
    method_2736: (arg0: unknown) => void;

    // 854 obf: bootstrap._ovz
    method_2737: () => void;

    // 854 obf: bootstrap._ouy
    method_2738: (arg0: unknown, arg1: unknown) => { method_2624: () => number };
};
// 854 obf: bootstrap.jo.c
let field_5995: typeof ComponentPool;

// 854 obf: bootstrap.jo.b
const method_4785 = (
    arg0: {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
        // 854 obf: bootstrap._whq
        field_2643: Int32Array;
        // 854 obf: bootstrap._tp
        field_2644: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap._uk
            dotCommand: unknown;
            // 854 obf: bootstrap._iez
            dotActiveComponent: unknown;
            // 854 obf: bootstrap._ifa
            activeComponent: unknown;
            // 854 obf: bootstrap._whq
            field_2643: Int32Array;
            // 854 obf: bootstrap._tp
            field_2644: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_2520: () => unknown }).method_2520();
    const var3 = (var1 as { method_2521: () => unknown }).method_2521();
    if (arg1(var2, var3, arg0)) {
        return true;
    }
};

// 854 obf: bootstrap.jo.a
const method_4786 = (
    arg0: {
        // 854 obf: bootstrap._whq
        field_2643: Int32Array;
        // 854 obf: bootstrap._tp
        field_2644: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap._whq
            field_2643: Int32Array;
            // 854 obf: bootstrap._tp
            field_2644: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_5993.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    } else {
        const var3 = field_5993.method_2733(var1 >> 16, true, field_5994.method_2734);
        if (arg1(var2, var3, arg0)) {
            arg0.field_2644++;
            return true;
        }
    }
};

// 854 obf: bootstrap.jo.v
const method_4787 = (arg0: {
    // 854 obf: bootstrap._whq
    field_2643: unknown[];
    // 854 obf: bootstrap._tp
    field_2644: number;
}) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_5993.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_2644++;
        return null;
    } else {
        return var2;
    }
};

// 854 obf: bootstrap.jo.t
const method_4788 = (
    arg0: {
        // 854 obf: bootstrap._lii
        method_2739: () => {
            method_2709: unknown;
            method_2714: (arg0: number, arg1: { method_2520: unknown }) => void;
            getParentLayerID: () => unknown;
            method_2713: (arg0: number, arg1: unknown) => void;
        }[];

        // 854 obf: bootstrap._hjm
        getInterfaceID: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: unknown,
    arg5: {
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
    }
) => {
    if (arg2 === ComponentType.field_3217) {
        throw new Error('1275 ');
    }
    const var1 = arg0.method_2739()[arg1];
    if (var1.method_2709 === undefined) {
        return;
    }
    var1.method_2714(arg3, field_5995);
    const var2 = field_5995.method_2520(field_5993, arg0.getInterfaceID(), var1.getParentLayerID(), var1.getParentLayerID(), arg3, arg2);
    var1.method_2713(arg3, var2);
    let var3: ActiveComponent;
    if (arg4) {
        var3 = arg5.dotActiveComponent as ActiveComponent;
    } else {
        var3 = arg5.activeComponent as ActiveComponent;
    }
    var3.method_2749(arg0);
    var3.method_2522(var2);
};
// 854 obf: bootstrap.jo.n
// 854 obf: bootstrap.jo
export class InterfaceCore {
    private constructor() {}

    // 854 obf: bootstrap.jo._bg
    static method_1(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._lij
            getStaticComponent: (arg0: unknown) => unknown;

            // 854 obf: bootstrap._lzc
            method_2733: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg2: {
            // 854 obf: bootstrap._oqz
            method_2732: () => typeof ComponentPool;
            // 854 obf: bootstrap._oul
            method_2734: unknown;

            // 854 obf: bootstrap._osb
            method_2735: () => unknown;

            // 854 obf: bootstrap._osd
            method_2736: (arg0: unknown) => void;

            // 854 obf: bootstrap._ovz
            method_2737: () => void;

            // 854 obf: bootstrap._ouy
            method_2738: (arg0: unknown, arg1: unknown) => { method_2624: () => number };
        }
    ): void {
        field_5992 = arg0;
        field_5993 = arg1;
        field_5994 = arg2;
        field_5995 = field_5994.method_2732();
    }

    // 854 obf: bootstrap.jo._iah
    static readonly method_2742: (
        arg0: {
            // 854 obf: bootstrap._uk
            dotCommand: unknown;
            // 854 obf: bootstrap._iez
            dotActiveComponent: unknown;
            // 854 obf: bootstrap._ifa
            activeComponent: unknown;
            // 854 obf: bootstrap._whq
            field_2643: Int32Array;
            // 854 obf: bootstrap._tp
            field_2644: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 854 obf: bootstrap._uk
                dotCommand: unknown;
                // 854 obf: bootstrap._iez
                dotActiveComponent: unknown;
                // 854 obf: bootstrap._ifa
                activeComponent: unknown;
                // 854 obf: bootstrap._whq
                field_2643: Int32Array;
                // 854 obf: bootstrap._tp
                field_2644: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4785;

    // 854 obf: bootstrap.jo._iev
    static method_2743(
        arg0: {
            // 854 obf: bootstrap._uk
            dotCommand: unknown;
            // 854 obf: bootstrap._iez
            dotActiveComponent: unknown;
            // 854 obf: bootstrap._ifa
            activeComponent: unknown;
        },
        arg1: (
            arg0: { method_2680: () => HookProperties | undefined; method_2681: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 854 obf: bootstrap._uk
                dotCommand: unknown;
                // 854 obf: bootstrap._iez
                dotActiveComponent: unknown;
                // 854 obf: bootstrap._ifa
                activeComponent: unknown;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
        const var2 = (var1 as { method_2520: () => unknown }).method_2520();
        const var3 = (var1 as { method_2521: () => unknown }).method_2521();
        let var4 = (var2 as { method_2680: () => unknown }).method_2680();
        if (var4 === undefined) {
            var4 = new HookProperties();
            (var2 as { method_2681: (arg0: unknown) => void }).method_2681(var4);
        }
        if ((arg1 as ((arg0_2: typeof var2, arg1_2: unknown, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2, var4, var3, arg0)) {
            return true;
        }
    }

    // 854 obf: bootstrap.jo._iai
    static readonly method_2744: (
        arg0: {
            // 854 obf: bootstrap._whq
            field_2643: Int32Array;
            // 854 obf: bootstrap._tp
            field_2644: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 854 obf: bootstrap._whq
                field_2643: Int32Array;
                // 854 obf: bootstrap._tp
                field_2644: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4786;

    // 854 obf: bootstrap.jo._iex
    static method_2745(
        arg0: {
            // 854 obf: bootstrap._whq
            field_2643: number[];
            // 854 obf: bootstrap._tp
            field_2644: number;
        },
        arg1: (
            arg0: { method_2680: () => HookProperties | undefined; method_2681: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 854 obf: bootstrap._whq
                field_2643: number[];
                // 854 obf: bootstrap._tp
                field_2644: number;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.field_2643[--arg0.field_2644];
        const var2 = field_5993.getStaticComponent(var1);
        if (var2 === null) {
            arg0.field_2644++;
            return true;
        } else {
            const var3 = field_5993.method_2733(var1 >> 16, true, field_5994.method_2734);
            let var4 = (var2 as typeof var2 & { method_2680: () => unknown }).method_2680();
            if (var4 === undefined) {
                var4 = new HookProperties();
                (var2 as typeof var2 & { method_2681: (arg0: unknown) => void }).method_2681(var4);
            }
            if ((arg1 as ((arg0_2: { method_2680: () => unknown; method_2681: (arg0: HookProperties) => void }, arg1_2: typeof var4, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2 as { method_2680: () => unknown; method_2681: (arg0: HookProperties) => void }, var4, var3, arg0)) {
                arg0.field_2644++;
                return true;
            }
        }
    }

    // 854 obf: bootstrap.jo._iak
    static readonly method_2746: (arg0: {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
    }) => {} | null | undefined = method_4787;

    // 854 obf: bootstrap.jo._ifc
    static readonly method_2747: (
        arg0: {
            // 854 obf: bootstrap._lii
            method_2739: () => {
                method_2709: unknown;
                method_2714: (arg0: number, arg1: { method_2520: unknown }) => void;
                getParentLayerID: () => number;
                method_2713: (arg0: number, arg1: unknown) => void;
            }[];

            // 854 obf: bootstrap._hjm
            getInterfaceID: () => number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 854 obf: bootstrap._iez
            dotActiveComponent: unknown;
            // 854 obf: bootstrap._ifa
            activeComponent: unknown;
        }
    ) => void = method_4788;
}

// 854 obf: bootstrap.zv._qzw._bcb
ClientScriptOpCode._cc_create.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
    }
) => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = field_5993.method_2733(var1 >>> 16, false, field_5994.method_2734);
    if (var4 === null) {
        arg0.field_2644 += 3;
        return true;
    }
    method_4788(
        var4 as {
            // 854 obf: bootstrap._lii
            method_2739: () => {
                method_2709: unknown;
                method_2714: (arg0: number, arg1: { method_2520: unknown }) => void;
                getParentLayerID: () => unknown;
                method_2713: (arg0: number, arg1: unknown) => void;
            }[];

            // 854 obf: bootstrap._hjm
            getInterfaceID: () => unknown;
        },
        var1 & 65535,
        var2,
        var3,
        arg0.dotCommand,
        arg0
    );
};

// 854 obf: bootstrap.zv._qzy._bcb
ClientScriptOpCode._cc_delete.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    if ((var1 as { method_2520: () => { getStaticID: () => number } }).method_2520().getStaticID() === -1) {
        if (arg0.dotCommand) {
            throw new Error('1276 ');
        } else {
            throw new Error('1277 ');
        }
    }
    const var2 = (var1 as { method_2750: () => unknown }).method_2750();
    (var2 as { method_2714: (arg0: unknown, arg1: unknown) => void }).method_2714(
        (var1 as { method_2520: () => { getStaticID: () => unknown } }).method_2520().getStaticID(),
        field_5995
    );
};

// 854 obf: bootstrap.zv._raa._bcb
ClientScriptOpCode._cc_deleteall.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    const var1 = field_5993.getStaticComponent(arg0.field_2643[--arg0.field_2644]);
    if (var1 === null) {
        arg0.field_2644++;
        return true;
    }
    if ((var1 as typeof var1 & { method_2710: unknown }).method_2710 === undefined || (var1 as typeof var1 & { method_2712: unknown }).method_2712 === undefined) {
        return;
    }
    (
        var1 as typeof var1 & {
            method_2715: (arg0: typeof ComponentPool) => void;
        }
    ).method_2715(field_5995);
};

// 854 obf: bootstrap.zv._shr._bcb
ClientScriptOpCode._if_getnextsubid.execute = (arg0: ClientScriptState) => {
    const var1 = field_5993.getStaticComponent(arg0.field_2643[--arg0.field_2644]);
    if (var1 === null) {
        arg0.field_2644++;
        return true;
    }
    if ((var1 as typeof var1 & { method_2709: unknown }).method_2709 === undefined) {
        arg0.field_2643[arg0.field_2644++] = 0;
        return;
    }
    const var2 = (var1 as typeof var1 & { method_2709: () => unknown }).method_2709();
    if (var2 === null) {
        arg0.field_2643[arg0.field_2644++] = 0;
        return;
    }
    let var3 = (var2 as typeof var2 & { length: number }).length;
    for (let var4 = 0; var4 < (var2 as typeof var2 & { length: number }).length; var4++) {
        if ((var2 as typeof var2 & unknown[])[var4] === undefined) {
            var3 = var4;
            break;
        }
    }
    arg0.field_2643[arg0.field_2644++] = var3;
};

// 854 obf: bootstrap.zv._sfr._bcb
ClientScriptOpCode._cc_getid.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_2643[arg0.field_2644++] = (var1 as { method_2520: () => { getStaticID: () => number } }).method_2520().getStaticID();
};

// 854 obf: bootstrap.zv._sdw._bcb
ClientScriptOpCode._cc_find.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
    }
): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    let var3: {
        // 854 obf: bootstrap._ozj
        method_2748: (
            arg0: {
                // 854 obf: bootstrap._lij
                getStaticComponent: (arg0: unknown) => unknown;

                // 854 obf: bootstrap._lzc
                method_2733: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
            },
            arg1: number,
            arg2: number
        ) => unknown;
    };
    if (arg0.dotCommand) {
        var3 = arg0.dotActiveComponent as {
            // 854 obf: bootstrap._ozj
            method_2748: (
                arg0: {
                    // 854 obf: bootstrap._lij
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 854 obf: bootstrap._lzc
                    method_2733: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    } else {
        var3 = arg0.activeComponent as {
            // 854 obf: bootstrap._ozj
            method_2748: (
                arg0: {
                    // 854 obf: bootstrap._lij
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 854 obf: bootstrap._lzc
                    method_2733: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    }
    if (var2 === -1) {
        arg0.field_2643[arg0.field_2644++] = 0;
    } else {
        const var4 = var3.method_2748(field_5993, var1, var2);
        if (var4 === null) {
        }
        arg0.field_2643[arg0.field_2644++] = var4 ? 1 : 0;
    }
};

// 854 obf: bootstrap.zv._sdx._bcb
ClientScriptOpCode._if_find.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
    }
) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    let var2: ActiveComponent;
    if (arg0.dotCommand) {
        var2 = arg0.dotActiveComponent as ActiveComponent;
    } else {
        var2 = arg0.activeComponent as ActiveComponent;
    }
    const var3 = var2.method_2751(field_5993, var1);
    if (var3 === null) {
        arg0.field_2644++;
        return true;
    } else {
        arg0.field_2643[arg0.field_2644++] = var3 ? 1 : 0;
    }
};

// 854 obf: bootstrap.jo.i
const method_4789 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4791 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4792) => void) & typeof method_4791)(
        arg0,
        arg1,
        method_4792
    );
};

// 854 obf: bootstrap.jo.q
const method_4790 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4791 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4793) => void) & typeof method_4791)(
        arg0,
        arg1,
        method_4793
    );
};

// 854 obf: bootstrap.jo.m
const method_4791 = (
    arg0: Component,
    arg1: {
        // 854 obf: bootstrap._lij
        getStaticComponent: (arg0: number) => {
            method_2709: () => unknown;
            method_2711: () => unknown;
            method_2712: unknown;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2706: () => unknown;
            method_2708: unknown;
        };

        // 854 obf: bootstrap._lim
        getTopLevelComponents: () => unknown;

        // 854 obf: bootstrap._lik
        method_2740: () => unknown;
        // 854 obf: bootstrap._lin
        method_2741: unknown;
    },
    arg2: (
        arg0: Component,
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4:
            | {
                  method_2709: () => unknown;
                  method_2711: () => unknown;
                  method_2712: unknown;
                  getStaticChildrenWithOptionalRenderOrder: () => unknown;
                  method_2706: () => unknown;
                  method_2708: unknown;
              }
            | {
                  getStaticComponent: (arg0: number) => {
                      method_2709: () => unknown;
                      method_2711: () => unknown;
                      method_2712: unknown;
                      getStaticChildrenWithOptionalRenderOrder: () => unknown;
                      method_2706: () => unknown;
                      method_2708: unknown;
                  };
                  getTopLevelComponents: () => unknown;
                  method_2740: () => unknown;
                  method_2741: unknown;
              },
        arg5: unknown
    ) => undefined
) => {
    if (arg0 !== null) {
        const var1 = arg1.getStaticComponent(arg0.getLayerID());
        if (arg0.getStaticID() !== -1) {
            arg2(arg0, arg0.getStaticID(), var1.method_2709(), var1.method_2711(), var1, var1.method_2712);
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
            arg2(arg0, var2, var1.method_2706(), var3, var1, var1.method_2708);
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
            arg2(arg0, var4, arg1.method_2740(), var5, arg1, arg1.method_2741);
        }
    }
};

// 854 obf: bootstrap.jo.j
const method_4792 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 854 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 854 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 854 obf: bootstrap.call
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

// 854 obf: bootstrap.jo.d
const method_4793 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 854 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 854 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 854 obf: bootstrap.call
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

// 854 obf: bootstrap.zv._raf._bcb
ClientScriptOpCode._if_sendtofront.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4786 as ((arg0_2: typeof arg0, arg1: typeof method_4789) => boolean | undefined) & typeof method_4786)(arg0, method_4789);

// 854 obf: bootstrap.zv._rah._bcb
ClientScriptOpCode._cc_sendtofront.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
    }
): boolean | undefined =>
    (method_4785 as ((arg0_2: typeof arg0, arg1: typeof method_4789) => boolean | undefined) & typeof method_4785)(arg0, method_4789);

// 854 obf: bootstrap.zv._rag._bcb
ClientScriptOpCode._if_sendtoback.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4786 as ((arg0_2: typeof arg0, arg1: typeof method_4790) => boolean | undefined) & typeof method_4786)(arg0, method_4790);

// 854 obf: bootstrap.zv._raj._bcb
ClientScriptOpCode._cc_sendtoback.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
    }
): boolean | undefined =>
    (method_4785 as ((arg0_2: typeof arg0, arg1: typeof method_4790) => boolean | undefined) & typeof method_4785)(arg0, method_4790);

// 854 obf: bootstrap.zv._ral._bcb
ClientScriptOpCode._if_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_5993.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    } else {
        method_4784(var2);
    }
};

// 854 obf: bootstrap.zv._ran._bcb
ClientScriptOpCode._cc_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_2520: () => unknown }).method_2520();
    method_4784(var2);
};

// 854 obf: bootstrap.jo.h
method_4784 = (arg0: unknown): void => {
    if (field_5994.method_2735() === null) {
        field_5994.method_2736(arg0);
        field_5994.method_2737();
    }
};

// 854 obf: bootstrap.zv._sgg._bcb
ClientScriptOpCode._if_getlayer.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    const var1 = method_4787(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_2643[arg0.field_2644++] = (var1 as typeof var1 & { method_2625: () => number }).method_2625();
    }
};

// 854 obf: bootstrap.zv._seg._bcb
ClientScriptOpCode._cc_getlayer.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_2643[arg0.field_2644++] = (var1 as { method_2520: () => { method_2625: () => number } }).method_2520().method_2625();
};

// 854 obf: bootstrap.jo.k
const method_4794 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._whq
        field_2643: Int32Array;
        // 854 obf: bootstrap._tp
        field_2644: number;
    }
) => {
    const var1 = field_5994.method_2738(arg0, arg1);
    if (var1 === null) {
        return true;
    }
    if (var1 === undefined) {
        arg2.field_2643[arg2.field_2644++] = -1;
    } else {
        arg2.field_2643[arg2.field_2644++] = var1.method_2624();
    }
};

// 854 obf: bootstrap.zv._sgi._bcb
ClientScriptOpCode._if_getparentlayer.execute = (arg0: ClientScriptState): boolean | undefined => method_4786(arg0, method_4794);

// 854 obf: bootstrap.zv._sei._bcb
ClientScriptOpCode._cc_getparentlayer.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
    }
): boolean | undefined => method_4785(arg0, method_4794);
