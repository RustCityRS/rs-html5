import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { ComponentPool } from '../../interface/ComponentPool';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ActiveComponent } from '../../../game/runetek5/script/activepointers/ActiveComponent';
import type { class_13 } from '../../../unidentified/class_13';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 783 obf: bootstrap.bat.g
let method_4540: (arg0: unknown) => void;

// 783 obf: bootstrap.bat.d
let field_5604: unknown;
// 783 obf: bootstrap.bat.u
let field_5605: {
    // 783 obf: bootstrap._kux
    getStaticComponent: (arg0: unknown) => unknown;

    // 783 obf: bootstrap._llc
    method_2439: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
};
// 783 obf: bootstrap.bat.c
let field_5606: {
    // 783 obf: bootstrap._nwb
    method_2522: () => typeof ComponentPool;
    // 783 obf: bootstrap._nzu
    method_2436: unknown;

    // 783 obf: bootstrap._nwr
    method_2524: () => unknown;

    // 783 obf: bootstrap._nwt
    method_2525: (arg0: unknown) => void;

    // 783 obf: bootstrap._obo
    method_2526: () => void;

    // 783 obf: bootstrap._oac
    method_2527: (arg0: unknown, arg1: unknown) => { method_196: () => number };
};
// 783 obf: bootstrap.bat.a
let field_5607: typeof ComponentPool;

// 783 obf: bootstrap.bat.h
const method_4541 = (
    arg0: {
        // 783 obf: bootstrap._ud
        field_3043: unknown;
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
        // 783 obf: bootstrap._uss
        field_822: Int32Array;
        // 783 obf: bootstrap._tk
        field_823: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap._ud
            field_3043: unknown;
            // 783 obf: bootstrap._dwf
            field_3044: unknown;
            // 783 obf: bootstrap._dwh
            field_3045: unknown;
            // 783 obf: bootstrap._uss
            field_822: Int32Array;
            // 783 obf: bootstrap._tk
            field_823: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.field_3043 ? arg0.field_3044 : arg0.field_3045;
    const var2 = (var1 as { method_2523: () => unknown }).method_2523();
    const var3 = (var1 as { method_2538: () => unknown }).method_2538();
    if (arg1(var2, var3, arg0)) {
        return true;
    }
};

// 783 obf: bootstrap.bat.f
const method_4542 = (
    arg0: {
        // 783 obf: bootstrap._uss
        field_822: Int32Array;
        // 783 obf: bootstrap._tk
        field_823: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap._uss
            field_822: Int32Array;
            // 783 obf: bootstrap._tk
            field_823: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_5605.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    } else {
        const var3 = field_5605.method_2439(var1 >> 16, true, field_5606.method_2436);
        if (arg1(var2, var3, arg0)) {
            arg0.field_823++;
            return true;
        }
    }
};

// 783 obf: bootstrap.bat.e
const method_4543 = (arg0: {
    // 783 obf: bootstrap._uss
    field_822: unknown[];
    // 783 obf: bootstrap._tk
    field_823: number;
}) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_5605.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_823++;
        return null;
    } else {
        return var2;
    }
};

// 783 obf: bootstrap.bat.k
const method_4544 = (
    arg0: {
        // 783 obf: bootstrap._kuv
        method_2528: () => {
            method_287: unknown;
            method_292: (arg0: number, arg1: { method_2523: unknown }) => void;
            getParentLayerID: () => unknown;
            method_291: (arg0: number, arg1: unknown) => void;
        }[];

        // 783 obf: bootstrap._hcz
        getInterfaceID: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: unknown,
    arg5: {
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
    }
) => {
    if (arg2 === ComponentType.field_72) {
        throw new Error('1165 ');
    }
    const var1 = arg0.method_2528()[arg1];
    if (var1.method_287 === undefined) {
        return;
    }
    var1.method_292(arg3, field_5607);
    const var2 = field_5607.method_2523(field_5605, arg0.getInterfaceID(), var1.getParentLayerID(), var1.getParentLayerID(), arg3, arg2);
    var1.method_291(arg3, var2);
    let var3: ActiveComponent;
    if (arg4) {
        var3 = arg5.field_3044 as ActiveComponent;
    } else {
        var3 = arg5.field_3045 as ActiveComponent;
    }
    var3.method_2539(arg0);
    var3.method_2540(var2);
};
// 783 obf: bootstrap.bat.r
// 783 obf: bootstrap.bat
export class InterfaceCore {
    private constructor() {}

    // 783 obf: bootstrap.bat._bg
    static method_1(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._kux
            getStaticComponent: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._llc
            method_2439: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg2: {
            // 783 obf: bootstrap._nwb
            method_2522: () => typeof ComponentPool;
            // 783 obf: bootstrap._nzu
            method_2436: unknown;

            // 783 obf: bootstrap._nwr
            method_2524: () => unknown;

            // 783 obf: bootstrap._nwt
            method_2525: (arg0: unknown) => void;

            // 783 obf: bootstrap._obo
            method_2526: () => void;

            // 783 obf: bootstrap._oac
            method_2527: (arg0: unknown, arg1: unknown) => { method_196: () => number };
        }
    ): void {
        field_5604 = arg0;
        field_5605 = arg1;
        field_5606 = arg2;
        field_5607 = field_5606.method_2522();
    }

    // 783 obf: bootstrap.bat._hpo
    static readonly method_2531: (
        arg0: {
            // 783 obf: bootstrap._ud
            field_3043: unknown;
            // 783 obf: bootstrap._dwf
            field_3044: unknown;
            // 783 obf: bootstrap._dwh
            field_3045: unknown;
            // 783 obf: bootstrap._uss
            field_822: Int32Array;
            // 783 obf: bootstrap._tk
            field_823: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 783 obf: bootstrap._ud
                field_3043: unknown;
                // 783 obf: bootstrap._dwf
                field_3044: unknown;
                // 783 obf: bootstrap._dwh
                field_3045: unknown;
                // 783 obf: bootstrap._uss
                field_822: Int32Array;
                // 783 obf: bootstrap._tk
                field_823: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4541;

    // 783 obf: bootstrap.bat._htu
    static method_2532(
        arg0: {
            // 783 obf: bootstrap._ud
            field_3043: unknown;
            // 783 obf: bootstrap._dwf
            field_3044: unknown;
            // 783 obf: bootstrap._dwh
            field_3045: unknown;
        },
        arg1: (
            arg0: { method_258: () => HookProperties | undefined; method_259: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 783 obf: bootstrap._ud
                field_3043: unknown;
                // 783 obf: bootstrap._dwf
                field_3044: unknown;
                // 783 obf: bootstrap._dwh
                field_3045: unknown;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.field_3043 ? arg0.field_3044 : arg0.field_3045;
        const var2 = (var1 as { method_2523: () => unknown }).method_2523();
        const var3 = (var1 as { method_2538: () => unknown }).method_2538();
        let var4 = (var2 as { method_258: () => unknown }).method_258();
        if (var4 === undefined) {
            var4 = new HookProperties();
            (var2 as { method_259: (arg0: unknown) => void }).method_259(var4);
        }
        if ((arg1 as ((arg0_2: typeof var2, arg1_2: unknown, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2, var4, var3, arg0)) {
            return true;
        }
    }

    // 783 obf: bootstrap.bat._hpq
    static readonly method_2533: (
        arg0: {
            // 783 obf: bootstrap._uss
            field_822: Int32Array;
            // 783 obf: bootstrap._tk
            field_823: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 783 obf: bootstrap._uss
                field_822: Int32Array;
                // 783 obf: bootstrap._tk
                field_823: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4542;

    // 783 obf: bootstrap.bat._htw
    static method_2534(
        arg0: {
            // 783 obf: bootstrap._uss
            field_822: number[];
            // 783 obf: bootstrap._tk
            field_823: number;
        },
        arg1: (
            arg0: { method_258: () => HookProperties | undefined; method_259: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 783 obf: bootstrap._uss
                field_822: number[];
                // 783 obf: bootstrap._tk
                field_823: number;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.field_822[--arg0.field_823];
        const var2 = field_5605.getStaticComponent(var1);
        if (var2 === null) {
            arg0.field_823++;
            return true;
        } else {
            const var3 = field_5605.method_2439(var1 >> 16, true, field_5606.method_2436);
            let var4 = (var2 as typeof var2 & { method_258: () => unknown }).method_258();
            if (var4 === undefined) {
                var4 = new HookProperties();
                (var2 as typeof var2 & { method_259: (arg0: unknown) => void }).method_259(var4);
            }
            if ((arg1 as ((arg0_2: { method_258: () => unknown; method_259: (arg0: HookProperties) => void }, arg1_2: typeof var4, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2 as { method_258: () => unknown; method_259: (arg0: HookProperties) => void }, var4, var3, arg0)) {
                arg0.field_823++;
                return true;
            }
        }
    }

    // 783 obf: bootstrap.bat._hpr
    static readonly method_2535: (arg0: {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
        // 783 obf: bootstrap._tk
        field_823: number;
    }) => {} | null | undefined = method_4543;

    // 783 obf: bootstrap.bat._htx
    static readonly method_2536: (
        arg0: {
            // 783 obf: bootstrap._kuv
            method_2528: () => {
                method_287: unknown;
                method_292: (arg0: number, arg1: { method_2523: unknown }) => void;
                getParentLayerID: () => number;
                method_291: (arg0: number, arg1: unknown) => void;
            }[];

            // 783 obf: bootstrap._hcz
            getInterfaceID: () => number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 783 obf: bootstrap._dwf
            field_3044: unknown;
            // 783 obf: bootstrap._dwh
            field_3045: unknown;
        }
    ) => void = method_4544;
}

// 783 obf: bootstrap.bfl._pyl._bbq
ClientScriptOpCode._cc_create.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ud
        field_3043: unknown;
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
    }
) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_5605.method_2439(var1 >>> 16, false, field_5606.method_2436);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    method_4544(
        var4 as {
            // 783 obf: bootstrap._kuv
            method_2528: () => {
                method_287: unknown;
                method_292: (arg0: number, arg1: { method_2523: unknown }) => void;
                getParentLayerID: () => unknown;
                method_291: (arg0: number, arg1: unknown) => void;
            }[];

            // 783 obf: bootstrap._hcz
            getInterfaceID: () => unknown;
        },
        var1 & 65535,
        var2,
        var3,
        arg0.field_3043,
        arg0
    );
};

// 783 obf: bootstrap.bfl._pyn._bbq
ClientScriptOpCode._cc_delete.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ud
        field_3043: unknown;
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
    }
): void => {
    const var1 = arg0.field_3043 ? arg0.field_3044 : arg0.field_3045;
    if ((var1 as { method_2523: () => { getStaticID: () => number } }).method_2523().getStaticID() === -1) {
        if (arg0.field_3043) {
            throw new Error('1166 ');
        } else {
            throw new Error('1167 ');
        }
    }
    const var2 = (var1 as { method_2541: () => unknown }).method_2541();
    (var2 as { method_292: (arg0: unknown, arg1: unknown) => void }).method_292(
        (var1 as { method_2523: () => { getStaticID: () => unknown } }).method_2523().getStaticID(),
        field_5607
    );
};

// 783 obf: bootstrap.bfl._pyo._bbq
ClientScriptOpCode._cc_deleteall.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
) => {
    const var1 = field_5605.getStaticComponent(arg0.field_822[--arg0.field_823]);
    if (var1 === null) {
        arg0.field_823++;
        return true;
    }
    if ((var1 as typeof var1 & { method_288: unknown }).method_288 === undefined || (var1 as typeof var1 & { method_290: unknown }).method_290 === undefined) {
        return;
    }
    (
        var1 as typeof var1 & {
            method_293: (arg0: typeof ComponentPool) => void;
        }
    ).method_293(field_5607);
};

// 783 obf: bootstrap.bfl._rfk._bbq
ClientScriptOpCode._if_getnextsubid.execute = (arg0: ClientScriptState) => {
    const var1 = field_5605.getStaticComponent(arg0.field_822[--arg0.field_823]);
    if (var1 === null) {
        arg0.field_823++;
        return true;
    }
    if ((var1 as typeof var1 & { method_287: unknown }).method_287 === undefined) {
        arg0.field_822[arg0.field_823++] = 0;
        return;
    }
    const var2 = (var1 as typeof var1 & { method_287: () => unknown }).method_287();
    if (var2 === null) {
        arg0.field_822[arg0.field_823++] = 0;
        return;
    }
    let var3 = (var2 as typeof var2 & { length: number }).length;
    for (let var4 = 0; var4 < (var2 as typeof var2 & { length: number }).length; var4++) {
        if ((var2 as typeof var2 & unknown[])[var4] === undefined) {
            var3 = var4;
            break;
        }
    }
    arg0.field_822[arg0.field_823++] = var3;
};

// 783 obf: bootstrap.bfl._rdi._bbq
ClientScriptOpCode._cc_getid.execute = (arg0: ClientScriptState & class_13): void => {
    const var1 = arg0.field_3043 ? arg0.field_3044 : arg0.field_3045;
    arg0.field_822[arg0.field_823++] = (var1 as { method_2523: () => { getStaticID: () => number } }).method_2523().getStaticID();
};

// 783 obf: bootstrap.bfl._rbk._bbq
ClientScriptOpCode._cc_find.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ud
        field_3043: unknown;
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
    }
): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    let var3: {
        // 783 obf: bootstrap._oen
        method_2537: (
            arg0: {
                // 783 obf: bootstrap._kux
                getStaticComponent: (arg0: unknown) => unknown;

                // 783 obf: bootstrap._llc
                method_2439: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
            },
            arg1: number,
            arg2: number
        ) => unknown;
    };
    if (arg0.field_3043) {
        var3 = arg0.field_3044 as {
            // 783 obf: bootstrap._oen
            method_2537: (
                arg0: {
                    // 783 obf: bootstrap._kux
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 783 obf: bootstrap._llc
                    method_2439: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    } else {
        var3 = arg0.field_3045 as {
            // 783 obf: bootstrap._oen
            method_2537: (
                arg0: {
                    // 783 obf: bootstrap._kux
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 783 obf: bootstrap._llc
                    method_2439: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    }
    if (var2 === -1) {
        arg0.field_822[arg0.field_823++] = 0;
    } else {
        const var4 = var3.method_2537(field_5605, var1, var2);
        if (var4 === null) {
        }
        arg0.field_822[arg0.field_823++] = var4 ? 1 : 0;
    }
};

// 783 obf: bootstrap.bfl._rbm._bbq
ClientScriptOpCode._if_find.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ud
        field_3043: unknown;
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
    }
) => {
    const var1 = arg0.field_822[--arg0.field_823];
    let var2: ActiveComponent;
    if (arg0.field_3043) {
        var2 = arg0.field_3044 as ActiveComponent;
    } else {
        var2 = arg0.field_3045 as ActiveComponent;
    }
    const var3 = var2.method_2542(field_5605, var1);
    if (var3 === null) {
        arg0.field_823++;
        return true;
    } else {
        arg0.field_822[arg0.field_823++] = var3 ? 1 : 0;
    }
};

// 783 obf: bootstrap.bat.i
const method_4545 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4547 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4548) => void) & typeof method_4547)(
        arg0,
        arg1,
        method_4548
    );
};

// 783 obf: bootstrap.bat.t
const method_4546 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4547 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4549) => void) & typeof method_4547)(
        arg0,
        arg1,
        method_4549
    );
};

// 783 obf: bootstrap.bat.q
const method_4547 = (
    arg0: Component,
    arg1: {
        // 783 obf: bootstrap._kux
        getStaticComponent: (arg0: number) => {
            method_287: () => unknown;
            method_289: () => unknown;
            method_290: unknown;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_284: () => unknown;
            method_286: unknown;
        };

        // 783 obf: bootstrap._kuz
        getTopLevelComponents: () => unknown;

        // 783 obf: bootstrap._kuy
        method_2529: () => unknown;
        // 783 obf: bootstrap._kvb
        method_2530: unknown;
    },
    arg2: (
        arg0: Component,
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4:
            | {
                  method_287: () => unknown;
                  method_289: () => unknown;
                  method_290: unknown;
                  getStaticChildrenWithOptionalRenderOrder: () => unknown;
                  method_284: () => unknown;
                  method_286: unknown;
              }
            | {
                  getStaticComponent: (arg0: number) => {
                      method_287: () => unknown;
                      method_289: () => unknown;
                      method_290: unknown;
                      getStaticChildrenWithOptionalRenderOrder: () => unknown;
                      method_284: () => unknown;
                      method_286: unknown;
                  };
                  getTopLevelComponents: () => unknown;
                  method_2529: () => unknown;
                  method_2530: unknown;
              },
        arg5: unknown
    ) => undefined
) => {
    if (arg0 !== null) {
        const var1 = arg1.getStaticComponent(arg0.getLayerID());
        if (arg0.getStaticID() !== -1) {
            arg2(arg0, arg0.getStaticID(), var1.method_287(), var1.method_289(), var1, var1.method_290);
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
            arg2(arg0, var2, var1.method_284(), var3, var1, var1.method_286);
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
            arg2(arg0, var4, arg1.method_2529(), var5, arg1, arg1.method_2530);
        }
    }
};

// 783 obf: bootstrap.bat.j
const method_4548 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 783 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 783 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 783 obf: bootstrap.call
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

// 783 obf: bootstrap.bat.b
const method_4549 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 783 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 783 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 783 obf: bootstrap.call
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

// 783 obf: bootstrap.bfl._pyr._bbq
ClientScriptOpCode._if_sendtofront.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4542 as ((arg0_2: typeof arg0, arg1: typeof method_4545) => boolean | undefined) & typeof method_4542)(arg0, method_4545);

// 783 obf: bootstrap.bfl._pyv._bbq
ClientScriptOpCode._cc_sendtofront.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ud
        field_3043: unknown;
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
    }
): boolean | undefined =>
    (method_4541 as ((arg0_2: typeof arg0, arg1: typeof method_4545) => boolean | undefined) & typeof method_4541)(arg0, method_4545);

// 783 obf: bootstrap.bfl._pyt._bbq
ClientScriptOpCode._if_sendtoback.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4542 as ((arg0_2: typeof arg0, arg1: typeof method_4546) => boolean | undefined) & typeof method_4542)(arg0, method_4546);

// 783 obf: bootstrap.bfl._pyx._bbq
ClientScriptOpCode._cc_sendtoback.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ud
        field_3043: unknown;
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
    }
): boolean | undefined =>
    (method_4541 as ((arg0_2: typeof arg0, arg1: typeof method_4546) => boolean | undefined) & typeof method_4541)(arg0, method_4546);

// 783 obf: bootstrap.bfl._pyz._bbq
ClientScriptOpCode._if_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_5605.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    } else {
        method_4540(var2);
    }
};

// 783 obf: bootstrap.bfl._pza._bbq
ClientScriptOpCode._cc_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ud
        field_3043: unknown;
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
    }
): void => {
    const var1 = arg0.field_3043 ? arg0.field_3044 : arg0.field_3045;
    const var2 = (var1 as { method_2523: () => unknown }).method_2523();
    method_4540(var2);
};

// 783 obf: bootstrap.bat.g
method_4540 = (arg0: unknown): void => {
    if (field_5606.method_2524() === null) {
        field_5606.method_2525(arg0);
        field_5606.method_2526();
    }
};

// 783 obf: bootstrap.bfl._rdx._bbq
ClientScriptOpCode._if_getlayer.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
) => {
    const var1 = method_4543(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_822[arg0.field_823++] = (var1 as typeof var1 & { method_197: () => number }).method_197();
    }
};

// 783 obf: bootstrap.bfl._rbw._bbq
ClientScriptOpCode._cc_getlayer.execute = (arg0: ClientScriptState & class_13): void => {
    const var1 = arg0.field_3043 ? arg0.field_3044 : arg0.field_3045;
    arg0.field_822[arg0.field_823++] = (var1 as { method_2523: () => { method_197: () => number } }).method_2523().method_197();
};

// 783 obf: bootstrap.bat.o
const method_4550 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._uss
        field_822: Int32Array;
        // 783 obf: bootstrap._tk
        field_823: number;
    }
) => {
    const var1 = field_5606.method_2527(arg0, arg1);
    if (var1 === null) {
        return true;
    }
    if (var1 === undefined) {
        arg2.field_822[arg2.field_823++] = -1;
    } else {
        arg2.field_822[arg2.field_823++] = var1.method_196();
    }
};

// 783 obf: bootstrap.bfl._rdy._bbq
ClientScriptOpCode._if_getparentlayer.execute = (arg0: ClientScriptState): boolean | undefined => method_4542(arg0, method_4550);

// 783 obf: bootstrap.bfl._rbx._bbq
ClientScriptOpCode._cc_getparentlayer.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ud
        field_3043: unknown;
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
    }
): boolean | undefined => method_4541(arg0, method_4550);
