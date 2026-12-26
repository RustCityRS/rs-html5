import type { RelationshipManager } from '../../logic/social/RelationshipManager';
import type { PlayerGroupManager } from '../../network/packethandlers/PlayerGroupManager';
import type { ClanManager } from '../../network/packethandlers/ClanManager';
import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { MessageBox } from '../../../game/runetek5/load/MessageBox';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { class_35 } from '../../../unidentified/class_35';
import { ComponentDrag } from '../../interface/ComponentDrag';
import { ComponentPlayerSource } from '../../interface/ComponentPlayerSource';
import { InterfaceCore } from './InterfaceCore';

// 831 obf: bootstrap.bnj.n
let field_5867: {
    // 831 obf: bootstrap._cni
    field_2324: typeof RelationshipManager;
    // 831 obf: bootstrap._cnf
    field_2815: { method_2361: () => boolean; method_2362: () => number; method_2363: () => { getDisplayName: () => unknown }[] };
    // 831 obf: bootstrap._cnc
    field_2816: typeof PlayerGroupManager;
};
// 831 obf: bootstrap.bnj.h
let method_4714: typeof InterfaceCore.method_2326;
// 831 obf: bootstrap.bnj.e
let method_4715: typeof InterfaceCore.method_2328;
// 831 obf: bootstrap.bnj.m
let field_5868: unknown;
// 831 obf: bootstrap.bnj.q
let field_5869: {
    // 831 obf: bootstrap._ovc
    method_2353: () => void;

    // 831 obf: bootstrap._ouy
    method_2354: (arg0: unknown, arg1: boolean) => void;

    // 831 obf: bootstrap._osi
    method_2355: (arg0: number) => unknown;

    // 831 obf: bootstrap._ova
    method_2356: (arg0: { method_1910: () => number }, arg1: boolean, arg2: boolean) => void;

    // 831 obf: bootstrap._ouh
    method_2357: () => number;

    // 831 obf: bootstrap._otc
    method_2358: (arg0: HookRequest) => void;

    // 831 obf: bootstrap._otd
    method_2359: () => unknown;

    // 831 obf: bootstrap._ovu
    method_2360: () => void;
};
// 831 obf: bootstrap.bnj.j
let field_5870: typeof ClanManager;

// 831 obf: bootstrap.bnj.g
// 831 obf: bootstrap.bnj
export class InterfaceMisc {
    private constructor() {}

    // 831 obf: bootstrap.bnj._bg
    static method_21(
        arg0: {
            // 831 obf: bootstrap._cni
            field_2324: typeof RelationshipManager;
            // 831 obf: bootstrap._cnf
            field_2815: { method_2361: () => boolean; method_2362: () => number; method_2363: () => { getDisplayName: () => unknown }[] };
            // 831 obf: bootstrap._cnc
            field_2816: typeof PlayerGroupManager;
        },
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap._ovc
            method_2353: () => void;

            // 831 obf: bootstrap._ouy
            method_2354: (arg0: unknown, arg1: boolean) => void;

            // 831 obf: bootstrap._osi
            method_2355: (arg0: number) => unknown;

            // 831 obf: bootstrap._ova
            method_2356: (arg0: { method_1910: () => number }, arg1: boolean, arg2: boolean) => void;

            // 831 obf: bootstrap._ouh
            method_2357: () => number;

            // 831 obf: bootstrap._otc
            method_2358: (arg0: HookRequest) => void;

            // 831 obf: bootstrap._otd
            method_2359: () => unknown;

            // 831 obf: bootstrap._ovu
            method_2360: () => void;
        },
        arg3: typeof ClanManager
    ): void {
        field_5867 = arg0;
        method_4714 = InterfaceCore.method_2326;
        method_4715 = InterfaceCore.method_2328;
        field_5868 = arg1;
        field_5869 = arg2;
        field_5870 = arg3;
    }
}

// 831 obf: bootstrap.re._rok._bcq
ClientScriptOpCode._if_close.execute = (arg0?: ClientScriptState): void => {
    field_5869.method_2353();
};

// 831 obf: bootstrap.re._roy._bcq
ClientScriptOpCode._if_opensubclient.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = class_35({
        field_2352: var2,
        field_2353: var1,
        field_2354: 3,
        field_2355: true
    });
    field_5869.method_2354(var3, true);
};

// 831 obf: bootstrap.re._roz._bcq
ClientScriptOpCode._if_closesubclient.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 1;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = field_5869.method_2355(var1);
    if (var2 !== undefined && (var2 as typeof var2 & { method_1910: () => number }).method_1910() === 3) {
        field_5869.method_2356(var2 as { method_1910: () => number }, true, true);
    }
};

// 831 obf: bootstrap.re._sgl._bcq
ClientScriptOpCode._if_hassub.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_5869.method_2355(var1);
    if (var2 !== undefined) {
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.bnj.i
const method_4716 = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_5869.method_2355(var1);
    if (var3 !== undefined && (var3 as typeof var3 & { getInterfaceID: () => number }).getInterfaceID() === var2) {
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._sgn._bcq
ClientScriptOpCode._if_hassubmodal.execute = (arg0: ClientScriptState): void => {
    method_4716(arg0);
};

// 831 obf: bootstrap.re._sgp._bcq
ClientScriptOpCode._if_hassuboverlay.execute = (arg0: ClientScriptState): void => {
    method_4716(arg0);
};

// 831 obf: bootstrap.re._rpd._bcq
ClientScriptOpCode._setup_messagebox.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 11;
    MessageBox.method_1410(
        arg0.field_639[arg0.field_640],
        arg0.field_639[arg0.field_640 + 1],
        arg0.field_639[arg0.field_640 + 2],
        arg0.field_639[arg0.field_640 + 3],
        arg0.field_639[arg0.field_640 + 4],
        arg0.field_639[arg0.field_640 + 5],
        arg0.field_639[arg0.field_640 + 6],
        arg0.field_639[arg0.field_640 + 7],
        arg0.field_639[arg0.field_640 + 8],
        arg0.field_639[arg0.field_640 + 9],
        arg0.field_639[arg0.field_640 + 10]
    );
};

// 831 obf: bootstrap.re._skj._bcq
ClientScriptOpCode._get_currentcursor.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_5869.method_2357();
};

// 831 obf: bootstrap.re._sjy._bcq
ClientScriptOpCode._get_mousex.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = Mouse.method_109().x;
};

// 831 obf: bootstrap.re._sjz._bcq
ClientScriptOpCode._get_mousey.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = Mouse.method_109().y;
};

// 831 obf: bootstrap.bnj.b
const method_4717 = (
    arg0: {
        // 831 obf: bootstrap._hps
        method_2294: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_639[--arg2.field_640];
    if (field_5867.field_2324.method_2102() === field_5867.field_2324.field_2708 && var1 < field_5867.field_2324.method_2091()) {
        arg0.method_2294(field_5867.field_2324.method_2088(var1).field_2258, ComponentPlayerSource.field_2737);
    }
};

// 831 obf: bootstrap.re._rjp._bcq
ClientScriptOpCode._if_setlinkfriend.execute = (arg0: ClientScriptState) =>
    (method_4715 as ((arg0_2: typeof arg0, arg1: typeof method_4717) => boolean | undefined) & typeof method_4715)(arg0, method_4717);

// 831 obf: bootstrap.re._rcc._bcq
ClientScriptOpCode._cc_setlinkfriend.execute = (arg0: ClientScriptState) =>
    (method_4714 as ((arg0_2: typeof arg0, arg1: typeof method_4717) => boolean | undefined) & typeof method_4714)(arg0, method_4717);

// 831 obf: bootstrap.bnj.c
const method_4718 = (
    arg0: {
        // 831 obf: bootstrap._hps
        method_2294: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_639[--arg2.field_640];
    if (field_5867.field_2815.method_2361() && var1 >= 0 && var1 < field_5867.field_2815.method_2362()) {
        arg0.method_2294(field_5867.field_2815.method_2363()[var1].getDisplayName(), ComponentPlayerSource.field_2742);
    }
};

// 831 obf: bootstrap.re._rjr._bcq
ClientScriptOpCode._if_setlinkfriendchat.execute = (arg0: ClientScriptState) =>
    (method_4715 as ((arg0_2: typeof arg0, arg1: typeof method_4718) => boolean | undefined) & typeof method_4715)(arg0, method_4718);

// 831 obf: bootstrap.re._rce._bcq
ClientScriptOpCode._cc_setlinkfriendchat.execute = (arg0: ClientScriptState) =>
    (method_4714 as ((arg0_2: typeof arg0, arg1: typeof method_4718) => boolean | undefined) & typeof method_4714)(arg0, method_4718);

// 831 obf: bootstrap.bnj.k
const method_4719 = (
    arg0: {
        // 831 obf: bootstrap._hps
        method_2294: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 2;
    const var1 = arg2.field_639[arg2.field_640];
    const var2 = arg2.field_639[arg2.field_640 + 1] === 1;
    if (field_5867.field_2816.method_2364() !== undefined) {
        if (var2) {
            arg0.method_2294(
                (field_5867.field_2816.method_2364() as { method_2366: (arg0: number) => { getDisplayName: () => unknown } })
                    .method_2366(var1)
                    .getDisplayName(),
                ComponentPlayerSource.field_2738
            );
        } else {
            arg0.method_2294(
                (field_5867.field_2816.method_2364() as { method_2367: (arg0: number) => { getDisplayName: () => unknown } })
                    .method_2367(var1)
                    .getDisplayName(),
                ComponentPlayerSource.field_2739
            );
        }
    }
};

// 831 obf: bootstrap.re._rjs._bcq
ClientScriptOpCode._if_setlinkplayergroup.execute = (arg0: ClientScriptState) =>
    (method_4715 as ((arg0_2: typeof arg0, arg1: typeof method_4719) => boolean | undefined) & typeof method_4715)(arg0, method_4719);

// 831 obf: bootstrap.re._rcg._bcq
ClientScriptOpCode._cc_setlinkplayergroup.execute = (arg0: ClientScriptState) =>
    (method_4714 as ((arg0_2: typeof arg0, arg1: typeof method_4719) => boolean | undefined) & typeof method_4714)(arg0, method_4719);

// 831 obf: bootstrap.bnj.d
const method_4720 = (
    arg0: {
        // 831 obf: bootstrap._hps
        method_2294: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._bds
        activeClanChannel: { method_2365: (arg0: unknown) => { getDisplayName: () => unknown } };
    }
): void => {
    const var1 = arg2.field_639[--arg2.field_640];
    arg0.method_2294(
        arg2.activeClanChannel.method_2365(var1).getDisplayName(),
        arg2.activeClanChannel === field_5870.method_2352() ? ComponentPlayerSource.field_2740 : ComponentPlayerSource.field_2741
    );
};

// 831 obf: bootstrap.re._rju._bcq
ClientScriptOpCode._if_setlinkactiveclanchannel.execute = (arg0: ClientScriptState) =>
    (method_4715 as ((arg0_2: typeof arg0, arg1: typeof method_4720) => boolean | undefined) & typeof method_4715)(arg0, method_4720);

// 831 obf: bootstrap.re._rch._bcq
ClientScriptOpCode._cc_setlinkactiveclanchannel.execute = (arg0: ClientScriptState) =>
    (method_4714 as ((arg0_2: typeof arg0, arg1: typeof method_4720) => boolean | undefined) & typeof method_4714)(arg0, method_4720);

// 831 obf: bootstrap.bnj.o
const method_4721 = (arg0: { method_2294: (arg0: undefined, arg1: undefined) => void }, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_2294(undefined, undefined);
};

// 831 obf: bootstrap.re._rjw._bcq
ClientScriptOpCode._if_resetlinkplayer.execute = (arg0: ClientScriptState) =>
    (method_4715 as ((arg0_2: typeof arg0, arg1: typeof method_4721) => boolean | undefined) & typeof method_4715)(arg0, method_4721);

// 831 obf: bootstrap.re._rci._bcq
ClientScriptOpCode._cc_resetlinkplayer.execute = (arg0: ClientScriptState) =>
    (method_4714 as ((arg0_2: typeof arg0, arg1: typeof method_4721) => boolean | undefined) & typeof method_4714)(arg0, method_4721);

// 831 obf: bootstrap.bnj.r
const method_4722 = (
    arg0: { method_2290: () => HookProperties; method_2233: () => number },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._ub
        field_2814: number;
    }
) => {
    if (arg2.field_2814 >= 10) {
        throw new Error('273 ');
    }
    const var1 = arg0.method_2290();
    if (var1 === undefined || var1.getOnResize() === null) {
        return;
    }
    const var2 = HookRequest(
        var1.getOnResize(),
        arg0.method_2233(),
        arg0,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        arg2.field_2814 + 1
    );
    field_5869.method_2358(var2);
};

// 831 obf: bootstrap.re._rns._bcq
ClientScriptOpCode._if_callonresize.execute = (arg0: ClientScriptState) =>
    (method_4715 as ((arg0_2: typeof arg0, arg1: typeof method_4722) => boolean | undefined) & typeof method_4715)(arg0, method_4722);

// 831 obf: bootstrap.re._rgr._bcq
ClientScriptOpCode._cc_callonresize.execute = (arg0: ClientScriptState) =>
    (method_4714 as ((arg0_2: typeof arg0, arg1: typeof method_4722) => boolean | undefined) & typeof method_4714)(arg0, method_4722);

// 831 obf: bootstrap.re._sbw._bcq
ClientScriptOpCode._force_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_1932(true);
};

// 831 obf: bootstrap.re._sby._bcq
ClientScriptOpCode._cancel_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_1919(null, null);
    ComponentDrag.method_1920(null);
};

// 831 obf: bootstrap.re._sbz._bcq
ClientScriptOpCode._targetmode_active.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_5869.method_2359() ? 1 : 0;
};

// 831 obf: bootstrap.re._sca._bcq
ClientScriptOpCode._targetmode_cancel.execute = (arg0?: ClientScriptState): void => {
    field_5869.method_2360();
};
