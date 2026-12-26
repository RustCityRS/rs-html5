import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { class_13 } from '../../../unidentified/class_13';
import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { MessageBox } from '../../../game/runetek5/load/MessageBox';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { class_144 } from '../../../unidentified/class_144';
import { ComponentDrag } from '../../interface/ComponentDrag';
import { InterfaceCore } from './InterfaceCore';

// 783 obf: bootstrap.brp.f
let field_6666: {
    // 783 obf: bootstrap._cln
    field_2998: typeof RelationshipManager;
};
// 783 obf: bootstrap.brp.a
let method_5140: typeof InterfaceCore.method_2531;
// 783 obf: bootstrap.brp.i
let method_5141: typeof InterfaceCore.method_2533;
// 783 obf: bootstrap.brp.j
let field_6667: unknown;
// 783 obf: bootstrap.brp.h
let field_6668: {
    // 783 obf: bootstrap._oab
    method_3594: () => void;

    // 783 obf: bootstrap._nzx
    method_3455: (arg0: unknown, arg1: boolean) => void;

    // 783 obf: bootstrap._nwq
    method_3456: (arg0: unknown) => unknown;

    // 783 obf: bootstrap._nzz
    method_3457: (arg0: { method_3069: () => number }, arg1: boolean, arg2: boolean) => void;

    // 783 obf: bootstrap._nzj
    method_3586: () => unknown;

    // 783 obf: bootstrap._nxk
    method_3570: (arg0: HookRequest) => void;

    // 783 obf: bootstrap._nxm
    method_2601: () => unknown;

    // 783 obf: bootstrap._oaq
    method_2747: () => void;
};

// 783 obf: bootstrap.brp.d
// 783 obf: bootstrap.brp
export class InterfaceMisc {
    private constructor() {}

    // 783 obf: bootstrap.brp._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap._cln
            field_2998: typeof RelationshipManager;
        },
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap._oab
            method_3594: () => void;

            // 783 obf: bootstrap._nzx
            method_3455: (arg0: unknown, arg1: boolean) => void;

            // 783 obf: bootstrap._nwq
            method_3456: (arg0: unknown) => unknown;

            // 783 obf: bootstrap._nzz
            method_3457: (arg0: { method_3069: () => number }, arg1: boolean, arg2: boolean) => void;

            // 783 obf: bootstrap._nzj
            method_3586: () => unknown;

            // 783 obf: bootstrap._nxk
            method_3570: (arg0: HookRequest) => void;

            // 783 obf: bootstrap._nxm
            method_2601: () => unknown;

            // 783 obf: bootstrap._oaq
            method_2747: () => void;
        }
    ): void {
        field_6666 = arg0;
        method_5140 = InterfaceCore.method_2531;
        method_5141 = InterfaceCore.method_2533;
        field_6667 = arg1;
        field_6668 = arg2;
    }
}

// 783 obf: bootstrap.bfl._qmw._bbq
ClientScriptOpCode._if_close.execute = (arg0?: ClientScriptState): void => {
    field_6668.method_3594();
};

// 783 obf: bootstrap.bfl._qnl._bbq
ClientScriptOpCode._if_opensubclient.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = class_144({
        field_170: var2,
        field_3381: var1,
        field_3382: 3,
        field_3383: true
    });
    field_6668.method_3455(var3, true);
};

// 783 obf: bootstrap.bfl._qnn._bbq
ClientScriptOpCode._if_closesubclient.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg0.field_823 -= 1;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = field_6668.method_3456(var1);
    if (var2 !== undefined && (var2 as typeof var2 & { method_3069: () => number }).method_3069() === 3) {
        field_6668.method_3457(var2 as { method_3069: () => number }, true, true);
    }
};

// 783 obf: bootstrap.bfl._rfi._bbq
ClientScriptOpCode._if_hassub.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6668.method_3456(var1);
    if (var2 !== undefined) {
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.brp.e
const method_5142 = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_6668.method_3456(var1);
    if (var3 !== undefined && (var3 as typeof var3 & { getInterfaceID: () => number }).getInterfaceID() === var2) {
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._rfm._bbq
ClientScriptOpCode._if_hassubmodal.execute = (arg0: ClientScriptState): void => {
    method_5142(arg0);
};

// 783 obf: bootstrap.bfl._rfo._bbq
ClientScriptOpCode._if_hassuboverlay.execute = (arg0: ClientScriptState): void => {
    method_5142(arg0);
};

// 783 obf: bootstrap.bfl._qns._bbq
ClientScriptOpCode._setup_messagebox.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg0.field_823 -= 11;
    MessageBox.method_1152(
        arg0.field_822[arg0.field_823],
        arg0.field_822[arg0.field_823 + 1],
        arg0.field_822[arg0.field_823 + 2],
        arg0.field_822[arg0.field_823 + 3],
        arg0.field_822[arg0.field_823 + 4],
        arg0.field_822[arg0.field_823 + 5],
        arg0.field_822[arg0.field_823 + 6],
        arg0.field_822[arg0.field_823 + 7],
        arg0.field_822[arg0.field_823 + 8],
        arg0.field_822[arg0.field_823 + 9],
        arg0.field_822[arg0.field_823 + 10]
    );
};

// 783 obf: bootstrap.bfl._rjh._bbq
ClientScriptOpCode._get_currentcursor.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg0.field_822[arg0.field_823++] = field_6668.method_3586() as number;
};

// 783 obf: bootstrap.bfl._rix._bbq
ClientScriptOpCode._get_mousex.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg0.field_822[arg0.field_823++] = Mouse.method_332().x;
};

// 783 obf: bootstrap.bfl._riy._bbq
ClientScriptOpCode._get_mousey.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg0.field_822[arg0.field_823++] = Mouse.method_332().y;
};

// 783 obf: bootstrap.brp.c
const method_5143 = (arg0: { method_261: (arg0: unknown) => void }, arg1: unknown, arg2: class_13): void => {
    const var1 = arg2.field_822[--arg2.field_823];
    if (field_6666.field_2998.method_3720() === field_6666.field_2998.field_3783 && var1 < field_6666.field_2998.method_3709()) {
        arg0.method_261(field_6666.field_2998.method_3706(var1).field_2586);
    }
};

// 783 obf: bootstrap.bfl._qiy._bbq
ClientScriptOpCode.field_697.execute = (arg0: ClientScriptState) =>
    (method_5141 as ((arg0_2: typeof arg0, arg1: typeof method_5143) => boolean | undefined) & typeof method_5141)(arg0, method_5143);

// 783 obf: bootstrap.bfl._qcm._bbq
ClientScriptOpCode.field_680.execute = (arg0: ClientScriptState) =>
    (method_5140 as ((arg0_2: typeof arg0, arg1: typeof method_5143) => boolean | undefined) & typeof method_5140)(arg0, method_5143);

// 783 obf: bootstrap.brp.g
const method_5144 = (
    arg0: { method_258: () => HookProperties; method_198: () => number },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._th
        field_3132: number;
    }
) => {
    if (arg2.field_3132 >= 10) {
        throw new Error('1164 ');
    }
    const var1 = arg0.method_258();
    if (var1 === undefined || var1.method_152() === null) {
        return;
    }
    const var2 = new HookRequest(
        var1.method_152(),
        arg0.method_198(),
        arg0,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        arg2.field_3132 + 1
    );
    field_6668.method_3570(var2);
};

// 783 obf: bootstrap.bfl._qme._bbq
ClientScriptOpCode._if_callonresize.execute = (arg0: ClientScriptState) =>
    (method_5141 as ((arg0_2: typeof arg0, arg1: typeof method_5144) => boolean | undefined) & typeof method_5141)(arg0, method_5144);

// 783 obf: bootstrap.bfl._qge._bbq
ClientScriptOpCode._cc_callonresize.execute = (arg0: ClientScriptState) =>
    (method_5140 as ((arg0_2: typeof arg0, arg1: typeof method_5144) => boolean | undefined) & typeof method_5140)(arg0, method_5144);

// 783 obf: bootstrap.bfl._rae._bbq
ClientScriptOpCode._force_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_2963(true);
};

// 783 obf: bootstrap.bfl._rag._bbq
ClientScriptOpCode._cancel_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_2540(null, null);
    ComponentDrag.method_2951(null);
};

// 783 obf: bootstrap.bfl._rai._bbq
ClientScriptOpCode._targetmode_active.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6668.method_2601() ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rak._bbq
ClientScriptOpCode._targetmode_cancel.execute = (arg0?: ClientScriptState): void => {
    field_6668.method_2747();
};
