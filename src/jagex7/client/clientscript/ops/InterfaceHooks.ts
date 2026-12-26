import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientScriptHelpers } from '../ClientScriptHelpers';
import { InterfaceCore } from './InterfaceCore';

// 789 obf: bootstrap.byo.A
let field_6303: unknown;
// 789 obf: bootstrap.byo.h
let field_6304: unknown;
// 789 obf: bootstrap.byo.i
let field_6305: unknown;
// 789 obf: bootstrap.byo.O
let field_6306: unknown;
// 789 obf: bootstrap.byo.N
let field_6307: unknown;

// 789 obf: bootstrap.byo.K
// 789 obf: bootstrap.byo
export class InterfaceHooks {
    private constructor() {}

    // 789 obf: bootstrap.byo._bi
    static method_27(arg0: unknown, arg1: unknown, arg2: unknown): void {
        field_6303 = arg0;
        field_6304 = arg1;
        field_6305 = arg2;
        field_6306 = InterfaceCore.method_3626;
        field_6307 = InterfaceCore.method_3628;
    }
}

// 789 obf: bootstrap.byo.b
const method_5010 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: {
        call: (
            arg0: HookProperties,
            arg1: {
                field_3014: { isObject: unknown; isInteger: unknown; field_3963: unknown; value: unknown }[];
                scriptID: unknown;
            } | null,
            arg2: Int32Array | null
        ) => void;
    },
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    },
    arg4: boolean,
    arg5: boolean
): void => {
    let var1 = arg3.field_2155[--arg3.field_2156];
    const var2 = method_5011(
        var1 as {
            // 789 obf: bootstrap.length
            length: number;

            // 789 obf: bootstrap.charAt
            charAt: (arg0: number) => string;
        },
        arg3
    );
    if ((var1 as { endsWith: (arg0: string) => unknown }).endsWith('Y')) {
        var1 = (var1 as { slice: (arg0: number, arg1: number) => unknown }).slice(0, -1);
    }
    arg2.call(
        arg1,
        method_5012(
            var1 as {
                // 789 obf: bootstrap.length
                length: number;

                // 789 obf: bootstrap.charAt
                charAt: (arg0: number) => string;
            },
            arg3
        ),
        var2
    );
    arg1.method_2450(arg4, arg5);
};

// 789 obf: bootstrap.byo.k
const method_5011 = (
    arg0: {
        // 789 obf: bootstrap.length
        length: number;

        // 789 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
    }
) => {
    let var1: Int32Array | null = null;
    if (arg0.length > 0 && arg0.charAt(arg0.length - 1) === 'Y') {
        let var2 = arg1.field_2153[--arg1.field_2154];
        if ((var2 as number) > 0) {
            var1 = new Int32Array(var2 as Iterable<number>);
            while ((var2 as number)-- > 0) {
                var1[var2 as number] = arg1.field_2153[--arg1.field_2154] as number;
            }
        }
    }
    return var1;
};

// 789 obf: bootstrap.byo.T
const method_5012 = (
    arg0: {
        // 789 obf: bootstrap.length
        length: number;

        // 789 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
) => {
    const var1 = {
        field_3014: new Array<{ isObject: boolean; isInteger: boolean; field_3963: boolean; value: unknown }>(arg0.length)
    } as {
        // 789 obf: bootstrap._hki
        field_3014: { isObject: boolean; isInteger: boolean; field_3963: boolean; value: unknown }[];
        // 789 obf: bootstrap.scriptID
        scriptID: unknown;
    };

    for (let var2 = var1.field_3014.length - 1; var2 >= 0; var2--) {
        if (arg0.charAt(var2) === 's') {
            var1.field_3014[var2] = {
                isObject: true,
                isInteger: false,
                field_3963: false,
                value: arg1.field_2155[--arg1.field_2156]
            };
        } else if (arg0.charAt(var2) === '§') {
            var1.field_3014[var2] = {
                isObject: false,
                isInteger: false,
                field_3963: true,
                value: arg1.longStack[--arg1.longStackPointer]
            };
        } else {
            var1.field_3014[var2] = {
                isObject: false,
                isInteger: true,
                field_3963: false,
                value: arg1.field_2153[--arg1.field_2154]
            };
        }
    }
    var1.scriptID = arg1.field_2153[--arg1.field_2154];
    if (var1.scriptID !== -1) {
        ClientScriptHelpers.method_3541(var1.scriptID as number, false);
        return var1;
    } else {
        return null;
    }
};

// 789 obf: bootstrap.byo.o
const method_5013 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2530, arg3, false, false);
};

// 789 obf: bootstrap.ww._quj._bbn
ClientScriptOpCode._if_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5013);

// 789 obf: bootstrap.ww._qno._bbn
ClientScriptOpCode._cc_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5013);

// 789 obf: bootstrap.byo.B
const method_5014 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2470, arg3, true, false);
};

// 789 obf: bootstrap.ww._qte._bbn
ClientScriptOpCode._if_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5014);

// 789 obf: bootstrap.ww._qmj._bbn
ClientScriptOpCode._cc_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5014);

// 789 obf: bootstrap.byo.d
const method_5015 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2472, arg3, true, false);
};

// 789 obf: bootstrap.ww._qtm._bbn
ClientScriptOpCode._if_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5015);

// 789 obf: bootstrap.ww._qmq._bbn
ClientScriptOpCode._cc_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5015);

// 789 obf: bootstrap.byo.n
const method_5016 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2458, arg3, true, false);
};

// 789 obf: bootstrap.ww._qtn._bbn
ClientScriptOpCode._if_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5016);

// 789 obf: bootstrap.ww._qmr._bbn
ClientScriptOpCode._cc_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5016);

// 789 obf: bootstrap.byo.U
const method_5017 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2464, arg3, true, false);
};

// 789 obf: bootstrap.ww._qtb._bbn
ClientScriptOpCode._if_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5017);

// 789 obf: bootstrap.ww._qmh._bbn
ClientScriptOpCode._cc_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5017);

// 789 obf: bootstrap.byo.E
const method_5018 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2468, arg3, true, false);
};

// 789 obf: bootstrap.ww._qtc._bbn
ClientScriptOpCode._if_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5018);

// 789 obf: bootstrap.ww._qmi._bbn
ClientScriptOpCode._cc_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5018);

// 789 obf: bootstrap.byo.J
const method_5019 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2466, arg3, true, false);
};

// 789 obf: bootstrap.ww._qto._bbn
ClientScriptOpCode._if_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5019);

// 789 obf: bootstrap.ww._qmt._bbn
ClientScriptOpCode._cc_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5019);

// 789 obf: bootstrap.byo.D
const method_5020 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2456, arg3, true, false);
};

// 789 obf: bootstrap.ww._qsx._bbn
ClientScriptOpCode._if_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5020);

// 789 obf: bootstrap.ww._qme._bbn
ClientScriptOpCode._cc_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5020);

// 789 obf: bootstrap.byo.m
const method_5021 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2460, arg3, true, false);
};

// 789 obf: bootstrap.ww._qta._bbn
ClientScriptOpCode._if_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5021);

// 789 obf: bootstrap.ww._qmg._bbn
ClientScriptOpCode._cc_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5021);

// 789 obf: bootstrap.byo.g
const method_5022 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2462, arg3, true, false);
};

// 789 obf: bootstrap.ww._qsy._bbn
ClientScriptOpCode._if_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5022);

// 789 obf: bootstrap.ww._qmf._bbn
ClientScriptOpCode._cc_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5022);

// 789 obf: bootstrap.byo.M
const method_5023 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2507, arg3, true, false);
};

// 789 obf: bootstrap.ww._qtv._bbn
ClientScriptOpCode._if_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5023);

// 789 obf: bootstrap.ww._qna._bbn
ClientScriptOpCode._cc_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5023);

// 789 obf: bootstrap.byo.u
const method_5024 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2511, arg3, true, false);
};

// 789 obf: bootstrap.ww._qtx._bbn
ClientScriptOpCode.field_2052.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5024);

// 789 obf: bootstrap.ww._qnd._bbn
ClientScriptOpCode.field_2035.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5024);

// 789 obf: bootstrap.byo.z
const method_5025 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2501, arg3, false, false);
};

// 789 obf: bootstrap.ww._qti._bbn
ClientScriptOpCode._if_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5025);

// 789 obf: bootstrap.ww._qmo._bbn
ClientScriptOpCode._cc_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5025);

// 789 obf: bootstrap.byo.C
const method_5026 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2529, arg3, false, false);
};

// 789 obf: bootstrap.ww._quh._bbn
ClientScriptOpCode._if_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5026);

// 789 obf: bootstrap.ww._qnm._bbn
ClientScriptOpCode._cc_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5026);

// 789 obf: bootstrap.byo.r
const method_5027 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2527, arg3, false, false);
};

// 789 obf: bootstrap.ww._quf._bbn
ClientScriptOpCode._if_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5027);

// 789 obf: bootstrap.ww._qnk._bbn
ClientScriptOpCode._cc_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5027);

// 789 obf: bootstrap.byo.a
const method_5028 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2503, arg3, false, false);
};

// 789 obf: bootstrap.ww._qtk._bbn
ClientScriptOpCode._if_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5028);

// 789 obf: bootstrap.ww._qmp._bbn
ClientScriptOpCode._cc_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5028);

// 789 obf: bootstrap.byo.f
const method_5029 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2478, arg3, false, true);
};

// 789 obf: bootstrap.ww._qth._bbn
ClientScriptOpCode._if_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5029);

// 789 obf: bootstrap.ww._qmn._bbn
ClientScriptOpCode._cc_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5029);

// 789 obf: bootstrap.byo.j
const method_5030 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2490, arg3, false, true);
};

// 789 obf: bootstrap.ww._qul._bbn
ClientScriptOpCode._if_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5030);

// 789 obf: bootstrap.ww._qnq._bbn
ClientScriptOpCode._cc_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5030);

// 789 obf: bootstrap.byo.q
const method_5031 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2494, arg3, false, true);
};

// 789 obf: bootstrap.ww._qun._bbn
ClientScriptOpCode._if_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5031);

// 789 obf: bootstrap.ww._qns._bbn
ClientScriptOpCode._cc_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5031);

// 789 obf: bootstrap.byo.t
const method_5032 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2505, arg3, false, false);
};

// 789 obf: bootstrap.ww._quo._bbn
ClientScriptOpCode._if_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5032);

// 789 obf: bootstrap.ww._qnu._bbn
ClientScriptOpCode._cc_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5032);

// 789 obf: bootstrap.byo.F
const method_5033 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2508, arg3, false, true);
};

// 789 obf: bootstrap.ww._qtw._bbn
ClientScriptOpCode._if_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5033);

// 789 obf: bootstrap.ww._qnc._bbn
ClientScriptOpCode._cc_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5033);

// 789 obf: bootstrap.byo.I
const method_5034 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2513, arg3, false, true);
};

// 789 obf: bootstrap.ww._qty._bbn
ClientScriptOpCode._if_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5034);

// 789 obf: bootstrap.ww._qne._bbn
ClientScriptOpCode._cc_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5034);

// 789 obf: bootstrap.byo.R
const method_5035 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2515, arg3, false, true);
};

// 789 obf: bootstrap.ww._qua._bbn
ClientScriptOpCode._if_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5035);

// 789 obf: bootstrap.ww._qng._bbn
ClientScriptOpCode._cc_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5035);

// 789 obf: bootstrap.byo.y
const method_5036 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2517, arg3, false, true);
};

// 789 obf: bootstrap.ww._qup._bbn
ClientScriptOpCode.field_2053.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5036);

// 789 obf: bootstrap.ww._qnw._bbn
ClientScriptOpCode.field_2036.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5036);

// 789 obf: bootstrap.byo.S
const method_5037 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2519, arg3, false, true);
};

// 789 obf: bootstrap.ww._quq._bbn
ClientScriptOpCode.field_2054.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5037);

// 789 obf: bootstrap.ww._qnx._bbn
ClientScriptOpCode.field_2037.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5037);

// 789 obf: bootstrap.byo.Q
const method_5038 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2474, arg3, true, false);
};

// 789 obf: bootstrap.ww._qtt._bbn
ClientScriptOpCode._if_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5038);

// 789 obf: bootstrap.ww._qmy._bbn
ClientScriptOpCode._cc_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5038);

// 789 obf: bootstrap.byo.e
const method_5039 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2476, arg3, true, false);
};

// 789 obf: bootstrap.ww._qtg._bbn
ClientScriptOpCode._if_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5039);

// 789 obf: bootstrap.ww._qml._bbn
ClientScriptOpCode._cc_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5039);

// 789 obf: bootstrap.byo.L
const method_5040 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2482, arg3, false, true);
};

// 789 obf: bootstrap.ww._qtq._bbn
ClientScriptOpCode._if_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5040);

// 789 obf: bootstrap.ww._qmu._bbn
ClientScriptOpCode._cc_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5040);

// 789 obf: bootstrap.byo.x
const method_5041 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2486, arg3, false, true);
};

// 789 obf: bootstrap.ww._qts._bbn
ClientScriptOpCode._if_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5041);

// 789 obf: bootstrap.ww._qmw._bbn
ClientScriptOpCode._cc_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5041);

// 789 obf: bootstrap.byo.H
const method_5042 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2523, arg3, false, true);
};

// 789 obf: bootstrap.ww._qug._bbn
ClientScriptOpCode._if_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5042);

// 789 obf: bootstrap.ww._qnl._bbn
ClientScriptOpCode._cc_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5042);

// 789 obf: bootstrap.byo.c
const method_5043 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2521, arg3, false, true);
};

// 789 obf: bootstrap.ww._quc._bbn
ClientScriptOpCode._if_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5043);

// 789 obf: bootstrap.ww._qnh._bbn
ClientScriptOpCode._cc_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5043);

// 789 obf: bootstrap.byo.s
const method_5044 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2525, arg3, false, false);
};

// 789 obf: bootstrap.ww._qud._bbn
ClientScriptOpCode._if_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5044);

// 789 obf: bootstrap.ww._qnj._bbn
ClientScriptOpCode._cc_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5044);

// 789 obf: bootstrap.byo.G
const method_5045 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vfa
        longStack: unknown[];
        // 789 obf: bootstrap._vfb
        longStackPointer: number;
    }
): void => {
    method_5010(arg0, arg1, arg1.method_2499, arg3, false, true);
};

// 789 obf: bootstrap.ww._qur._bbn
ClientScriptOpCode.field_2055.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5045);

// 789 obf: bootstrap.ww._qnz._bbn
ClientScriptOpCode.field_2038.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 789 obf: bootstrap._vey
                    field_2155: unknown[];
                    // 789 obf: bootstrap._tf
                    field_2156: number;
                    // 789 obf: bootstrap._vew
                    field_2153: unknown[];
                    // 789 obf: bootstrap._td
                    field_2154: number;
                    // 789 obf: bootstrap._vfa
                    longStack: unknown[];
                    // 789 obf: bootstrap._vfb
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5045);

// 789 obf: bootstrap.byo.v
const method_5046 = (
    arg0: {
        // 789 obf: bootstrap._hkm
        method_2623: () => void;
    },
    arg1?: unknown,
    arg2?: unknown,
    arg3?: unknown
): void => {
    arg0.method_2623();
};

// 789 obf: bootstrap.ww._qus._bbn
ClientScriptOpCode._if_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6307 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 789 obf: bootstrap._hkm
                    method_2623: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_5046);

// 789 obf: bootstrap.ww._qob._bbn
ClientScriptOpCode._cc_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6306 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 789 obf: bootstrap._hkm
                    method_2623: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_5046);
