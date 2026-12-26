import type { PlayerGroupManager } from '../../network/packethandlers/PlayerGroupManager';
import type { ClanManager } from '../../network/packethandlers/ClanManager';
import type { HookProperties } from '../../../game/runetek5/config/iftype/componentproperties/HookProperties';
import { MessageBox } from '../../../game/runetek5/load/MessageBox';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { HookRequest } from '../../../game/runetek5/script/HookRequest';
import { Mouse } from '../../../game/shared/framework/input/Mouse';
import { class_88 } from '../../../unidentified/class_88';
import { class_32 } from '../../../unidentified/class_32';
import { ComponentDrag } from '../../interface/ComponentDrag';
import { InterfaceCore } from './InterfaceCore';

// 822 obf: bootstrap.cca.k
let field_6690: {
    // 822 obf: bootstrap._cmp
    field_1819: {
        method_2648: () => number;
        field_3096: unknown;
        method_3231: () => number;
        method_3228: (arg0: number) => { field_1656: unknown };
    };
    // 822 obf: bootstrap._cmh
    field_3507: typeof PlayerGroupManager;
};
// 822 obf: bootstrap.cca.j
let method_5221: typeof InterfaceCore.method_3670;
// 822 obf: bootstrap.cca.i
let method_5222: typeof InterfaceCore.method_3672;
// 822 obf: bootstrap.cca.m
let field_6691: unknown;
// 822 obf: bootstrap.cca.o
let field_6692: {
    // 822 obf: bootstrap._ooc
    method_3350: () => void;

    // 822 obf: bootstrap._onx
    method_3347: (arg0: unknown, arg1: boolean) => void;

    // 822 obf: bootstrap._olp
    method_3320: (arg0: unknown) => unknown;

    // 822 obf: bootstrap._ony
    method_3348: (arg0: { method_3037: () => number }, arg1: boolean, arg2: boolean) => void;

    // 822 obf: bootstrap._onh
    method_3337: () => unknown;

    // 822 obf: bootstrap._omg
    method_3324: (arg0: HookRequest) => void;

    // 822 obf: bootstrap._omi
    method_2996: () => unknown;

    // 822 obf: bootstrap._oon
    method_3359: () => void;
};
// 822 obf: bootstrap.cca.g
let field_6693: typeof ClanManager;

// 822 obf: bootstrap.cca.d
// 822 obf: bootstrap.cca
export class InterfaceMisc {
    private constructor() {}

    // 822 obf: bootstrap.cca._bg
    static method_1(
        arg0: {
            // 822 obf: bootstrap._cmp
            field_1819: {
                method_2648: () => number;
                field_3096: unknown;
                method_3231: () => number;
                method_3228: (arg0: number) => { field_1656: unknown };
            };
            // 822 obf: bootstrap._cmh
            field_3507: typeof PlayerGroupManager;
        },
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap._ooc
            method_3350: () => void;

            // 822 obf: bootstrap._onx
            method_3347: (arg0: unknown, arg1: boolean) => void;

            // 822 obf: bootstrap._olp
            method_3320: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._ony
            method_3348: (arg0: { method_3037: () => number }, arg1: boolean, arg2: boolean) => void;

            // 822 obf: bootstrap._onh
            method_3337: () => unknown;

            // 822 obf: bootstrap._omg
            method_3324: (arg0: HookRequest) => void;

            // 822 obf: bootstrap._omi
            method_2996: () => unknown;

            // 822 obf: bootstrap._oon
            method_3359: () => void;
        },
        arg3: typeof ClanManager
    ): void {
        field_6690 = arg0;
        method_5221 = InterfaceCore.method_3670;
        method_5222 = InterfaceCore.method_3672;
        field_6691 = arg1;
        field_6692 = arg2;
        field_6693 = arg3;
    }
}

// 822 obf: bootstrap.wt._rfr._bcg
ClientScriptOpCode._if_close.execute = (arg0?: ClientScriptState): void => {
    field_6692.method_3350();
};

// 822 obf: bootstrap.wt._rgd._bcg
ClientScriptOpCode._if_opensubclient.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = class_88({
        field_3182: var2,
        field_3366: var1,
        field_3367: 3,
        field_3368: true
    });
    field_6692.method_3347(var3, true);
};

// 822 obf: bootstrap.wt._rgf._bcg
ClientScriptOpCode._if_closesubclient.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg0.field_2680 -= 1;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = field_6692.method_3320(var1);
    if (var2 !== undefined && (var2 as typeof var2 & { method_3037: () => number }).method_3037() === 3) {
        field_6692.method_3348(var2 as { method_3037: () => number }, true, true);
    }
};

// 822 obf: bootstrap.wt._rxo._bcg
ClientScriptOpCode._if_hassub.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6692.method_3320(var1);
    if (var2 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.cca.e
const method_5223 = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6692.method_3320(var1);
    if (var3 !== undefined && (var3 as typeof var3 & { getInterfaceID: () => number }).getInterfaceID() === var2) {
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._rxr._bcg
ClientScriptOpCode._if_hassubmodal.execute = (arg0: ClientScriptState): void => {
    method_5223(arg0);
};

// 822 obf: bootstrap.wt._rxt._bcg
ClientScriptOpCode._if_hassuboverlay.execute = (arg0: ClientScriptState): void => {
    method_5223(arg0);
};

// 822 obf: bootstrap.wt._rgj._bcg
ClientScriptOpCode._setup_messagebox.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg0.field_2680 -= 11;
    MessageBox.method_791(
        arg0.field_2679[arg0.field_2680],
        arg0.field_2679[arg0.field_2680 + 1],
        arg0.field_2679[arg0.field_2680 + 2],
        arg0.field_2679[arg0.field_2680 + 3],
        arg0.field_2679[arg0.field_2680 + 4],
        arg0.field_2679[arg0.field_2680 + 5],
        arg0.field_2679[arg0.field_2680 + 6],
        arg0.field_2679[arg0.field_2680 + 7],
        arg0.field_2679[arg0.field_2680 + 8],
        arg0.field_2679[arg0.field_2680 + 9],
        arg0.field_2679[arg0.field_2680 + 10]
    );
};

// 822 obf: bootstrap.wt._sbo._bcg
ClientScriptOpCode._get_currentcursor.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = field_6692.method_3337() as number;
};

// 822 obf: bootstrap.wt._sbb._bcg
ClientScriptOpCode._get_mousex.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = Mouse.method_989().x;
};

// 822 obf: bootstrap.wt._sbd._bcg
ClientScriptOpCode._get_mousey.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = Mouse.method_989().y;
};

// 822 obf: bootstrap.cca.b
const method_5224 = (
    arg0: {
        // 822 obf: bootstrap._hnq
        method_2848: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    if (field_6690.field_1819.method_2648() === field_6690.field_1819.field_3096 && var1 < field_6690.field_1819.method_3231()) {
        arg0.method_2848(field_6690.field_1819.method_3228(var1).field_1656, class_32.field_3856);
    }
};

// 822 obf: bootstrap.wt._rbc._bcg
ClientScriptOpCode._if_setlinkfriend.execute = (arg0: ClientScriptState) =>
    (method_5222 as ((arg0_2: typeof arg0, arg1: typeof method_5224) => boolean | undefined) & typeof method_5222)(arg0, method_5224);

// 822 obf: bootstrap.wt._quj._bcg
ClientScriptOpCode._cc_setlinkfriend.execute = (arg0: ClientScriptState) =>
    (method_5221 as ((arg0_2: typeof arg0, arg1: typeof method_5224) => boolean | undefined) & typeof method_5221)(arg0, method_5224);

// 822 obf: bootstrap.cca.h
const method_5225 = (
    arg0: {
        // 822 obf: bootstrap._hnq
        method_2848: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 2;
    const var1 = arg2.field_2679[arg2.field_2680];
    const var2 = arg2.field_2679[arg2.field_2680 + 1] === 1;
    if (field_6690.field_3507.method_3412() !== undefined) {
        if (var2) {
            arg0.method_2848(
                (field_6690.field_3507.method_3412() as { method_3939: (arg0: number) => { getDisplayName: () => unknown } })
                    .method_3939(var1)
                    .getDisplayName(),
                class_32.field_3857
            );
        } else {
            arg0.method_2848(
                (field_6690.field_3507.method_3412() as { method_3940: (arg0: number) => { getDisplayName: () => unknown } })
                    .method_3940(var1)
                    .getDisplayName(),
                class_32.field_3858
            );
        }
    }
};

// 822 obf: bootstrap.wt._rbd._bcg
ClientScriptOpCode._if_setlinkplayergroup.execute = (arg0: ClientScriptState) =>
    (method_5222 as ((arg0_2: typeof arg0, arg1: typeof method_5225) => boolean | undefined) & typeof method_5222)(arg0, method_5225);

// 822 obf: bootstrap.wt._qul._bcg
ClientScriptOpCode._cc_setlinkplayergroup.execute = (arg0: ClientScriptState) =>
    (method_5221 as ((arg0_2: typeof arg0, arg1: typeof method_5225) => boolean | undefined) & typeof method_5221)(arg0, method_5225);

// 822 obf: bootstrap.cca.c
const method_5226 = (
    arg0: {
        // 822 obf: bootstrap._hnq
        method_2848: (arg0: unknown, arg1: number) => void;
    },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._bdh
        activeClanChannel: { method_2190: (arg0: unknown) => { getDisplayName: () => unknown } };
    }
): void => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    arg0.method_2848(
        arg2.activeClanChannel.method_2190(var1).getDisplayName(),
        arg2.activeClanChannel === field_6693.method_2187() ? class_32.field_3859 : class_32.field_3860
    );
};

// 822 obf: bootstrap.wt._rbf._bcg
ClientScriptOpCode._if_setlinkactiveclanchannel.execute = (arg0: ClientScriptState) =>
    (method_5222 as ((arg0_2: typeof arg0, arg1: typeof method_5226) => boolean | undefined) & typeof method_5222)(arg0, method_5226);

// 822 obf: bootstrap.wt._qun._bcg
ClientScriptOpCode._cc_setlinkactiveclanchannel.execute = (arg0: ClientScriptState) =>
    (method_5221 as ((arg0_2: typeof arg0, arg1: typeof method_5226) => boolean | undefined) & typeof method_5221)(arg0, method_5226);

// 822 obf: bootstrap.cca.n
const method_5227 = (arg0: { method_2848: (arg0: undefined, arg1: undefined) => void }, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_2848(undefined, undefined);
};

// 822 obf: bootstrap.wt._rbh._bcg
ClientScriptOpCode._if_resetlinkplayer.execute = (arg0: ClientScriptState) =>
    (method_5222 as ((arg0_2: typeof arg0, arg1: typeof method_5227) => boolean | undefined) & typeof method_5222)(arg0, method_5227);

// 822 obf: bootstrap.wt._quo._bcg
ClientScriptOpCode._cc_resetlinkplayer.execute = (arg0: ClientScriptState) =>
    (method_5221 as ((arg0_2: typeof arg0, arg1: typeof method_5227) => boolean | undefined) & typeof method_5221)(arg0, method_5227);

// 822 obf: bootstrap.cca.q
const method_5228 = (
    arg0: { method_2844: () => HookProperties; method_2412: () => number },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._tg
        field_3405: number;
    }
) => {
    if (arg2.field_3405 >= 10) {
        throw new Error('1010 ');
    }
    const var1 = arg0.method_2844();
    if (var1 === undefined || var1.method_2758() === null) {
        return;
    }
    const var2 = new HookRequest(
        var1.method_2758(),
        arg0.method_2412(),
        arg0,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        arg2.field_3405 + 1
    );
    field_6692.method_3324(var2);
};

// 822 obf: bootstrap.wt._rez._bcg
ClientScriptOpCode._if_callonresize.execute = (arg0: ClientScriptState) =>
    (method_5222 as ((arg0_2: typeof arg0, arg1: typeof method_5228) => boolean | undefined) & typeof method_5222)(arg0, method_5228);

// 822 obf: bootstrap.wt._qyd._bcg
ClientScriptOpCode._cc_callonresize.execute = (arg0: ClientScriptState) =>
    (method_5221 as ((arg0_2: typeof arg0, arg1: typeof method_5228) => boolean | undefined) & typeof method_5221)(arg0, method_5228);

// 822 obf: bootstrap.wt._rss._bcg
ClientScriptOpCode._force_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_3266(true);
};

// 822 obf: bootstrap.wt._rst._bcg
ClientScriptOpCode._cancel_interface_drag.execute = (arg0?: ClientScriptState): void => {
    ComponentDrag.method_3253(null, null);
    ComponentDrag.method_3254(null);
};

// 822 obf: bootstrap.wt._rsu._bcg
ClientScriptOpCode._targetmode_active.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6692.method_2996() ? 1 : 0;
};

// 822 obf: bootstrap.wt._rsv._bcg
ClientScriptOpCode._targetmode_cancel.execute = (arg0?: ClientScriptState): void => {
    field_6692.method_3359();
};
