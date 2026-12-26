import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { ComponentPool } from '../../interface/ComponentPool';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ActiveComponent } from '../../../game/runetek5/script/activepointers/ActiveComponent';
import type { class_168 } from '../../../unidentified/class_168';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 780 obf: bootstrap.bqp.g
let method_4794: (arg0: unknown) => void;

// 780 obf: bootstrap.bqp.f
let field_6281: unknown;
// 780 obf: bootstrap.bqp.h
let field_6282: {
    // 780 obf: bootstrap._kvi
    getStaticComponent: (arg0: unknown) => unknown;

    // 780 obf: bootstrap._lld
    method_2668: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
};
// 780 obf: bootstrap.bqp.q
let field_6283: {
    // 780 obf: bootstrap._nwm
    method_2702: () => typeof ComponentPool;
    // 780 obf: bootstrap._oai
    method_2752: unknown;

    // 780 obf: bootstrap._nxd
    method_2591: () => unknown;

    // 780 obf: bootstrap._nxf
    method_2712: (arg0: unknown) => void;

    // 780 obf: bootstrap._ocd
    method_2774: () => void;

    // 780 obf: bootstrap._oat
    method_2759: (arg0: unknown, arg1: unknown) => { method_1687: () => number };
};
// 780 obf: bootstrap.bqp.a
let field_6284: typeof ComponentPool;

// 780 obf: bootstrap.bqp.t
const method_4795 = (
    arg0: {
        // 780 obf: bootstrap._ug
        field_3836: unknown;
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
        // 780 obf: bootstrap._uri
        field_1998: Int32Array;
        // 780 obf: bootstrap._tg
        field_1999: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap._ug
            field_3836: unknown;
            // 780 obf: bootstrap._dwz
            field_3837: unknown;
            // 780 obf: bootstrap._dxa
            field_3838: unknown;
            // 780 obf: bootstrap._uri
            field_1998: Int32Array;
            // 780 obf: bootstrap._tg
            field_1999: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.field_3836 ? arg0.field_3837 : arg0.field_3838;
    const var2 = (var1 as { method_2503: () => unknown }).method_2503();
    const var3 = (var1 as { method_2504: () => unknown }).method_2504();
    if (arg1(var2, var3, arg0)) {
        return true;
    }
};

// 780 obf: bootstrap.bqp.s
const method_4796 = (
    arg0: {
        // 780 obf: bootstrap._uri
        field_1998: Int32Array;
        // 780 obf: bootstrap._tg
        field_1999: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap._uri
            field_1998: Int32Array;
            // 780 obf: bootstrap._tg
            field_1999: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6282.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    } else {
        const var3 = field_6282.method_2668(var1 >> 16, true, field_6283.method_2752);
        if (arg1(var2, var3, arg0)) {
            arg0.field_1999++;
            return true;
        }
    }
};

// 780 obf: bootstrap.bqp.r
const method_4797 = (arg0: {
    // 780 obf: bootstrap._uri
    field_1998: unknown[];
    // 780 obf: bootstrap._tg
    field_1999: number;
}) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6282.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_1999++;
        return null;
    } else {
        return var2;
    }
};

// 780 obf: bootstrap.bqp.c
const method_4798 = (
    arg0: {
        // 780 obf: bootstrap._kvh
        method_2661: () => {
            method_2414: unknown;
            method_2419: (arg0: number, arg1: { method_2503: unknown }) => void;
            getParentLayerID: () => unknown;
            method_2418: (arg0: number, arg1: unknown) => void;
        }[];

        // 780 obf: bootstrap._hdf
        getInterfaceID: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: unknown,
    arg5: {
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
    }
) => {
    if (arg2 === ComponentType.field_2121) {
        throw new Error('889 ');
    }
    const var1 = arg0.method_2661()[arg1];
    if (var1.method_2414 === undefined) {
        return;
    }
    var1.method_2419(arg3, field_6284);
    const var2 = field_6284.method_2503(field_6282, arg0.getInterfaceID(), var1.getParentLayerID(), var1.getParentLayerID(), arg3, arg2);
    var1.method_2418(arg3, var2);
    let var3: ActiveComponent;
    if (arg4) {
        var3 = arg5.field_3837 as ActiveComponent;
    } else {
        var3 = arg5.field_3838 as ActiveComponent;
    }
    var3.method_3579(arg0);
    var3.method_2505(var2);
};
// 780 obf: bootstrap.bqp.o
// 780 obf: bootstrap.bqp
export class InterfaceCore {
    private constructor() {}

    // 780 obf: bootstrap.bqp._bi
    static method_7(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._kvi
            getStaticComponent: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._lld
            method_2668: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg2: {
            // 780 obf: bootstrap._nwm
            method_2702: () => typeof ComponentPool;
            // 780 obf: bootstrap._oai
            method_2752: unknown;

            // 780 obf: bootstrap._nxd
            method_2591: () => unknown;

            // 780 obf: bootstrap._nxf
            method_2712: (arg0: unknown) => void;

            // 780 obf: bootstrap._ocd
            method_2774: () => void;

            // 780 obf: bootstrap._oat
            method_2759: (arg0: unknown, arg1: unknown) => { method_1687: () => number };
        }
    ): void {
        field_6281 = arg0;
        field_6282 = arg1;
        field_6283 = arg2;
        field_6284 = field_6283.method_2702();
    }

    // 780 obf: bootstrap.bqp._hqe
    static readonly method_3572: (
        arg0: {
            // 780 obf: bootstrap._ug
            field_3836: unknown;
            // 780 obf: bootstrap._dwz
            field_3837: unknown;
            // 780 obf: bootstrap._dxa
            field_3838: unknown;
            // 780 obf: bootstrap._uri
            field_1998: Int32Array;
            // 780 obf: bootstrap._tg
            field_1999: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 780 obf: bootstrap._ug
                field_3836: unknown;
                // 780 obf: bootstrap._dwz
                field_3837: unknown;
                // 780 obf: bootstrap._dxa
                field_3838: unknown;
                // 780 obf: bootstrap._uri
                field_1998: Int32Array;
                // 780 obf: bootstrap._tg
                field_1999: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4795;

    // 780 obf: bootstrap.bqp._hup
    static method_3573(
        arg0: {
            // 780 obf: bootstrap._ug
            field_3836: unknown;
            // 780 obf: bootstrap._dwz
            field_3837: unknown;
            // 780 obf: bootstrap._dxa
            field_3838: unknown;
        },
        arg1: (
            arg0: { method_1745: () => HookProperties | undefined; method_1746: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 780 obf: bootstrap._ug
                field_3836: unknown;
                // 780 obf: bootstrap._dwz
                field_3837: unknown;
                // 780 obf: bootstrap._dxa
                field_3838: unknown;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.field_3836 ? arg0.field_3837 : arg0.field_3838;
        const var2 = (var1 as { method_2503: () => unknown }).method_2503();
        const var3 = (var1 as { method_2504: () => unknown }).method_2504();
        let var4 = (var2 as { method_1745: () => unknown }).method_1745();
        if (var4 === undefined) {
            var4 = new HookProperties();
            (var2 as { method_1746: (arg0: unknown) => void }).method_1746(var4);
        }
        if ((arg1 as ((arg0_2: typeof var2, arg1_2: unknown, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2, var4, var3, arg0)) {
            return true;
        }
    }

    // 780 obf: bootstrap.bqp._hqg
    static readonly method_3574: (
        arg0: {
            // 780 obf: bootstrap._uri
            field_1998: Int32Array;
            // 780 obf: bootstrap._tg
            field_1999: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 780 obf: bootstrap._uri
                field_1998: Int32Array;
                // 780 obf: bootstrap._tg
                field_1999: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4796;

    // 780 obf: bootstrap.bqp._hur
    static method_3575(
        arg0: {
            // 780 obf: bootstrap._uri
            field_1998: number[];
            // 780 obf: bootstrap._tg
            field_1999: number;
        },
        arg1: (
            arg0: { method_1745: () => HookProperties | undefined; method_1746: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 780 obf: bootstrap._uri
                field_1998: number[];
                // 780 obf: bootstrap._tg
                field_1999: number;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.field_1998[--arg0.field_1999];
        const var2 = field_6282.getStaticComponent(var1);
        if (var2 === null) {
            arg0.field_1999++;
            return true;
        } else {
            const var3 = field_6282.method_2668(var1 >> 16, true, field_6283.method_2752);
            let var4 = (var2 as typeof var2 & { method_1745: () => unknown }).method_1745();
            if (var4 === undefined) {
                var4 = new HookProperties();
                (var2 as typeof var2 & { method_1746: (arg0: unknown) => void }).method_1746(var4);
            }
            if ((arg1 as ((arg0_2: { method_1745: () => unknown; method_1746: (arg0: HookProperties) => void }, arg1_2: typeof var4, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2 as { method_1745: () => unknown; method_1746: (arg0: HookProperties) => void }, var4, var3, arg0)) {
                arg0.field_1999++;
                return true;
            }
        }
    }

    // 780 obf: bootstrap.bqp._hqi
    static readonly method_3576: (arg0: {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
        // 780 obf: bootstrap._tg
        field_1999: number;
    }) => {} | null | undefined = method_4797;

    // 780 obf: bootstrap.bqp._hut
    static readonly method_3577: (
        arg0: {
            // 780 obf: bootstrap._kvh
            method_2661: () => {
                method_2414: unknown;
                method_2419: (arg0: number, arg1: { method_2503: unknown }) => void;
                getParentLayerID: () => number;
                method_2418: (arg0: number, arg1: unknown) => void;
            }[];

            // 780 obf: bootstrap._hdf
            getInterfaceID: () => number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 780 obf: bootstrap._dwz
            field_3837: unknown;
            // 780 obf: bootstrap._dxa
            field_3838: unknown;
        }
    ) => void = method_4798;
}

// 780 obf: bootstrap.bfm._pyu._bce
ClientScriptOpCode._cc_create.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ug
        field_3836: unknown;
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
    }
) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_6282.method_2668(var1 >>> 16, false, field_6283.method_2752);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    method_4798(
        var4 as {
            // 780 obf: bootstrap._kvh
            method_2661: () => {
                method_2414: unknown;
                method_2419: (arg0: number, arg1: { method_2503: unknown }) => void;
                getParentLayerID: () => unknown;
                method_2418: (arg0: number, arg1: unknown) => void;
            }[];

            // 780 obf: bootstrap._hdf
            getInterfaceID: () => unknown;
        },
        var1 & 65535,
        var2,
        var3,
        arg0.field_3836,
        arg0
    );
};

// 780 obf: bootstrap.bfm._pyv._bce
ClientScriptOpCode._cc_delete.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ug
        field_3836: unknown;
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
    }
): void => {
    const var1 = arg0.field_3836 ? arg0.field_3837 : arg0.field_3838;
    if ((var1 as { method_2503: () => { getStaticID: () => number } }).method_2503().getStaticID() === -1) {
        if (arg0.field_3836) {
            throw new Error('890 ');
        } else {
            throw new Error('891 ');
        }
    }
    const var2 = (var1 as { method_3580: () => unknown }).method_3580();
    (var2 as { method_2419: (arg0: unknown, arg1: unknown) => void }).method_2419(
        (var1 as { method_2503: () => { getStaticID: () => unknown } }).method_2503().getStaticID(),
        field_6284
    );
};

// 780 obf: bootstrap.bfm._pyw._bce
ClientScriptOpCode._cc_deleteall.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
) => {
    const var1 = field_6282.getStaticComponent(arg0.field_1998[--arg0.field_1999]);
    if (var1 === null) {
        arg0.field_1999++;
        return true;
    }
    if ((var1 as typeof var1 & { method_2415: unknown }).method_2415 === undefined || (var1 as typeof var1 & { method_2417: unknown }).method_2417 === undefined) {
        return;
    }
    (
        var1 as typeof var1 & {
            method_2420: (arg0: typeof ComponentPool) => void;
        }
    ).method_2420(field_6284);
};

// 780 obf: bootstrap.bfm._reb._bce
ClientScriptOpCode._if_getnextsubid.execute = (arg0: ClientScriptState) => {
    const var1 = field_6282.getStaticComponent(arg0.field_1998[--arg0.field_1999]);
    if (var1 === null) {
        arg0.field_1999++;
        return true;
    }
    if ((var1 as typeof var1 & { method_2414: unknown }).method_2414 === undefined) {
        arg0.field_1998[arg0.field_1999++] = 0;
        return;
    }
    const var2 = (var1 as typeof var1 & { method_2414: () => unknown }).method_2414();
    if (var2 === null) {
        arg0.field_1998[arg0.field_1999++] = 0;
        return;
    }
    let var3 = (var2 as typeof var2 & { length: number }).length;
    for (let var4 = 0; var4 < (var2 as typeof var2 & { length: number }).length; var4++) {
        if ((var2 as typeof var2 & unknown[])[var4] === undefined) {
            var3 = var4;
            break;
        }
    }
    arg0.field_1998[arg0.field_1999++] = var3;
};

// 780 obf: bootstrap.bfm._rcc._bce
ClientScriptOpCode._cc_getid.execute = (arg0: ClientScriptState & class_168): void => {
    const var1 = arg0.field_3836 ? arg0.field_3837 : arg0.field_3838;
    arg0.field_1998[arg0.field_1999++] = (var1 as { method_2503: () => { getStaticID: () => number } }).method_2503().getStaticID();
};

// 780 obf: bootstrap.bfm._rah._bce
ClientScriptOpCode._cc_find.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ug
        field_3836: unknown;
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
    }
): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    let var3: {
        // 780 obf: bootstrap._ofj
        method_3578: (
            arg0: {
                // 780 obf: bootstrap._kvi
                getStaticComponent: (arg0: unknown) => unknown;

                // 780 obf: bootstrap._lld
                method_2668: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
            },
            arg1: number,
            arg2: number
        ) => unknown;
    };
    if (arg0.field_3836) {
        var3 = arg0.field_3837 as {
            // 780 obf: bootstrap._ofj
            method_3578: (
                arg0: {
                    // 780 obf: bootstrap._kvi
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 780 obf: bootstrap._lld
                    method_2668: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    } else {
        var3 = arg0.field_3838 as {
            // 780 obf: bootstrap._ofj
            method_3578: (
                arg0: {
                    // 780 obf: bootstrap._kvi
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 780 obf: bootstrap._lld
                    method_2668: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    }
    if (var2 === -1) {
        arg0.field_1998[arg0.field_1999++] = 0;
    } else {
        const var4 = var3.method_3578(field_6282, var1, var2);
        if (var4 === null) {
        }
        arg0.field_1998[arg0.field_1999++] = var4 ? 1 : 0;
    }
};

// 780 obf: bootstrap.bfm._raj._bce
ClientScriptOpCode._if_find.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ug
        field_3836: unknown;
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
    }
) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    let var2: ActiveComponent;
    if (arg0.field_3836) {
        var2 = arg0.field_3837 as ActiveComponent;
    } else {
        var2 = arg0.field_3838 as ActiveComponent;
    }
    const var3 = var2.method_3581(field_6282, var1);
    if (var3 === null) {
        arg0.field_1999++;
        return true;
    } else {
        arg0.field_1998[arg0.field_1999++] = var3 ? 1 : 0;
    }
};

// 780 obf: bootstrap.bqp.i
const method_4799 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4801 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4802) => void) & typeof method_4801)(
        arg0,
        arg1,
        method_4802
    );
};

// 780 obf: bootstrap.bqp.p
const method_4800 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4801 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4803) => void) & typeof method_4801)(
        arg0,
        arg1,
        method_4803
    );
};

// 780 obf: bootstrap.bqp.n
const method_4801 = (
    arg0: Component,
    arg1: {
        // 780 obf: bootstrap._kvi
        getStaticComponent: (arg0: number) => {
            method_2414: () => unknown;
            method_2416: () => unknown;
            method_2417: unknown;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2411: () => unknown;
            method_2413: unknown;
        };

        // 780 obf: bootstrap._kvm
        getTopLevelComponents: () => unknown;

        // 780 obf: bootstrap._kvk
        method_2662: () => unknown;
        // 780 obf: bootstrap._kvn
        method_2663: unknown;
    },
    arg2: (
        arg0: Component,
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4:
            | {
                  method_2414: () => unknown;
                  method_2416: () => unknown;
                  method_2417: unknown;
                  getStaticChildrenWithOptionalRenderOrder: () => unknown;
                  method_2411: () => unknown;
                  method_2413: unknown;
              }
            | {
                  getStaticComponent: (arg0: number) => {
                      method_2414: () => unknown;
                      method_2416: () => unknown;
                      method_2417: unknown;
                      getStaticChildrenWithOptionalRenderOrder: () => unknown;
                      method_2411: () => unknown;
                      method_2413: unknown;
                  };
                  getTopLevelComponents: () => unknown;
                  method_2662: () => unknown;
                  method_2663: unknown;
              },
        arg5: unknown
    ) => undefined
) => {
    if (arg0 !== null) {
        const var1 = arg1.getStaticComponent(arg0.getLayerID());
        if (arg0.getStaticID() !== -1) {
            arg2(arg0, arg0.getStaticID(), var1.method_2414(), var1.method_2416(), var1, var1.method_2417);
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
            arg2(arg0, var2, var1.method_2411(), var3, var1, var1.method_2413);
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
            arg2(arg0, var4, arg1.method_2662(), var5, arg1, arg1.method_2663);
        }
    }
};

// 780 obf: bootstrap.bqp.j
const method_4802 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 780 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 780 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 780 obf: bootstrap.call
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

// 780 obf: bootstrap.bqp.b
const method_4803 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 780 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 780 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 780 obf: bootstrap.call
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

// 780 obf: bootstrap.bfm._pza._bce
ClientScriptOpCode._if_sendtofront.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4796 as ((arg0_2: typeof arg0, arg1: typeof method_4799) => boolean | undefined) & typeof method_4796)(arg0, method_4799);

// 780 obf: bootstrap.bfm._pze._bce
ClientScriptOpCode._cc_sendtofront.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ug
        field_3836: unknown;
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
    }
): boolean | undefined =>
    (method_4795 as ((arg0_2: typeof arg0, arg1: typeof method_4799) => boolean | undefined) & typeof method_4795)(arg0, method_4799);

// 780 obf: bootstrap.bfm._pzc._bce
ClientScriptOpCode._if_sendtoback.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4796 as ((arg0_2: typeof arg0, arg1: typeof method_4800) => boolean | undefined) & typeof method_4796)(arg0, method_4800);

// 780 obf: bootstrap.bfm._pzf._bce
ClientScriptOpCode._cc_sendtoback.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ug
        field_3836: unknown;
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
    }
): boolean | undefined =>
    (method_4795 as ((arg0_2: typeof arg0, arg1: typeof method_4800) => boolean | undefined) & typeof method_4795)(arg0, method_4800);

// 780 obf: bootstrap.bfm._pzg._bce
ClientScriptOpCode._if_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6282.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    } else {
        method_4794(var2);
    }
};

// 780 obf: bootstrap.bfm._pzi._bce
ClientScriptOpCode._cc_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ug
        field_3836: unknown;
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
    }
): void => {
    const var1 = arg0.field_3836 ? arg0.field_3837 : arg0.field_3838;
    const var2 = (var1 as { method_2503: () => unknown }).method_2503();
    method_4794(var2);
};

// 780 obf: bootstrap.bqp.g
method_4794 = (arg0: unknown): void => {
    if (field_6283.method_2591() === null) {
        field_6283.method_2712(arg0);
        field_6283.method_2774();
    }
};

// 780 obf: bootstrap.bfm._rcu._bce
ClientScriptOpCode._if_getlayer.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
) => {
    const var1 = method_4797(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_1998[arg0.field_1999++] = (var1 as typeof var1 & { method_1688: () => number }).method_1688();
    }
};

// 780 obf: bootstrap.bfm._rar._bce
ClientScriptOpCode._cc_getlayer.execute = (arg0: ClientScriptState & class_168): void => {
    const var1 = arg0.field_3836 ? arg0.field_3837 : arg0.field_3838;
    arg0.field_1998[arg0.field_1999++] = (var1 as { method_2503: () => { method_1688: () => number } }).method_2503().method_1688();
};

// 780 obf: bootstrap.bqp.m
const method_4804 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._uri
        field_1998: Int32Array;
        // 780 obf: bootstrap._tg
        field_1999: number;
    }
) => {
    const var1 = field_6283.method_2759(arg0, arg1);
    if (var1 === null) {
        return true;
    }
    if (var1 === undefined) {
        arg2.field_1998[arg2.field_1999++] = -1;
    } else {
        arg2.field_1998[arg2.field_1999++] = var1.method_1687();
    }
};

// 780 obf: bootstrap.bfm._rcv._bce
ClientScriptOpCode._if_getparentlayer.execute = (arg0: ClientScriptState): boolean | undefined => method_4796(arg0, method_4804);

// 780 obf: bootstrap.bfm._ras._bce
ClientScriptOpCode._cc_getparentlayer.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ug
        field_3836: unknown;
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
    }
): boolean | undefined => method_4795(arg0, method_4804);
