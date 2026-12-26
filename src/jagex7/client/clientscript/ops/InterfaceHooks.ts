import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientScriptHelpers } from '../ClientScriptHelpers';
import { InterfaceCore } from './InterfaceCore';

// 855 obf: bootstrap.bxe.H
let field_6382: unknown;
// 855 obf: bootstrap.bxe.j
let field_6383: unknown;
// 855 obf: bootstrap.bxe.k
let field_6384: unknown;
// 855 obf: bootstrap.bxe.z
let field_6385: unknown;
// 855 obf: bootstrap.bxe.v
let field_6386: unknown;

// 855 obf: bootstrap.bxe.T
// 855 obf: bootstrap.bxe
export class InterfaceHooks {
    private constructor() {}

    // 855 obf: bootstrap.bxe._bg
    static method_1(arg0: unknown, arg1: unknown, arg2: unknown): void {
        field_6382 = arg0;
        field_6383 = arg1;
        field_6384 = arg2;
        field_6385 = InterfaceCore.method_3666;
        field_6386 = InterfaceCore.method_3668;
    }
}

// 855 obf: bootstrap.bxe.b
const method_4978 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: {
        call: (
            arg0: HookProperties,
            arg1: { field_2371: { isObject: unknown; isInteger: unknown; isLong: unknown; value: unknown }[]; scriptID: unknown } | null,
            arg2: Int32Array | null
        ) => void;
    },
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    },
    arg4: boolean,
    arg5: boolean
): void => {
    let var1 = arg3.field_2760[--arg3.field_2761];
    const var2 = method_4979(
        var1 as {
            // 855 obf: bootstrap.length
            length: number;

            // 855 obf: bootstrap.charAt
            charAt: (arg0: number) => string;
        },
        arg3
    );
    if ((var1 as { endsWith: (arg0: string) => unknown }).endsWith('Y')) {
        var1 = (var1 as { slice: (arg0: number, arg1: number) => unknown }).slice(0, -1);
    }
    arg2.call(
        arg1,
        method_4980(
            var1 as {
                // 855 obf: bootstrap.length
                length: number;

                // 855 obf: bootstrap.charAt
                charAt: (arg0: number) => string;
            },
            arg3
        ),
        var2
    );
    arg1.method_2057(arg4, arg5);
};

// 855 obf: bootstrap.bxe.q
const method_4979 = (
    arg0: {
        // 855 obf: bootstrap.length
        length: number;

        // 855 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
    }
) => {
    let var1: Int32Array | null = null;
    if (arg0.length > 0 && arg0.charAt(arg0.length - 1) === 'Y') {
        let var2 = arg1.field_2758[--arg1.field_2759];
        if ((var2 as number) > 0) {
            var1 = new Int32Array(var2 as Iterable<number>);
            while ((var2 as number)-- > 0) {
                var1[var2 as number] = arg1.field_2758[--arg1.field_2759] as number;
            }
        }
    }
    return var1;
};

// 855 obf: bootstrap.bxe.ab
const method_4980 = (
    arg0: {
        // 855 obf: bootstrap.length
        length: number;

        // 855 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
) => {
    const var1 = {
        field_2371: new Array<{ isObject: boolean; isInteger: boolean; isLong: boolean; value: unknown }>(arg0.length)
    } as {
        // 855 obf: bootstrap._hoq
        field_2371: { isObject: boolean; isInteger: boolean; isLong: boolean; value: unknown }[];
        // 855 obf: bootstrap.scriptID
        scriptID: unknown;
    };

    for (let var2 = var1.field_2371.length - 1; var2 >= 0; var2--) {
        if (arg0.charAt(var2) === 's') {
            var1.field_2371[var2] = {
                isObject: true,
                isInteger: false,
                isLong: false,
                value: arg1.field_2760[--arg1.field_2761]
            };
        } else if (arg0.charAt(var2) === 'l') {
            var1.field_2371[var2] = {
                isObject: false,
                isInteger: false,
                isLong: true,
                value: arg1.longStack[--arg1.longStackPointer]
            };
        } else {
            var1.field_2371[var2] = {
                isObject: false,
                isInteger: true,
                isLong: false,
                value: arg1.field_2758[--arg1.field_2759]
            };
        }
    }
    var1.scriptID = arg1.field_2758[--arg1.field_2759];
    if (var1.scriptID !== -1) {
        ClientScriptHelpers.method_2771(var1.scriptID as number, false);
        return var1;
    } else {
        return null;
    }
};

// 855 obf: bootstrap.bxe.x
const method_4981 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2076, arg3, false, false);
};

// 855 obf: bootstrap.cbk._roc._bbz
ClientScriptOpCode._if_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4981);

// 855 obf: bootstrap.cbk._rhe._bbz
ClientScriptOpCode._cc_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4981);

// 855 obf: bootstrap.bxe.K
const method_4982 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnDrag, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rmt._bbz
ClientScriptOpCode._if_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4982);

// 855 obf: bootstrap.cbk._rfu._bbz
ClientScriptOpCode._cc_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4982);

// 855 obf: bootstrap.bxe.d
const method_4983 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnDragComplete, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rnb._bbz
ClientScriptOpCode._if_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4983);

// 855 obf: bootstrap.cbk._rga._bbz
ClientScriptOpCode._cc_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4983);

// 855 obf: bootstrap.bxe.u
const method_4984 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnClickRepeat, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rnd._bbz
ClientScriptOpCode._if_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4984);

// 855 obf: bootstrap.cbk._rgc._bbz
ClientScriptOpCode._cc_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4984);

// 855 obf: bootstrap.bxe.ac
const method_4985 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnMouseOver, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rmq._bbz
ClientScriptOpCode._if_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4985);

// 855 obf: bootstrap.cbk._rfq._bbz
ClientScriptOpCode._cc_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4985);

// 855 obf: bootstrap.bxe.N
const method_4986 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnMouseLeave, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rms._bbz
ClientScriptOpCode._if_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4986);

// 855 obf: bootstrap.cbk._rfs._bbz
ClientScriptOpCode._cc_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4986);

// 855 obf: bootstrap.bxe.S
const method_4987 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnMouseRepeat, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rne._bbz
ClientScriptOpCode._if_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4987);

// 855 obf: bootstrap.cbk._rgd._bbz
ClientScriptOpCode._cc_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4987);

// 855 obf: bootstrap.bxe.M
const method_4988 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnClick, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rmm._bbz
ClientScriptOpCode._if_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4988);

// 855 obf: bootstrap.cbk._rfl._bbz
ClientScriptOpCode._cc_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4988);

// 855 obf: bootstrap.bxe.t
const method_4989 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnRelease, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rmp._bbz
ClientScriptOpCode._if_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4989);

// 855 obf: bootstrap.cbk._rfo._bbz
ClientScriptOpCode._cc_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4989);

// 855 obf: bootstrap.bxe.h
const method_4990 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnHold, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rmo._bbz
ClientScriptOpCode._if_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4990);

// 855 obf: bootstrap.cbk._rfm._bbz
ClientScriptOpCode._cc_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4990);

// 855 obf: bootstrap.bxe.V
const method_4991 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnScrollWheel, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rnl._bbz
ClientScriptOpCode._if_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4991);

// 855 obf: bootstrap.cbk._rgk._bbz
ClientScriptOpCode._cc_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4991);

// 855 obf: bootstrap.bxe.D
const method_4992 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2062, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rno._bbz
ClientScriptOpCode._if_setonkey.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4992);

// 855 obf: bootstrap.cbk._rgm._bbz
ClientScriptOpCode._cc_setonkey.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4992);

// 855 obf: bootstrap.bxe.F
const method_4993 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2063, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rnp._bbz
ClientScriptOpCode._if_setongamepadbutton.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4993);

// 855 obf: bootstrap.cbk._rgo._bbz
ClientScriptOpCode._cc_setongamepadbutton.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4993);

// 855 obf: bootstrap.bxe.n
const method_4994 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2064, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rnq._bbz
ClientScriptOpCode._if_setongamepadbuttonheld.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4994);

// 855 obf: bootstrap.cbk._rgp._bbz
ClientScriptOpCode._cc_setongamepadbuttonheld.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4994);

// 855 obf: bootstrap.bxe.r
const method_4995 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2065, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rnr._bbz
ClientScriptOpCode._if_setongamepadaxis.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4995);

// 855 obf: bootstrap.cbk._rgq._bbz
ClientScriptOpCode._cc_setongamepadaxis.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4995);

// 855 obf: bootstrap.bxe.W
const method_4996 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2066, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rns._bbz
ClientScriptOpCode._if_setongamepadtrigger.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4996);

// 855 obf: bootstrap.cbk._rgr._bbz
ClientScriptOpCode._cc_setongamepadtrigger.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4996);

// 855 obf: bootstrap.bxe.J
const method_4997 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnTimer, arg3, false, false);
};

// 855 obf: bootstrap.cbk._rmy._bbz
ClientScriptOpCode._if_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4997);

// 855 obf: bootstrap.cbk._rfy._bbz
ClientScriptOpCode._cc_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4997);

// 855 obf: bootstrap.bxe.L
const method_4998 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2075, arg3, false, false);
};

// 855 obf: bootstrap.cbk._rob._bbz
ClientScriptOpCode._if_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4998);

// 855 obf: bootstrap.cbk._rhd._bbz
ClientScriptOpCode._cc_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4998);

// 855 obf: bootstrap.bxe.A
const method_4999 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2074, arg3, false, false);
};

// 855 obf: bootstrap.cbk._rnz._bbz
ClientScriptOpCode._if_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4999);

// 855 obf: bootstrap.cbk._rgz._bbz
ClientScriptOpCode._cc_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4999);

// 855 obf: bootstrap.bxe.a
const method_5000 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnOp, arg3, false, false);
};

// 855 obf: bootstrap.cbk._rmz._bbz
ClientScriptOpCode._if_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5000);

// 855 obf: bootstrap.cbk._rfz._bbz
ClientScriptOpCode._cc_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5000);

// 855 obf: bootstrap.bxe.g
const method_5001 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnVarTransmit, arg3, false, true);
};

// 855 obf: bootstrap.cbk._rmw._bbz
ClientScriptOpCode._if_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5001);

// 855 obf: bootstrap.cbk._rfx._bbz
ClientScriptOpCode._cc_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5001);

// 855 obf: bootstrap.bxe.m
const method_5002 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnVarcTransmit, arg3, false, true);
};

// 855 obf: bootstrap.cbk._rod._bbz
ClientScriptOpCode._if_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5002);

// 855 obf: bootstrap.cbk._rhg._bbz
ClientScriptOpCode._cc_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5002);

// 855 obf: bootstrap.bxe.y
const method_5003 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnVarcStrTransmit, arg3, false, true);
};

// 855 obf: bootstrap.cbk._rof._bbz
ClientScriptOpCode._if_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5003);

// 855 obf: bootstrap.cbk._rhi._bbz
ClientScriptOpCode._cc_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5003);

// 855 obf: bootstrap.bxe.C
const method_5004 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnOpt, arg3, false, false);
};

// 855 obf: bootstrap.cbk._roh._bbz
ClientScriptOpCode._if_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5004);

// 855 obf: bootstrap.cbk._rhk._bbz
ClientScriptOpCode._cc_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5004);

// 855 obf: bootstrap.bxe.O
const method_5005 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2061, arg3, false, true);
};

// 855 obf: bootstrap.cbk._rnm._bbz
ClientScriptOpCode._if_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5005);

// 855 obf: bootstrap.cbk._rgl._bbz
ClientScriptOpCode._cc_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5005);

// 855 obf: bootstrap.bxe.R
const method_5006 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2067, arg3, false, true);
};

// 855 obf: bootstrap.cbk._rnu._bbz
ClientScriptOpCode._if_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5006);

// 855 obf: bootstrap.cbk._rgt._bbz
ClientScriptOpCode._cc_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5006);

// 855 obf: bootstrap.bxe.Y
const method_5007 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2068, arg3, false, true);
};

// 855 obf: bootstrap.cbk._rnv._bbz
ClientScriptOpCode._if_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5007);

// 855 obf: bootstrap.cbk._rgv._bbz
ClientScriptOpCode._cc_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5007);

// 855 obf: bootstrap.bxe.I
const method_5008 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2069, arg3, false, true);
};

// 855 obf: bootstrap.cbk._roj._bbz
ClientScriptOpCode._if_setonclansettingstransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5008);

// 855 obf: bootstrap.cbk._rhm._bbz
ClientScriptOpCode._cc_setonclansettingstransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5008);

// 855 obf: bootstrap.bxe.aa
const method_5009 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2070, arg3, false, true);
};

// 855 obf: bootstrap.cbk._rol._bbz
ClientScriptOpCode._if_setonclanchanneltransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5009);

// 855 obf: bootstrap.cbk._rhn._bbz
ClientScriptOpCode._cc_setonclanchanneltransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5009);

// 855 obf: bootstrap.bxe.X
const method_5010 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnTargetEnter, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rnj._bbz
ClientScriptOpCode._if_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5010);

// 855 obf: bootstrap.cbk._rgi._bbz
ClientScriptOpCode._cc_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5010);

// 855 obf: bootstrap.bxe.e
const method_5011 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnTargetLeave, arg3, true, false);
};

// 855 obf: bootstrap.cbk._rmv._bbz
ClientScriptOpCode._if_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5011);

// 855 obf: bootstrap.cbk._rfv._bbz
ClientScriptOpCode._cc_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5011);

// 855 obf: bootstrap.bxe.U
const method_5012 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnInvTransmit, arg3, false, true);
};

// 855 obf: bootstrap.cbk._rng._bbz
ClientScriptOpCode._if_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5012);

// 855 obf: bootstrap.cbk._rge._bbz
ClientScriptOpCode._cc_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5012);

// 855 obf: bootstrap.bxe.G
const method_5013 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.setOnStatTransmit, arg3, false, true);
};

// 855 obf: bootstrap.cbk._rni._bbz
ClientScriptOpCode._if_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5013);

// 855 obf: bootstrap.cbk._rgg._bbz
ClientScriptOpCode._cc_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5013);

// 855 obf: bootstrap.bxe.Q
const method_5014 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2072, arg3, false, true);
};

// 855 obf: bootstrap.cbk._roa._bbz
ClientScriptOpCode._if_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5014);

// 855 obf: bootstrap.cbk._rhb._bbz
ClientScriptOpCode._cc_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5014);

// 855 obf: bootstrap.bxe.c
const method_5015 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2071, arg3, false, true);
};

// 855 obf: bootstrap.cbk._rnw._bbz
ClientScriptOpCode._if_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5015);

// 855 obf: bootstrap.cbk._rgx._bbz
ClientScriptOpCode._cc_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5015);

// 855 obf: bootstrap.bxe.B
const method_5016 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2073, arg3, false, false);
};

// 855 obf: bootstrap.cbk._rnx._bbz
ClientScriptOpCode._if_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5016);

// 855 obf: bootstrap.cbk._rgy._bbz
ClientScriptOpCode._cc_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5016);

// 855 obf: bootstrap.bxe.P
const method_5017 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2060, arg3, false, true);
};

// 855 obf: bootstrap.cbk._rom._bbz
ClientScriptOpCode._if_setonvarclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5017);

// 855 obf: bootstrap.cbk._rho._bbz
ClientScriptOpCode._cc_setonvarclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5017);

// 855 obf: bootstrap.bxe.s
const method_5018 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2077, arg3, false, true);
};

// 855 obf: bootstrap.cbk._roo._bbz
ClientScriptOpCode._if_setonplayergrouptransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5018);

// 855 obf: bootstrap.cbk._rhq._bbz
ClientScriptOpCode._cc_setonplayergrouptransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5018);

// 855 obf: bootstrap.bxe.i
const method_5019 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2078, arg3, false, true);
};

// 855 obf: bootstrap.cbk._rop._bbz
ClientScriptOpCode._if_setonplayergroupvarptransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5019);

// 855 obf: bootstrap.cbk._rhs._bbz
ClientScriptOpCode._cc_setonplayergroupvarptransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5019);

// 855 obf: bootstrap.bxe.o
const method_5020 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whg
        longStack: unknown[];
        // 855 obf: bootstrap._whh
        longStackPointer: number;
    }
): void => {
    method_4978(arg0, arg1, arg1.method_2079, arg3, false, true);
};

// 855 obf: bootstrap.cbk._roq._bbz
ClientScriptOpCode._if_setoncameraupdatetransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5020);

// 855 obf: bootstrap.cbk._rhu._bbz
ClientScriptOpCode._cc_setoncameraupdatetransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 855 obf: bootstrap._whf
                    field_2760: unknown[];
                    // 855 obf: bootstrap._tv
                    field_2761: number;
                    // 855 obf: bootstrap._whe
                    field_2758: unknown[];
                    // 855 obf: bootstrap._tu
                    field_2759: number;
                    // 855 obf: bootstrap._whg
                    longStack: unknown[];
                    // 855 obf: bootstrap._whh
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5020);

// 855 obf: bootstrap.bxe.E
const method_5021 = (
    arg0: {
        // 855 obf: bootstrap._hou
        method_2169: () => void;
    },
    arg1?: unknown,
    arg2?: unknown,
    arg3?: unknown
): void => {
    arg0.method_2169();
};

// 855 obf: bootstrap.cbk._ros._bbz
ClientScriptOpCode._if_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6386 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 855 obf: bootstrap._hou
                    method_2169: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_5021);

// 855 obf: bootstrap.cbk._rhw._bbz
ClientScriptOpCode._cc_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6385 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 855 obf: bootstrap._hou
                    method_2169: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_5021);
