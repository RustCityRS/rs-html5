import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientScriptHelpers } from '../ClientScriptHelpers';
import { InterfaceCore } from './InterfaceCore';

// 780 obf: bootstrap.fi.E
let field_6411: unknown;
// 780 obf: bootstrap.fi.h
let field_6412: unknown;
// 780 obf: bootstrap.fi.k
let field_6413: unknown;
// 780 obf: bootstrap.fi.y
let field_6414: unknown;
// 780 obf: bootstrap.fi.u
let field_6415: unknown;

// 780 obf: bootstrap.fi.L
// 780 obf: bootstrap.fi
export class InterfaceHooks {
    private constructor() {}

    // 780 obf: bootstrap.fi._bi
    static method_7(arg0: unknown, arg1: unknown, arg2: unknown): void {
        field_6411 = arg0;
        field_6412 = arg1;
        field_6413 = arg2;
        field_6414 = InterfaceCore.method_3573;
        field_6415 = InterfaceCore.method_3575;
    }
}

// 780 obf: bootstrap.fi.b
const method_4971 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: {
        call: (
            arg0: HookProperties,
            arg1: {
                field_2126: { isObject: unknown; isInteger: unknown; field_3946: unknown; value: unknown }[];
                scriptID: unknown;
            } | null,
            arg2: Int32Array | null
        ) => void;
    },
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    },
    arg4: boolean,
    arg5: boolean
): void => {
    let var1 = arg3.field_2000[--arg3.field_2001];
    const var2 = method_4972(
        var1 as {
            // 780 obf: bootstrap.length
            length: number;

            // 780 obf: bootstrap.charAt
            charAt: (arg0: number) => string;
        },
        arg3
    );
    if ((var1 as { endsWith: (arg0: string) => unknown }).endsWith('Y')) {
        var1 = (var1 as { slice: (arg0: number, arg1: number) => unknown }).slice(0, -1);
    }
    arg2.call(
        arg1,
        method_4973(
            var1 as {
                // 780 obf: bootstrap.length
                length: number;

                // 780 obf: bootstrap.charAt
                charAt: (arg0: number) => string;
            },
            arg3
        ),
        var2
    );
    arg1.method_1563(arg4, arg5);
};

// 780 obf: bootstrap.fi.j
const method_4972 = (
    arg0: {
        // 780 obf: bootstrap.length
        length: number;

        // 780 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
    }
) => {
    let var1: Int32Array | null = null;
    if (arg0.length > 0 && arg0.charAt(arg0.length - 1) === 'Y') {
        let var2 = arg1.field_1998[--arg1.field_1999];
        if ((var2 as number) > 0) {
            var1 = new Int32Array(var2 as Iterable<number>);
            while ((var2 as number)-- > 0) {
                var1[var2 as number] = arg1.field_1998[--arg1.field_1999] as number;
            }
        }
    }
    return var1;
};

// 780 obf: bootstrap.fi.S
const method_4973 = (
    arg0: {
        // 780 obf: bootstrap.length
        length: number;

        // 780 obf: bootstrap.charAt
        charAt: (arg0: number) => string;
    },
    arg1: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
) => {
    const var1 = {
        field_2126: new Array<{ isObject: boolean; isInteger: boolean; field_3946: boolean; value: unknown }>(arg0.length)
    } as {
        // 780 obf: bootstrap._hif
        field_2126: { isObject: boolean; isInteger: boolean; field_3946: boolean; value: unknown }[];
        // 780 obf: bootstrap.scriptID
        scriptID: unknown;
    };

    for (let var2 = var1.field_2126.length - 1; var2 >= 0; var2--) {
        if (arg0.charAt(var2) === 's') {
            var1.field_2126[var2] = {
                isObject: true,
                isInteger: false,
                field_3946: false,
                value: arg1.field_2000[--arg1.field_2001]
            };
        } else if (arg0.charAt(var2) === '§') {
            var1.field_2126[var2] = {
                isObject: false,
                isInteger: false,
                field_3946: true,
                value: arg1.field_2002[--arg1.field_2003]
            };
        } else {
            var1.field_2126[var2] = {
                isObject: false,
                isInteger: true,
                field_3946: false,
                value: arg1.field_1998[--arg1.field_1999]
            };
        }
    }
    var1.scriptID = arg1.field_1998[--arg1.field_1999];
    if (var1.scriptID !== -1) {
        ClientScriptHelpers.method_2777(var1.scriptID as number, false);
        return var1;
    } else {
        return null;
    }
};

// 780 obf: bootstrap.fi.o
const method_4974 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1643, arg3, false, false);
};

// 780 obf: bootstrap.bfm._qmi._bce
ClientScriptOpCode._if_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4974);

// 780 obf: bootstrap.bfm._qgd._bce
ClientScriptOpCode._cc_setonresize.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4974);

// 780 obf: bootstrap.fi.B
const method_4975 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1583, arg3, true, false);
};

// 780 obf: bootstrap.bfm._qle._bce
ClientScriptOpCode._if_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4975);

// 780 obf: bootstrap.bfm._qey._bce
ClientScriptOpCode._cc_setondrag.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4975);

// 780 obf: bootstrap.fi.d
const method_4976 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1585, arg3, true, false);
};

// 780 obf: bootstrap.bfm._qll._bce
ClientScriptOpCode._if_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4976);

// 780 obf: bootstrap.bfm._qff._bce
ClientScriptOpCode._cc_setondragcomplete.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4976);

// 780 obf: bootstrap.fi.n
const method_4977 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1571, arg3, true, false);
};

// 780 obf: bootstrap.bfm._qln._bce
ClientScriptOpCode._if_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4977);

// 780 obf: bootstrap.bfm._qfh._bce
ClientScriptOpCode._cc_setonclickrepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4977);

// 780 obf: bootstrap.fi.T
const method_4978 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1577, arg3, true, false);
};

// 780 obf: bootstrap.bfm._qlb._bce
ClientScriptOpCode._if_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4978);

// 780 obf: bootstrap.bfm._qew._bce
ClientScriptOpCode._cc_setonmouseover.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4978);

// 780 obf: bootstrap.fi.F
const method_4979 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1581, arg3, true, false);
};

// 780 obf: bootstrap.bfm._qld._bce
ClientScriptOpCode._if_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4979);

// 780 obf: bootstrap.bfm._qex._bce
ClientScriptOpCode._cc_setonmouseleave.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4979);

// 780 obf: bootstrap.fi.K
const method_4980 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1579, arg3, true, false);
};

// 780 obf: bootstrap.bfm._qlp._bce
ClientScriptOpCode._if_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4980);

// 780 obf: bootstrap.bfm._qfj._bce
ClientScriptOpCode._cc_setonmouserepeat.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4980);

// 780 obf: bootstrap.fi.D
const method_4981 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1569, arg3, true, false);
};

// 780 obf: bootstrap.bfm._qky._bce
ClientScriptOpCode._if_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4981);

// 780 obf: bootstrap.bfm._qeq._bce
ClientScriptOpCode._cc_setonclick.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4981);

// 780 obf: bootstrap.fi.m
const method_4982 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1573, arg3, true, false);
};

// 780 obf: bootstrap.bfm._qla._bce
ClientScriptOpCode._if_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4982);

// 780 obf: bootstrap.bfm._qeu._bce
ClientScriptOpCode._cc_setonrelease.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4982);

// 780 obf: bootstrap.fi.g
const method_4983 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1575, arg3, true, false);
};

// 780 obf: bootstrap.bfm._qkz._bce
ClientScriptOpCode._if_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4983);

// 780 obf: bootstrap.bfm._qes._bce
ClientScriptOpCode._cc_setonhold.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4983);

// 780 obf: bootstrap.fi.N
const method_4984 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1620, arg3, true, false);
};

// 780 obf: bootstrap.bfm._qlu._bce
ClientScriptOpCode._if_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4984);

// 780 obf: bootstrap.bfm._qfp._bce
ClientScriptOpCode._cc_setonscrollwheel.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4984);

// 780 obf: bootstrap.fi.t
const method_4985 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1624, arg3, true, false);
};

// 780 obf: bootstrap.bfm._qly._bce
ClientScriptOpCode.field_1879.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4985);

// 780 obf: bootstrap.bfm._qft._bce
ClientScriptOpCode.field_1862.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4985);

// 780 obf: bootstrap.fi.A
const method_4986 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1614, arg3, false, false);
};

// 780 obf: bootstrap.bfm._qlj._bce
ClientScriptOpCode._if_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4986);

// 780 obf: bootstrap.bfm._qfd._bce
ClientScriptOpCode._cc_setontimer.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4986);

// 780 obf: bootstrap.fi.C
const method_4987 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1642, arg3, false, false);
};

// 780 obf: bootstrap.bfm._qmh._bce
ClientScriptOpCode._if_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4987);

// 780 obf: bootstrap.bfm._qgb._bce
ClientScriptOpCode._cc_setoncamfinished.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4987);

// 780 obf: bootstrap.fi.q
const method_4988 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1640, arg3, false, false);
};

// 780 obf: bootstrap.bfm._qme._bce
ClientScriptOpCode._if_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4988);

// 780 obf: bootstrap.bfm._qfz._bce
ClientScriptOpCode._cc_setonsubchange.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4988);

// 780 obf: bootstrap.fi.a
const method_4989 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1616, arg3, false, false);
};

// 780 obf: bootstrap.bfm._qlk._bce
ClientScriptOpCode._if_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4989);

// 780 obf: bootstrap.bfm._qfe._bce
ClientScriptOpCode._cc_setonop.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4989);

// 780 obf: bootstrap.fi.f
const method_4990 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1591, arg3, false, true);
};

// 780 obf: bootstrap.bfm._qlh._bce
ClientScriptOpCode._if_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4990);

// 780 obf: bootstrap.bfm._qfb._bce
ClientScriptOpCode._cc_setonvartransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4990);

// 780 obf: bootstrap.fi.i
const method_4991 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1603, arg3, false, true);
};

// 780 obf: bootstrap.bfm._qmk._bce
ClientScriptOpCode._if_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4991);

// 780 obf: bootstrap.bfm._qgf._bce
ClientScriptOpCode._cc_setonvarctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4991);

// 780 obf: bootstrap.fi.p
const method_4992 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1607, arg3, false, true);
};

// 780 obf: bootstrap.bfm._qml._bce
ClientScriptOpCode._if_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4992);

// 780 obf: bootstrap.bfm._qgh._bce
ClientScriptOpCode._cc_setonvarcstrtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4992);

// 780 obf: bootstrap.fi.s
const method_4993 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1618, arg3, false, false);
};

// 780 obf: bootstrap.bfm._qmm._bce
ClientScriptOpCode._if_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4993);

// 780 obf: bootstrap.bfm._qgj._bce
ClientScriptOpCode._cc_setonopt.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4993);

// 780 obf: bootstrap.fi.G
const method_4994 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1621, arg3, false, true);
};

// 780 obf: bootstrap.bfm._qlw._bce
ClientScriptOpCode._if_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4994);

// 780 obf: bootstrap.bfm._qfr._bce
ClientScriptOpCode._cc_setonchattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4994);

// 780 obf: bootstrap.fi.J
const method_4995 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1626, arg3, false, true);
};

// 780 obf: bootstrap.bfm._qlz._bce
ClientScriptOpCode._if_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4995);

// 780 obf: bootstrap.bfm._qfu._bce
ClientScriptOpCode._cc_setonfriendtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4995);

// 780 obf: bootstrap.fi.Q
const method_4996 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1628, arg3, false, true);
};

// 780 obf: bootstrap.bfm._qma._bce
ClientScriptOpCode._if_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4996);

// 780 obf: bootstrap.bfm._qfv._bce
ClientScriptOpCode._cc_setonclantransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4996);

// 780 obf: bootstrap.fi.z
const method_4997 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1630, arg3, false, true);
};

// 780 obf: bootstrap.bfm._qmo._bce
ClientScriptOpCode.field_1880.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4997);

// 780 obf: bootstrap.bfm._qgl._bce
ClientScriptOpCode.field_1863.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4997);

// 780 obf: bootstrap.fi.R
const method_4998 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1632, arg3, false, true);
};

// 780 obf: bootstrap.bfm._qmq._bce
ClientScriptOpCode.field_1881.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4998);

// 780 obf: bootstrap.bfm._qgm._bce
ClientScriptOpCode.field_1864.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4998);

// 780 obf: bootstrap.fi.P
const method_4999 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1587, arg3, true, false);
};

// 780 obf: bootstrap.bfm._qlt._bce
ClientScriptOpCode._if_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4999);

// 780 obf: bootstrap.bfm._qfo._bce
ClientScriptOpCode._cc_setontargetenter.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_4999);

// 780 obf: bootstrap.fi.e
const method_5000 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1589, arg3, true, false);
};

// 780 obf: bootstrap.bfm._qlg._bce
ClientScriptOpCode._if_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5000);

// 780 obf: bootstrap.bfm._qfa._bce
ClientScriptOpCode._cc_setontargetleave.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5000);

// 780 obf: bootstrap.fi.M
const method_5001 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1595, arg3, false, true);
};

// 780 obf: bootstrap.bfm._qlq._bce
ClientScriptOpCode._if_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5001);

// 780 obf: bootstrap.bfm._qfk._bce
ClientScriptOpCode._cc_setoninvtransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5001);

// 780 obf: bootstrap.fi.x
const method_5002 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1599, arg3, false, true);
};

// 780 obf: bootstrap.bfm._qls._bce
ClientScriptOpCode._if_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5002);

// 780 obf: bootstrap.bfm._qfm._bce
ClientScriptOpCode._cc_setonstattransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5002);

// 780 obf: bootstrap.fi.I
const method_5003 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1636, arg3, false, true);
};

// 780 obf: bootstrap.bfm._qmg._bce
ClientScriptOpCode._if_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5003);

// 780 obf: bootstrap.bfm._qga._bce
ClientScriptOpCode._cc_setonstocktransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5003);

// 780 obf: bootstrap.fi.c
const method_5004 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1634, arg3, false, true);
};

// 780 obf: bootstrap.bfm._qmb._bce
ClientScriptOpCode._if_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5004);

// 780 obf: bootstrap.bfm._qfw._bce
ClientScriptOpCode._cc_setonmisctransmit.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5004);

// 780 obf: bootstrap.fi.r
const method_5005 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1638, arg3, false, false);
};

// 780 obf: bootstrap.bfm._qmd._bce
ClientScriptOpCode._if_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5005);

// 780 obf: bootstrap.bfm._qfy._bce
ClientScriptOpCode._cc_setondialogabort.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5005);

// 780 obf: bootstrap.fi.H
const method_5006 = (
    arg0: unknown,
    arg1: HookProperties,
    arg2: unknown,
    arg3: {
        // 780 obf: bootstrap._urk
        field_2000: unknown[];
        // 780 obf: bootstrap._ti
        field_2001: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urn
        field_2002: unknown[];
        // 780 obf: bootstrap._urp
        field_2003: number;
    }
): void => {
    method_4971(arg0, arg1, arg1.method_1612, arg3, false, true);
};

// 780 obf: bootstrap.bfm._qmr._bce
ClientScriptOpCode.field_1882.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5006);

// 780 obf: bootstrap.bfm._qgo._bce
ClientScriptOpCode.field_1865.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: unknown,
                arg1: HookProperties,
                arg2: unknown,
                arg3: {
                    // 780 obf: bootstrap._urk
                    field_2000: unknown[];
                    // 780 obf: bootstrap._ti
                    field_2001: number;
                    // 780 obf: bootstrap._uri
                    field_1998: unknown[];
                    // 780 obf: bootstrap._tg
                    field_1999: number;
                    // 780 obf: bootstrap._urn
                    field_2002: unknown[];
                    // 780 obf: bootstrap._urp
                    field_2003: number;
                }
            ) => void
        ) => boolean | void
    )(arg0, method_5006);

// 780 obf: bootstrap.fi.v
const method_5007 = (
    arg0: {
        // 780 obf: bootstrap._him
        method_1754: () => void;
    },
    arg1?: unknown,
    arg2?: unknown,
    arg3?: unknown
): void => {
    arg0.method_1754();
};

// 780 obf: bootstrap.bfm._qms._bce
ClientScriptOpCode._if_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6415 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 780 obf: bootstrap._him
                    method_1754: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_5007);

// 780 obf: bootstrap.bfm._qgp._bce
ClientScriptOpCode._cc_clearscripthooks.execute = (arg0: ClientScriptState) =>
    (
        field_6414 as (
            arg0: unknown,
            arg1: (
                arg0: {
                    // 780 obf: bootstrap._him
                    method_1754: () => void;
                },
                arg1?: unknown,
                arg2?: unknown,
                arg3?: unknown
            ) => void
        ) => boolean | void
    )(arg0, method_5007);
