import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceManager } from '../../interface/InterfaceManager';
import { MiniMenuActionType } from '../../minimenu/MiniMenuActionType';
import { MiniMenuActionsThreeDView } from '../../minimenu/MiniMenuActionsThreeDView';

// 789 obf: bootstrap.ro.b
let field_6232: {
    // 789 obf: bootstrap._cmv
    field_3076: {
        method_3544: (arg0: number, arg1: number) => boolean;
        isOpen: () => boolean;
        method_3545: () => unknown;
        method_3546: () => unknown;
        method_2435: () => number;
        method_3547: () => number;
        method_3548: () => void;
        method_3549: () => void;
        method_3550: () => {
            method_3551: (arg0: unknown) => void;
            method_3552: (arg0: unknown) => void;
            method_3553: (arg0: unknown) => void;
            method_3554: (arg0: unknown) => void;
            method_3555: (arg0: unknown) => void;
            method_3556: (arg0: unknown) => void;
            method_3557: (arg0: unknown) => void;
            method_3558: (arg0: unknown) => void;
            method_3559: (arg0: unknown) => void;
            method_3560: (arg0: unknown) => void;
            method_3561: (arg0: unknown) => void;
            method_3562: (arg0: unknown) => void;
            topMiddleID: unknown;
            topSideID: unknown;
            horizontalEdgeID: unknown;
            verticalEdgeID: unknown;
            cornerID: unknown;
            fontID: unknown;
        };
        method_3563: (arg0: boolean) => void;
    };
    // 789 obf: bootstrap._oc
    field_1662: { method_1638: (arg0: unknown) => unknown };
    // 789 obf: bootstrap._cms
    field_1663: { method_1629: (arg0: unknown) => unknown };
    // 789 obf: bootstrap._bk
    js5ResourceProvider: { method_130: (arg0: unknown, arg1: unknown) => void };
};
// 789 obf: bootstrap.ro.a
let field_6233: {
    // 789 obf: bootstrap.isOpen
    isOpen: () => boolean;

    // 789 obf: bootstrap._cdy
    method_3545: () => unknown;

    // 789 obf: bootstrap._cea
    method_3546: () => unknown;

    // 789 obf: bootstrap._pu
    method_2435: () => number;

    // 789 obf: bootstrap._cdt
    method_3547: () => number;

    // 789 obf: bootstrap._cfe
    method_3548: () => void;

    // 789 obf: bootstrap._cee
    method_3549: () => void;

    // 789 obf: bootstrap._cec
    method_3550: () => {
        method_3551: (arg0: unknown) => void;
        method_3552: (arg0: unknown) => void;
        method_3553: (arg0: unknown) => void;
        method_3554: (arg0: unknown) => void;
        method_3555: (arg0: unknown) => void;
        method_3556: (arg0: unknown) => void;
        method_3557: (arg0: unknown) => void;
        method_3558: (arg0: unknown) => void;
        method_3559: (arg0: unknown) => void;
        method_3560: (arg0: unknown) => void;
        method_3561: (arg0: unknown) => void;
        method_3562: (arg0: unknown) => void;
        topMiddleID: unknown;
        topSideID: unknown;
        horizontalEdgeID: unknown;
        verticalEdgeID: unknown;
        cornerID: unknown;
        fontID: unknown;
    };

    // 789 obf: bootstrap._ced
    method_3563: (arg0: boolean) => void;
};

// 789 obf: bootstrap.ro.c
// 789 obf: bootstrap.ro
export class MiniMenuOps {
    private constructor() {}

    // 789 obf: bootstrap.ro._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cmv
        field_3076: {
            method_3544: (arg0: number, arg1: number) => boolean;
            isOpen: () => boolean;
            method_3545: () => unknown;
            method_3546: () => unknown;
            method_2435: () => number;
            method_3547: () => number;
            method_3548: () => void;
            method_3549: () => void;
            method_3550: () => {
                method_3551: (arg0: unknown) => void;
                method_3552: (arg0: unknown) => void;
                method_3553: (arg0: unknown) => void;
                method_3554: (arg0: unknown) => void;
                method_3555: (arg0: unknown) => void;
                method_3556: (arg0: unknown) => void;
                method_3557: (arg0: unknown) => void;
                method_3558: (arg0: unknown) => void;
                method_3559: (arg0: unknown) => void;
                method_3560: (arg0: unknown) => void;
                method_3561: (arg0: unknown) => void;
                method_3562: (arg0: unknown) => void;
                topMiddleID: unknown;
                topSideID: unknown;
                horizontalEdgeID: unknown;
                verticalEdgeID: unknown;
                cornerID: unknown;
                fontID: unknown;
            };
            method_3563: (arg0: boolean) => void;
        };
        // 789 obf: bootstrap._oc
        field_1662: { method_1638: (arg0: unknown) => unknown };
        // 789 obf: bootstrap._cms
        field_1663: { method_1629: (arg0: unknown) => unknown };
        // 789 obf: bootstrap._bk
        js5ResourceProvider: { method_130: (arg0: unknown, arg1: unknown) => void };
    }): void {
        field_6232 = arg0;
        field_6233 = field_6232.field_3076;
    }
}

// 789 obf: bootstrap.ro.e
const method_4841 = (
    arg0: {
        // 789 obf: bootstrap._bfh
        method_1072: () => number;

        // 789 obf: bootstrap._ptr
        method_3564: () => string;

        // 789 obf: bootstrap._ptq
        method_3195: () => string;

        // 789 obf: bootstrap._pui
        method_3565: () => string;
    },
    arg1: ClientScriptState
): void => {
    let var1: number = field_6233.isOpen() ? MiniMenuActionType.field_3073 : MiniMenuActionType.field_1405;
    let var2 = '';
    let var3 = '';
    const var4 = '';
    if (!field_6233.isOpen() && arg0 !== undefined) {
        var1 = arg0.method_1072();
        var2 = arg0.method_3564();
        var3 = arg0.method_3195();
        if (var3 === null) {
            var3 = arg0.method_3565();
        }
    }
    arg1.field_2153[arg1.field_2154++] = var1;
    arg1.field_2155[arg1.field_2156++] = var2;
    arg1.field_2155[arg1.field_2156++] = var3;
    arg1.field_2155[arg1.field_2156++] = var4;
};

// 789 obf: bootstrap.ww._rqv._bbn
ClientScriptOpCode._get_active_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_4841(
        field_6233.method_3545() as {
            // 789 obf: bootstrap._bfh
            method_1072: () => number;

            // 789 obf: bootstrap._ptr
            method_3564: () => string;

            // 789 obf: bootstrap._ptq
            method_3195: () => string;

            // 789 obf: bootstrap._pui
            method_3565: () => string;
        },
        arg0
    );
};

// 789 obf: bootstrap.ww._rqx._bbn
ClientScriptOpCode._get_second_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_4841(
        field_6233.method_3546() as {
            // 789 obf: bootstrap._bfh
            method_1072: () => number;

            // 789 obf: bootstrap._ptr
            method_3564: () => string;

            // 789 obf: bootstrap._ptq
            method_3195: () => string;

            // 789 obf: bootstrap._pui
            method_3565: () => string;
        },
        arg0
    );
};

// 789 obf: bootstrap.ww._rqz._bbn
ClientScriptOpCode._get_minimenu_length.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6233.method_2435();
    arg0.field_2153[arg0.field_2154++] = field_6233.method_3547();
};

// 789 obf: bootstrap.ww._rrk._bbn
ClientScriptOpCode._get_minimenu_target.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = InterfaceManager.method_2656() ? 1 : 0;
    arg0.field_2155[arg0.field_2156++] = (InterfaceManager.method_3515() === null ? '' : InterfaceManager.method_3515()!) as string;
    arg0.field_2155[arg0.field_2156++] = InterfaceManager.method_3513() === null ? '' : InterfaceManager.method_3513()!;
};

// 789 obf: bootstrap.ww._rra._bbn
ClientScriptOpCode.field_2103.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: unknown;
    }
): void => {
    const var1 = field_6233.method_3545();
    if (!field_6233.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_1072: () => number }).method_1072() === MiniMenuActionType.field_1611) {
        const var2 = (var1 as typeof var1 & { method_2800: () => unknown }).method_2800();
        const var3 = field_6232.field_1662.method_1638(var2);
        if (var3 !== undefined) {
            arg0.field_3814 = var3;
            arg0.field_2153[arg0.field_2154++] = 1;
        }
    }
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._rrc._bbn
ClientScriptOpCode.field_2104.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._sk
        field_3814: unknown;
    }
): void => {
    const var1 = field_6233.method_3545();
    if (!field_6233.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_1072: () => number }).method_1072() === MiniMenuActionType.field_1665) {
        const var2 = (var1 as typeof var1 & { method_2800: () => unknown }).method_2800();
        const var3 = field_6232.field_1663.method_1629(var2);
        if (var3 !== undefined) {
            arg0.field_3814 = var3;
            arg0.field_2153[arg0.field_2154++] = 1;
        }
    }
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._rau._bbn
ClientScriptOpCode._formatminimenu.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 12;
    field_6233.method_3548();
    field_6233.method_3549();
    const var1 = field_6233.method_3550();
    var1.method_3551(arg0.field_2153[arg0.field_2154]);
    var1.method_3552(arg0.field_2153[arg0.field_2154 + 1]);
    var1.method_3553(arg0.field_2153[arg0.field_2154 + 2]);
    var1.method_3554(arg0.field_2153[arg0.field_2154 + 3]);
    var1.method_3555(arg0.field_2153[arg0.field_2154 + 4]);
    var1.method_3556(arg0.field_2153[arg0.field_2154 + 5]);
    var1.method_3557(arg0.field_2153[arg0.field_2154 + 6]);
    var1.method_3558(arg0.field_2153[arg0.field_2154 + 7]);
    var1.method_3559(arg0.field_2153[arg0.field_2154 + 8]);
    var1.method_3560(arg0.field_2153[arg0.field_2154 + 9]);
    var1.method_3561(arg0.field_2153[arg0.field_2154 + 10]);
    var1.method_3562(arg0.field_2153[arg0.field_2154 + 11]);
    field_6232.js5ResourceProvider.method_130(Js5Archive.JS5_SPRITES, var1.topMiddleID);
    field_6232.js5ResourceProvider.method_130(Js5Archive.JS5_SPRITES, var1.topSideID);
    field_6232.js5ResourceProvider.method_130(Js5Archive.JS5_SPRITES, var1.horizontalEdgeID);
    field_6232.js5ResourceProvider.method_130(Js5Archive.JS5_SPRITES, var1.verticalEdgeID);
    field_6232.js5ResourceProvider.method_130(Js5Archive.JS5_SPRITES, var1.cornerID);
    field_6232.js5ResourceProvider.method_130(Js5Archive.JS5_SPRITES, var1.fontID);
    field_6232.js5ResourceProvider.method_130(Js5Archive.field_281, var1.fontID);
    field_6233.method_3563(true);
};

// 789 obf: bootstrap.ww._rav._bbn
ClientScriptOpCode._defaultminimenu.execute = (arg0?: ClientScriptState): void => {
    field_6233.method_3549();
    field_6233.method_3563(false);
};

// 789 obf: bootstrap.ww._sfp._bbn
ClientScriptOpCode._minimenuopen.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    arg0.field_2153[arg0.field_2154++] = field_6232.field_3076.method_3544(var1, var2) ? 1 : 0;
};

// 789 obf: bootstrap.ww._rbd._bbn
ClientScriptOpCode._setsubmenuminlength.execute = (arg0: ClientScriptState): void => {
    (globalThis as typeof globalThis & { minimenu: { method_3566: (arg0: number) => void } }).minimenu.method_3566(
        arg0.field_2153[--arg0.field_2154]
    );
};

// 789 obf: bootstrap.ww._qvt._bbn
ClientScriptOpCode._opplayer.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = arg0.field_2155[--arg0.field_2156];
    MiniMenuActionsThreeDView.method_2802(var1, var2);
};

// 789 obf: bootstrap.ww._qwd._bbn
ClientScriptOpCode._opplayert.execute = (arg0: ClientScriptState): void => {
    MiniMenuActionsThreeDView.method_2803(arg0.field_2155[--arg0.field_2156]);
};
