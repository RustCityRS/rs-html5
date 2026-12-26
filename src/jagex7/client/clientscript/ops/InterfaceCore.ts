import type { Component } from '../../../game/runetek5/config/iftype/Component';
import type { ComponentPool } from '../../interface/ComponentPool';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ActiveComponent } from '../../../game/runetek5/script/activepointers/ActiveComponent';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.qg.i
let method_3516: (arg0: unknown) => void;

// 858 obf: bootstrap.qg.h
let field_4078: unknown;
// 858 obf: bootstrap.qg.k
let field_4079: {
    // 858 obf: bootstrap._lij
    getStaticComponent: (arg0: number) => unknown;

    // 858 obf: bootstrap._lyu
    getInterface: (arg0: number, arg1: boolean, arg2: unknown) => unknown;
    // 858 obf: bootstrap.bfp._lyv
    method_1788: (arg0: number, arg1: number) => null | undefined;
};
// 858 obf: bootstrap.qg.n
let field_4080: {
    // 858 obf: bootstrap._oqz
    method_1681: () => typeof ComponentPool;
    // 858 obf: bootstrap._ouh
    method_1682: unknown;

    // 858 obf: bootstrap._orz
    method_1683: () => unknown;

    // 858 obf: bootstrap._osa
    method_1684: (arg0: unknown) => void;

    // 858 obf: bootstrap._ovw
    resumePauseButton: () => void;

    // 858 obf: bootstrap._our
    getParentLayer$1: (arg0: unknown, arg1: unknown) => { getParentLayer$0: () => number };
};
// 858 obf: bootstrap.qg.c
let field_4081: typeof ComponentPool;

// 858 obf: bootstrap.qg.b
const method_3517 = (
    arg0: {
        // 858 obf: bootstrap._un
        dotCommand: unknown;
        // 858 obf: bootstrap._iey
        dotActiveComponent: unknown;
        // 858 obf: bootstrap._iez
        activeComponent: unknown;
        // 858 obf: bootstrap._wgs
        intStack: Int32Array;
        // 858 obf: bootstrap._tu
        intStackPointer: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 858 obf: bootstrap._un
            dotCommand: unknown;
            // 858 obf: bootstrap._iey
            dotActiveComponent: unknown;
            // 858 obf: bootstrap._iez
            activeComponent: unknown;
            // 858 obf: bootstrap._wgs
            intStack: Int32Array;
            // 858 obf: bootstrap._tu
            intStackPointer: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_1606: () => unknown }).method_1606();
    const var3 = (var1 as { method_1607: () => unknown }).method_1607();
    if (arg1(var2, var3, arg0)) {
        return true;
    }
};

// 858 obf: bootstrap.qg.a
const method_3518 = (
    arg0: {
        // 858 obf: bootstrap._wgs
        intStack: Int32Array;
        // 858 obf: bootstrap._tu
        intStackPointer: number;
    },
    arg1: (
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 858 obf: bootstrap._wgs
            intStack: Int32Array;
            // 858 obf: bootstrap._tu
            intStackPointer: number;
        }
    ) => void | boolean
) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4079.getStaticComponent(var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    } else {
        const var3 = field_4079.getInterface(var1 >> 16, true, field_4080.method_1682);
        if (arg1(var2, var3, arg0)) {
            arg0.intStackPointer++;
            return true;
        }
    }
};

// 858 obf: bootstrap.qg.v
const method_3519 = (arg0: {
    // 858 obf: bootstrap._wgs
    intStack: Int32Array;
    // 858 obf: bootstrap._tu
    intStackPointer: number;
}) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4079.getStaticComponent(var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return null;
    } else {
        return var2;
    }
};

// 858 obf: bootstrap.qg.u
const method_3520 = (
    arg0: {
        // 858 obf: bootstrap._lii
        method_1685: () => {
            method_1686: unknown;
            method_1687: (arg0: number, arg1: { method_1606: unknown }) => void;
            getParentLayerID: () => unknown;
            method_1688: (arg0: number, arg1: unknown) => void;
        }[];

        // 858 obf: bootstrap._hja
        getInterfaceID: () => unknown;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: unknown,
    arg5: {
        // 858 obf: bootstrap._iey
        dotActiveComponent: unknown;
        // 858 obf: bootstrap._iez
        activeComponent: unknown;
    }
) => {
    if (arg2 === ComponentType.LAYER) {
        throw new Error('1139 ');
    }
    const var1 = arg0.method_1685()[arg1];
    if (var1.method_1686 === undefined) {
        return;
    }
    var1.method_1687(arg3, field_4081);
    const var2 = field_4081.method_1606(field_4079, arg0.getInterfaceID(), var1.getParentLayerID(), var1.getParentLayerID(), arg3, arg2);
    var1.method_1688(arg3, var2);
    let var3: ActiveComponent;
    if (arg4) {
        var3 = arg5.dotActiveComponent as ActiveComponent;
    } else {
        var3 = arg5.activeComponent as ActiveComponent;
    }
    var3.method_1700(arg0);
    var3.method_1608(var2);
};
// 858 obf: bootstrap.qg.r
// 858 obf: bootstrap.qg
export class InterfaceCore {
    private constructor() {}

    // 858 obf: bootstrap.qg._bf
    static method_7(
        arg0: unknown,
        arg1: InterfaceList,
        arg2: {
            // 858 obf: bootstrap._oqz
            method_1681: () => typeof ComponentPool;
            // 858 obf: bootstrap._ouh
            method_1682: unknown;

            // 858 obf: bootstrap._orz
            method_1683: () => unknown;

            // 858 obf: bootstrap._osa
            method_1684: (arg0: unknown) => void;

            // 858 obf: bootstrap._ovw
            resumePauseButton: () => void;

            // 858 obf: bootstrap._our
            getParentLayer$1: (arg0: unknown, arg1: unknown) => { getParentLayer$0: () => number };
        }
    ): void {
        field_4078 = arg0;
        field_4079 = arg1;
        field_4080 = arg2;
        field_4081 = field_4080.method_1681();
    }

    // 858 obf: bootstrap.qg._iah
    static readonly method_1693: (
        arg0: {
            // 858 obf: bootstrap._un
            dotCommand: unknown;
            // 858 obf: bootstrap._iey
            dotActiveComponent: unknown;
            // 858 obf: bootstrap._iez
            activeComponent: unknown;
            // 858 obf: bootstrap._wgs
            intStack: Int32Array;
            // 858 obf: bootstrap._tu
            intStackPointer: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 858 obf: bootstrap._un
                dotCommand: unknown;
                // 858 obf: bootstrap._iey
                dotActiveComponent: unknown;
                // 858 obf: bootstrap._iez
                activeComponent: unknown;
                // 858 obf: bootstrap._wgs
                intStack: Int32Array;
                // 858 obf: bootstrap._tu
                intStackPointer: number;
            }
        ) => void | boolean
    ) => true | undefined = method_3517;

    // 858 obf: bootstrap.qg._iev
    static method_1694(
        arg0: ClientScriptState,
        arg1: (arg0: Component, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState) => unknown
    ): true | undefined {
        const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
        const var2 = var1.method_1606();
        const var3 = var1.method_1607();
        let var4 = (var2 as { getHooks: () => unknown }).getHooks();
        if (var4 === undefined) {
            var4 = new HookProperties();
            (var2 as { method_1540: (arg0: unknown) => void }).method_1540(var4);
        }
        if ((arg1 as ((arg0_2: typeof var2, arg1_2: unknown, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2, var4, var3, arg0)) {
            return true;
        }
    }

    // 858 obf: bootstrap.qg._iai
    static readonly method_1695: (
        arg0: {
            // 858 obf: bootstrap._wgs
            intStack: Int32Array;
            // 858 obf: bootstrap._tu
            intStackPointer: number;
        },
        arg1: (
            arg0: unknown,
            arg1: unknown,
            arg2: {
                // 858 obf: bootstrap._wgs
                intStack: Int32Array;
                // 858 obf: bootstrap._tu
                intStackPointer: number;
            }
        ) => void | boolean
    ) => true | undefined = method_3518;

    // 858 obf: bootstrap.qg._iew
    static method_1696(
        arg0: ClientScriptState,
        arg1: (arg0: Component, arg1: HookProperties, arg2: unknown, arg3: ClientScriptState) => unknown
    ): true | undefined {
        const var1 = arg0.intStack[--arg0.intStackPointer];
        const var2 = field_4079.getStaticComponent(var1);
        if (var2 === null) {
            arg0.intStackPointer++;
            return true;
        } else {
            const var3 = field_4079.getInterface(var1 >> 16, true, field_4080.method_1682);
            let var4 = (var2 as typeof var2 & { getHooks: () => unknown }).getHooks();
            if (var4 === undefined) {
                var4 = new HookProperties();
                (var2 as typeof var2 & { method_1540: (arg0: unknown) => void }).method_1540(var4);
            }
            if ((arg1 as ((arg0_2: { getHooks: () => unknown; method_1540: (arg0: HookProperties) => void }, arg1_2: typeof var4, arg2: typeof var3, arg3: typeof arg0) => ReturnType<typeof arg1>) & typeof arg1)(var2 as { getHooks: () => unknown; method_1540: (arg0: HookProperties) => void }, var4, var3, arg0)) {
                arg0.intStackPointer++;
                return true;
            }
        }
    }

    // 858 obf: bootstrap.qg._iaj
    static readonly method_1697: (arg0: {
        // 858 obf: bootstrap._wgs
        intStack: Int32Array;
        // 858 obf: bootstrap._tu
        intStackPointer: number;
    }) => {} | null | undefined = method_3519;

    // 858 obf: bootstrap.qg._ifa
    static readonly method_1698: (
        arg0: {
            // 858 obf: bootstrap._lii
            method_1685: () => {
                method_1686: unknown;
                method_1687: (arg0: number, arg1: { method_1606: unknown }) => void;
                getParentLayerID: () => number;
                method_1688: (arg0: number, arg1: unknown) => void;
            }[];

            // 858 obf: bootstrap._hja
            getInterfaceID: () => number;
        },
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: {
            // 858 obf: bootstrap._iey
            dotActiveComponent: unknown;
            // 858 obf: bootstrap._iez
            activeComponent: unknown;
        }
    ) => void = method_3520;
}

// 858 obf: bootstrap.bli._qye._bcc
ClientScriptOpCode._cc_create.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = field_4079.getInterface(var1 >>> 16, false, field_4080.method_1682);
    if (var4 === null) {
        arg0.intStackPointer += 3;
        return true;
    }
    method_3520(
        var4 as {
            // 858 obf: bootstrap._lii
            method_1685: () => {
                method_1686: unknown;
                method_1687: (arg0: number, arg1: { method_1606: unknown }) => void;
                getParentLayerID: () => unknown;
                method_1688: (arg0: number, arg1: unknown) => void;
            }[];

            // 858 obf: bootstrap._hja
            getInterfaceID: () => unknown;
        },
        var1 & 65535,
        var2,
        var3,
        arg0.dotCommand,
        arg0
    );
};

// 858 obf: bootstrap.bli._qyf._bcc
ClientScriptOpCode._cc_delete.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    if ((var1 as { method_1606: () => { getStaticID: () => number } }).method_1606().getStaticID() === -1) {
        if (arg0.dotCommand) {
            throw new Error('1140 ');
        } else {
            throw new Error('1141 ');
        }
    }
    const var2 = var1.method_1701();
    (var2 as { method_1687: (arg0: unknown, arg1: unknown) => void }).method_1687(
        (var1 as { method_1606: () => { getStaticID: () => unknown } }).method_1606().getStaticID(),
        field_4081
    );
};

// 858 obf: bootstrap.bli._qyg._bcc
ClientScriptOpCode._cc_deleteall.execute = (arg0: ClientScriptState) => {
    const var1 = field_4079.getStaticComponent(arg0.intStack[--arg0.intStackPointer]);
    if (var1 === null) {
        arg0.intStackPointer++;
        return true;
    }
    if ((var1 as typeof var1 & { method_1702: unknown }).method_1702 === undefined || (var1 as typeof var1 & { method_1689: unknown }).method_1689 === undefined) {
        return;
    }
    (
        var1 as typeof var1 & {
            method_1703: (arg0: typeof ComponentPool) => void;
        }
    ).method_1703(field_4081);
};

// 858 obf: bootstrap.bli._sfz._bcc
ClientScriptOpCode._if_getnextsubid.execute = (arg0: ClientScriptState) => {
    const var1 = field_4079.getStaticComponent(arg0.intStack[--arg0.intStackPointer]);
    if (var1 === null) {
        arg0.intStackPointer++;
        return true;
    }
    if ((var1 as typeof var1 & { method_1686: unknown }).method_1686 === undefined) {
        arg0.intStack[arg0.intStackPointer++] = 0;
        return;
    }
    const var2 = (var1 as typeof var1 & { method_1686: () => unknown }).method_1686();
    if (var2 === null) {
        arg0.intStack[arg0.intStackPointer++] = 0;
        return;
    }
    let var3 = (var2 as typeof var2 & { length: number }).length;
    for (let var4 = 0; var4 < (var2 as typeof var2 & { length: number }).length; var4++) {
        if ((var2 as typeof var2 & unknown[])[var4] === undefined) {
            var3 = var4;
            break;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = var3;
};

// 858 obf: bootstrap.bli._sdw._bcc
ClientScriptOpCode._cc_getid.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.intStack[arg0.intStackPointer++] = (var1 as { method_1606: () => { getStaticID: () => number } }).method_1606().getStaticID();
};

// 858 obf: bootstrap.bli._scg._bcc
ClientScriptOpCode._cc_find.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    let var3: ActiveComponent;
    if (arg0.dotCommand) {
        var3 = arg0.dotActiveComponent;
    } else {
        var3 = arg0.activeComponent;
    }
    if (var2 === -1) {
        arg0.intStack[arg0.intStackPointer++] = 0;
    } else {
        const var4 = var3.method_1699(field_4079, var1, var2);
        if (var4 === null) {
        }
        arg0.intStack[arg0.intStackPointer++] = var4 ? 1 : 0;
    }
};

// 858 obf: bootstrap.bli._sci._bcc
ClientScriptOpCode._if_find.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    let var2: ActiveComponent;
    if (arg0.dotCommand) {
        var2 = arg0.dotActiveComponent;
    } else {
        var2 = arg0.activeComponent;
    }
    const var3 = var2.method_1704(field_4079, var1);
    if (var3 === null) {
        arg0.intStackPointer++;
        return true;
    } else {
        arg0.intStack[arg0.intStackPointer++] = var3 ? 1 : 0;
    }
};

// 858 obf: bootstrap.qg.j
const method_3521 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_3523 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_3524) => void) & typeof method_3523)(
        arg0,
        arg1,
        method_3524
    );
};

// 858 obf: bootstrap.qg.t
const method_3522 = (arg0: Component, arg1: InterfaceDefinition, arg2?: unknown): void => {
    (method_3523 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof method_3525) => void) & typeof method_3523)(
        arg0,
        arg1,
        method_3525
    );
};

// 858 obf: bootstrap.qg.q
const method_3523 = (
    arg0: Component,
    arg1: {
        // 858 obf: bootstrap._lij
        getStaticComponent: (arg0: number) => {
            method_1686: () => unknown;
            getDynamicChildrenWithOptionalRenderOrder: () => unknown;
            method_1689: unknown;
            getStaticChildrenWithOptionalRenderOrder: () => unknown;
            method_1690: () => unknown;
            method_1691: unknown;
        };

        // 858 obf: bootstrap._lin
        getTopLevelComponents: () => unknown;

        // 858 obf: bootstrap._lil
        method_1692: () => unknown;
        // 858 obf: bootstrap._lir
        setTopLevelComponents: unknown;
    },
    arg2: (
        arg0: Component,
        arg1: number,
        arg2: unknown,
        arg3: unknown,
        arg4:
            | {
                  method_1686: () => unknown;
                  getDynamicChildrenWithOptionalRenderOrder: () => unknown;
                  method_1689: unknown;
                  getStaticChildrenWithOptionalRenderOrder: () => unknown;
                  method_1690: () => unknown;
                  method_1691: unknown;
              }
            | {
                  getStaticComponent: (arg0: number) => {
                      method_1686: () => unknown;
                      getDynamicChildrenWithOptionalRenderOrder: () => unknown;
                      method_1689: unknown;
                      getStaticChildrenWithOptionalRenderOrder: () => unknown;
                      method_1690: () => unknown;
                      method_1691: unknown;
                  };
                  getTopLevelComponents: () => unknown;
                  method_1692: () => unknown;
                  setTopLevelComponents: unknown;
              },
        arg5: unknown
    ) => undefined
) => {
    if (arg0 !== null) {
        const var1 = arg1.getStaticComponent(arg0.getLayerID());
        if (arg0.getStaticID() !== -1) {
            arg2(arg0, arg0.getStaticID(), var1.method_1686(), var1.getDynamicChildrenWithOptionalRenderOrder(), var1, var1.method_1689);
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
            arg2(arg0, var2, var1.method_1690(), var3, var1, var1.method_1691);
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
            arg2(arg0, var4, arg1.method_1692(), var5, arg1, arg1.setTopLevelComponents);
        }
    }
};

// 858 obf: bootstrap.qg.m
const method_3524 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 858 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 858 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 858 obf: bootstrap.call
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

// 858 obf: bootstrap.qg.d
const method_3525 = (
    arg0: Component,
    arg1: number,
    arg2: {
        // 858 obf: bootstrap.slice
        slice: (arg0: number, arg1: number) => unknown;
        // 858 obf: bootstrap.length
        length: number;
    },
    arg3: unknown[],
    arg4: unknown,
    arg5: {
        // 858 obf: bootstrap.call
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

// 858 obf: bootstrap.bli._qyk._bcc
ClientScriptOpCode._if_sendtofront.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_3518 as ((arg0_2: typeof arg0, arg1: typeof method_3521) => boolean | undefined) & typeof method_3518)(arg0, method_3521);

// 858 obf: bootstrap.bli._qym._bcc
ClientScriptOpCode._cc_sendtofront.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_3517 as ((arg0_2: typeof arg0, arg1: typeof method_3521) => boolean | undefined) & typeof method_3517)(arg0, method_3521);

// 858 obf: bootstrap.bli._qyl._bcc
ClientScriptOpCode._if_sendtoback.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_3518 as ((arg0_2: typeof arg0, arg1: typeof method_3522) => boolean | undefined) & typeof method_3518)(arg0, method_3522);

// 858 obf: bootstrap.bli._qyn._bcc
ClientScriptOpCode._cc_sendtoback.execute = (arg0: ClientScriptState): boolean | undefined =>
    (method_3517 as ((arg0_2: typeof arg0, arg1: typeof method_3522) => boolean | undefined) & typeof method_3517)(arg0, method_3522);

// 858 obf: bootstrap.bli._qyo._bcc
ClientScriptOpCode._if_resume_pausebutton.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4079.getStaticComponent(var1);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    } else {
        method_3516(var2);
    }
};

// 858 obf: bootstrap.bli._qyp._bcc
ClientScriptOpCode._cc_resume_pausebutton.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = var1.method_1606();
    method_3516(var2);
};

// 858 obf: bootstrap.qg.i
method_3516 = (arg0: unknown): void => {
    if (field_4080.method_1683() === null) {
        field_4080.method_1684(arg0);
        field_4080.resumePauseButton();
    }
};

// 858 obf: bootstrap.bli._sel._bcc
ClientScriptOpCode._if_getlayer.execute = (arg0: ClientScriptState) => {
    const var1 = method_3519(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var1 as typeof var1 & { getCombinedID: () => number }).getCombinedID();
    }
};

// 858 obf: bootstrap.bli._scq._bcc
ClientScriptOpCode._cc_getlayer.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.intStack[arg0.intStackPointer++] = (var1 as { method_1606: () => { getCombinedID: () => number } }).method_1606().getCombinedID();
};

// 858 obf: bootstrap.qg.o
const method_3526 = (
    arg0: unknown,
    arg1: unknown,
    arg2: {
        // 858 obf: bootstrap._wgs
        intStack: Int32Array;
        // 858 obf: bootstrap._tu
        intStackPointer: number;
    }
) => {
    const var1 = field_4080.getParentLayer$1(arg0, arg1);
    if (var1 === null) {
        return true;
    }
    if (var1 === undefined) {
        arg2.intStack[arg2.intStackPointer++] = -1;
    } else {
        arg2.intStack[arg2.intStackPointer++] = var1.getParentLayer$0();
    }
};

// 858 obf: bootstrap.bli._sen._bcc
ClientScriptOpCode._if_getparentlayer.execute = (arg0: ClientScriptState): boolean | undefined => method_3518(arg0, method_3526);

// 858 obf: bootstrap.bli._scs._bcc
ClientScriptOpCode._cc_getparentlayer.execute = (arg0: ClientScriptState): boolean | undefined => method_3517(arg0, method_3526);
