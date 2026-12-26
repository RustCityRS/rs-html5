import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { PlayerGroupManager } from '../../network/packethandlers/PlayerGroupManager';
import type { ClanManager } from '../../network/packethandlers/ClanManager';
import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { MessageBox } from '../../../game/runetek5/load/MessageBox';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { class_74 } from '../../../unidentified/class_74';
import { ComponentDrag } from '../../interface/ComponentDrag';
import { ComponentPlayerSource } from '../../interface/ComponentPlayerSource';
import { InterfaceCore } from './InterfaceCore';

// 854 obf: bootstrap.bth.j
let field_6005: {
    // 854 obf: bootstrap._cnh
    field_2899: typeof RelationshipManager;
    // 854 obf: bootstrap._cnd
    field_3341: { method_2784: () => boolean; method_2785: () => number; method_2786: () => { getDisplayName: () => unknown }[] };
    // 854 obf: bootstrap._cna
    field_2903: typeof PlayerGroupManager;
};
// 854 obf: bootstrap.bth.o
let method_4798: typeof InterfaceCore.method_2742;
// 854 obf: bootstrap.bth.m
let method_4799: typeof InterfaceCore.method_2744;
// 854 obf: bootstrap.bth.n
let field_6006: unknown;
// 854 obf: bootstrap.bth.d
let field_6007: {
    // 854 obf: bootstrap._ouw
    method_2773: () => void;

    // 854 obf: bootstrap._ouq
    method_2774: (arg0: unknown, arg1: boolean) => void;

    // 854 obf: bootstrap._osa
    method_2775: (arg0: number) => unknown;

    // 854 obf: bootstrap._our
    method_2776: (arg0: { method_2770: () => number }, arg1: boolean, arg2: boolean) => void;

    // 854 obf: bootstrap._otx
    method_2777: () => number;

    // 854 obf: bootstrap._osy
    method_2778: (arg0: HookRequest) => void;

    // 854 obf: bootstrap._osz
    method_2779: () => unknown;

    // 854 obf: bootstrap._ovj
    method_2780: () => void;
};
// 854 obf: bootstrap.bth.k
let field_6008: typeof ClanManager;

// 854 obf: bootstrap.bth.g
// 854 obf: bootstrap.bth
export class InterfaceMisc {
    private constructor() {}

    // 854 obf: bootstrap.bth._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap._cnh
            field_2899: typeof RelationshipManager;
            // 854 obf: bootstrap._cnd
            field_3341: { method_2784: () => boolean; method_2785: () => number; method_2786: () => { getDisplayName: () => unknown }[] };
            // 854 obf: bootstrap._cna
            field_2903: typeof PlayerGroupManager;
        },
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap._ouw
            method_2773: () => void;

            // 854 obf: bootstrap._ouq
            method_2774: (arg0: unknown, arg1: boolean) => void;

            // 854 obf: bootstrap._osa
            method_2775: (arg0: number) => unknown;

            // 854 obf: bootstrap._our
            method_2776: (arg0: { method_2770: () => number }, arg1: boolean, arg2: boolean) => void;

            // 854 obf: bootstrap._otx
            method_2777: () => number;

            // 854 obf: bootstrap._osy
            method_2778: (arg0: HookRequest) => void;

            // 854 obf: bootstrap._osz
            method_2779: () => unknown;

            // 854 obf: bootstrap._ovj
            method_2780: () => void;
        },
        arg3: typeof ClanManager
    ): void {
        field_6005 = arg0;
        method_4798 = InterfaceCore.method_2742;
        method_4799 = InterfaceCore.method_2744;
        field_6006 = arg1;
        field_6007 = arg2;
        field_6008 = arg3;
    }
}

// 854 obf: bootstrap.zv._rqc._bcb
ClientScriptOpCode._if_close.execute = (arg0?: ClientScriptState): void => {
    field_6007.method_2773();
};

// 854 obf: bootstrap.zv._rqo._bcb
ClientScriptOpCode._if_opensubclient.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = class_74({
        field_3241: var2,
        field_3331: var1,
        field_3332: 3,
        field_3333: true
    });
    field_6007.method_2774(var3, true);
};

// 854 obf: bootstrap.zv._rqp._bcb
ClientScriptOpCode._if_closesubclient.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 1;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = field_6007.method_2775(var1);
    if (var2 !== undefined && (var2 as typeof var2 & { method_2770: () => number }).method_2770() === 3) {
        field_6007.method_2776(var2 as { method_2770: () => number }, true, true);
    }
};

// 854 obf: bootstrap.zv._shq._bcb
ClientScriptOpCode._if_hassub.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6007.method_2775(var1);
    if (var2 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.bth.h
const method_4800 = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6007.method_2775(var1);
    if (var3 !== undefined && (var3 as typeof var3 & { getInterfaceID: () => number }).getInterfaceID() === var2) {
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._sht._bcb
ClientScriptOpCode._if_hassubmodal.execute = (arg0: ClientScriptState): void => {
    method_4800(arg0);
};

// 854 obf: bootstrap.zv._shv._bcb
ClientScriptOpCode._if_hassuboverlay.execute = (arg0: ClientScriptState): void => {
    method_4800(arg0);
};

// 854 obf: bootstrap.zv._rqs._bcb
ClientScriptOpCode._setup_messagebox.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 11;
    MessageBox.method_1340(
        arg0.field_2643[arg0.field_2644],
        arg0.field_2643[arg0.field_2644 + 1],
        arg0.field_2643[arg0.field_2644 + 2],
        arg0.field_2643[arg0.field_2644 + 3],
        arg0.field_2643[arg0.field_2644 + 4],
        arg0.field_2643[arg0.field_2644 + 5],
        arg0.field_2643[arg0.field_2644 + 6],
        arg0.field_2643[arg0.field_2644 + 7],
        arg0.field_2643[arg0.field_2644 + 8],
        arg0.field_2643[arg0.field_2644 + 9],
        arg0.field_2643[arg0.field_2644 + 10]
    );
};

// 854 obf: bootstrap.zv._slr._bcb
ClientScriptOpCode._get_currentcursor.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6007.method_2777();
};

// 854 obf: bootstrap.zv._slg._bcb
ClientScriptOpCode._get_mousex.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = Mouse.method_1107().x;
};

// 854 obf: bootstrap.zv._slh._bcb
ClientScriptOpCode._get_mousey.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = Mouse.method_1107().y;
};

// 854 obf: bootstrap.bth.b
const method_4801 = (
    arg0: {
        // 854 obf: bootstrap._hny
        method_2684: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    if (field_6005.field_2899.method_2781() === field_6005.field_2899.field_3340 && var1 < field_6005.field_2899.method_2782()) {
        arg0.method_2684(field_6005.field_2899.method_2783(var1).field_59, ComponentPlayerSource.field_3334);
    }
};

// 854 obf: bootstrap.zv._rkz._bcb
ClientScriptOpCode._if_setlinkfriend.execute = (arg0: ClientScriptState) =>
    (method_4799 as ((arg0_2: typeof arg0, arg1: typeof method_4801) => boolean | undefined) & typeof method_4799)(arg0, method_4801);

// 854 obf: bootstrap.zv._rdt._bcb
ClientScriptOpCode._cc_setlinkfriend.execute = (arg0: ClientScriptState) =>
    (method_4798 as ((arg0_2: typeof arg0, arg1: typeof method_4801) => boolean | undefined) & typeof method_4798)(arg0, method_4801);

// 854 obf: bootstrap.bth.c
const method_4802 = (
    arg0: {
        // 854 obf: bootstrap._hny
        method_2684: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    if (field_6005.field_3341.method_2784() && var1 >= 0 && var1 < field_6005.field_3341.method_2785()) {
        arg0.method_2684(field_6005.field_3341.method_2786()[var1].getDisplayName(), ComponentPlayerSource.field_3339);
    }
};

// 854 obf: bootstrap.zv._rlb._bcb
ClientScriptOpCode._if_setlinkfriendchat.execute = (arg0: ClientScriptState) =>
    (method_4799 as ((arg0_2: typeof arg0, arg1: typeof method_4802) => boolean | undefined) & typeof method_4799)(arg0, method_4802);

// 854 obf: bootstrap.zv._rdv._bcb
ClientScriptOpCode._cc_setlinkfriendchat.execute = (arg0: ClientScriptState) =>
    (method_4798 as ((arg0_2: typeof arg0, arg1: typeof method_4802) => boolean | undefined) & typeof method_4798)(arg0, method_4802);

// 854 obf: bootstrap.bth.i
const method_4803 = (
    arg0: {
        // 854 obf: bootstrap._hny
        method_2684: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2644 -= 2;
    const var1 = arg2.field_2643[arg2.field_2644];
    const var2 = arg2.field_2643[arg2.field_2644 + 1] === 1;
    if (field_6005.field_2903.method_2343() !== undefined) {
        if (var2) {
            arg0.method_2684(
                (field_6005.field_2903.method_2343() as { method_2787: (arg0: number) => { getDisplayName: () => unknown } })
                    .method_2787(var1)
                    .getDisplayName(),
                ComponentPlayerSource.field_3335
            );
        } else {
            arg0.method_2684(
                (field_6005.field_2903.method_2343() as { method_2788: (arg0: number) => { getDisplayName: () => unknown } })
                    .method_2788(var1)
                    .getDisplayName(),
                ComponentPlayerSource.field_3336
            );
        }
    }
};

// 854 obf: bootstrap.zv._rld._bcb
ClientScriptOpCode._if_setlinkplayergroup.execute = (arg0: ClientScriptState) =>
    (method_4799 as ((arg0_2: typeof arg0, arg1: typeof method_4803) => boolean | undefined) & typeof method_4799)(arg0, method_4803);

// 854 obf: bootstrap.zv._rdw._bcb
ClientScriptOpCode._cc_setlinkplayergroup.execute = (arg0: ClientScriptState) =>
    (method_4798 as ((arg0_2: typeof arg0, arg1: typeof method_4803) => boolean | undefined) & typeof method_4798)(arg0, method_4803);

// 854 obf: bootstrap.bth.e
const method_4804 = (
    arg0: {
        // 854 obf: bootstrap._hny
        method_2684: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._bcz
        activeClanChannel: { method_106: (arg0: unknown) => { getDisplayName: () => unknown } };
    }
): void => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    arg0.method_2684(
        arg2.activeClanChannel.method_106(var1).getDisplayName(),
        arg2.activeClanChannel === field_6008.method_2341() ? ComponentPlayerSource.field_3337 : ComponentPlayerSource.field_3338
    );
};

// 854 obf: bootstrap.zv._rle._bcb
ClientScriptOpCode._if_setlinkactiveclanchannel.execute = (arg0: ClientScriptState) =>
    (method_4799 as ((arg0_2: typeof arg0, arg1: typeof method_4804) => boolean | undefined) & typeof method_4799)(arg0, method_4804);

// 854 obf: bootstrap.zv._rdx._bcb
ClientScriptOpCode._cc_setlinkactiveclanchannel.execute = (arg0: ClientScriptState) =>
    (method_4798 as ((arg0_2: typeof arg0, arg1: typeof method_4804) => boolean | undefined) & typeof method_4798)(arg0, method_4804);

// 854 obf: bootstrap.bth.q
const method_4805 = (arg0: { method_2684: (arg0: undefined, arg1: undefined) => void }, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_2684(undefined, undefined);
};

// 854 obf: bootstrap.zv._rlg._bcb
ClientScriptOpCode._if_resetlinkplayer.execute = (arg0: ClientScriptState) =>
    (method_4799 as ((arg0_2: typeof arg0, arg1: typeof method_4805) => boolean | undefined) & typeof method_4799)(arg0, method_4805);

// 854 obf: bootstrap.zv._rdz._bcb
ClientScriptOpCode._cc_resetlinkplayer.execute = (arg0: ClientScriptState) =>
    (method_4798 as ((arg0_2: typeof arg0, arg1: typeof method_4805) => boolean | undefined) & typeof method_4798)(arg0, method_4805);

// 854 obf: bootstrap.bth.r
const method_4806 = (
    arg0: { method_2680: () => HookProperties; method_2016: () => number },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tj
        field_3330: number;
    }
) => {
    if (arg2.field_3330 >= 10) {
        throw new Error('1274 ');
    }
    const var1 = arg0.method_2680();
    if (var1 === undefined || var1.getOnResize() === null) {
        return;
    }
    const var2 = HookRequest(
        var1.getOnResize(),
        arg0.method_2016(),
        arg0,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        arg2.field_3330 + 1
    );
    field_6007.method_2778(var2);
};

// 854 obf: bootstrap.zv._rpk._bcb
ClientScriptOpCode._if_callonresize.execute = (arg0: ClientScriptState) =>
    (method_4799 as ((arg0_2: typeof arg0, arg1: typeof method_4806) => boolean | undefined) & typeof method_4799)(arg0, method_4806);

// 854 obf: bootstrap.zv._ria._bcb
ClientScriptOpCode._cc_callonresize.execute = (arg0: ClientScriptState) =>
    (method_4798 as ((arg0_2: typeof arg0, arg1: typeof method_4806) => boolean | undefined) & typeof method_4798)(arg0, method_4806);

// 854 obf: bootstrap.zv._scz._bcb
ClientScriptOpCode._force_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_2535(true);
};

// 854 obf: bootstrap.zv._sdb._bcb
ClientScriptOpCode._cancel_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_2522(null, null);
    ComponentDrag.method_2523(null);
};

// 854 obf: bootstrap.zv._sdd._bcb
ClientScriptOpCode._targetmode_active.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6007.method_2779() ? 1 : 0;
};

// 854 obf: bootstrap.zv._sde._bcb
ClientScriptOpCode._targetmode_cancel.execute = (arg0?: ClientScriptState): void => {
    field_6007.method_2780();
};
