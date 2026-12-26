import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { ComponentPool } from '../../interface/ComponentPool';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ActiveComponent } from '../../../game/runetek5/script/activepointers/ActiveComponent';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.bni.d
let method_4703: (arg0: unknown) => void;

// 831 obf: bootstrap.bni.v
let field_5862: unknown;
// 831 obf: bootstrap.bni.c
let field_5863: {
    // 831 obf: bootstrap._ljx
    getStaticComponent: (arg0: unknown) => unknown;

    // 831 obf: bootstrap._mah
    method_1815: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
};
// 831 obf: bootstrap.bni.h
let field_5864: {
    // 831 obf: bootstrap._ors
    method_2311: () => typeof ComponentPool;
    // 831 obf: bootstrap._our
    method_1808: unknown;

    // 831 obf: bootstrap._osk
    method_2312: () => unknown;

    // 831 obf: bootstrap._osl
    method_2313: (arg0: unknown) => void;

    // 831 obf: bootstrap._owo
    method_2314: () => void;

    // 831 obf: bootstrap._ove
    method_2315: (arg0: unknown, arg1: unknown) => { method_1735: () => number };
};
// 831 obf: bootstrap.bni.a
let field_5865: typeof ComponentPool;

// 831 obf: bootstrap.bni.t
const method_4704 = (
    arg0: {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
        // 831 obf: bootstrap._weg
        field_639: Int32Array;
        // 831 obf: bootstrap._uf
        field_640: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap._uw
            dotCommand: unknown;
            // 831 obf: bootstrap._eau
            dotActiveComponent: unknown;
            // 831 obf: bootstrap._eav
            activeComponent: unknown;
            // 831 obf: bootstrap._weg
            field_639: Int32Array;
            // 831 obf: bootstrap._uf
            field_640: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_1917: () => unknown }).method_1917();
    const var3 = (var1 as { method_1918: () => unknown }).method_1918();
    if (arg1(var2, var3, arg0)) {
        return true;
    }
};

// 831 obf: bootstrap.bni.s
const method_4705 = (
    arg0: {
        // 831 obf: bootstrap._weg
        field_639: Int32Array;
        // 831 obf: bootstrap._uf
        field_640: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap._weg
            field_639: Int32Array;
            // 831 obf: bootstrap._uf
            field_640: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_5863.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    } else {
        const var3 = field_5863.method_1815(var1 >> 16, true, field_5864.method_1808);
        if (arg1(var2, var3, arg0)) {
            arg0.field_640++;
            return true;
        }
    }
};

// 831 obf: bootstrap.bni.o
const method_4706 = (arg0: {
    // 831 obf: bootstrap._weg
    field_639: unknown[];
    // 831 obf: bootstrap._uf
    field_640: number;
}) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_5863.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_640++;
        return null;
    } else {
        return var2;
    }
};

// 831 obf: bootstrap.bni.q
const method_4707 = (
    arg0: {
        // 831 obf: bootstrap._ljv
        method_2316: () => {
            method_2317: unknown;
            method_2318: (arg0: number, arg1: { method_1917: unknown }) => void;
            getParentLayerID: () => unknown;
            method_2319: (arg0: number, arg1: unknown) => void;
        }[];

        // 831 obf: bootstrap._hlj
        getInterfaceID: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: unknown,
    arg5: {
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
    }
) => {
    if (arg2 === ComponentType.field_2744) {
        throw new Error('274 ');
    }
    const var1 = arg0.method_2316()[arg1];
    if (var1.method_2317 === undefined) {
        return;
    }
    var1.method_2318(arg3, field_5865);
    const var2 = field_5865.method_1917(field_5863, arg0.getInterfaceID(), var1.getParentLayerID(), var1.getParentLayerID(), arg3, arg2);
    var1.method_2319(arg3, var2);
    let var3: ActiveComponent;
    if (arg4) {
        var3 = arg5.dotActiveComponent as ActiveComponent;
    } else {
        var3 = arg5.activeComponent as ActiveComponent;
    }
    var3.method_2333(arg0);
    var3.method_1919(var2);
};
// 831 obf: bootstrap.bni.k
// 831 obf: bootstrap.bni
export class InterfaceCore {
    private constructor() {}

    // 831 obf: bootstrap.bni._bg
    static method_21(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._ljx
            getStaticComponent: (arg0: unknown) => unknown;

            // 831 obf: bootstrap._mah
            method_1815: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
        },
        arg2: {
            // 831 obf: bootstrap._ors
            method_2311: () => typeof ComponentPool;
            // 831 obf: bootstrap._our
            method_1808: unknown;

            // 831 obf: bootstrap._osk
            method_2312: () => unknown;

            // 831 obf: bootstrap._osl
            method_2313: (arg0: unknown) => void;

            // 831 obf: bootstrap._owo
            method_2314: () => void;

            // 831 obf: bootstrap._ove
            method_2315: (arg0: unknown, arg1: unknown) => { method_1735: () => number };
        }
    ): void {
        field_5862 = arg0;
        field_5863 = arg1;
        field_5864 = arg2;
        field_5865 = field_5864.method_2311();
    }

    // 831 obf: bootstrap.bni._ica
    static readonly method_2326: (
        arg0: {
            // 831 obf: bootstrap._uw
            dotCommand: unknown;
            // 831 obf: bootstrap._eau
            dotActiveComponent: unknown;
            // 831 obf: bootstrap._eav
            activeComponent: unknown;
            // 831 obf: bootstrap._weg
            field_639: Int32Array;
            // 831 obf: bootstrap._uf
            field_640: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 831 obf: bootstrap._uw
                dotCommand: unknown;
                // 831 obf: bootstrap._eau
                dotActiveComponent: unknown;
                // 831 obf: bootstrap._eav
                activeComponent: unknown;
                // 831 obf: bootstrap._weg
                field_639: Int32Array;
                // 831 obf: bootstrap._uf
                field_640: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4704;

    // 831 obf: bootstrap.bni._igr
    static method_2327(
        arg0: {
            // 831 obf: bootstrap._uw
            dotCommand: unknown;
            // 831 obf: bootstrap._eau
            dotActiveComponent: unknown;
            // 831 obf: bootstrap._eav
            activeComponent: unknown;
        },
        arg1: (
            arg0: { method_2290: () => HookProperties | undefined; method_2291: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 831 obf: bootstrap._uw
                dotCommand: unknown;
                // 831 obf: bootstrap._eau
                dotActiveComponent: unknown;
                // 831 obf: bootstrap._eav
                activeComponent: unknown;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
        const var2 = (var1 as { method_1917: () => unknown }).method_1917();
        const var3 = (var1 as { method_1918: () => unknown }).method_1918();
        let var4 = (var2 as { method_2290: () => unknown }).method_2290();
        if (var4 === undefined) {
            var4 = new HookProperties();
            (var2 as { method_2291: (arg0: unknown) => void }).method_2291(var4);
        }
        if ((arg1 as ((arg0_2: typeof var2, arg1_2: unknown, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2, var4, var3, arg0)) {
            return true;
        }
    }

    // 831 obf: bootstrap.bni._icb
    static readonly method_2328: (
        arg0: {
            // 831 obf: bootstrap._weg
            field_639: Int32Array;
            // 831 obf: bootstrap._uf
            field_640: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 831 obf: bootstrap._weg
                field_639: Int32Array;
                // 831 obf: bootstrap._uf
                field_640: number;
            }
        ) => void | boolean
    ) => true | undefined = method_4705;

    // 831 obf: bootstrap.bni._igt
    static method_2329(
        arg0: {
            // 831 obf: bootstrap._weg
            field_639: number[];
            // 831 obf: bootstrap._uf
            field_640: number;
        },
        arg1: (
            arg0: { method_2290: () => HookProperties | undefined; method_2291: (arg0: HookProperties) => void },
            arg1: HookProperties,
            arg2: unknown,
            arg3: {
                // 831 obf: bootstrap._weg
                field_639: number[];
                // 831 obf: bootstrap._uf
                field_640: number;
            }
        ) => unknown
    ): true | undefined {
        const var1 = arg0.field_639[--arg0.field_640];
        const var2 = field_5863.getStaticComponent(var1);
        if (var2 === null) {
            arg0.field_640++;
            return true;
        } else {
            const var3 = field_5863.method_1815(var1 >> 16, true, field_5864.method_1808);
            let var4 = (var2 as typeof var2 & { method_2290: () => unknown }).method_2290();
            if (var4 === undefined) {
                var4 = new HookProperties();
                (var2 as typeof var2 & { method_2291: (arg0: unknown) => void }).method_2291(var4);
            }
            if ((arg1 as ((arg0_2: { method_2290: () => unknown; method_2291: (arg0: HookProperties) => void }, arg1_2: typeof var4, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2 as { method_2290: () => unknown; method_2291: (arg0: HookProperties) => void }, var4, var3, arg0)) {
                arg0.field_640++;
                return true;
            }
        }
    }

    // 831 obf: bootstrap.bni._icd
    static readonly method_2330: (arg0: {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
    }) => {} | null | undefined = method_4706;

    // 831 obf: bootstrap.bni._igu
    static readonly method_2331: (
        arg0: {
            // 831 obf: bootstrap._ljv
            method_2316: () => {
                method_2317: unknown;
                method_2318: (arg0: number, arg1: { method_1917: unknown }) => void;
                getParentLayerID: () => number;
                method_2319: (arg0: number, arg1: unknown) => void;
            }[];

            // 831 obf: bootstrap._hlj
            getInterfaceID: () => number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 831 obf: bootstrap._eau
            dotActiveComponent: unknown;
            // 831 obf: bootstrap._eav
            activeComponent: unknown;
        }
    ) => void = method_4707;
}

// 831 obf: bootstrap.re._qyg._bcq
ClientScriptOpCode._cc_create.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
    }
) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_5863.method_1815(var1 >>> 16, false, field_5864.method_1808);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    method_4707(
        var4 as {
            // 831 obf: bootstrap._ljv
            method_2316: () => {
                method_2317: unknown;
                method_2318: (arg0: number, arg1: { method_1917: unknown }) => void;
                getParentLayerID: () => unknown;
                method_2319: (arg0: number, arg1: unknown) => void;
            }[];

            // 831 obf: bootstrap._hlj
            getInterfaceID: () => unknown;
        },
        var1 & 65535,
        var2,
        var3,
        arg0.dotCommand,
        arg0
    );
};

// 831 obf: bootstrap.re._qyh._bcq
ClientScriptOpCode._cc_delete.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    if ((var1 as { method_1917: () => { getStaticID: () => number } }).method_1917().getStaticID() === -1) {
        if (arg0.dotCommand) {
            throw new Error('275 ');
        } else {
            throw new Error('276 ');
        }
    }
    const var2 = (var1 as { method_2334: () => unknown }).method_2334();
    (var2 as { method_2318: (arg0: unknown, arg1: unknown) => void }).method_2318(
        (var1 as { method_1917: () => { getStaticID: () => unknown } }).method_1917().getStaticID(),
        field_5865
    );
};

// 831 obf: bootstrap.re._qyj._bcq
ClientScriptOpCode._cc_deleteall.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
) => {
    const var1 = field_5863.getStaticComponent(arg0.field_639[--arg0.field_640]);
    if (var1 === null) {
        arg0.field_640++;
        return true;
    }
    if ((var1 as typeof var1 & { method_2335: unknown }).method_2335 === undefined || (var1 as typeof var1 & { method_2321: unknown }).method_2321 === undefined) {
        return;
    }
    (
        var1 as typeof var1 & {
            method_2336: (arg0: typeof ComponentPool) => void;
        }
    ).method_2336(field_5865);
};

// 831 obf: bootstrap.re._sgm._bcq
ClientScriptOpCode._if_getnextsubid.execute = (arg0: ClientScriptState) => {
    const var1 = field_5863.getStaticComponent(arg0.field_639[--arg0.field_640]);
    if (var1 === null) {
        arg0.field_640++;
        return true;
    }
    if ((var1 as typeof var1 & { method_2317: unknown }).method_2317 === undefined) {
        arg0.field_639[arg0.field_640++] = 0;
        return;
    }
    const var2 = (var1 as typeof var1 & { method_2317: () => unknown }).method_2317();
    if (var2 === null) {
        arg0.field_639[arg0.field_640++] = 0;
        return;
    }
    let var3 = (var2 as typeof var2 & { length: number }).length;
    for (let var4 = 0; var4 < (var2 as typeof var2 & { length: number }).length; var4++) {
        if ((var2 as typeof var2 & unknown[])[var4] === undefined) {
            var3 = var4;
            break;
        }
    }
    arg0.field_639[arg0.field_640++] = var3;
};

// 831 obf: bootstrap.re._ser._bcq
ClientScriptOpCode._cc_getid.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_639[arg0.field_640++] = (var1 as { method_1917: () => { getStaticID: () => number } }).method_1917().getStaticID();
};

// 831 obf: bootstrap.re._scv._bcq
ClientScriptOpCode._cc_find.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
    }
): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    let var3: {
        // 831 obf: bootstrap._ozs
        method_2332: (
            arg0: {
                // 831 obf: bootstrap._ljx
                getStaticComponent: (arg0: unknown) => unknown;

                // 831 obf: bootstrap._mah
                method_1815: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
            },
            arg1: number,
            arg2: number
        ) => unknown;
    };
    if (arg0.dotCommand) {
        var3 = arg0.dotActiveComponent as {
            // 831 obf: bootstrap._ozs
            method_2332: (
                arg0: {
                    // 831 obf: bootstrap._ljx
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 831 obf: bootstrap._mah
                    method_1815: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    } else {
        var3 = arg0.activeComponent as {
            // 831 obf: bootstrap._ozs
            method_2332: (
                arg0: {
                    // 831 obf: bootstrap._ljx
                    getStaticComponent: (arg0: unknown) => unknown;

                    // 831 obf: bootstrap._mah
                    method_1815: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
                },
                arg1: number,
                arg2: number
            ) => unknown;
        };
    }
    if (var2 === -1) {
        arg0.field_639[arg0.field_640++] = 0;
    } else {
        const var4 = var3.method_2332(field_5863, var1, var2);
        if (var4 === null) {
        }
        arg0.field_639[arg0.field_640++] = var4 ? 1 : 0;
    }
};

// 831 obf: bootstrap.re._scx._bcq
ClientScriptOpCode._if_find.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
    }
) => {
    const var1 = arg0.field_639[--arg0.field_640];
    let var2: ActiveComponent;
    if (arg0.dotCommand) {
        var2 = arg0.dotActiveComponent as ActiveComponent;
    } else {
        var2 = arg0.activeComponent as ActiveComponent;
    }
    const var3 = var2.method_2337(field_5863, var1);
    if (var3 === null) {
        arg0.field_640++;
        return true;
    } else {
        arg0.field_639[arg0.field_640++] = var3 ? 1 : 0;
    }
};

// 831 obf: bootstrap.bni.e
const method_4708 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4710 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4711) => void) & typeof method_4710)(
        arg0,
        arg1,
        method_4711
    );
};

// 831 obf: bootstrap.bni.n
const method_4709 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_4710 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_4712) => void) & typeof method_4710)(
        arg0,
        arg1,
        method_4712
    );
};

// 831 obf: bootstrap.bni.j
const method_4710 = (
    arg0: Component,
    arg1: {
        // 831 obf: bootstrap._ljx
        getStaticComponent: (arg0: number) => {
            method_2317: () => unknown;
            method_2320: () => unknown;
            method_2321: unknown;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_2322: () => unknown;
            method_2323: unknown;
        };

        // 831 obf: bootstrap._lkb
        getTopLevelComponents: () => unknown;

        // 831 obf: bootstrap._ljz
        method_2324: () => unknown;
        // 831 obf: bootstrap._lkc
        method_2325: unknown;
    },
    arg2: (
        arg0: Component,
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4:
            | {
                  method_2317: () => unknown;
                  method_2320: () => unknown;
                  method_2321: unknown;
                  getStaticChildrenWithOptionalRenderOrder: () => unknown;
                  method_2322: () => unknown;
                  method_2323: unknown;
              }
            | {
                  getStaticComponent: (arg0: number) => {
                      method_2317: () => unknown;
                      method_2320: () => unknown;
                      method_2321: unknown;
                      getStaticChildrenWithOptionalRenderOrder: () => unknown;
                      method_2322: () => unknown;
                      method_2323: unknown;
                  };
                  getTopLevelComponents: () => unknown;
                  method_2324: () => unknown;
                  method_2325: unknown;
              },
        arg5: unknown
    ) => undefined
) => {
    if (arg0 !== null) {
        const var1 = arg1.getStaticComponent(arg0.getLayerID());
        if (arg0.getStaticID() !== -1) {
            arg2(arg0, arg0.getStaticID(), var1.method_2317(), var1.method_2320(), var1, var1.method_2321);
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
            arg2(arg0, var2, var1.method_2322(), var3, var1, var1.method_2323);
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
            arg2(arg0, var4, arg1.method_2324(), var5, arg1, arg1.method_2325);
        }
    }
};

// 831 obf: bootstrap.bni.g
const method_4711 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 831 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 831 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 831 obf: bootstrap.call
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

// 831 obf: bootstrap.bni.b
const method_4712 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 831 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 831 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 831 obf: bootstrap.call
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

// 831 obf: bootstrap.re._qyl._bcq
ClientScriptOpCode._if_sendtofront.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4705 as ((arg0_2: typeof arg0, arg1: typeof method_4708) => boolean | undefined) & typeof method_4705)(arg0, method_4708);

// 831 obf: bootstrap.re._qyn._bcq
ClientScriptOpCode._cc_sendtofront.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
    }
): boolean | undefined =>
    (method_4704 as ((arg0_2: typeof arg0, arg1: typeof method_4708) => boolean | undefined) & typeof method_4704)(arg0, method_4708);

// 831 obf: bootstrap.re._qym._bcq
ClientScriptOpCode._if_sendtoback.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_4705 as ((arg0_2: typeof arg0, arg1: typeof method_4709) => boolean | undefined) & typeof method_4705)(arg0, method_4709);

// 831 obf: bootstrap.re._qyp._bcq
ClientScriptOpCode._cc_sendtoback.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
    }
): boolean | undefined =>
    (method_4704 as ((arg0_2: typeof arg0, arg1: typeof method_4709) => boolean | undefined) & typeof method_4704)(arg0, method_4709);

// 831 obf: bootstrap.re._qyq._bcq
ClientScriptOpCode._if_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_5863.getStaticComponent(var1);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    } else {
        method_4703(var2);
    }
};

// 831 obf: bootstrap.re._qys._bcq
ClientScriptOpCode._cc_resume_pausebutton.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_1917: () => unknown }).method_1917();
    method_4703(var2);
};

// 831 obf: bootstrap.bni.d
method_4703 = (arg0: unknown): void => {
    if (field_5864.method_2312() === null) {
        field_5864.method_2313(arg0);
        field_5864.method_2314();
    }
};

// 831 obf: bootstrap.re._sfi._bcq
ClientScriptOpCode._if_getlayer.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
) => {
    const var1 = method_4706(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_639[arg0.field_640++] = (var1 as typeof var1 & { method_1908: () => number }).method_1908();
    }
};

// 831 obf: bootstrap.re._sdg._bcq
ClientScriptOpCode._cc_getlayer.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_639[arg0.field_640++] = (var1 as { method_1917: () => { method_1908: () => number } }).method_1917().method_1908();
};

// 831 obf: bootstrap.bni.i
const method_4713 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._weg
        field_639: Int32Array;
        // 831 obf: bootstrap._uf
        field_640: number;
    }
) => {
    const var1 = field_5864.method_2315(arg0, arg1);
    if (var1 === null) {
        return true;
    }
    if (var1 === undefined) {
        arg2.field_639[arg2.field_640++] = -1;
    } else {
        arg2.field_639[arg2.field_640++] = var1.method_1735();
    }
};

// 831 obf: bootstrap.re._sfj._bcq
ClientScriptOpCode._if_getparentlayer.execute = (arg0: ClientScriptState): boolean | undefined => method_4705(arg0, method_4713);

// 831 obf: bootstrap.re._sdh._bcq
ClientScriptOpCode._cc_getparentlayer.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
    }
): boolean | undefined => method_4704(arg0, method_4713);
