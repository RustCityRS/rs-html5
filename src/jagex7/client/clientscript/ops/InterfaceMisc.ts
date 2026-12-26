import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { MessageBox } from '../../../game/runetek5/load/MessageBox';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { class_35 } from '../../../unidentified/class_35';
import { ComponentDrag } from '../../interface/ComponentDrag';
import { InterfaceCore } from './InterfaceCore';

// 789 obf: bootstrap.zx.h
let field_6298: {
    // 789 obf: bootstrap._cmd
    field_1815: {
        method_3692: () => number;
        field_3951: unknown;
        method_3693: () => number;
        method_3694: (arg0: number) => { field_1709: unknown };
    };
};
// 789 obf: bootstrap.zx.e
let method_4995: typeof InterfaceCore.method_3625;
// 789 obf: bootstrap.zx.b
let method_4996: typeof InterfaceCore.method_3627;
// 789 obf: bootstrap.zx.g
let field_6299: unknown;
// 789 obf: bootstrap.zx.f
let field_6300: {
    // 789 obf: bootstrap._ogw
    method_3528: () => void;

    // 789 obf: bootstrap._ogr
    method_3208: (arg0: unknown, arg1: boolean) => void;

    // 789 obf: bootstrap._oej
    method_3209: (arg0: unknown) => unknown;

    // 789 obf: bootstrap._ogs
    method_3210: (arg0: { method_2070: () => number }, arg1: boolean, arg2: boolean) => void;

    // 789 obf: bootstrap._ofz
    method_3520: () => unknown;

    // 789 obf: bootstrap._oez
    method_3511: (arg0: HookRequest) => void;

    // 789 obf: bootstrap._ofa
    method_2656: () => unknown;

    // 789 obf: bootstrap._ohm
    method_3188: () => void;
};

// 789 obf: bootstrap.zx.c
// 789 obf: bootstrap.zx
export class InterfaceMisc {
    private constructor() {}

    // 789 obf: bootstrap.zx._bi
    static method_27(
        arg0: {
            // 789 obf: bootstrap._cmd
            field_1815: {
                method_3692: () => number;
                field_3951: unknown;
                method_3693: () => number;
                method_3694: (arg0: number) => { field_1709: unknown };
            };
        },
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap._ogw
            method_3528: () => void;

            // 789 obf: bootstrap._ogr
            method_3208: (arg0: unknown, arg1: boolean) => void;

            // 789 obf: bootstrap._oej
            method_3209: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._ogs
            method_3210: (arg0: { method_2070: () => number }, arg1: boolean, arg2: boolean) => void;

            // 789 obf: bootstrap._ofz
            method_3520: () => unknown;

            // 789 obf: bootstrap._oez
            method_3511: (arg0: HookRequest) => void;

            // 789 obf: bootstrap._ofa
            method_2656: () => unknown;

            // 789 obf: bootstrap._ohm
            method_3188: () => void;
        }
    ): void {
        field_6298 = arg0;
        method_4995 = InterfaceCore.method_3625;
        method_4996 = InterfaceCore.method_3627;
        field_6299 = arg1;
        field_6300 = arg2;
    }
}

// 789 obf: bootstrap.ww._qvm._bbn
ClientScriptOpCode._if_close.execute = (arg0?: ClientScriptState): void => {
    field_6300.method_3528();
};

// 789 obf: bootstrap.ww._qwa._bbn
ClientScriptOpCode._if_opensubclient.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = class_35({
        field_2226: var2,
        field_2227: var1,
        field_2228: 3,
        field_2229: true
    });
    field_6300.method_3208(var3, true);
};

// 789 obf: bootstrap.ww._qwc._bbn
ClientScriptOpCode._if_closesubclient.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg0.field_2154 -= 1;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = field_6300.method_3209(var1);
    if (var2 !== undefined && (var2 as typeof var2 & { method_2070: () => number }).method_2070() === 3) {
        field_6300.method_3210(var2 as { method_2070: () => number }, true, true);
    }
};

// 789 obf: bootstrap.ww._rnd._bbn
ClientScriptOpCode._if_hassub.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6300.method_3209(var1);
    if (var2 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.zx.d
const method_4997 = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6300.method_3209(var1);
    if (var3 !== undefined && (var3 as typeof var3 & { getInterfaceID: () => number }).getInterfaceID() === var2) {
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rng._bbn
ClientScriptOpCode._if_hassubmodal.execute = (arg0: ClientScriptState): void => {
    method_4997(arg0);
};

// 789 obf: bootstrap.ww._rni._bbn
ClientScriptOpCode._if_hassuboverlay.execute = (arg0: ClientScriptState): void => {
    method_4997(arg0);
};

// 789 obf: bootstrap.ww._qwf._bbn
ClientScriptOpCode._setup_messagebox.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg0.field_2154 -= 11;
    MessageBox.method_932(
        arg0.field_2153[arg0.field_2154],
        arg0.field_2153[arg0.field_2154 + 1],
        arg0.field_2153[arg0.field_2154 + 2],
        arg0.field_2153[arg0.field_2154 + 3],
        arg0.field_2153[arg0.field_2154 + 4],
        arg0.field_2153[arg0.field_2154 + 5],
        arg0.field_2153[arg0.field_2154 + 6],
        arg0.field_2153[arg0.field_2154 + 7],
        arg0.field_2153[arg0.field_2154 + 8],
        arg0.field_2153[arg0.field_2154 + 9],
        arg0.field_2153[arg0.field_2154 + 10]
    );
};

// 789 obf: bootstrap.ww._rrd._bbn
ClientScriptOpCode._get_currentcursor.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = field_6300.method_3520() as number;
};

// 789 obf: bootstrap.ww._rqt._bbn
ClientScriptOpCode._get_mousex.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = Mouse.method_720().x;
};

// 789 obf: bootstrap.ww._rqu._bbn
ClientScriptOpCode._get_mousey.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = Mouse.method_720().y;
};

// 789 obf: bootstrap.zx.a
const method_4998 = (arg0: { method_2617: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    if (field_6298.field_1815.method_3692() === field_6298.field_1815.field_3951 && var1 < field_6298.field_1815.method_3693()) {
        arg0.method_2617(field_6298.field_1815.method_3694(var1).field_1709);
    }
};

// 789 obf: bootstrap.ww._qrd._bbn
ClientScriptOpCode.field_2046.execute = (arg0: ClientScriptState) =>
    (method_4996 as ((arg0_2: typeof arg0, arg1: typeof method_4998) => boolean | undefined) & typeof method_4996)(arg0, method_4998);

// 789 obf: bootstrap.ww._qkk._bbn
ClientScriptOpCode.field_2029.execute = (arg0: ClientScriptState) =>
    (method_4995 as ((arg0_2: typeof arg0, arg1: typeof method_4998) => boolean | undefined) & typeof method_4995)(arg0, method_4998);

// 789 obf: bootstrap.zx.i
const method_4999 = (
    arg0: { method_2614: () => HookProperties; method_2285: () => number },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._sy
        field_3539: number;
    }
) => {
    if (arg2.field_3539 >= 10) {
        throw new Error('702 ');
    }
    const var1 = arg0.method_2614();
    if (var1 === undefined || var1.method_2531() === null) {
        return;
    }
    const var2 = new HookRequest(
        var1.method_2531(),
        arg0.method_2285(),
        arg0,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        arg2.field_3539 + 1
    );
    field_6300.method_3511(var2);
};

// 789 obf: bootstrap.ww._quu._bbn
ClientScriptOpCode._if_callonresize.execute = (arg0: ClientScriptState) =>
    (method_4996 as ((arg0_2: typeof arg0, arg1: typeof method_4999) => boolean | undefined) & typeof method_4996)(arg0, method_4999);

// 789 obf: bootstrap.ww._qod._bbn
ClientScriptOpCode._cc_callonresize.execute = (arg0: ClientScriptState) =>
    (method_4995 as ((arg0_2: typeof arg0, arg1: typeof method_4999) => boolean | undefined) & typeof method_4995)(arg0, method_4999);

// 789 obf: bootstrap.ww._ric._bbn
ClientScriptOpCode._force_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_2917(true);
};

// 789 obf: bootstrap.ww._rie._bbn
ClientScriptOpCode._cancel_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_2904(null, null);
    ComponentDrag.method_2905(null);
};

// 789 obf: bootstrap.ww._rig._bbn
ClientScriptOpCode._targetmode_active.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6300.method_2656() ? 1 : 0;
};

// 789 obf: bootstrap.ww._rii._bbn
ClientScriptOpCode._targetmode_cancel.execute = (arg0?: ClientScriptState): void => {
    field_6300.method_3188();
};
