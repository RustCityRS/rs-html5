import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { PlayerGroupManager } from '../../network/packethandlers/PlayerGroupManager';
import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import type { ClanChannel } from '../../logic/clans/ClanChannel';
import type { ClanManager } from '../../network/packethandlers/ClanManager';
import { MessageBox } from '../../../game/runetek5/load/MessageBox';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { ComponentDrag } from '../../interface/ComponentDrag';
import { ComponentPlayerSource } from '../../interface/ComponentPlayerSource';
import { SubInterface } from '../../interface/SubInterface';
import { InterfaceCore } from './InterfaceCore';

// 858 obf: bootstrap.bfy.b
let field_4248: {
    // 858 obf: bootstrap._cnr
    relationshipManager: typeof RelationshipManager;
    // 858 obf: bootstrap._cno
    friendChatManager: { method_2022: () => boolean; getUserCount: () => number; method_2020: () => { getDisplayName: () => unknown }[] };
    // 858 obf: bootstrap._cnl
    playerGroupManager: typeof PlayerGroupManager;
};
// 858 obf: bootstrap.bfy.n
let method_3737: typeof InterfaceCore.method_1693;
// 858 obf: bootstrap.bfy.k
let method_3738: typeof InterfaceCore.method_1695;
// 858 obf: bootstrap.bfy.a
let field_4249: unknown;
// 858 obf: bootstrap.bfy.m
let field_4250: {
    // 858 obf: bootstrap._oup
    closeModalInterfaces: () => void;

    // 858 obf: bootstrap._ouk
    openSubInterface: (arg0: unknown, arg1: boolean) => void;

    // 858 obf: bootstrap._ory
    method_2210: (arg0: number) => unknown;

    // 858 obf: bootstrap._oum
    closeSubInterface: (arg0: { method_2193: () => number }, arg1: boolean, arg2: boolean) => void;

    // 858 obf: bootstrap._otw
    method_2211: () => number;

    // 858 obf: bootstrap._oss
    method_2212: (arg0: HookRequest) => void;

    // 858 obf: bootstrap._osu
    method_2213: () => unknown;

    // 858 obf: bootstrap._ove
    method_1794: () => void;
};
// 858 obf: bootstrap.bfy.q
let field_4251: typeof ClanManager;

// 858 obf: bootstrap.bfy.h
// 858 obf: bootstrap.bfy
export class InterfaceMisc {
    private constructor() {}

    // 858 obf: bootstrap.bfy._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap._cnr
            relationshipManager: typeof RelationshipManager;
            // 858 obf: bootstrap._cno
            friendChatManager: {
                method_2022: () => boolean;
                getUserCount: () => number;
                method_2020: () => { getDisplayName: () => unknown }[];
            };
            // 858 obf: bootstrap._cnl
            playerGroupManager: typeof PlayerGroupManager;
        },
        arg1: unknown,
        arg2: {
            // 858 obf: bootstrap._oup
            closeModalInterfaces: () => void;

            // 858 obf: bootstrap._ouk
            openSubInterface: (arg0: unknown, arg1: boolean) => void;

            // 858 obf: bootstrap._ory
            method_2210: (arg0: number) => unknown;

            // 858 obf: bootstrap._oum
            closeSubInterface: (arg0: { method_2193: () => number }, arg1: boolean, arg2: boolean) => void;

            // 858 obf: bootstrap._otw
            method_2211: () => number;

            // 858 obf: bootstrap._oss
            method_2212: (arg0: HookRequest) => void;

            // 858 obf: bootstrap._osu
            method_2213: () => unknown;

            // 858 obf: bootstrap._ove
            method_1794: () => void;
        },
        arg3: typeof ClanManager
    ): void {
        field_4248 = arg0;
        method_3737 = InterfaceCore.method_1693;
        method_3738 = InterfaceCore.method_1695;
        field_4249 = arg1;
        field_4250 = arg2;
        field_4251 = arg3;
    }
}

// 858 obf: bootstrap.bli._roc._bcc
ClientScriptOpCode._if_close.execute = (arg0?: ClientScriptState): void => {
    field_4250.closeModalInterfaces();
};

// 858 obf: bootstrap.bli._rop._bcc
ClientScriptOpCode._if_opensubclient.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = SubInterface({
        field_1528: var2,
        layer$1: var1,
        kind: 3,
        field_1894: true
    });
    field_4250.openSubInterface(var3, true);
};

// 858 obf: bootstrap.bli._roq._bcc
ClientScriptOpCode._if_closesubclient.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 1;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = field_4250.method_2210(var1);
    if (var2 !== undefined && (var2 as typeof var2 & { method_2193: () => number }).method_2193() === 3) {
        field_4250.closeSubInterface(var2 as { method_2193: () => number }, true, true);
    }
};

// 858 obf: bootstrap.bli._sfy._bcc
ClientScriptOpCode._if_hassub.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4250.method_2210(var1);
    if (var2 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bfy.i
const method_3739 = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4250.method_2210(var1);
    if (var3 !== undefined && (var3 as typeof var3 & { getInterfaceID: () => number }).getInterfaceID() === var2) {
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._sgb._bcc
ClientScriptOpCode._if_hassubmodal.execute = (arg0: ClientScriptState): void => {
    method_3739(arg0);
};

// 858 obf: bootstrap.bli._sgd._bcc
ClientScriptOpCode._if_hassuboverlay.execute = (arg0: ClientScriptState): void => {
    method_3739(arg0);
};

// 858 obf: bootstrap.bli._rot._bcc
ClientScriptOpCode._setup_messagebox.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 11;
    MessageBox.method_910(
        arg0.intStack[arg0.intStackPointer],
        arg0.intStack[arg0.intStackPointer + 1],
        arg0.intStack[arg0.intStackPointer + 2],
        arg0.intStack[arg0.intStackPointer + 3],
        arg0.intStack[arg0.intStackPointer + 4],
        arg0.intStack[arg0.intStackPointer + 5],
        arg0.intStack[arg0.intStackPointer + 6],
        arg0.intStack[arg0.intStackPointer + 7],
        arg0.intStack[arg0.intStackPointer + 8],
        arg0.intStack[arg0.intStackPointer + 9],
        arg0.intStack[arg0.intStackPointer + 10]
    );
};

// 858 obf: bootstrap.bli._skc._bcc
ClientScriptOpCode._get_currentcursor.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4250.method_2211();
};

// 858 obf: bootstrap.bli._sjr._bcc
ClientScriptOpCode._get_mousex.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = Mouse.method_856().x;
};

// 858 obf: bootstrap.bli._sjs._bcc
ClientScriptOpCode._get_mousey.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = Mouse.method_856().y;
};

// 858 obf: bootstrap.bfy.c
const method_3740 = (
    arg0: {
        // 858 obf: bootstrap._hnq
        method_1543: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    if (field_4248.relationshipManager.method_1672() === field_4248.relationshipManager.field_1600 && var1 < field_4248.relationshipManager.method_1660()) {
        arg0.method_1543(field_4248.relationshipManager.method_1657(var1).field_1587, ComponentPlayerSource.field_1895);
    }
};

// 858 obf: bootstrap.bli._rji._bcc
ClientScriptOpCode._if_setlinkfriend.execute = (arg0: ClientScriptState) =>
    (method_3738 as ((arg0_2: typeof arg0, arg1: typeof method_3740) => boolean | undefined) & typeof method_3738)(arg0, method_3740);

// 858 obf: bootstrap.bli._rbx._bcc
ClientScriptOpCode._cc_setlinkfriend.execute = (arg0: ClientScriptState) =>
    (method_3737 as ((arg0_2: typeof arg0, arg1: typeof method_3740) => boolean | undefined) & typeof method_3737)(arg0, method_3740);

// 858 obf: bootstrap.bfy.e
const method_3741 = (
    arg0: {
        // 858 obf: bootstrap._hnq
        method_1543: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    if (field_4248.friendChatManager.method_2022() && var1 >= 0 && var1 < field_4248.friendChatManager.getUserCount()) {
        arg0.method_1543(field_4248.friendChatManager.method_2020()[var1].getDisplayName(), ComponentPlayerSource.field_1900);
    }
};

// 858 obf: bootstrap.bli._rjj._bcc
ClientScriptOpCode._if_setlinkfriendchat.execute = (arg0: ClientScriptState) =>
    (method_3738 as ((arg0_2: typeof arg0, arg1: typeof method_3741) => boolean | undefined) & typeof method_3738)(arg0, method_3741);

// 858 obf: bootstrap.bli._rbz._bcc
ClientScriptOpCode._cc_setlinkfriendchat.execute = (arg0: ClientScriptState) =>
    (method_3737 as ((arg0_2: typeof arg0, arg1: typeof method_3741) => boolean | undefined) & typeof method_3737)(arg0, method_3741);

// 858 obf: bootstrap.bfy.j
const method_3742 = (
    arg0: {
        // 858 obf: bootstrap._hnq
        method_1543: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.intStackPointer -= 2;
    const var1 = arg2.intStack[arg2.intStackPointer];
    const var2 = arg2.intStack[arg2.intStackPointer + 1] === 1;
    if (field_4248.playerGroupManager.method_2099() !== undefined) {
        if (var2) {
            arg0.method_1543(
                (field_4248.playerGroupManager.method_2099() as { method_2081: (arg0: number) => { getDisplayName: () => unknown } })
                    .method_2081(var1)
                    .getDisplayName(),
                ComponentPlayerSource.field_1896
            );
        } else {
            arg0.method_1543(
                (field_4248.playerGroupManager.method_2099() as { method_2082: (arg0: number) => { getDisplayName: () => unknown } })
                    .method_2082(var1)
                    .getDisplayName(),
                ComponentPlayerSource.field_1897
            );
        }
    }
};

// 858 obf: bootstrap.bli._rjk._bcc
ClientScriptOpCode._if_setlinkplayergroup.execute = (arg0: ClientScriptState) =>
    (method_3738 as ((arg0_2: typeof arg0, arg1: typeof method_3742) => boolean | undefined) & typeof method_3738)(arg0, method_3742);

// 858 obf: bootstrap.bli._rcb._bcc
ClientScriptOpCode._cc_setlinkplayergroup.execute = (arg0: ClientScriptState) =>
    (method_3737 as ((arg0_2: typeof arg0, arg1: typeof method_3742) => boolean | undefined) & typeof method_3737)(arg0, method_3742);

// 858 obf: bootstrap.bfy.g
const method_3743 = (
    arg0: {
        // 858 obf: bootstrap._hnq
        method_1543: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: {
        // 858 obf: bootstrap._wgs
        intStack: number[];
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._bde
        activeClanChannel: ClanChannel;
    }
): void => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    arg0.method_1543(
        arg2.activeClanChannel.getUser(var1).getDisplayName(),
        arg2.activeClanChannel === field_4251.getAffinedClanChannel() ? ComponentPlayerSource.field_1898 : ComponentPlayerSource.field_1899
    );
};

// 858 obf: bootstrap.bli._rjl._bcc
ClientScriptOpCode._if_setlinkactiveclanchannel.execute = (arg0: ClientScriptState) =>
    (method_3738 as ((arg0_2: typeof arg0, arg1: typeof method_3743) => boolean | undefined) & typeof method_3738)(arg0, method_3743);

// 858 obf: bootstrap.bli._rcd._bcc
ClientScriptOpCode._cc_setlinkactiveclanchannel.execute = (arg0: ClientScriptState) =>
    (method_3737 as ((arg0_2: typeof arg0, arg1: typeof method_3743) => boolean | undefined) & typeof method_3737)(arg0, method_3743);

// 858 obf: bootstrap.bfy.o
const method_3744 = (arg0: { method_1543: (arg0: undefined, arg1: undefined) => void }, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_1543(undefined, undefined);
};

// 858 obf: bootstrap.bli._rjn._bcc
ClientScriptOpCode._if_resetlinkplayer.execute = (arg0: ClientScriptState) =>
    (method_3738 as ((arg0_2: typeof arg0, arg1: typeof method_3744) => boolean | undefined) & typeof method_3738)(arg0, method_3744);

// 858 obf: bootstrap.bli._rcf._bcc
ClientScriptOpCode._cc_resetlinkplayer.execute = (arg0: ClientScriptState) =>
    (method_3737 as ((arg0_2: typeof arg0, arg1: typeof method_3744) => boolean | undefined) & typeof method_3737)(arg0, method_3744);

// 858 obf: bootstrap.bfy.r
const method_3745 = (
    arg0: { getHooks: () => HookProperties; method_1499: () => number },
    arg1: unknown,
    arg2: {
        // 858 obf: bootstrap._tq
        field_1914: number;
    }
) => {
    if (arg2.field_1914 >= 10) {
        throw new Error('1138 ');
    }
    const var1 = arg0.getHooks();
    if (var1 === undefined || var1.getOnResize() === null) {
        return;
    }
    const var2 = HookRequest(
        var1.getOnResize(),
        arg0.method_1499(),
        arg0,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        arg2.field_1914 + 1
    );
    field_4250.method_2212(var2);
};

// 858 obf: bootstrap.bli._rnl._bcc
ClientScriptOpCode._if_callonresize.execute = (arg0: ClientScriptState) =>
    (method_3738 as ((arg0_2: typeof arg0, arg1: typeof method_3745) => boolean | undefined) & typeof method_3738)(arg0, method_3745);

// 858 obf: bootstrap.bli._rgs._bcc
ClientScriptOpCode._cc_callonresize.execute = (arg0: ClientScriptState) =>
    (method_3737 as ((arg0_2: typeof arg0, arg1: typeof method_3745) => boolean | undefined) & typeof method_3737)(arg0, method_3745);

// 858 obf: bootstrap.bli._sbh._bcc
ClientScriptOpCode._force_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_1621(true);
};

// 858 obf: bootstrap.bli._sbj._bcc
ClientScriptOpCode._cancel_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_1608(null, null);
    ComponentDrag.method_1609(null);
};

// 858 obf: bootstrap.bli._sbl._bcc
ClientScriptOpCode._targetmode_active.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4250.method_2213() ? 1 : 0;
};

// 858 obf: bootstrap.bli._sbm._bcc
ClientScriptOpCode._targetmode_cancel.execute = (arg0?: ClientScriptState): void => {
    field_4250.method_1794();
};
