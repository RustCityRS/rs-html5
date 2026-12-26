import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientScriptHelpers } from '../ClientScriptHelpers';
import { InterfaceCore } from './InterfaceCore';

// 822 obf: bootstrap.ww.v
let field_6695: unknown;
// 822 obf: bootstrap.ww.i
let field_6696: unknown;
// 822 obf: bootstrap.ww.e
let field_6697: unknown;
// 822 obf: bootstrap.ww.K
let field_6698: unknown;
// 822 obf: bootstrap.ww.J
let field_6699: unknown;

// 822 obf: bootstrap.ww.P
// 822 obf: bootstrap.ww
export class InterfaceHooks {
    private constructor() {}

    // 822 obf: bootstrap.ww._bg
    static method_1(arg0: unknown, arg1: unknown, arg2: unknown): void {
        field_6695 = arg0;
        field_6696 = arg1;
        field_6697 = arg2;
        field_6698 = InterfaceCore.method_3671;
        field_6699 = InterfaceCore.method_3673;
    }
}

// 822 obf: bootstrap.ww.b
const method_5229 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: {
        call: (
            arg0: HookProperties,
            arg1: {
                field_3181: { isObject: unknown; isInteger: unknown; field_4092: unknown; value: unknown }[];
                scriptID: unknown;
            } | null,
            arg2: Int32Array | null
        ) => void;
    },
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    },
    arg4: boolean,
    arg5: boolean
): void => {
    let var1 = arg3.field_2681[--arg3.field_2682];
    const var2 = method_5230(
        var1 as {
            // 822 obf: bootstrap.length
            length: number;

            // 822 obf: bootstrap.charAt
            charAt: (arg0: number) => string;
        },
        arg3
    );
    if ((var1 as { endsWith: (arg0: string) => unknown }).endsWith('Y')) {
        var1 = (var1 as { slice: (arg0: number, arg1: number) => unknown }).slice(0, -1);
    }
    arg2.call(
        arg1,
        method_5231(
            var1 as {
                // 822 obf: bootstrap.length
                length: number;

                // 822 obf: bootstrap.charAt
                charAt: (arg0: number) => string;
            },
            arg3
        ),
        var2
    );
    arg1.method_2677(arg4, arg5);
};

// 822 obf: bootstrap.ww.n
const method_5230 = (
    arg0: {
        // 822 obf: bootstrap.length
        length: number;

        // 822 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
    }
) => {
    let var1: Int32Array | null = null;
    if (arg0.length > 0 && arg0.charAt(arg0.length - 1) === 'Y') {
        let var2 = arg1.field_2679[--arg1.field_2680];
        if ((var2 as number) > 0) {
            var1 = new Int32Array(var2 as Iterable<number>);
            while ((var2 as number)-- > 0) {
                var1[var2 as number] = arg1.field_2679[--arg1.field_2680] as number;
            }
        }
    }
    return var1;
};

// 822 obf: bootstrap.ww.W
const method_5231 = (
    arg0: {
        // 822 obf: bootstrap.length
        length: number;

        // 822 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
) => {
    const var1 = {
        field_3181: new Array<{ isObject: boolean; isInteger: boolean; field_4092: boolean; value: unknown }>(arg0.length)
    } as {
        // 822 obf: bootstrap._hnu
        field_3181: { isObject: boolean; isInteger: boolean; field_4092: boolean; value: unknown }[];
        // 822 obf: bootstrap.scriptID
        scriptID: unknown;
    };

    for (let var2 = var1.field_3181.length - 1; var2 >= 0; var2--) {
        if (arg0.charAt(var2) === 's') {
            var1.field_3181[var2] = {
                isObject: true,
                isInteger: false,
                field_4092: false,
                value: arg1.field_2681[--arg1.field_2682]
            };
        } else if (arg0.charAt(var2) === '§') {
            var1.field_3181[var2] = {
                isObject: false,
                isInteger: false,
                field_4092: true,
                value: arg1.longStack[--arg1.longStackPointer]
            };
        } else {
            var1.field_3181[var2] = {
                isObject: false,
                isInteger: true,
                field_4092: false,
                value: arg1.field_2679[--arg1.field_2680]
            };
        }
    }
    var1.scriptID = arg1.field_2679[--arg1.field_2680];
    if (var1.scriptID !== -1) {
        ClientScriptHelpers.method_3369(var1.scriptID as number, false);
        return var1;
    } else {
        return null;
    }
};

// 822 obf: bootstrap.ww.s
const method_5232 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2757, arg3, false, false);
};

// 822 obf: bootstrap.wt._rej._bcg
ClientScriptOpCode._if_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5232);

// 822 obf: bootstrap.wt._qxp._bcg
ClientScriptOpCode._cc_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5232);

// 822 obf: bootstrap.ww.E
const method_5233 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2697, arg3, true, false);
};

// 822 obf: bootstrap.wt._rdb._bcg
ClientScriptOpCode._if_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5233);

// 822 obf: bootstrap.wt._qwk._bcg
ClientScriptOpCode._cc_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5233);

// 822 obf: bootstrap.ww.d
const method_5234 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2699, arg3, true, false);
};

// 822 obf: bootstrap.wt._rdi._bcg
ClientScriptOpCode._if_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5234);

// 822 obf: bootstrap.wt._qwq._bcg
ClientScriptOpCode._cc_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5234);

// 822 obf: bootstrap.ww.r
const method_5235 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2685, arg3, true, false);
};

// 822 obf: bootstrap.wt._rdj._bcg
ClientScriptOpCode._if_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5235);

// 822 obf: bootstrap.wt._qws._bcg
ClientScriptOpCode._cc_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5235);

// 822 obf: bootstrap.ww.X
const method_5236 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2691, arg3, true, false);
};

// 822 obf: bootstrap.wt._rcz._bcg
ClientScriptOpCode._if_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5236);

// 822 obf: bootstrap.wt._qwg._bcg
ClientScriptOpCode._cc_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5236);

// 822 obf: bootstrap.ww.H
const method_5237 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2695, arg3, true, false);
};

// 822 obf: bootstrap.wt._rda._bcg
ClientScriptOpCode._if_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5237);

// 822 obf: bootstrap.wt._qwi._bcg
ClientScriptOpCode._cc_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5237);

// 822 obf: bootstrap.ww.O
const method_5238 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2693, arg3, true, false);
};

// 822 obf: bootstrap.wt._rdl._bcg
ClientScriptOpCode._if_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5238);

// 822 obf: bootstrap.wt._qwt._bcg
ClientScriptOpCode._cc_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5238);

// 822 obf: bootstrap.ww.G
const method_5239 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2683, arg3, true, false);
};

// 822 obf: bootstrap.wt._rcv._bcg
ClientScriptOpCode._if_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5239);

// 822 obf: bootstrap.wt._qwc._bcg
ClientScriptOpCode._cc_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5239);

// 822 obf: bootstrap.ww.q
const method_5240 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2687, arg3, true, false);
};

// 822 obf: bootstrap.wt._rcy._bcg
ClientScriptOpCode._if_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5240);

// 822 obf: bootstrap.wt._qwf._bcg
ClientScriptOpCode._cc_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5240);

// 822 obf: bootstrap.ww.j
const method_5241 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2689, arg3, true, false);
};

// 822 obf: bootstrap.wt._rcx._bcg
ClientScriptOpCode._if_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5241);

// 822 obf: bootstrap.wt._qwd._bcg
ClientScriptOpCode._cc_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5241);

// 822 obf: bootstrap.ww.R
const method_5242 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2734, arg3, true, false);
};

// 822 obf: bootstrap.wt._rdq._bcg
ClientScriptOpCode._if_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5242);

// 822 obf: bootstrap.wt._qwz._bcg
ClientScriptOpCode._cc_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5242);

// 822 obf: bootstrap.ww.z
const method_5243 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2738, arg3, true, false);
};

// 822 obf: bootstrap.wt._rdt._bcg
ClientScriptOpCode.field_2603.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5243);

// 822 obf: bootstrap.wt._qxc._bcg
ClientScriptOpCode.field_2591.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5243);

// 822 obf: bootstrap.ww.D
const method_5244 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2728, arg3, false, false);
};

// 822 obf: bootstrap.wt._rdg._bcg
ClientScriptOpCode._if_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5244);

// 822 obf: bootstrap.wt._qwo._bcg
ClientScriptOpCode._cc_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5244);

// 822 obf: bootstrap.ww.F
const method_5245 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2756, arg3, false, false);
};

// 822 obf: bootstrap.wt._reh._bcg
ClientScriptOpCode._if_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5245);

// 822 obf: bootstrap.wt._qxn._bcg
ClientScriptOpCode._cc_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5245);

// 822 obf: bootstrap.ww.u
const method_5246 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2754, arg3, false, false);
};

// 822 obf: bootstrap.wt._rec._bcg
ClientScriptOpCode._if_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5246);

// 822 obf: bootstrap.wt._qxk._bcg
ClientScriptOpCode._cc_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5246);

// 822 obf: bootstrap.ww.a
const method_5247 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2730, arg3, false, false);
};

// 822 obf: bootstrap.wt._rdh._bcg
ClientScriptOpCode._if_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5247);

// 822 obf: bootstrap.wt._qwp._bcg
ClientScriptOpCode._cc_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5247);

// 822 obf: bootstrap.ww.h
const method_5248 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2705, arg3, false, true);
};

// 822 obf: bootstrap.wt._rde._bcg
ClientScriptOpCode._if_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5248);

// 822 obf: bootstrap.wt._qwm._bcg
ClientScriptOpCode._cc_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5248);

// 822 obf: bootstrap.ww.m
const method_5249 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2717, arg3, false, true);
};

// 822 obf: bootstrap.wt._rek._bcg
ClientScriptOpCode._if_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5249);

// 822 obf: bootstrap.wt._qxq._bcg
ClientScriptOpCode._cc_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5249);

// 822 obf: bootstrap.ww.t
const method_5250 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2721, arg3, false, true);
};

// 822 obf: bootstrap.wt._rel._bcg
ClientScriptOpCode._if_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5250);

// 822 obf: bootstrap.wt._qxs._bcg
ClientScriptOpCode._cc_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5250);

// 822 obf: bootstrap.ww.y
const method_5251 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2732, arg3, false, false);
};

// 822 obf: bootstrap.wt._ren._bcg
ClientScriptOpCode._if_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5251);

// 822 obf: bootstrap.wt._qxu._bcg
ClientScriptOpCode._cc_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5251);

// 822 obf: bootstrap.ww.I
const method_5252 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2735, arg3, false, true);
};

// 822 obf: bootstrap.wt._rdr._bcg
ClientScriptOpCode._if_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5252);

// 822 obf: bootstrap.wt._qxa._bcg
ClientScriptOpCode._cc_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5252);

// 822 obf: bootstrap.ww.N
const method_5253 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2740, arg3, false, true);
};

// 822 obf: bootstrap.wt._rdv._bcg
ClientScriptOpCode._if_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5253);

// 822 obf: bootstrap.wt._qxe._bcg
ClientScriptOpCode._cc_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5253);

// 822 obf: bootstrap.ww.U
const method_5254 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2742, arg3, false, true);
};

// 822 obf: bootstrap.wt._rdx._bcg
ClientScriptOpCode._if_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5254);

// 822 obf: bootstrap.wt._qxf._bcg
ClientScriptOpCode._cc_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5254);

// 822 obf: bootstrap.ww.C
const method_5255 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2744, arg3, false, true);
};

// 822 obf: bootstrap.wt._reo._bcg
ClientScriptOpCode.field_2604.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5255);

// 822 obf: bootstrap.wt._qxv._bcg
ClientScriptOpCode.field_2592.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5255);

// 822 obf: bootstrap.ww.V
const method_5256 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2746, arg3, false, true);
};

// 822 obf: bootstrap.wt._rep._bcg
ClientScriptOpCode.field_2605.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5256);

// 822 obf: bootstrap.wt._qxw._bcg
ClientScriptOpCode.field_2593.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5256);

// 822 obf: bootstrap.ww.S
const method_5257 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2701, arg3, true, false);
};

// 822 obf: bootstrap.wt._rdp._bcg
ClientScriptOpCode._if_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5257);

// 822 obf: bootstrap.wt._qwx._bcg
ClientScriptOpCode._cc_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5257);

// 822 obf: bootstrap.ww.g
const method_5258 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2703, arg3, true, false);
};

// 822 obf: bootstrap.wt._rdc._bcg
ClientScriptOpCode._if_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5258);

// 822 obf: bootstrap.wt._qwl._bcg
ClientScriptOpCode._cc_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5258);

// 822 obf: bootstrap.ww.Q
const method_5259 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2709, arg3, false, true);
};

// 822 obf: bootstrap.wt._rdn._bcg
ClientScriptOpCode._if_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5259);

// 822 obf: bootstrap.wt._qwu._bcg
ClientScriptOpCode._cc_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5259);

// 822 obf: bootstrap.ww.B
const method_5260 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2713, arg3, false, true);
};

// 822 obf: bootstrap.wt._rdo._bcg
ClientScriptOpCode._if_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5260);

// 822 obf: bootstrap.wt._qwv._bcg
ClientScriptOpCode._cc_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5260);

// 822 obf: bootstrap.ww.M
const method_5261 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2750, arg3, false, true);
};

// 822 obf: bootstrap.wt._red._bcg
ClientScriptOpCode._if_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5261);

// 822 obf: bootstrap.wt._qxm._bcg
ClientScriptOpCode._cc_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5261);

// 822 obf: bootstrap.ww.c
const method_5262 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2748, arg3, false, true);
};

// 822 obf: bootstrap.wt._rdz._bcg
ClientScriptOpCode._if_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5262);

// 822 obf: bootstrap.wt._qxg._bcg
ClientScriptOpCode._cc_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5262);

// 822 obf: bootstrap.ww.x
const method_5263 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2752, arg3, false, false);
};

// 822 obf: bootstrap.wt._rea._bcg
ClientScriptOpCode._if_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5263);

// 822 obf: bootstrap.wt._qxi._bcg
ClientScriptOpCode._cc_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5263);

// 822 obf: bootstrap.ww.L
const method_5264 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2726, arg3, false, true);
};

// 822 obf: bootstrap.wt._reu._bcg
ClientScriptOpCode.field_2606.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5264);

// 822 obf: bootstrap.wt._qxx._bcg
ClientScriptOpCode.field_2594.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5264);

// 822 obf: bootstrap.ww.o
const method_5265 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2760, arg3, false, true);
};

// 822 obf: bootstrap.wt._rev._bcg
ClientScriptOpCode.field_2607.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5265);

// 822 obf: bootstrap.wt._qxz._bcg
ClientScriptOpCode.field_2595.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5265);

// 822 obf: bootstrap.ww.k
const method_5266 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuh
        longStack: unknown[];
        // 822 obf: bootstrap._vui
        longStackPointer: number;
    }
): void => {
    method_5229(arg0, arg1, arg1.method_2762, arg3, false, true);
};

// 822 obf: bootstrap.wt._rex._bcg
ClientScriptOpCode.field_2608.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5266);

// 822 obf: bootstrap.wt._qya._bcg
ClientScriptOpCode.field_2596.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 822 obf: bootstrap._vuf
                    field_2681: unknown[];
                    // 822 obf: bootstrap._tj
                    field_2682: number;
                    // 822 obf: bootstrap._vue
                    field_2679: unknown[];
                    // 822 obf: bootstrap._ti
                    field_2680: number;
                    // 822 obf: bootstrap._vuh
                    longStack: unknown[];
                    // 822 obf: bootstrap._vui
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5266);

// 822 obf: bootstrap.ww.A
const method_5267 = (
    arg0: {
        // 822 obf: bootstrap._hob
        method_2854: () => void;
    },
    arg1?: unknown,
    arg2?: unknown,
    arg3?: unknown
): void => {
    arg0.method_2854();
};

// 822 obf: bootstrap.wt._rey._bcg
ClientScriptOpCode._if_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6699 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 822 obf: bootstrap._hob
                    method_2854: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_5267);

// 822 obf: bootstrap.wt._qyc._bcg
ClientScriptOpCode._cc_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6698 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 822 obf: bootstrap._hob
                    method_2854: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_5267);
