import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceManager } from '../../interface/InterfaceManager';
import { MiniMenuActionType } from '../../minimenu/MiniMenuActionType';
import { MiniMenuActionsThreeDView } from '../../minimenu/MiniMenuActionsThreeDView';

// 831 obf: bootstrap.bo.b
let field_7123: {
    // 831 obf: bootstrap._cnx
    field_3685: {
        method_3762: (arg0: number, arg1: number) => boolean;
        isOpen: () => boolean;
        method_3744: () => unknown;
        method_3745: () => unknown;
        method_1985: () => number;
        method_3741: () => number;
        method_3753: () => void;
        method_3749: () => void;
        method_3747: () => {
            method_3333: (arg0: unknown) => void;
            method_3334: (arg0: unknown) => void;
            method_3335: (arg0: unknown) => void;
            method_3336: (arg0: unknown) => void;
            method_3338: (arg0: unknown) => void;
            method_3337: (arg0: unknown) => void;
            method_3340: (arg0: unknown) => void;
            method_3339: (arg0: unknown) => void;
            method_3341: (arg0: unknown) => void;
            method_3342: (arg0: unknown) => void;
            method_3343: (arg0: unknown) => void;
            method_3313: (arg0: unknown) => void;
            topMiddleID: unknown;
            topSideID: unknown;
            horizontalEdgeID: unknown;
            verticalEdgeID: unknown;
            cornerID: unknown;
            fontID: unknown;
        };
        method_3748: (arg0: boolean) => void;
    };
    // 831 obf: bootstrap._om
    field_2177: { method_1699: (arg0: unknown) => unknown };
    // 831 obf: bootstrap._cnv
    field_2178: { method_1690: (arg0: unknown) => unknown };
    // 831 obf: bootstrap._bi
    js5ResourceProvider: { method_668: (arg0: unknown, arg1: unknown) => void };
};
// 831 obf: bootstrap.bo.a
let field_7124: {
    // 831 obf: bootstrap.isOpen
    isOpen: () => boolean;

    // 831 obf: bootstrap._ces
    method_3744: () => unknown;

    // 831 obf: bootstrap._cet
    method_3745: () => unknown;

    // 831 obf: bootstrap._qk
    method_1985: () => number;

    // 831 obf: bootstrap._ceo
    method_3741: () => number;

    // 831 obf: bootstrap._cfy
    method_3753: () => void;

    // 831 obf: bootstrap._cey
    method_3749: () => void;

    // 831 obf: bootstrap._cev
    method_3747: () => {
        method_3333: (arg0: unknown) => void;
        method_3334: (arg0: unknown) => void;
        method_3335: (arg0: unknown) => void;
        method_3336: (arg0: unknown) => void;
        method_3338: (arg0: unknown) => void;
        method_3337: (arg0: unknown) => void;
        method_3340: (arg0: unknown) => void;
        method_3339: (arg0: unknown) => void;
        method_3341: (arg0: unknown) => void;
        method_3342: (arg0: unknown) => void;
        method_3343: (arg0: unknown) => void;
        method_3313: (arg0: unknown) => void;
        topMiddleID: unknown;
        topSideID: unknown;
        horizontalEdgeID: unknown;
        verticalEdgeID: unknown;
        cornerID: unknown;
        fontID: unknown;
    };

    // 831 obf: bootstrap._cew
    method_3748: (arg0: boolean) => void;
};

// 831 obf: bootstrap.bo.c
// 831 obf: bootstrap.bo
export class MiniMenuOps {
    private constructor() {}

    // 831 obf: bootstrap.bo._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cnx
        field_3685: {
            method_3762: (arg0: number, arg1: number) => boolean;
            isOpen: () => boolean;
            method_3744: () => unknown;
            method_3745: () => unknown;
            method_1985: () => number;
            method_3741: () => number;
            method_3753: () => void;
            method_3749: () => void;
            method_3747: () => {
                method_3333: (arg0: unknown) => void;
                method_3334: (arg0: unknown) => void;
                method_3335: (arg0: unknown) => void;
                method_3336: (arg0: unknown) => void;
                method_3338: (arg0: unknown) => void;
                method_3337: (arg0: unknown) => void;
                method_3340: (arg0: unknown) => void;
                method_3339: (arg0: unknown) => void;
                method_3341: (arg0: unknown) => void;
                method_3342: (arg0: unknown) => void;
                method_3343: (arg0: unknown) => void;
                method_3313: (arg0: unknown) => void;
                topMiddleID: unknown;
                topSideID: unknown;
                horizontalEdgeID: unknown;
                verticalEdgeID: unknown;
                cornerID: unknown;
                fontID: unknown;
            };
            method_3748: (arg0: boolean) => void;
        };
        // 831 obf: bootstrap._om
        field_2177: { method_1699: (arg0: unknown) => unknown };
        // 831 obf: bootstrap._cnv
        field_2178: { method_1690: (arg0: unknown) => unknown };
        // 831 obf: bootstrap._bi
        js5ResourceProvider: { method_668: (arg0: unknown, arg1: unknown) => void };
    }): void {
        field_7123 = arg0;
        field_7124 = field_7123.field_3685;
    }
}

// 831 obf: bootstrap.bo.d
const method_5396 = (
    arg0: {
        // 831 obf: bootstrap._yn
        method_1163: () => number;

        // 831 obf: bootstrap._qjx
        method_3713: () => string;

        // 831 obf: bootstrap._qjw
        method_2951: () => string;

        // 831 obf: bootstrap._qkn
        method_3718: () => string;
    },
    arg1: ClientScriptState
): void => {
    let var1: number = field_7124.isOpen() ? MiniMenuActionType.field_294 : MiniMenuActionType.field_288;
    let var2 = '';
    let var3 = '';
    const var4 = '';
    if (!field_7124.isOpen() && arg0 !== undefined) {
        var1 = arg0.method_1163();
        var2 = arg0.method_3713();
        var3 = arg0.method_2951();
        if (var3 === null) {
            var3 = arg0.method_3718();
        }
    }
    arg1.field_639[arg1.field_640++] = var1;
    arg1.field_641[arg1.field_642++] = var2;
    arg1.field_641[arg1.field_642++] = var3;
    arg1.field_641[arg1.field_642++] = var4;
};

// 831 obf: bootstrap.re._skb._bcq
ClientScriptOpCode._get_active_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_5396(
        field_7124.method_3744() as {
            // 831 obf: bootstrap._yn
            method_1163: () => number;

            // 831 obf: bootstrap._qjx
            method_3713: () => string;

            // 831 obf: bootstrap._qjw
            method_2951: () => string;

            // 831 obf: bootstrap._qkn
            method_3718: () => string;
        },
        arg0
    );
};

// 831 obf: bootstrap.re._skc._bcq
ClientScriptOpCode._get_second_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_5396(
        field_7124.method_3745() as {
            // 831 obf: bootstrap._yn
            method_1163: () => number;

            // 831 obf: bootstrap._qjx
            method_3713: () => string;

            // 831 obf: bootstrap._qjw
            method_2951: () => string;

            // 831 obf: bootstrap._qkn
            method_3718: () => string;
        },
        arg0
    );
};

// 831 obf: bootstrap.re._skd._bcq
ClientScriptOpCode._get_minimenu_length.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_7124.method_1985();
    arg0.field_639[arg0.field_640++] = field_7124.method_3741();
};

// 831 obf: bootstrap.re._skr._bcq
ClientScriptOpCode._get_minimenu_target.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = InterfaceManager.method_2359() ? 1 : 0;
    arg0.field_641[arg0.field_642++] = (InterfaceManager.method_3728() === null ? '' : InterfaceManager.method_3728()!) as string;
    arg0.field_641[arg0.field_642++] = InterfaceManager.method_3727() === null ? '' : InterfaceManager.method_3727()!;
};

// 831 obf: bootstrap.re._skf._bcq
ClientScriptOpCode._npc_find_active_minimenu_entry.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: unknown;
    }
): void => {
    const var1 = field_7124.method_3744();
    if (!field_7124.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_1163: () => number }).method_1163() === MiniMenuActionType.field_292) {
        const var2 = (var1 as typeof var1 & { method_2950: () => unknown }).method_2950();
        const var3 = field_7123.field_2177.method_1699(var2);
        if (var3 !== undefined) {
            arg0.field_3417 = var3;
            arg0.field_639[arg0.field_640++] = 1;
        }
    }
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._skh._bcq
ClientScriptOpCode._player_find_active_minimenu_entry.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._th
        field_3417: unknown;
    }
) => {
    const var1 = field_7124.method_3744();
    if (!field_7124.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_1163: () => number }).method_1163() === MiniMenuActionType.field_295) {
        const var2 = (var1 as typeof var1 & { method_2950: () => unknown }).method_2950();
        const var3 = field_7123.field_2178.method_1690(var2);
        if (var3 !== undefined) {
            arg0.field_3417 = var3;
            arg0.field_639[arg0.field_640++] = 1;
            return;
        }
    }
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._rtq._bcq
ClientScriptOpCode._formatminimenu.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 12;
    field_7124.method_3753();
    field_7124.method_3749();
    const var1 = field_7124.method_3747();
    var1.method_3333(arg0.field_639[arg0.field_640]);
    var1.method_3334(arg0.field_639[arg0.field_640 + 1]);
    var1.method_3335(arg0.field_639[arg0.field_640 + 2]);
    var1.method_3336(arg0.field_639[arg0.field_640 + 3]);
    var1.method_3338(arg0.field_639[arg0.field_640 + 4]);
    var1.method_3337(arg0.field_639[arg0.field_640 + 5]);
    var1.method_3340(arg0.field_639[arg0.field_640 + 6]);
    var1.method_3339(arg0.field_639[arg0.field_640 + 7]);
    var1.method_3341(arg0.field_639[arg0.field_640 + 8]);
    var1.method_3342(arg0.field_639[arg0.field_640 + 9]);
    var1.method_3343(arg0.field_639[arg0.field_640 + 10]);
    var1.method_3313(arg0.field_639[arg0.field_640 + 11]);
    field_7123.js5ResourceProvider.method_668(Js5Archive.JS5_SPRITES, var1.topMiddleID);
    field_7123.js5ResourceProvider.method_668(Js5Archive.JS5_SPRITES, var1.topSideID);
    field_7123.js5ResourceProvider.method_668(Js5Archive.JS5_SPRITES, var1.horizontalEdgeID);
    field_7123.js5ResourceProvider.method_668(Js5Archive.JS5_SPRITES, var1.verticalEdgeID);
    field_7123.js5ResourceProvider.method_668(Js5Archive.JS5_SPRITES, var1.cornerID);
    field_7123.js5ResourceProvider.method_668(Js5Archive.JS5_SPRITES, var1.fontID);
    field_7123.js5ResourceProvider.method_668(Js5Archive.field_1067, var1.fontID);
    field_7124.method_3748(true);
};

// 831 obf: bootstrap.re._rts._bcq
ClientScriptOpCode._defaultminimenu.execute = (arg0?: ClientScriptState): void => {
    field_7124.method_3749();
    field_7124.method_3748(false);
};

// 831 obf: bootstrap.re._sys._bcq
ClientScriptOpCode._minimenuopen.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = field_7123.field_3685.method_3762(var1, var2) ? 1 : 0;
};

// 831 obf: bootstrap.re._ruc._bcq
ClientScriptOpCode._setsubmenuminlength.execute = (arg0: ClientScriptState): void => {
    (globalThis as typeof globalThis & { minimenu: { method_3743: (arg0: number) => void } }).minimenu.method_3743(
        arg0.field_639[--arg0.field_640]
    );
};

// 831 obf: bootstrap.re._ror._bcq
ClientScriptOpCode._opplayer.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = arg0.field_641[--arg0.field_642];
    MiniMenuActionsThreeDView.method_3725(var1, var2);
};

// 831 obf: bootstrap.re._rpb._bcq
ClientScriptOpCode._opplayert.execute = (arg0: ClientScriptState): void => {
    MiniMenuActionsThreeDView.method_3726(arg0.field_641[--arg0.field_642]);
};
