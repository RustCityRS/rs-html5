import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientScriptHelpers } from '../ClientScriptHelpers';
import { InterfaceCore } from './InterfaceCore';

// 831 obf: bootstrap.bvd.G
let field_6389: unknown;
// 831 obf: bootstrap.bvd.n
let field_6390: unknown;
// 831 obf: bootstrap.bvd.Q
let field_6391: unknown;
// 831 obf: bootstrap.bvd.d
let field_6392: unknown;
// 831 obf: bootstrap.bvd.a
let field_6393: unknown;

// 831 obf: bootstrap.bvd.T
// 831 obf: bootstrap.bvd
export class InterfaceHooks {
    private constructor() {}

    // 831 obf: bootstrap.bvd._bg
    static method_21(arg0: unknown, arg1: unknown, arg2: unknown): void {
        field_6389 = arg0;
        field_6390 = arg1;
        field_6391 = arg2;
        field_6392 = InterfaceCore.method_2327;
        field_6393 = InterfaceCore.method_2329;
    }
}

// 831 obf: bootstrap.bvd.c
const method_4917 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: {
        call: (
            arg0: HookProperties,
            arg1: { field_2766: { isObject: unknown; isInteger: unknown; isLong: unknown; value: unknown }[]; scriptID: unknown } | null,
            arg2: Int32Array | null
        ) => void;
    },
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    },
    arg4: boolean,
    arg5: boolean
): void => {
    let var1 = arg3.field_641[--arg3.field_642];
    const var2 = method_4918(
        var1 as {
            // 831 obf: bootstrap.length
            length: number;

            // 831 obf: bootstrap.charAt
            charAt: (arg0: number) => string;
        },
        arg3
    );
    if ((var1 as { endsWith: (arg0: string) => unknown }).endsWith('Y')) {
        var1 = (var1 as { slice: (arg0: number, arg1: number) => unknown }).slice(0, -1);
    }
    arg2.call(
        arg1,
        method_4919(
            var1 as {
                // 831 obf: bootstrap.length
                length: number;

                // 831 obf: bootstrap.charAt
                charAt: (arg0: number) => string;
            },
            arg3
        ),
        var2
    );
    arg1.method_2187(arg4, arg5);
};

// 831 obf: bootstrap.bvd.r
const method_4918 = (
    arg0: {
        // 831 obf: bootstrap.length
        length: number;

        // 831 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
    }
) => {
    let var1: Int32Array | null = null;
    if (arg0.length > 0 && arg0.charAt(arg0.length - 1) === 'Y') {
        let var2 = arg1.field_639[--arg1.field_640];
        if ((var2 as number) > 0) {
            var1 = new Int32Array(var2 as Iterable<number>);
            while ((var2 as number)-- > 0) {
                var1[var2 as number] = arg1.field_639[--arg1.field_640] as number;
            }
        }
    }
    return var1;
};

// 831 obf: bootstrap.bvd.ab
const method_4919 = (
    arg0: {
        // 831 obf: bootstrap.length
        length: number;

        // 831 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
) => {
    const var1 = {
        field_2766: new Array<{ isObject: boolean; isInteger: boolean; isLong: boolean; value: unknown }>(arg0.length)
    } as {
        // 831 obf: bootstrap._hpx
        field_2766: { isObject: boolean; isInteger: boolean; isLong: boolean; value: unknown }[];
        // 831 obf: bootstrap.scriptID
        scriptID: unknown;
    };

    for (let var2 = var1.field_2766.length - 1; var2 >= 0; var2--) {
        if (arg0.charAt(var2) === 's') {
            var1.field_2766[var2] = {
                isObject: true,
                isInteger: false,
                isLong: false,
                value: arg1.field_641[--arg1.field_642]
            };
        } else if (arg0.charAt(var2) === 'l') {
            var1.field_2766[var2] = {
                isObject: false,
                isInteger: false,
                isLong: true,
                value: arg1.longStack[--arg1.longStackPointer]
            };
        } else {
            var1.field_2766[var2] = {
                isObject: false,
                isInteger: true,
                isLong: false,
                value: arg1.field_639[--arg1.field_640]
            };
        }
    }
    var1.scriptID = arg1.field_639[--arg1.field_640];
    if (var1.scriptID !== -1) {
        ClientScriptHelpers.method_2175(var1.scriptID as number, false);
        return var1;
    } else {
        return null;
    }
};

// 831 obf: bootstrap.bvd.x
const method_4920 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2207, arg3, false, false);
};

// 831 obf: bootstrap.re._rnd._bcq
ClientScriptOpCode._if_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4920);

// 831 obf: bootstrap.re._rfy._bcq
ClientScriptOpCode._cc_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4920);

// 831 obf: bootstrap.bvd.J
const method_4921 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnDrag, arg3, true, false);
};

// 831 obf: bootstrap.re._rlq._bcq
ClientScriptOpCode._if_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4921);

// 831 obf: bootstrap.re._rei._bcq
ClientScriptOpCode._cc_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4921);

// 831 obf: bootstrap.bvd.g
const method_4922 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnDragComplete, arg3, true, false);
};

// 831 obf: bootstrap.re._rlx._bcq
ClientScriptOpCode._if_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4922);

// 831 obf: bootstrap.re._rer._bcq
ClientScriptOpCode._cc_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4922);

// 831 obf: bootstrap.bvd.v
const method_4923 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnClickRepeat, arg3, true, false);
};

// 831 obf: bootstrap.re._rlz._bcq
ClientScriptOpCode._if_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4923);

// 831 obf: bootstrap.re._rev._bcq
ClientScriptOpCode._cc_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4923);

// 831 obf: bootstrap.bvd.ac
const method_4924 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnMouseOver, arg3, true, false);
};

// 831 obf: bootstrap.re._rlm._bcq
ClientScriptOpCode._if_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4924);

// 831 obf: bootstrap.re._red._bcq
ClientScriptOpCode._cc_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4924);

// 831 obf: bootstrap.bvd.M
const method_4925 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnMouseLeave, arg3, true, false);
};

// 831 obf: bootstrap.re._rlo._bcq
ClientScriptOpCode._if_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4925);

// 831 obf: bootstrap.re._reh._bcq
ClientScriptOpCode._cc_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4925);

// 831 obf: bootstrap.bvd.S
const method_4926 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnMouseRepeat, arg3, true, false);
};

// 831 obf: bootstrap.re._rmb._bcq
ClientScriptOpCode._if_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4926);

// 831 obf: bootstrap.re._rew._bcq
ClientScriptOpCode._cc_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4926);

// 831 obf: bootstrap.bvd.L
const method_4927 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnClick, arg3, true, false);
};

// 831 obf: bootstrap.re._rlj._bcq
ClientScriptOpCode._if_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4927);

// 831 obf: bootstrap.re._rdx._bcq
ClientScriptOpCode._cc_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4927);

// 831 obf: bootstrap.bvd.u
const method_4928 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnRelease, arg3, true, false);
};

// 831 obf: bootstrap.re._rll._bcq
ClientScriptOpCode._if_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4928);

// 831 obf: bootstrap.re._reb._bcq
ClientScriptOpCode._cc_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4928);

// 831 obf: bootstrap.bvd.j
const method_4929 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnHold, arg3, true, false);
};

// 831 obf: bootstrap.re._rlk._bcq
ClientScriptOpCode._if_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4929);

// 831 obf: bootstrap.re._rdz._bcq
ClientScriptOpCode._cc_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4929);

// 831 obf: bootstrap.bvd.V
const method_4930 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnScrollWheel, arg3, true, false);
};

// 831 obf: bootstrap.re._rmh._bcq
ClientScriptOpCode._if_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4930);

// 831 obf: bootstrap.re._rfd._bcq
ClientScriptOpCode._cc_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4930);

// 831 obf: bootstrap.bvd.C
const method_4931 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2193, arg3, true, false);
};

// 831 obf: bootstrap.re._rml._bcq
ClientScriptOpCode._if_setonkey.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4931);

// 831 obf: bootstrap.re._rff._bcq
ClientScriptOpCode._cc_setonkey.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4931);

// 831 obf: bootstrap.bvd.E
const method_4932 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2194, arg3, true, false);
};

// 831 obf: bootstrap.re._rmn._bcq
ClientScriptOpCode._if_setongamepadbutton.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4932);

// 831 obf: bootstrap.re._rfh._bcq
ClientScriptOpCode._cc_setongamepadbutton.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4932);

// 831 obf: bootstrap.bvd.o
const method_4933 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2195, arg3, true, false);
};

// 831 obf: bootstrap.re._rmo._bcq
ClientScriptOpCode._if_setongamepadbuttonheld.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4933);

// 831 obf: bootstrap.re._rfj._bcq
ClientScriptOpCode._cc_setongamepadbuttonheld.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4933);

// 831 obf: bootstrap.bvd.s
const method_4934 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2196, arg3, true, false);
};

// 831 obf: bootstrap.re._rmq._bcq
ClientScriptOpCode._if_setongamepadaxis.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4934);

// 831 obf: bootstrap.re._rfl._bcq
ClientScriptOpCode._cc_setongamepadaxis.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4934);

// 831 obf: bootstrap.bvd.W
const method_4935 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2197, arg3, true, false);
};

// 831 obf: bootstrap.re._rmr._bcq
ClientScriptOpCode._if_setongamepadtrigger.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4935);

// 831 obf: bootstrap.re._rfm._bcq
ClientScriptOpCode._cc_setongamepadtrigger.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4935);

// 831 obf: bootstrap.bvd.I
const method_4936 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnTimer, arg3, false, false);
};

// 831 obf: bootstrap.re._rlu._bcq
ClientScriptOpCode._if_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4936);

// 831 obf: bootstrap.re._ren._bcq
ClientScriptOpCode._cc_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4936);

// 831 obf: bootstrap.bvd.K
const method_4937 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2206, arg3, false, false);
};

// 831 obf: bootstrap.re._rnc._bcq
ClientScriptOpCode._if_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4937);

// 831 obf: bootstrap.re._rfw._bcq
ClientScriptOpCode._cc_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4937);

// 831 obf: bootstrap.bvd.z
const method_4938 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2205, arg3, false, false);
};

// 831 obf: bootstrap.re._rmz._bcq
ClientScriptOpCode._if_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4938);

// 831 obf: bootstrap.re._rft._bcq
ClientScriptOpCode._cc_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4938);

// 831 obf: bootstrap.bvd.b
const method_4939 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnOp, arg3, false, false);
};

// 831 obf: bootstrap.re._rlw._bcq
ClientScriptOpCode._if_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4939);

// 831 obf: bootstrap.re._reo._bcq
ClientScriptOpCode._cc_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4939);

// 831 obf: bootstrap.bvd.i
const method_4940 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnVarTransmit, arg3, false, true);
};

// 831 obf: bootstrap.re._rlt._bcq
ClientScriptOpCode._if_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4940);

// 831 obf: bootstrap.re._rel._bcq
ClientScriptOpCode._cc_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4940);

// 831 obf: bootstrap.bvd.m
const method_4941 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnVarcTransmit, arg3, false, true);
};

// 831 obf: bootstrap.re._rne._bcq
ClientScriptOpCode._if_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4941);

// 831 obf: bootstrap.re._rga._bcq
ClientScriptOpCode._cc_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4941);

// 831 obf: bootstrap.bvd.y
const method_4942 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnVarcStrTransmit, arg3, false, true);
};

// 831 obf: bootstrap.re._rnf._bcq
ClientScriptOpCode._if_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4942);

// 831 obf: bootstrap.re._rgd._bcq
ClientScriptOpCode._cc_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4942);

// 831 obf: bootstrap.bvd.B
const method_4943 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnOpt, arg3, false, false);
};

// 831 obf: bootstrap.re._rng._bcq
ClientScriptOpCode._if_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4943);

// 831 obf: bootstrap.re._rge._bcq
ClientScriptOpCode._cc_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4943);

// 831 obf: bootstrap.bvd.N
const method_4944 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2192, arg3, false, true);
};

// 831 obf: bootstrap.re._rmj._bcq
ClientScriptOpCode._if_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4944);

// 831 obf: bootstrap.re._rfe._bcq
ClientScriptOpCode._cc_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4944);

// 831 obf: bootstrap.bvd.R
const method_4945 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2198, arg3, false, true);
};

// 831 obf: bootstrap.re._rms._bcq
ClientScriptOpCode._if_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4945);

// 831 obf: bootstrap.re._rfo._bcq
ClientScriptOpCode._cc_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4945);

// 831 obf: bootstrap.bvd.Y
const method_4946 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2199, arg3, false, true);
};

// 831 obf: bootstrap.re._rmu._bcq
ClientScriptOpCode._if_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4946);

// 831 obf: bootstrap.re._rfp._bcq
ClientScriptOpCode._cc_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4946);

// 831 obf: bootstrap.bvd.H
const method_4947 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2200, arg3, false, true);
};

// 831 obf: bootstrap.re._rnh._bcq
ClientScriptOpCode._if_setonclansettingstransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4947);

// 831 obf: bootstrap.re._rgg._bcq
ClientScriptOpCode._cc_setonclansettingstransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4947);

// 831 obf: bootstrap.bvd.aa
const method_4948 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2201, arg3, false, true);
};

// 831 obf: bootstrap.re._rnj._bcq
ClientScriptOpCode._if_setonclanchanneltransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4948);

// 831 obf: bootstrap.re._rgh._bcq
ClientScriptOpCode._cc_setonclanchanneltransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4948);

// 831 obf: bootstrap.bvd.X
const method_4949 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnTargetEnter, arg3, true, false);
};

// 831 obf: bootstrap.re._rmf._bcq
ClientScriptOpCode._if_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4949);

// 831 obf: bootstrap.re._rfb._bcq
ClientScriptOpCode._cc_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4949);

// 831 obf: bootstrap.bvd.h
const method_4950 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnTargetLeave, arg3, true, false);
};

// 831 obf: bootstrap.re._rls._bcq
ClientScriptOpCode._if_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4950);

// 831 obf: bootstrap.re._rej._bcq
ClientScriptOpCode._cc_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4950);

// 831 obf: bootstrap.bvd.U
const method_4951 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnInvTransmit, arg3, false, true);
};

// 831 obf: bootstrap.re._rmd._bcq
ClientScriptOpCode._if_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4951);

// 831 obf: bootstrap.re._rey._bcq
ClientScriptOpCode._cc_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4951);

// 831 obf: bootstrap.bvd.F
const method_4952 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.setOnStatTransmit, arg3, false, true);
};

// 831 obf: bootstrap.re._rme._bcq
ClientScriptOpCode._if_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4952);

// 831 obf: bootstrap.re._rez._bcq
ClientScriptOpCode._cc_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4952);

// 831 obf: bootstrap.bvd.P
const method_4953 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2203, arg3, false, true);
};

// 831 obf: bootstrap.re._rna._bcq
ClientScriptOpCode._if_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4953);

// 831 obf: bootstrap.re._rfv._bcq
ClientScriptOpCode._cc_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4953);

// 831 obf: bootstrap.bvd.e
const method_4954 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2202, arg3, false, true);
};

// 831 obf: bootstrap.re._rmw._bcq
ClientScriptOpCode._if_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4954);

// 831 obf: bootstrap.re._rfq._bcq
ClientScriptOpCode._cc_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4954);

// 831 obf: bootstrap.bvd.A
const method_4955 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2204, arg3, false, false);
};

// 831 obf: bootstrap.re._rmx._bcq
ClientScriptOpCode._if_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4955);

// 831 obf: bootstrap.re._rfs._bcq
ClientScriptOpCode._cc_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4955);

// 831 obf: bootstrap.bvd.O
const method_4956 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2190, arg3, false, true);
};

// 831 obf: bootstrap.re._rnl._bcq
ClientScriptOpCode._if_setonvarclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4956);

// 831 obf: bootstrap.re._rgj._bcq
ClientScriptOpCode._cc_setonvarclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4956);

// 831 obf: bootstrap.bvd.t
const method_4957 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2208, arg3, false, true);
};

// 831 obf: bootstrap.re._rnm._bcq
ClientScriptOpCode._if_setonplayergrouptransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4957);

// 831 obf: bootstrap.re._rgk._bcq
ClientScriptOpCode._cc_setonplayergrouptransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4957);

// 831 obf: bootstrap.bvd.k
const method_4958 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2209, arg3, false, true);
};

// 831 obf: bootstrap.re._rno._bcq
ClientScriptOpCode._if_setonplayergroupvarptransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4958);

// 831 obf: bootstrap.re._rgl._bcq
ClientScriptOpCode._cc_setonplayergroupvarptransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4958);

// 831 obf: bootstrap.bvd.q
const method_4959 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wek
        longStack: unknown[];
        // 831 obf: bootstrap._wem
        longStackPointer: number;
    }
): void => {
    method_4917(arg0, arg1, arg1.method_2210, arg3, false, true);
};

// 831 obf: bootstrap.re._rnp._bcq
ClientScriptOpCode._if_setoncameraupdatetransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4959);

// 831 obf: bootstrap.re._rgn._bcq
ClientScriptOpCode._cc_setoncameraupdatetransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 831 obf: bootstrap._wei
                    field_641: unknown[];
                    // 831 obf: bootstrap._uh
                    field_642: number;
                    // 831 obf: bootstrap._weg
                    field_639: unknown[];
                    // 831 obf: bootstrap._uf
                    field_640: number;
                    // 831 obf: bootstrap._wek
                    longStack: unknown[];
                    // 831 obf: bootstrap._wem
                    longStackPointer: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4959);

// 831 obf: bootstrap.bvd.D
const method_4960 = (
    arg0: {
        // 831 obf: bootstrap._hqc
        method_2300: () => void;
    },
    arg1?: unknown,
    arg2?: unknown,
    arg3?: unknown
): void => {
    arg0.method_2300();
};

// 831 obf: bootstrap.re._rnr._bcq
ClientScriptOpCode._if_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6393 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 831 obf: bootstrap._hqc
                    method_2300: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_4960);

// 831 obf: bootstrap.re._rgp._bcq
ClientScriptOpCode._cc_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6392 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 831 obf: bootstrap._hqc
                    method_2300: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_4960);
