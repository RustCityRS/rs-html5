import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { PlayerGroupManager } from '../../network/packethandlers/PlayerGroupManager';
import type { ClanManager } from '../../network/packethandlers/ClanManager';
import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { MessageBox } from '../../../game/runetek5/load/MessageBox';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { class_113 } from '../../../unidentified/class_113';
import { ComponentDrag } from '../../interface/ComponentDrag';
import { ComponentPlayerSource } from '../../interface/ComponentPlayerSource';
import { InterfaceCore } from './InterfaceCore';

// 855 obf: bootstrap.bhl.n
let field_6510: {
    // 855 obf: bootstrap._cmj
    field_2749: typeof RelationshipManager;
    // 855 obf: bootstrap._cmh
    field_3669: { method_3677: () => boolean; method_3506: () => number; method_3675: () => { getDisplayName: () => unknown }[] };
    // 855 obf: bootstrap._cmd
    field_3648: typeof PlayerGroupManager;
};
// 855 obf: bootstrap.bhl.o
let method_5079: typeof InterfaceCore.method_3665;
// 855 obf: bootstrap.bhl.m
let method_5080: typeof InterfaceCore.method_3667;
// 855 obf: bootstrap.bhl.d
let field_6511: unknown;
// 855 obf: bootstrap.bhl.i
let field_6512: {
    // 855 obf: bootstrap._owa
    method_3336: () => void;

    // 855 obf: bootstrap._ovv
    method_3333: (arg0: unknown, arg1: boolean) => void;

    // 855 obf: bootstrap._otg
    method_3312: (arg0: number) => unknown;

    // 855 obf: bootstrap._ovx
    method_3334: (arg0: { method_2905: () => number }, arg1: boolean, arg2: boolean) => void;

    // 855 obf: bootstrap._ovd
    method_3323: () => number;

    // 855 obf: bootstrap._oue
    method_3316: (arg0: HookRequest) => void;

    // 855 obf: bootstrap._ouf
    method_1163: () => unknown;

    // 855 obf: bootstrap._owm
    method_1249: () => void;
};
// 855 obf: bootstrap.bhl.k
let field_6513: typeof ClanManager;

// 855 obf: bootstrap.bhl.g
// 855 obf: bootstrap.bhl
export class InterfaceMisc {
    private constructor() {}

    // 855 obf: bootstrap.bhl._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap._cmj
            field_2749: typeof RelationshipManager;
            // 855 obf: bootstrap._cmh
            field_3669: { method_3677: () => boolean; method_3506: () => number; method_3675: () => { getDisplayName: () => unknown }[] };
            // 855 obf: bootstrap._cmd
            field_3648: typeof PlayerGroupManager;
        },
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap._owa
            method_3336: () => void;

            // 855 obf: bootstrap._ovv
            method_3333: (arg0: unknown, arg1: boolean) => void;

            // 855 obf: bootstrap._otg
            method_3312: (arg0: number) => unknown;

            // 855 obf: bootstrap._ovx
            method_3334: (arg0: { method_2905: () => number }, arg1: boolean, arg2: boolean) => void;

            // 855 obf: bootstrap._ovd
            method_3323: () => number;

            // 855 obf: bootstrap._oue
            method_3316: (arg0: HookRequest) => void;

            // 855 obf: bootstrap._ouf
            method_1163: () => unknown;

            // 855 obf: bootstrap._owm
            method_1249: () => void;
        },
        arg3: typeof ClanManager
    ): void {
        field_6510 = arg0;
        method_5079 = InterfaceCore.method_3665;
        method_5080 = InterfaceCore.method_3667;
        field_6511 = arg1;
        field_6512 = arg2;
        field_6513 = arg3;
    }
}

// 855 obf: bootstrap.cbk._rpj._bbz
ClientScriptOpCode._if_close.execute = (arg0?: ClientScriptState): void => {
    field_6512.method_3336();
};

// 855 obf: bootstrap.cbk._rpv._bbz
ClientScriptOpCode._if_opensubclient.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = class_113({
        field_2372: var2,
        field_3135: var1,
        field_3136: 3,
        field_3137: true
    });
    field_6512.method_3333(var3, true);
};

// 855 obf: bootstrap.cbk._rpx._bbz
ClientScriptOpCode._if_closesubclient.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 1;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = field_6512.method_3312(var1);
    if (var2 !== undefined && (var2 as typeof var2 & { method_2905: () => number }).method_2905() === 3) {
        field_6512.method_3334(var2 as { method_2905: () => number }, true, true);
    }
};

// 855 obf: bootstrap.cbk._shd._bbz
ClientScriptOpCode._if_hassub.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6512.method_3312(var1);
    if (var2 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.bhl.h
const method_5081 = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6512.method_3312(var1);
    if (var3 !== undefined && (var3 as typeof var3 & { getInterfaceID: () => number }).getInterfaceID() === var2) {
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._shh._bbz
ClientScriptOpCode._if_hassubmodal.execute = (arg0: ClientScriptState): void => {
    method_5081(arg0);
};

// 855 obf: bootstrap.cbk._shi._bbz
ClientScriptOpCode._if_hassuboverlay.execute = (arg0: ClientScriptState): void => {
    method_5081(arg0);
};

// 855 obf: bootstrap.cbk._rqa._bbz
ClientScriptOpCode._setup_messagebox.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 11;
    MessageBox.method_1629(
        arg0.field_2758[arg0.field_2759],
        arg0.field_2758[arg0.field_2759 + 1],
        arg0.field_2758[arg0.field_2759 + 2],
        arg0.field_2758[arg0.field_2759 + 3],
        arg0.field_2758[arg0.field_2759 + 4],
        arg0.field_2758[arg0.field_2759 + 5],
        arg0.field_2758[arg0.field_2759 + 6],
        arg0.field_2758[arg0.field_2759 + 7],
        arg0.field_2758[arg0.field_2759 + 8],
        arg0.field_2758[arg0.field_2759 + 9],
        arg0.field_2758[arg0.field_2759 + 10]
    );
};

// 855 obf: bootstrap.cbk._slh._bbz
ClientScriptOpCode._get_currentcursor.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6512.method_3323();
};

// 855 obf: bootstrap.cbk._skv._bbz
ClientScriptOpCode._get_mousex.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = Mouse.method_222().x;
};

// 855 obf: bootstrap.cbk._skx._bbz
ClientScriptOpCode._get_mousey.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = Mouse.method_222().y;
};

// 855 obf: bootstrap.bhl.b
const method_5082 = (
    arg0: {
        // 855 obf: bootstrap._hoj
        method_2163: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    if (field_6510.field_2749.method_2467() === field_6510.field_2749.field_2748 && var1 < field_6510.field_2749.method_2455()) {
        arg0.method_2163(field_6510.field_2749.method_2452(var1).field_2734, ComponentPlayerSource.field_3859);
    }
};

// 855 obf: bootstrap.cbk._rkt._bbz
ClientScriptOpCode._if_setlinkfriend.execute = (arg0: ClientScriptState) =>
    (method_5080 as ((arg0_2: typeof arg0, arg1: typeof method_5082) => boolean | undefined) & typeof method_5080)(arg0, method_5082);

// 855 obf: bootstrap.cbk._rdk._bbz
ClientScriptOpCode._cc_setlinkfriend.execute = (arg0: ClientScriptState) =>
    (method_5079 as ((arg0_2: typeof arg0, arg1: typeof method_5082) => boolean | undefined) & typeof method_5079)(arg0, method_5082);

// 855 obf: bootstrap.bhl.c
const method_5083 = (
    arg0: {
        // 855 obf: bootstrap._hoj
        method_2163: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    if (field_6510.field_3669.method_3677() && var1 >= 0 && var1 < field_6510.field_3669.method_3506()) {
        arg0.method_2163(field_6510.field_3669.method_3675()[var1].getDisplayName(), ComponentPlayerSource.field_3864);
    }
};

// 855 obf: bootstrap.cbk._rku._bbz
ClientScriptOpCode._if_setlinkfriendchat.execute = (arg0: ClientScriptState) =>
    (method_5080 as ((arg0_2: typeof arg0, arg1: typeof method_5083) => boolean | undefined) & typeof method_5080)(arg0, method_5083);

// 855 obf: bootstrap.cbk._rdl._bbz
ClientScriptOpCode._cc_setlinkfriendchat.execute = (arg0: ClientScriptState) =>
    (method_5079 as ((arg0_2: typeof arg0, arg1: typeof method_5083) => boolean | undefined) & typeof method_5079)(arg0, method_5083);

// 855 obf: bootstrap.bhl.j
const method_5084 = (
    arg0: {
        // 855 obf: bootstrap._hoj
        method_2163: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2759 -= 2;
    const var1 = arg2.field_2758[arg2.field_2759];
    const var2 = arg2.field_2758[arg2.field_2759 + 1] === 1;
    if (field_6510.field_3648.method_3615() !== undefined) {
        if (var2) {
            arg0.method_2163(
                (field_6510.field_3648.method_3615() as { method_3747: (arg0: number) => { getDisplayName: () => unknown } })
                    .method_3747(var1)
                    .getDisplayName(),
                ComponentPlayerSource.field_3860
            );
        } else {
            arg0.method_2163(
                (field_6510.field_3648.method_3615() as { method_3748: (arg0: number) => { getDisplayName: () => unknown } })
                    .method_3748(var1)
                    .getDisplayName(),
                ComponentPlayerSource.field_3861
            );
        }
    }
};

// 855 obf: bootstrap.cbk._rkw._bbz
ClientScriptOpCode._if_setlinkplayergroup.execute = (arg0: ClientScriptState) =>
    (method_5080 as ((arg0_2: typeof arg0, arg1: typeof method_5084) => boolean | undefined) & typeof method_5080)(arg0, method_5084);

// 855 obf: bootstrap.cbk._rdm._bbz
ClientScriptOpCode._cc_setlinkplayergroup.execute = (arg0: ClientScriptState) =>
    (method_5079 as ((arg0_2: typeof arg0, arg1: typeof method_5084) => boolean | undefined) & typeof method_5079)(arg0, method_5084);

// 855 obf: bootstrap.bhl.e
const method_5085 = (
    arg0: {
        // 855 obf: bootstrap._hoj
        method_2163: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._bcs
        activeClanChannel: { method_3500: (arg0: unknown) => { getDisplayName: () => unknown } };
    }
): void => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    arg0.method_2163(
        arg2.activeClanChannel.method_3500(var1).getDisplayName(),
        arg2.activeClanChannel === field_6513.method_3512() ? ComponentPlayerSource.field_3862 : ComponentPlayerSource.field_3863
    );
};

// 855 obf: bootstrap.cbk._rkx._bbz
ClientScriptOpCode._if_setlinkactiveclanchannel.execute = (arg0: ClientScriptState) =>
    (method_5080 as ((arg0_2: typeof arg0, arg1: typeof method_5085) => boolean | undefined) & typeof method_5080)(arg0, method_5085);

// 855 obf: bootstrap.cbk._rdo._bbz
ClientScriptOpCode._cc_setlinkactiveclanchannel.execute = (arg0: ClientScriptState) =>
    (method_5079 as ((arg0_2: typeof arg0, arg1: typeof method_5085) => boolean | undefined) & typeof method_5079)(arg0, method_5085);

// 855 obf: bootstrap.bhl.q
const method_5086 = (arg0: { method_2163: (arg0: undefined, arg1: undefined) => void }, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_2163(undefined, undefined);
};

// 855 obf: bootstrap.cbk._rky._bbz
ClientScriptOpCode._if_resetlinkplayer.execute = (arg0: ClientScriptState) =>
    (method_5080 as ((arg0_2: typeof arg0, arg1: typeof method_5086) => boolean | undefined) & typeof method_5080)(arg0, method_5086);

// 855 obf: bootstrap.cbk._rdp._bbz
ClientScriptOpCode._cc_resetlinkplayer.execute = (arg0: ClientScriptState) =>
    (method_5079 as ((arg0_2: typeof arg0, arg1: typeof method_5086) => boolean | undefined) & typeof method_5079)(arg0, method_5086);

// 855 obf: bootstrap.bhl.r
const method_5087 = (
    arg0: { method_1257: () => HookProperties; method_1245: () => number },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tq
        field_1616: number;
    }
) => {
    if (arg2.field_1616 >= 10) {
        throw new Error('1065 ');
    }
    const var1 = arg0.method_1257();
    if (var1 === undefined || var1.getOnResize() === null) {
        return;
    }
    const var2 = HookRequest(
        var1.getOnResize(),
        arg0.method_1245(),
        arg0,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        arg2.field_1616 + 1
    );
    field_6512.method_3316(var2);
};

// 855 obf: bootstrap.cbk._rot._bbz
ClientScriptOpCode._if_callonresize.execute = (arg0: ClientScriptState) =>
    (method_5080 as ((arg0_2: typeof arg0, arg1: typeof method_5087) => boolean | undefined) & typeof method_5080)(arg0, method_5087);

// 855 obf: bootstrap.cbk._rhy._bbz
ClientScriptOpCode._cc_callonresize.execute = (arg0: ClientScriptState) =>
    (method_5079 as ((arg0_2: typeof arg0, arg1: typeof method_5087) => boolean | undefined) & typeof method_5079)(arg0, method_5087);

// 855 obf: bootstrap.cbk._scm._bbz
ClientScriptOpCode._force_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_1274(true);
};

// 855 obf: bootstrap.cbk._scn._bbz
ClientScriptOpCode._cancel_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_1261(null, null);
    ComponentDrag.method_1262(null);
};

// 855 obf: bootstrap.cbk._sco._bbz
ClientScriptOpCode._targetmode_active.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6512.method_1163() ? 1 : 0;
};

// 855 obf: bootstrap.cbk._scq._bbz
ClientScriptOpCode._targetmode_cancel.execute = (arg0?: ClientScriptState): void => {
    field_6512.method_1249();
};
