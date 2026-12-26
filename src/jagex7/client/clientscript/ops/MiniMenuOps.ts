import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceManager } from '../../interface/InterfaceManager';
import { MiniMenuActionType } from '../../minimenu/MiniMenuActionType';
import { MiniMenuActionsThreeDView } from '../../minimenu/MiniMenuActionsThreeDView';

// 854 obf: bootstrap.bts.a
let field_6492: {
    // 854 obf: bootstrap._cnw
    field_2344: {
        method_3648: (arg0: number, arg1: number) => boolean;
        isOpen: () => boolean;
        method_3649: () => unknown;
        method_3650: () => unknown;
        method_2069: () => number;
        method_3651: () => number;
        method_3652: () => void;
        method_3653: () => void;
        method_3654: () => {
            method_3655: (arg0: unknown) => void;
            method_3656: (arg0: unknown) => void;
            method_3657: (arg0: unknown) => void;
            method_3658: (arg0: unknown) => void;
            method_3659: (arg0: unknown) => void;
            method_3660: (arg0: unknown) => void;
            method_3661: (arg0: unknown) => void;
            method_3662: (arg0: unknown) => void;
            method_3663: (arg0: unknown) => void;
            method_3664: (arg0: unknown) => void;
            method_3665: (arg0: unknown) => void;
            method_3230: (arg0: unknown) => void;
            topMiddleID: unknown;
            topSideID: unknown;
            horizontalEdgeID: unknown;
            verticalEdgeID: unknown;
            cornerID: unknown;
            fontID: unknown;
        };
        method_3666: (arg0: boolean) => void;
    };
    // 854 obf: bootstrap._oi
    field_2341: { method_2314: (arg0: unknown) => unknown };
    // 854 obf: bootstrap._cns
    field_2342: { method_2315: (arg0: unknown) => unknown };
    // 854 obf: bootstrap._bj
    js5ResourceProvider: { method_402: (arg0: unknown, arg1: unknown) => void };
};
// 854 obf: bootstrap.bts.b
let field_6493: {
    // 854 obf: bootstrap.isOpen
    isOpen: () => boolean;

    // 854 obf: bootstrap._cdw
    method_3649: () => unknown;

    // 854 obf: bootstrap._cdx
    method_3650: () => unknown;

    // 854 obf: bootstrap._qj
    method_2069: () => number;

    // 854 obf: bootstrap._cdt
    method_3651: () => number;

    // 854 obf: bootstrap._cfe
    method_3652: () => void;

    // 854 obf: bootstrap._ced
    method_3653: () => void;

    // 854 obf: bootstrap._cea
    method_3654: () => {
        method_3655: (arg0: unknown) => void;
        method_3656: (arg0: unknown) => void;
        method_3657: (arg0: unknown) => void;
        method_3658: (arg0: unknown) => void;
        method_3659: (arg0: unknown) => void;
        method_3660: (arg0: unknown) => void;
        method_3661: (arg0: unknown) => void;
        method_3662: (arg0: unknown) => void;
        method_3663: (arg0: unknown) => void;
        method_3664: (arg0: unknown) => void;
        method_3665: (arg0: unknown) => void;
        method_3230: (arg0: unknown) => void;
        topMiddleID: unknown;
        topSideID: unknown;
        horizontalEdgeID: unknown;
        verticalEdgeID: unknown;
        cornerID: unknown;
        fontID: unknown;
    };

    // 854 obf: bootstrap._cec
    method_3666: (arg0: boolean) => void;
};

// 854 obf: bootstrap.bts.c
// 854 obf: bootstrap.bts
export class MiniMenuOps {
    private constructor() {}

    // 854 obf: bootstrap.bts._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cnw
        field_2344: {
            method_3648: (arg0: number, arg1: number) => boolean;
            isOpen: () => boolean;
            method_3649: () => unknown;
            method_3650: () => unknown;
            method_2069: () => number;
            method_3651: () => number;
            method_3652: () => void;
            method_3653: () => void;
            method_3654: () => {
                method_3655: (arg0: unknown) => void;
                method_3656: (arg0: unknown) => void;
                method_3657: (arg0: unknown) => void;
                method_3658: (arg0: unknown) => void;
                method_3659: (arg0: unknown) => void;
                method_3660: (arg0: unknown) => void;
                method_3661: (arg0: unknown) => void;
                method_3662: (arg0: unknown) => void;
                method_3663: (arg0: unknown) => void;
                method_3664: (arg0: unknown) => void;
                method_3665: (arg0: unknown) => void;
                method_3230: (arg0: unknown) => void;
                topMiddleID: unknown;
                topSideID: unknown;
                horizontalEdgeID: unknown;
                verticalEdgeID: unknown;
                cornerID: unknown;
                fontID: unknown;
            };
            method_3666: (arg0: boolean) => void;
        };
        // 854 obf: bootstrap._oi
        field_2341: { method_2314: (arg0: unknown) => unknown };
        // 854 obf: bootstrap._cns
        field_2342: { method_2315: (arg0: unknown) => unknown };
        // 854 obf: bootstrap._bj
        js5ResourceProvider: { method_402: (arg0: unknown, arg1: unknown) => void };
    }): void {
        field_6492 = arg0;
        field_6493 = field_6492.field_2344;
    }
}

// 854 obf: bootstrap.bts.d
const method_5170 = (
    arg0: {
        // 854 obf: bootstrap._ye
        method_353: () => number;

        // 854 obf: bootstrap._qlp
        method_3667: () => string;

        // 854 obf: bootstrap._qlo
        method_3668: () => string;

        // 854 obf: bootstrap._qmd
        method_3669: () => string;
    },
    arg1: ClientScriptState
): void => {
    let var1: number = field_6493.isOpen() ? MiniMenuActionType.field_2728 : MiniMenuActionType.field_648;
    let var2 = '';
    let var3 = '';
    const var4 = '';
    if (!field_6493.isOpen() && arg0 !== undefined) {
        var1 = arg0.method_353();
        var2 = arg0.method_3667();
        var3 = arg0.method_3668();
        if (var3 === null) {
            var3 = arg0.method_3669();
        }
    }
    arg1.field_2643[arg1.field_2644++] = var1;
    arg1.field_2645[arg1.field_2646++] = var2;
    arg1.field_2645[arg1.field_2646++] = var3;
    arg1.field_2645[arg1.field_2646++] = var4;
};

// 854 obf: bootstrap.zv._sli._bcb
ClientScriptOpCode._get_active_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_5170(
        field_6493.method_3649() as {
            // 854 obf: bootstrap._ye
            method_353: () => number;

            // 854 obf: bootstrap._qlp
            method_3667: () => string;

            // 854 obf: bootstrap._qlo
            method_3668: () => string;

            // 854 obf: bootstrap._qmd
            method_3669: () => string;
        },
        arg0
    );
};

// 854 obf: bootstrap.zv._slj._bcb
ClientScriptOpCode._get_second_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_5170(
        field_6493.method_3650() as {
            // 854 obf: bootstrap._ye
            method_353: () => number;

            // 854 obf: bootstrap._qlp
            method_3667: () => string;

            // 854 obf: bootstrap._qlo
            method_3668: () => string;

            // 854 obf: bootstrap._qmd
            method_3669: () => string;
        },
        arg0
    );
};

// 854 obf: bootstrap.zv._sll._bcb
ClientScriptOpCode._get_minimenu_length.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6493.method_2069();
    arg0.field_2643[arg0.field_2644++] = field_6493.method_3651();
};

// 854 obf: bootstrap.zv._sly._bcb
ClientScriptOpCode._get_minimenu_target.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = InterfaceManager.method_2779() ? 1 : 0;
    arg0.field_2645[arg0.field_2646++] = (InterfaceManager.method_3538() === null ? '' : InterfaceManager.method_3538()!) as string;
    arg0.field_2645[arg0.field_2646++] = InterfaceManager.method_3536() === null ? '' : InterfaceManager.method_3536()!;
};

// 854 obf: bootstrap.zv._sln._bcb
ClientScriptOpCode._npc_find_active_minimenu_entry.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sv
        field_2930: unknown;
    }
): void => {
    const var1 = field_6493.method_3649();
    if (!field_6493.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_353: () => number }).method_353() === MiniMenuActionType.field_1042) {
        const var2 = (var1 as typeof var1 & { method_3265: () => unknown }).method_3265();
        const var3 = field_6492.field_2341.method_2314(var2);
        if (var3 !== undefined) {
            arg0.field_2930 = var3;
            arg0.field_2643[arg0.field_2644++] = 1;
        }
    }
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._slp._bcb
ClientScriptOpCode._player_find_active_minimenu_entry.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._sv
        field_2930: unknown;
    }
) => {
    const var1 = field_6493.method_3649();
    if (!field_6493.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_353: () => number }).method_353() === MiniMenuActionType.field_1043) {
        const var2 = (var1 as typeof var1 & { method_3265: () => unknown }).method_3265();
        const var3 = field_6492.field_2342.method_2315(var2);
        if (var3 !== undefined) {
            arg0.field_2930 = var3;
            arg0.field_2643[arg0.field_2644++] = 1;
            return;
        }
    }
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._rva._bcb
ClientScriptOpCode._formatminimenu.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 12;
    field_6493.method_3652();
    field_6493.method_3653();
    const var1 = field_6493.method_3654();
    var1.method_3655(arg0.field_2643[arg0.field_2644]);
    var1.method_3656(arg0.field_2643[arg0.field_2644 + 1]);
    var1.method_3657(arg0.field_2643[arg0.field_2644 + 2]);
    var1.method_3658(arg0.field_2643[arg0.field_2644 + 3]);
    var1.method_3659(arg0.field_2643[arg0.field_2644 + 4]);
    var1.method_3660(arg0.field_2643[arg0.field_2644 + 5]);
    var1.method_3661(arg0.field_2643[arg0.field_2644 + 6]);
    var1.method_3662(arg0.field_2643[arg0.field_2644 + 7]);
    var1.method_3663(arg0.field_2643[arg0.field_2644 + 8]);
    var1.method_3664(arg0.field_2643[arg0.field_2644 + 9]);
    var1.method_3665(arg0.field_2643[arg0.field_2644 + 10]);
    var1.method_3230(arg0.field_2643[arg0.field_2644 + 11]);
    field_6492.js5ResourceProvider.method_402(Js5Archive.JS5_SPRITES, var1.topMiddleID);
    field_6492.js5ResourceProvider.method_402(Js5Archive.JS5_SPRITES, var1.topSideID);
    field_6492.js5ResourceProvider.method_402(Js5Archive.JS5_SPRITES, var1.horizontalEdgeID);
    field_6492.js5ResourceProvider.method_402(Js5Archive.JS5_SPRITES, var1.verticalEdgeID);
    field_6492.js5ResourceProvider.method_402(Js5Archive.JS5_SPRITES, var1.cornerID);
    field_6492.js5ResourceProvider.method_402(Js5Archive.JS5_SPRITES, var1.fontID);
    field_6492.js5ResourceProvider.method_402(Js5Archive.field_658, var1.fontID);
    field_6493.method_3666(true);
};

// 854 obf: bootstrap.zv._rvc._bcb
ClientScriptOpCode._defaultminimenu.execute = (arg0?: ClientScriptState): void => {
    field_6493.method_3653();
    field_6493.method_3666(false);
};

// 854 obf: bootstrap.zv._szv._bcb
ClientScriptOpCode._minimenuopen.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = field_6492.field_2344.method_3648(var1, var2) ? 1 : 0;
};

// 854 obf: bootstrap.zv._rvj._bcb
ClientScriptOpCode._setsubmenuminlength.execute = (arg0: ClientScriptState): void => {
    (globalThis as typeof globalThis & { minimenu: { method_3670: (arg0: number) => void } }).minimenu.method_3670(
        arg0.field_2643[--arg0.field_2644]
    );
};

// 854 obf: bootstrap.zv._rqi._bcb
ClientScriptOpCode._opplayer.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = arg0.field_2645[--arg0.field_2646];
    MiniMenuActionsThreeDView.method_3267(var1, var2);
};

// 854 obf: bootstrap.zv._rqq._bcb
ClientScriptOpCode._opplayert.execute = (arg0: ClientScriptState): void => {
    MiniMenuActionsThreeDView.method_3268(arg0.field_2645[--arg0.field_2646]);
};
