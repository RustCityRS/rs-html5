import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientScriptHelpers } from '../ClientScriptHelpers';
import { InterfaceCore } from './InterfaceCore';

// 854 obf: bootstrap.bxb.u
let field_6460: unknown;
// 854 obf: bootstrap.bxb.e
let field_6461: unknown;
// 854 obf: bootstrap.bxb.V
let field_6462: unknown;
// 854 obf: bootstrap.bxb.I
let field_6463: unknown;
// 854 obf: bootstrap.bxb.H
let field_6464: unknown;

// 854 obf: bootstrap.bxb.S
// 854 obf: bootstrap.bxb
export class InterfaceHooks {
    private constructor() {}

    // 854 obf: bootstrap.bxb._bg
    static method_1(arg0: unknown, arg1: unknown, arg2: unknown): void {
        field_6460 = arg0;
        field_6461 = arg1;
        field_6462 = arg2;
        field_6463 = InterfaceCore.method_2743;
        field_6464 = InterfaceCore.method_2745;
    }
}

// 854 obf: bootstrap.bxb.b
const method_5121 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: {
        call: (
            arg0: HookProperties,
            arg1: { field_3240: { isObject: unknown; isInteger: unknown; isLong: unknown; value: unknown }[]; scriptID: unknown } | null,
            arg2: Int32Array | null
        ) => void;
    },
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    },
    arg4: boolean,
    arg5: boolean
): void => {
    let var1 = arg3.field_2645[--arg3.field_2646];
    const var2 = method_5122(
        var1 as {
            // 854 obf: bootstrap.length
            length: number;

            // 854 obf: bootstrap.charAt
            charAt: (arg0: number) => string;
        },
        arg3
    );
    if ((var1 as { endsWith: (arg0: string) => unknown }).endsWith('Y')) {
        var1 = (var1 as { slice: (arg0: number, arg1: number) => unknown }).slice(0, -1);
    }
    arg2.call(
        arg1,
        method_5123(
            var1 as {
                // 854 obf: bootstrap.length
                length: number;

                // 854 obf: bootstrap.charAt
                charAt: (arg0: number) => string;
            },
            arg3
        ),
        var2
    );
    arg1.method_2565(arg4, arg5);
};

// 854 obf: bootstrap.bxb.o
const method_5122 = (
    arg0: {
        // 854 obf: bootstrap.length
        length: number;

        // 854 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
    }
) => {
    let var1: Int32Array | null = null;
    if (arg0.length > 0 && arg0.charAt(arg0.length - 1) === 'Y') {
        let var2 = arg1.field_2643[--arg1.field_2644];
        if ((var2 as number) > 0) {
            var1 = new Int32Array(var2 as Iterable<number>);
            while ((var2 as number)-- > 0) {
                var1[var2 as number] = arg1.field_2643[--arg1.field_2644] as number;
            }
        }
    }
    return var1;
};

// 854 obf: bootstrap.bxb.ab
const method_5123 = (
    arg0: {
        // 854 obf: bootstrap.length
        length: number;

        // 854 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
) => {
    const var1 = {
        field_3240: new Array<{ isObject: boolean; isInteger: boolean; isLong: boolean; value: unknown }>(arg0.length)
    } as {
        // 854 obf: bootstrap._hoe
        field_3240: { isObject: boolean; isInteger: boolean; isLong: boolean; value: unknown }[];
        // 854 obf: bootstrap.scriptID
        scriptID: unknown;
    };

    for (let var2 = var1.field_3240.length - 1; var2 >= 0; var2--) {
        if (arg0.charAt(var2) === 's') {
            var1.field_3240[var2] = {
                isObject: true,
                isInteger: false,
                isLong: false,
                value: arg1.field_2645[--arg1.field_2646]
            };
        } else if (arg0.charAt(var2) === 'l') {
            var1.field_3240[var2] = {
                isObject: false,
                isInteger: false,
                isLong: true,
                value: arg1.longStack[--arg1.longStackPointer]
            };
        } else {
            var1.field_3240[var2] = {
                isObject: false,
                isInteger: true,
                isLong: false,
                value: arg1.field_2643[--arg1.field_2644]
            };
        }
    }
    var1.scriptID = arg1.field_2643[--arg1.field_2644];
    if (var1.scriptID !== -1) {
        ClientScriptHelpers.method_2730(var1.scriptID as number, false);
        return var1;
    } else {
        return null;
    }
};

// 854 obf: bootstrap.bxb.v
const method_5124 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2585, arg3, false, false);
};

// 854 obf: bootstrap.zv._roq._bcb
ClientScriptOpCode._if_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5124);

// 854 obf: bootstrap.zv._rhl._bcb
ClientScriptOpCode._cc_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5124);

// 854 obf: bootstrap.bxb.J
const method_5125 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnDrag, arg3, true, false);
};

// 854 obf: bootstrap.zv._rnb._bcb
ClientScriptOpCode._if_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5125);

// 854 obf: bootstrap.zv._rfx._bcb
ClientScriptOpCode._cc_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5125);

// 854 obf: bootstrap.bxb.d
const method_5126 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnDragComplete, arg3, true, false);
};

// 854 obf: bootstrap.zv._rni._bcb
ClientScriptOpCode._if_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5126);

// 854 obf: bootstrap.zv._rgg._bcb
ClientScriptOpCode._cc_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5126);

// 854 obf: bootstrap.bxb.t
const method_5127 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnClickRepeat, arg3, true, false);
};

// 854 obf: bootstrap.zv._rnk._bcb
ClientScriptOpCode._if_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5127);

// 854 obf: bootstrap.zv._rgi._bcb
ClientScriptOpCode._cc_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5127);

// 854 obf: bootstrap.bxb.ac
const method_5128 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnMouseOver, arg3, true, false);
};

// 854 obf: bootstrap.zv._rmx._bcb
ClientScriptOpCode._if_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5128);

// 854 obf: bootstrap.zv._rft._bcb
ClientScriptOpCode._cc_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5128);

// 854 obf: bootstrap.bxb.M
const method_5129 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnMouseLeave, arg3, true, false);
};

// 854 obf: bootstrap.zv._rmz._bcb
ClientScriptOpCode._if_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5129);

// 854 obf: bootstrap.zv._rfv._bcb
ClientScriptOpCode._cc_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5129);

// 854 obf: bootstrap.bxb.R
const method_5130 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnMouseRepeat, arg3, true, false);
};

// 854 obf: bootstrap.zv._rnm._bcb
ClientScriptOpCode._if_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5130);

// 854 obf: bootstrap.zv._rgj._bcb
ClientScriptOpCode._cc_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5130);

// 854 obf: bootstrap.bxb.L
const method_5131 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnClick, arg3, true, false);
};

// 854 obf: bootstrap.zv._rmr._bcb
ClientScriptOpCode._if_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5131);

// 854 obf: bootstrap.zv._rfp._bcb
ClientScriptOpCode._cc_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5131);

// 854 obf: bootstrap.bxb.s
const method_5132 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnRelease, arg3, true, false);
};

// 854 obf: bootstrap.zv._rmv._bcb
ClientScriptOpCode._if_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5132);

// 854 obf: bootstrap.zv._rfr._bcb
ClientScriptOpCode._cc_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5132);

// 854 obf: bootstrap.bxb.i
const method_5133 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnHold, arg3, true, false);
};

// 854 obf: bootstrap.zv._rmt._bcb
ClientScriptOpCode._if_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5133);

// 854 obf: bootstrap.zv._rfq._bcb
ClientScriptOpCode._cc_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5133);

// 854 obf: bootstrap.bxb.U
const method_5134 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnScrollWheel, arg3, true, false);
};

// 854 obf: bootstrap.zv._rnt._bcb
ClientScriptOpCode._if_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5134);

// 854 obf: bootstrap.zv._rgp._bcb
ClientScriptOpCode._cc_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5134);

// 854 obf: bootstrap.bxb.B
const method_5135 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2571, arg3, true, false);
};

// 854 obf: bootstrap.zv._rnv._bcb
ClientScriptOpCode._if_setonkey.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5135);

// 854 obf: bootstrap.zv._rgs._bcb
ClientScriptOpCode._cc_setonkey.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5135);

// 854 obf: bootstrap.bxb.D
const method_5136 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2572, arg3, true, false);
};

// 854 obf: bootstrap.zv._rnw._bcb
ClientScriptOpCode._if_setongamepadbutton.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5136);

// 854 obf: bootstrap.zv._rgt._bcb
ClientScriptOpCode._cc_setongamepadbutton.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5136);

// 854 obf: bootstrap.bxb.m
const method_5137 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2573, arg3, true, false);
};

// 854 obf: bootstrap.zv._rnx._bcb
ClientScriptOpCode._if_setongamepadbuttonheld.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5137);

// 854 obf: bootstrap.zv._rgv._bcb
ClientScriptOpCode._cc_setongamepadbuttonheld.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5137);

// 854 obf: bootstrap.bxb.q
const method_5138 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2574, arg3, true, false);
};

// 854 obf: bootstrap.zv._rny._bcb
ClientScriptOpCode._if_setongamepadaxis.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5138);

// 854 obf: bootstrap.zv._rgx._bcb
ClientScriptOpCode._cc_setongamepadaxis.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5138);

// 854 obf: bootstrap.bxb.W
const method_5139 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2575, arg3, true, false);
};

// 854 obf: bootstrap.zv._roa._bcb
ClientScriptOpCode._if_setongamepadtrigger.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5139);

// 854 obf: bootstrap.zv._rgy._bcb
ClientScriptOpCode._cc_setongamepadtrigger.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5139);

// 854 obf: bootstrap.bxb.G
const method_5140 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnTimer, arg3, false, false);
};

// 854 obf: bootstrap.zv._rng._bcb
ClientScriptOpCode._if_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5140);

// 854 obf: bootstrap.zv._rge._bcb
ClientScriptOpCode._cc_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5140);

// 854 obf: bootstrap.bxb.K
const method_5141 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2584, arg3, false, false);
};

// 854 obf: bootstrap.zv._roo._bcb
ClientScriptOpCode._if_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5141);

// 854 obf: bootstrap.zv._rhj._bcb
ClientScriptOpCode._cc_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5141);

// 854 obf: bootstrap.bxb.y
const method_5142 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2583, arg3, false, false);
};

// 854 obf: bootstrap.zv._rok._bcb
ClientScriptOpCode._if_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5142);

// 854 obf: bootstrap.zv._rhg._bcb
ClientScriptOpCode._cc_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5142);

// 854 obf: bootstrap.bxb.a
const method_5143 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnOp, arg3, false, false);
};

// 854 obf: bootstrap.zv._rnh._bcb
ClientScriptOpCode._if_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5143);

// 854 obf: bootstrap.zv._rgf._bcb
ClientScriptOpCode._cc_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5143);

// 854 obf: bootstrap.bxb.h
const method_5144 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnVarTransmit, arg3, false, true);
};

// 854 obf: bootstrap.zv._rne._bcb
ClientScriptOpCode._if_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5144);

// 854 obf: bootstrap.zv._rgd._bcb
ClientScriptOpCode._cc_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5144);

// 854 obf: bootstrap.bxb.k
const method_5145 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnVarcTransmit, arg3, false, true);
};

// 854 obf: bootstrap.zv._ror._bcb
ClientScriptOpCode._if_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5145);

// 854 obf: bootstrap.zv._rhm._bcb
ClientScriptOpCode._cc_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5145);

// 854 obf: bootstrap.bxb.x
const method_5146 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnVarcStrTransmit, arg3, false, true);
};

// 854 obf: bootstrap.zv._rot._bcb
ClientScriptOpCode._if_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5146);

// 854 obf: bootstrap.zv._rhn._bcb
ClientScriptOpCode._cc_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5146);

// 854 obf: bootstrap.bxb.A
const method_5147 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnOpt, arg3, false, false);
};

// 854 obf: bootstrap.zv._rou._bcb
ClientScriptOpCode._if_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5147);

// 854 obf: bootstrap.zv._rho._bcb
ClientScriptOpCode._cc_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5147);

// 854 obf: bootstrap.bxb.N
const method_5148 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2570, arg3, false, true);
};

// 854 obf: bootstrap.zv._rnu._bcb
ClientScriptOpCode._if_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5148);

// 854 obf: bootstrap.zv._rgq._bcb
ClientScriptOpCode._cc_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5148);

// 854 obf: bootstrap.bxb.Q
const method_5149 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2576, arg3, false, true);
};

// 854 obf: bootstrap.zv._roc._bcb
ClientScriptOpCode._if_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5149);

// 854 obf: bootstrap.zv._rgz._bcb
ClientScriptOpCode._cc_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5149);

// 854 obf: bootstrap.bxb.Y
const method_5150 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2577, arg3, false, true);
};

// 854 obf: bootstrap.zv._roe._bcb
ClientScriptOpCode._if_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5150);

// 854 obf: bootstrap.zv._rhb._bcb
ClientScriptOpCode._cc_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5150);

// 854 obf: bootstrap.bxb.F
const method_5151 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2578, arg3, false, true);
};

// 854 obf: bootstrap.zv._roy._bcb
ClientScriptOpCode._if_setonclansettingstransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5151);

// 854 obf: bootstrap.zv._rhp._bcb
ClientScriptOpCode._cc_setonclansettingstransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5151);

// 854 obf: bootstrap.bxb.aa
const method_5152 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2579, arg3, false, true);
};

// 854 obf: bootstrap.zv._roz._bcb
ClientScriptOpCode._if_setonclanchanneltransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5152);

// 854 obf: bootstrap.zv._rhq._bcb
ClientScriptOpCode._cc_setonclanchanneltransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5152);

// 854 obf: bootstrap.bxb.X
const method_5153 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnTargetEnter, arg3, true, false);
};

// 854 obf: bootstrap.zv._rnr._bcb
ClientScriptOpCode._if_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5153);

// 854 obf: bootstrap.zv._rgn._bcb
ClientScriptOpCode._cc_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5153);

// 854 obf: bootstrap.bxb.g
const method_5154 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnTargetLeave, arg3, true, false);
};

// 854 obf: bootstrap.zv._rnd._bcb
ClientScriptOpCode._if_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5154);

// 854 obf: bootstrap.zv._rfz._bcb
ClientScriptOpCode._cc_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5154);

// 854 obf: bootstrap.bxb.T
const method_5155 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnInvTransmit, arg3, false, true);
};

// 854 obf: bootstrap.zv._rnn._bcb
ClientScriptOpCode._if_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5155);

// 854 obf: bootstrap.zv._rgl._bcb
ClientScriptOpCode._cc_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5155);

// 854 obf: bootstrap.bxb.E
const method_5156 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.setOnStatTransmit, arg3, false, true);
};

// 854 obf: bootstrap.zv._rnp._bcb
ClientScriptOpCode._if_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5156);

// 854 obf: bootstrap.zv._rgm._bcb
ClientScriptOpCode._cc_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5156);

// 854 obf: bootstrap.bxb.P
const method_5157 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2581, arg3, false, true);
};

// 854 obf: bootstrap.zv._rom._bcb
ClientScriptOpCode._if_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5157);

// 854 obf: bootstrap.zv._rhi._bcb
ClientScriptOpCode._cc_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5157);

// 854 obf: bootstrap.bxb.c
const method_5158 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2580, arg3, false, true);
};

// 854 obf: bootstrap.zv._rog._bcb
ClientScriptOpCode._if_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5158);

// 854 obf: bootstrap.zv._rhd._bcb
ClientScriptOpCode._cc_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5158);

// 854 obf: bootstrap.bxb.z
const method_5159 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2582, arg3, false, false);
};

// 854 obf: bootstrap.zv._roi._bcb
ClientScriptOpCode._if_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5159);

// 854 obf: bootstrap.zv._rhe._bcb
ClientScriptOpCode._cc_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5159);

// 854 obf: bootstrap.bxb.O
const method_5160 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2568, arg3, false, true);
};

// 854 obf: bootstrap.zv._rpa._bcb
ClientScriptOpCode._if_setonvarclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5160);

// 854 obf: bootstrap.zv._rhs._bcb
ClientScriptOpCode._cc_setonvarclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5160);

// 854 obf: bootstrap.bxb.r
const method_5161 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2586, arg3, false, true);
};

// 854 obf: bootstrap.zv._rpc._bcb
ClientScriptOpCode._if_setonplayergrouptransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5161);

// 854 obf: bootstrap.zv._rhu._bcb
ClientScriptOpCode._cc_setonplayergrouptransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5161);

// 854 obf: bootstrap.bxb.j
const method_5162 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2587, arg3, false, true);
};

// 854 obf: bootstrap.zv._rpe._bcb
ClientScriptOpCode._if_setonplayergroupvarptransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5162);

// 854 obf: bootstrap.zv._rhw._bcb
ClientScriptOpCode._cc_setonplayergroupvarptransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5162);

// 854 obf: bootstrap.bxb.n
const method_5163 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whu
        longStack: unknown[];
        // 854 obf: bootstrap._whw
        longStackPointer: number;
    }
): void => {
    method_5121(arg0, arg1, arg1.method_2588, arg3, false, true);
};

// 854 obf: bootstrap.zv._rpg._bcb
ClientScriptOpCode._if_setoncameraupdatetransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5163);

// 854 obf: bootstrap.zv._rhx._bcb
ClientScriptOpCode._cc_setoncameraupdatetransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 854 obf: bootstrap._whs
                    field_2645: unknown[];
                    // 854 obf: bootstrap._tq
                    field_2646: number;
                    // 854 obf: bootstrap._whq
                    field_2643: unknown[];
                    // 854 obf: bootstrap._tp
                    field_2644: number;
                    // 854 obf: bootstrap._whu
                    longStack: unknown[];
                    // 854 obf: bootstrap._whw
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5163);

// 854 obf: bootstrap.bxb.C
const method_5164 = (
    arg0: {
        // 854 obf: bootstrap._hoi
        method_2690: () => void;
    },
    arg1?: unknown,
    arg2?: unknown,
    arg3?: unknown
): void => {
    arg0.method_2690();
};

// 854 obf: bootstrap.zv._rpi._bcb
ClientScriptOpCode._if_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6464 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 854 obf: bootstrap._hoi
                    method_2690: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_5164);

// 854 obf: bootstrap.zv._rhy._bcb
ClientScriptOpCode._cc_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6463 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 854 obf: bootstrap._hoi
                    method_2690: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_5164);
