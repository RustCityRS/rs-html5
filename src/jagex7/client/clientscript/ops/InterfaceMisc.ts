import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { class_168 } from '../../../unidentified/class_168';
import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { MessageBox } from '../../../game/runetek5/load/MessageBox';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { class_87 } from '../../../unidentified/class_87';
import { ComponentDrag } from '../../interface/ComponentDrag';
import { InterfaceCore } from './InterfaceCore';

// 780 obf: bootstrap.bmh.d
let field_6442: {
    // 780 obf: bootstrap._cmc
    field_3137: typeof RelationshipManager;
};
// 780 obf: bootstrap.bmh.c
let method_5023: typeof InterfaceCore.method_3572;
// 780 obf: bootstrap.bmh.a
let method_5024: typeof InterfaceCore.method_3574;
// 780 obf: bootstrap.bmh.f
let field_6443: unknown;
// 780 obf: bootstrap.bmh.g
let field_6444: {
    // 780 obf: bootstrap._oar
    method_2758: () => void;

    // 780 obf: bootstrap._oam
    method_2755: (arg0: unknown, arg1: boolean) => void;

    // 780 obf: bootstrap._nxb
    method_2711: (arg0: unknown) => unknown;

    // 780 obf: bootstrap._oao
    method_2756: (arg0: { method_2786: () => number }, arg1: boolean, arg2: boolean) => void;

    // 780 obf: bootstrap._nzu
    method_2744: () => unknown;

    // 780 obf: bootstrap._nxw
    method_2716: (arg0: HookRequest) => void;
};

// 780 obf: bootstrap.bmh.e
// 780 obf: bootstrap.bmh
export class InterfaceMisc {
    private constructor() {}

    // 780 obf: bootstrap.bmh._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap._cmc
            field_3137: typeof RelationshipManager;
        },
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap._oar
            method_2758: () => void;

            // 780 obf: bootstrap._oam
            method_2755: (arg0: unknown, arg1: boolean) => void;

            // 780 obf: bootstrap._nxb
            method_2711: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._oao
            method_2756: (arg0: { method_2786: () => number }, arg1: boolean, arg2: boolean) => void;

            // 780 obf: bootstrap._nzu
            method_2744: () => unknown;

            // 780 obf: bootstrap._nxw
            method_2716: (arg0: HookRequest) => void;
        }
    ): void {
        field_6442 = arg0;
        method_5023 = InterfaceCore.method_3572;
        method_5024 = InterfaceCore.method_3574;
        field_6443 = arg1;
        field_6444 = arg2;
    }
}

// 780 obf: bootstrap.bfm._qnj._bce
ClientScriptOpCode._if_close.execute = (arg0?: ClientScriptState): void => {
    field_6444.method_2758();
};

// 780 obf: bootstrap.bfm._qnt._bce
ClientScriptOpCode._if_opensubclient.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = class_87({
        field_2128: var2,
        field_3139: var1,
        field_3140: 3,
        field_3141: true
    });
    field_6444.method_2755(var3, true);
};

// 780 obf: bootstrap.bfm._qnv._bce
ClientScriptOpCode._if_closesubclient.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg0.field_1999 -= 1;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = field_6444.method_2711(var1);
    if (var2 !== undefined && (var2 as typeof var2 & { method_2786: () => number }).method_2786() === 3) {
        field_6444.method_2756(var2 as { method_2786: () => number }, true, true);
    }
};

// 780 obf: bootstrap.bfm._rdz._bce
ClientScriptOpCode._if_hassub.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6444.method_2711(var1);
    if (var2 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bmh.h
const method_5025 = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6444.method_2711(var1);
    if (var3 !== undefined && (var3 as typeof var3 & { getInterfaceID: () => number }).getInterfaceID() === var2) {
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._red._bce
ClientScriptOpCode._if_hassubmodal.execute = (arg0: ClientScriptState): void => {
    method_5025(arg0);
};

// 780 obf: bootstrap.bfm._reh._bce
ClientScriptOpCode._if_hassuboverlay.execute = (arg0: ClientScriptState): void => {
    method_5025(arg0);
};

// 780 obf: bootstrap.bfm._qoa._bce
ClientScriptOpCode._setup_messagebox.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg0.field_1999 -= 11;
    MessageBox.method_774(
        arg0.field_1998[arg0.field_1999],
        arg0.field_1998[arg0.field_1999 + 1],
        arg0.field_1998[arg0.field_1999 + 2],
        arg0.field_1998[arg0.field_1999 + 3],
        arg0.field_1998[arg0.field_1999 + 4],
        arg0.field_1998[arg0.field_1999 + 5],
        arg0.field_1998[arg0.field_1999 + 6],
        arg0.field_1998[arg0.field_1999 + 7],
        arg0.field_1998[arg0.field_1999 + 8],
        arg0.field_1998[arg0.field_1999 + 9],
        arg0.field_1998[arg0.field_1999 + 10]
    );
};

// 780 obf: bootstrap.bfm._ril._bce
ClientScriptOpCode._get_currentcursor.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = field_6444.method_2744() as number;
};

// 780 obf: bootstrap.bfm._rhz._bce
ClientScriptOpCode._get_mousex.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = Mouse.method_399().x;
};

// 780 obf: bootstrap.bfm._rib._bce
ClientScriptOpCode._get_mousey.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = Mouse.method_399().y;
};

// 780 obf: bootstrap.bmh.b
const method_5026 = (arg0: { method_1748: (arg0: unknown) => void }, arg1: unknown, arg2: class_168): void => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    if (field_6442.field_3137.method_3429() === field_6442.field_3137.field_3754 && var1 < field_6442.field_3137.method_3419()) {
        arg0.method_1748(field_6442.field_3137.method_3416(var1).field_3144);
    }
};

// 780 obf: bootstrap.bfm._qji._bce
ClientScriptOpCode.field_1873.execute = (arg0: ClientScriptState) =>
    (method_5024 as ((arg0_2: typeof arg0, arg1: typeof method_5026) => boolean | undefined) & typeof method_5024)(arg0, method_5026);

// 780 obf: bootstrap.bfm._qcz._bce
ClientScriptOpCode.field_1856.execute = (arg0: ClientScriptState) =>
    (method_5023 as ((arg0_2: typeof arg0, arg1: typeof method_5026) => boolean | undefined) & typeof method_5023)(arg0, method_5026);

// 780 obf: bootstrap.bmh.i
const method_5027 = (
    arg0: { method_1745: () => HookProperties; method_1489: () => number },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._td
        field_2992: number;
    }
) => {
    if (arg2.field_2992 >= 10) {
        throw new Error('888 ');
    }
    const var1 = arg0.method_1745();
    if (var1 === undefined || var1.method_1644() === null) {
        return;
    }
    const var2 = new HookRequest(
        var1.method_1644(),
        arg0.method_1489(),
        arg0,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        arg2.field_2992 + 1
    );
    field_6444.method_2716(var2);
};

// 780 obf: bootstrap.bfm._qmt._bce
ClientScriptOpCode._if_callonresize.execute = (arg0: ClientScriptState) =>
    (method_5024 as ((arg0_2: typeof arg0, arg1: typeof method_5027) => boolean | undefined) & typeof method_5024)(arg0, method_5027);

// 780 obf: bootstrap.bfm._qgq._bce
ClientScriptOpCode._cc_callonresize.execute = (arg0: ClientScriptState) =>
    (method_5023 as ((arg0_2: typeof arg0, arg1: typeof method_5027) => boolean | undefined) & typeof method_5023)(arg0, method_5027);

// 780 obf: bootstrap.bfm._qzf._bce
ClientScriptOpCode._force_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_2518(true);
};

// 780 obf: bootstrap.bfm._qzg._bce
ClientScriptOpCode._cancel_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_2505(null, null);
    ComponentDrag.method_2506(null);
};
