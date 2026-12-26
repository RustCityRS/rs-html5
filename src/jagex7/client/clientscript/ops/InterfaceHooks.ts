import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientScriptHelpers } from '../ClientScriptHelpers';
import { InterfaceCore } from './InterfaceCore';

// 783 obf: bootstrap.bqf.z
let field_6317: unknown;
// 783 obf: bootstrap.bqf.L
let field_6318: unknown;
// 783 obf: bootstrap.bqf.o
let field_6319: unknown;
// 783 obf: bootstrap.bqf.O
let field_6320: unknown;
// 783 obf: bootstrap.bqf.N
let field_6321: unknown;

// 783 obf: bootstrap.bqf.J
// 783 obf: bootstrap.bqf
export class InterfaceHooks {
    private constructor() {}

    // 783 obf: bootstrap.bqf._bg
    static method_1(arg0: unknown, arg1: unknown, arg2: unknown): void {
        field_6317 = arg0;
        field_6318 = arg1;
        field_6319 = arg2;
        field_6320 = InterfaceCore.method_2532;
        field_6321 = InterfaceCore.method_2534;
    }
}

// 783 obf: bootstrap.bqf.b
const method_4961 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: {
        call: (
            arg0: HookProperties,
            arg1: { field_168: { isObject: unknown; isInteger: unknown; field_3909: unknown; value: unknown }[]; scriptID: unknown } | null,
            arg2: Int32Array | null
        ) => void;
    },
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    },
    arg4: boolean,
    arg5: boolean
): void => {
    let var1 = arg3.field_824[--arg3.field_825];
    const var2 = method_4962(
        var1 as {
            // 783 obf: bootstrap.length
            length: number;

            // 783 obf: bootstrap.charAt
            charAt: (arg0: number) => string;
        },
        arg3
    );
    if ((var1 as { endsWith: (arg0: string) => unknown }).endsWith('Y')) {
        var1 = (var1 as { slice: (arg0: number, arg1: number) => unknown }).slice(0, -1);
    }
    arg2.call(
        arg1,
        method_4963(
            var1 as {
                // 783 obf: bootstrap.length
                length: number;

                // 783 obf: bootstrap.charAt
                charAt: (arg0: number) => string;
            },
            arg3
        ),
        var2
    );
    arg1.method_71(arg4, arg5);
};

// 783 obf: bootstrap.bqf.i
const method_4962 = (
    arg0: {
        // 783 obf: bootstrap.length
        length: number;

        // 783 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
    }
) => {
    let var1: Int32Array | null = null;
    if (arg0.length > 0 && arg0.charAt(arg0.length - 1) === 'Y') {
        let var2 = arg1.field_822[--arg1.field_823];
        if ((var2 as number) > 0) {
            var1 = new Int32Array(var2 as Iterable<number>);
            while ((var2 as number)-- > 0) {
                var1[var2 as number] = arg1.field_822[--arg1.field_823] as number;
            }
        }
    }
    return var1;
};

// 783 obf: bootstrap.bqf.T
const method_4963 = (
    arg0: {
        // 783 obf: bootstrap.length
        length: number;

        // 783 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
) => {
    const var1 = {
        field_168: new Array<{ isObject: boolean; isInteger: boolean; field_3909: boolean; value: unknown }>(arg0.length)
    } as {
        // 783 obf: bootstrap._hho
        field_168: { isObject: boolean; isInteger: boolean; field_3909: boolean; value: unknown }[];
        // 783 obf: bootstrap.scriptID
        scriptID: unknown;
    };

    for (let var2 = var1.field_168.length - 1; var2 >= 0; var2--) {
        if (arg0.charAt(var2) === 's') {
            var1.field_168[var2] = {
                isObject: true,
                isInteger: false,
                field_3909: false,
                value: arg1.field_824[--arg1.field_825]
            };
        } else if (arg0.charAt(var2) === '§') {
            var1.field_168[var2] = {
                isObject: false,
                isInteger: false,
                field_3909: true,
                value: arg1.field_826[--arg1.field_827]
            };
        } else {
            var1.field_168[var2] = {
                isObject: false,
                isInteger: true,
                field_3909: false,
                value: arg1.field_822[--arg1.field_823]
            };
        }
    }
    var1.scriptID = arg1.field_822[--arg1.field_823];
    if (var1.scriptID !== -1) {
        ClientScriptHelpers.method_2520(var1.scriptID as number, false);
        return var1;
    } else {
        return null;
    }
};

// 783 obf: bootstrap.bqf.m
const method_4964 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_151, arg3, false, false);
};

// 783 obf: bootstrap.bfl._qlv._bbq
ClientScriptOpCode._if_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4964);

// 783 obf: bootstrap.bfl._qfr._bbq
ClientScriptOpCode._cc_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4964);

// 783 obf: bootstrap.bqf.A
const method_4965 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_91, arg3, true, false);
};

// 783 obf: bootstrap.bfl._qkr._bbq
ClientScriptOpCode._if_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4965);

// 783 obf: bootstrap.bfl._qel._bbq
ClientScriptOpCode._cc_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4965);

// 783 obf: bootstrap.bqf.d
const method_4966 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_93, arg3, true, false);
};

// 783 obf: bootstrap.bfl._qkz._bbq
ClientScriptOpCode._if_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4966);

// 783 obf: bootstrap.bfl._qer._bbq
ClientScriptOpCode._cc_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4966);

// 783 obf: bootstrap.bqf.k
const method_4967 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_79, arg3, true, false);
};

// 783 obf: bootstrap.bfl._qla._bbq
ClientScriptOpCode._if_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4967);

// 783 obf: bootstrap.bfl._qes._bbq
ClientScriptOpCode._cc_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4967);

// 783 obf: bootstrap.bqf.U
const method_4968 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_85, arg3, true, false);
};

// 783 obf: bootstrap.bfl._qko._bbq
ClientScriptOpCode._if_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4968);

// 783 obf: bootstrap.bfl._qej._bbq
ClientScriptOpCode._cc_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4968);

// 783 obf: bootstrap.bqf.D
const method_4969 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_89, arg3, true, false);
};

// 783 obf: bootstrap.bfl._qkq._bbq
ClientScriptOpCode._if_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4969);

// 783 obf: bootstrap.bfl._qek._bbq
ClientScriptOpCode._cc_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4969);

// 783 obf: bootstrap.bqf.I
const method_4970 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_87, arg3, true, false);
};

// 783 obf: bootstrap.bfl._qlc._bbq
ClientScriptOpCode._if_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4970);

// 783 obf: bootstrap.bfl._qeu._bbq
ClientScriptOpCode._cc_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4970);

// 783 obf: bootstrap.bqf.C
const method_4971 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_77, arg3, true, false);
};

// 783 obf: bootstrap.bfl._qkk._bbq
ClientScriptOpCode._if_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4971);

// 783 obf: bootstrap.bfl._qee._bbq
ClientScriptOpCode._cc_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4971);

// 783 obf: bootstrap.bqf.j
const method_4972 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_81, arg3, true, false);
};

// 783 obf: bootstrap.bfl._qkn._bbq
ClientScriptOpCode._if_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4972);

// 783 obf: bootstrap.bfl._qeh._bbq
ClientScriptOpCode._cc_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4972);

// 783 obf: bootstrap.bqf.g
const method_4973 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_83, arg3, true, false);
};

// 783 obf: bootstrap.bfl._qkl._bbq
ClientScriptOpCode._if_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4973);

// 783 obf: bootstrap.bfl._qeg._bbq
ClientScriptOpCode._cc_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4973);

// 783 obf: bootstrap.bqf.M
const method_4974 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_128, arg3, true, false);
};

// 783 obf: bootstrap.bfl._qlg._bbq
ClientScriptOpCode._if_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4974);

// 783 obf: bootstrap.bfl._qez._bbq
ClientScriptOpCode._cc_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4974);

// 783 obf: bootstrap.bqf.t
const method_4975 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_132, arg3, true, false);
};

// 783 obf: bootstrap.bfl._qlj._bbq
ClientScriptOpCode.field_703.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4975);

// 783 obf: bootstrap.bfl._qfe._bbq
ClientScriptOpCode.field_686.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4975);

// 783 obf: bootstrap.bqf.y
const method_4976 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_122, arg3, false, false);
};

// 783 obf: bootstrap.bfl._qkv._bbq
ClientScriptOpCode._if_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4976);

// 783 obf: bootstrap.bfl._qeo._bbq
ClientScriptOpCode._cc_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4976);

// 783 obf: bootstrap.bqf.B
const method_4977 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_150, arg3, false, false);
};

// 783 obf: bootstrap.bfl._qlt._bbq
ClientScriptOpCode._if_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4977);

// 783 obf: bootstrap.bfl._qfp._bbq
ClientScriptOpCode._cc_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4977);

// 783 obf: bootstrap.bqf.q
const method_4978 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_148, arg3, false, false);
};

// 783 obf: bootstrap.bfl._qlp._bbq
ClientScriptOpCode._if_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4978);

// 783 obf: bootstrap.bfl._qfn._bbq
ClientScriptOpCode._cc_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4978);

// 783 obf: bootstrap.bqf.a
const method_4979 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_124, arg3, false, false);
};

// 783 obf: bootstrap.bfl._qkx._bbq
ClientScriptOpCode._if_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4979);

// 783 obf: bootstrap.bfl._qep._bbq
ClientScriptOpCode._cc_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4979);

// 783 obf: bootstrap.bqf.f
const method_4980 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_99, arg3, false, true);
};

// 783 obf: bootstrap.bfl._qku._bbq
ClientScriptOpCode._if_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4980);

// 783 obf: bootstrap.bfl._qen._bbq
ClientScriptOpCode._cc_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4980);

// 783 obf: bootstrap.bqf.h
const method_4981 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_111, arg3, false, true);
};

// 783 obf: bootstrap.bfl._qlw._bbq
ClientScriptOpCode._if_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4981);

// 783 obf: bootstrap.bfl._qfs._bbq
ClientScriptOpCode._cc_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4981);

// 783 obf: bootstrap.bqf.n
const method_4982 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_115, arg3, false, true);
};

// 783 obf: bootstrap.bfl._qlx._bbq
ClientScriptOpCode._if_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4982);

// 783 obf: bootstrap.bfl._qfu._bbq
ClientScriptOpCode._cc_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4982);

// 783 obf: bootstrap.bqf.s
const method_4983 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_126, arg3, false, false);
};

// 783 obf: bootstrap.bfl._qly._bbq
ClientScriptOpCode._if_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4983);

// 783 obf: bootstrap.bfl._qfv._bbq
ClientScriptOpCode._cc_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4983);

// 783 obf: bootstrap.bqf.E
const method_4984 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_129, arg3, false, true);
};

// 783 obf: bootstrap.bfl._qlh._bbq
ClientScriptOpCode._if_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4984);

// 783 obf: bootstrap.bfl._qfb._bbq
ClientScriptOpCode._cc_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4984);

// 783 obf: bootstrap.bqf.H
const method_4985 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_134, arg3, false, true);
};

// 783 obf: bootstrap.bfl._qll._bbq
ClientScriptOpCode._if_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4985);

// 783 obf: bootstrap.bfl._qfg._bbq
ClientScriptOpCode._cc_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4985);

// 783 obf: bootstrap.bqf.R
const method_4986 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_136, arg3, false, true);
};

// 783 obf: bootstrap.bfl._qlm._bbq
ClientScriptOpCode._if_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4986);

// 783 obf: bootstrap.bfl._qfi._bbq
ClientScriptOpCode._cc_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4986);

// 783 obf: bootstrap.bqf.x
const method_4987 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_138, arg3, false, true);
};

// 783 obf: bootstrap.bfl._qma._bbq
ClientScriptOpCode.field_704.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4987);

// 783 obf: bootstrap.bfl._qfx._bbq
ClientScriptOpCode.field_687.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4987);

// 783 obf: bootstrap.bqf.S
const method_4988 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_140, arg3, false, true);
};

// 783 obf: bootstrap.bfl._qmb._bbq
ClientScriptOpCode.field_705.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4988);

// 783 obf: bootstrap.bfl._qfy._bbq
ClientScriptOpCode.field_688.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4988);

// 783 obf: bootstrap.bqf.P
const method_4989 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_95, arg3, true, false);
};

// 783 obf: bootstrap.bfl._qlf._bbq
ClientScriptOpCode._if_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4989);

// 783 obf: bootstrap.bfl._qey._bbq
ClientScriptOpCode._cc_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4989);

// 783 obf: bootstrap.bqf.e
const method_4990 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_97, arg3, true, false);
};

// 783 obf: bootstrap.bfl._qks._bbq
ClientScriptOpCode._if_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4990);

// 783 obf: bootstrap.bfl._qem._bbq
ClientScriptOpCode._cc_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4990);

// 783 obf: bootstrap.bqf.K
const method_4991 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_103, arg3, false, true);
};

// 783 obf: bootstrap.bfl._qld._bbq
ClientScriptOpCode._if_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4991);

// 783 obf: bootstrap.bfl._qew._bbq
ClientScriptOpCode._cc_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4991);

// 783 obf: bootstrap.bqf.v
const method_4992 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_107, arg3, false, true);
};

// 783 obf: bootstrap.bfl._qle._bbq
ClientScriptOpCode._if_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4992);

// 783 obf: bootstrap.bfl._qex._bbq
ClientScriptOpCode._cc_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4992);

// 783 obf: bootstrap.bqf.G
const method_4993 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_144, arg3, false, true);
};

// 783 obf: bootstrap.bfl._qlr._bbq
ClientScriptOpCode._if_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4993);

// 783 obf: bootstrap.bfl._qfo._bbq
ClientScriptOpCode._cc_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4993);

// 783 obf: bootstrap.bqf.c
const method_4994 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_142, arg3, false, true);
};

// 783 obf: bootstrap.bfl._qln._bbq
ClientScriptOpCode._if_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4994);

// 783 obf: bootstrap.bfl._qfk._bbq
ClientScriptOpCode._cc_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4994);

// 783 obf: bootstrap.bqf.r
const method_4995 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_146, arg3, false, false);
};

// 783 obf: bootstrap.bfl._qlo._bbq
ClientScriptOpCode._if_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4995);

// 783 obf: bootstrap.bfl._qfm._bbq
ClientScriptOpCode._cc_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4995);

// 783 obf: bootstrap.bqf.F
const method_4996 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 783 obf: bootstrap._usu
        field_824: unknown[];
        // 783 obf: bootstrap._tn
        field_825: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usv
        field_826: unknown[];
        // 783 obf: bootstrap._usw
        field_827: number;
    }
): void => {
    method_4961(arg0, arg1, arg1.method_120, arg3, false, true);
};

// 783 obf: bootstrap.bfl._qmc._bbq
ClientScriptOpCode.field_706.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4996);

// 783 obf: bootstrap.bfl._qga._bbq
ClientScriptOpCode.field_689.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 783 obf: bootstrap._usu
                    field_824: unknown[];
                    // 783 obf: bootstrap._tn
                    field_825: number;
                    // 783 obf: bootstrap._uss
                    field_822: unknown[];
                    // 783 obf: bootstrap._tk
                    field_823: number;
                    // 783 obf: bootstrap._usv
                    field_826: unknown[];
                    // 783 obf: bootstrap._usw
                    field_827: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4996);

// 783 obf: bootstrap.bqf.u
const method_4997 = (
    arg0: {
        // 783 obf: bootstrap._hhv
        method_267: () => void;
    },
    arg1?: unknown,
    arg2?: unknown,
    arg3?: unknown
): void => {
    arg0.method_267();
};

// 783 obf: bootstrap.bfl._qmd._bbq
ClientScriptOpCode._if_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6321 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 783 obf: bootstrap._hhv
                    method_267: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_4997);

// 783 obf: bootstrap.bfl._qgc._bbq
ClientScriptOpCode._cc_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6320 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 783 obf: bootstrap._hhv
                    method_267: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_4997);
