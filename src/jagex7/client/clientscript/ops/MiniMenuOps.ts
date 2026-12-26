import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceManager } from '../../interface/InterfaceManager';
import { MiniMenuActionType } from '../../minimenu/MiniMenuActionType';
import { MiniMenuActionsThreeDView } from '../../minimenu/MiniMenuActionsThreeDView';

// 855 obf: bootstrap.hn.a
let field_6571: {
    // 855 obf: bootstrap._cmy
    field_1582: {
        method_1384: (arg0: number, arg1: number) => boolean;
        isOpen: () => boolean;
        method_1361: () => unknown;
        method_1362: () => unknown;
        method_1357: () => number;
        method_1358: () => number;
        method_1371: () => void;
        method_1366: () => void;
        method_1364: () => {
            method_1220: (arg0: unknown) => void;
            method_1221: (arg0: unknown) => void;
            method_1222: (arg0: unknown) => void;
            method_1223: (arg0: unknown) => void;
            method_1225: (arg0: unknown) => void;
            method_1224: (arg0: unknown) => void;
            method_1227: (arg0: unknown) => void;
            method_1226: (arg0: unknown) => void;
            method_1228: (arg0: unknown) => void;
            method_1229: (arg0: unknown) => void;
            method_1230: (arg0: unknown) => void;
            method_1202: (arg0: unknown) => void;
            topMiddleID: unknown;
            topSideID: unknown;
            horizontalEdgeID: unknown;
            verticalEdgeID: unknown;
            cornerID: unknown;
            fontID: unknown;
        };
        method_1365: (arg0: boolean) => void;
    };
    // 855 obf: bootstrap._ol
    field_2318: { method_2010: (arg0: unknown) => unknown };
    // 855 obf: bootstrap._cmw
    field_1583: { method_1150: (arg0: unknown) => unknown };
    // 855 obf: bootstrap._bj
    js5ResourceProvider: { method_154: (arg0: unknown, arg1: unknown) => void };
};
// 855 obf: bootstrap.hn.e
let field_6572: {
    // 855 obf: bootstrap.isOpen
    isOpen: () => boolean;

    // 855 obf: bootstrap._cdl
    method_1361: () => unknown;

    // 855 obf: bootstrap._cdm
    method_1362: () => unknown;

    // 855 obf: bootstrap._qd
    method_1357: () => number;

    // 855 obf: bootstrap._cdg
    method_1358: () => number;

    // 855 obf: bootstrap._cev
    method_1371: () => void;

    // 855 obf: bootstrap._cdr
    method_1366: () => void;

    // 855 obf: bootstrap._cdo
    method_1364: () => {
        method_1220: (arg0: unknown) => void;
        method_1221: (arg0: unknown) => void;
        method_1222: (arg0: unknown) => void;
        method_1223: (arg0: unknown) => void;
        method_1225: (arg0: unknown) => void;
        method_1224: (arg0: unknown) => void;
        method_1227: (arg0: unknown) => void;
        method_1226: (arg0: unknown) => void;
        method_1228: (arg0: unknown) => void;
        method_1229: (arg0: unknown) => void;
        method_1230: (arg0: unknown) => void;
        method_1202: (arg0: unknown) => void;
        topMiddleID: unknown;
        topSideID: unknown;
        horizontalEdgeID: unknown;
        verticalEdgeID: unknown;
        cornerID: unknown;
        fontID: unknown;
    };

    // 855 obf: bootstrap._cdq
    method_1365: (arg0: boolean) => void;
};

// 855 obf: bootstrap.hn.b
// 855 obf: bootstrap.hn
export class MiniMenuOps {
    private constructor() {}

    // 855 obf: bootstrap.hn._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cmy
        field_1582: {
            method_1384: (arg0: number, arg1: number) => boolean;
            isOpen: () => boolean;
            method_1361: () => unknown;
            method_1362: () => unknown;
            method_1357: () => number;
            method_1358: () => number;
            method_1371: () => void;
            method_1366: () => void;
            method_1364: () => {
                method_1220: (arg0: unknown) => void;
                method_1221: (arg0: unknown) => void;
                method_1222: (arg0: unknown) => void;
                method_1223: (arg0: unknown) => void;
                method_1225: (arg0: unknown) => void;
                method_1224: (arg0: unknown) => void;
                method_1227: (arg0: unknown) => void;
                method_1226: (arg0: unknown) => void;
                method_1228: (arg0: unknown) => void;
                method_1229: (arg0: unknown) => void;
                method_1230: (arg0: unknown) => void;
                method_1202: (arg0: unknown) => void;
                topMiddleID: unknown;
                topSideID: unknown;
                horizontalEdgeID: unknown;
                verticalEdgeID: unknown;
                cornerID: unknown;
                fontID: unknown;
            };
            method_1365: (arg0: boolean) => void;
        };
        // 855 obf: bootstrap._ol
        field_2318: { method_2010: (arg0: unknown) => unknown };
        // 855 obf: bootstrap._cmw
        field_1583: { method_1150: (arg0: unknown) => unknown };
        // 855 obf: bootstrap._bj
        js5ResourceProvider: { method_154: (arg0: unknown, arg1: unknown) => void };
    }): void {
        field_6571 = arg0;
        field_6572 = field_6571.field_1582;
    }
}

// 855 obf: bootstrap.hn.c
const method_5214 = (
    arg0: {
        // 855 obf: bootstrap._xs
        method_1145: () => number;

        // 855 obf: bootstrap._qls
        method_1128: () => string;

        // 855 obf: bootstrap._qlr
        method_1127: () => string;

        // 855 obf: bootstrap._qmf
        method_1139: () => string;
    },
    arg1: ClientScriptState
): void => {
    let var1: number = field_6572.isOpen() ? MiniMenuActionType.field_1339 : MiniMenuActionType.field_326;
    let var2 = '';
    let var3 = '';
    const var4 = '';
    if (!field_6572.isOpen() && arg0 !== undefined) {
        var1 = arg0.method_1145();
        var2 = arg0.method_1128();
        var3 = arg0.method_1127();
        if (var3 === null) {
            var3 = arg0.method_1139();
        }
    }
    arg1.field_2758[arg1.field_2759++] = var1;
    arg1.field_2760[arg1.field_2761++] = var2;
    arg1.field_2760[arg1.field_2761++] = var3;
    arg1.field_2760[arg1.field_2761++] = var4;
};

// 855 obf: bootstrap.cbk._sky._bbz
ClientScriptOpCode._get_active_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_5214(
        field_6572.method_1361() as {
            // 855 obf: bootstrap._xs
            method_1145: () => number;

            // 855 obf: bootstrap._qls
            method_1128: () => string;

            // 855 obf: bootstrap._qlr
            method_1127: () => string;

            // 855 obf: bootstrap._qmf
            method_1139: () => string;
        },
        arg0
    );
};

// 855 obf: bootstrap.cbk._skz._bbz
ClientScriptOpCode._get_second_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_5214(
        field_6572.method_1362() as {
            // 855 obf: bootstrap._xs
            method_1145: () => number;

            // 855 obf: bootstrap._qls
            method_1128: () => string;

            // 855 obf: bootstrap._qlr
            method_1127: () => string;

            // 855 obf: bootstrap._qmf
            method_1139: () => string;
        },
        arg0
    );
};

// 855 obf: bootstrap.cbk._slb._bbz
ClientScriptOpCode._get_minimenu_length.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6572.method_1357();
    arg0.field_2758[arg0.field_2759++] = field_6572.method_1358();
};

// 855 obf: bootstrap.cbk._slp._bbz
ClientScriptOpCode._get_minimenu_target.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = InterfaceManager.method_1163() ? 1 : 0;
    arg0.field_2760[arg0.field_2761++] = (InterfaceManager.method_1290() === null ? '' : InterfaceManager.method_1290()!) as string;
    arg0.field_2760[arg0.field_2761++] = InterfaceManager.method_1289() === null ? '' : InterfaceManager.method_1289()!;
};

// 855 obf: bootstrap.cbk._sld._bbz
ClientScriptOpCode._npc_find_active_minimenu_entry.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._sx
        field_3005: unknown;
    }
): void => {
    const var1 = field_6572.method_1361();
    if (!field_6572.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_1145: () => number }).method_1145() === MiniMenuActionType.field_1109) {
        const var2 = (var1 as typeof var1 & { method_1132: () => unknown }).method_1132();
        const var3 = field_6571.field_2318.method_2010(var2);
        if (var3 !== undefined) {
            arg0.field_3005 = var3;
            arg0.field_2758[arg0.field_2759++] = 1;
        }
    }
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._slf._bbz
ClientScriptOpCode._player_find_active_minimenu_entry.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._sx
        field_3005: unknown;
    }
) => {
    const var1 = field_6572.method_1361();
    if (!field_6572.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_1145: () => number }).method_1145() === MiniMenuActionType.field_1111) {
        const var2 = (var1 as typeof var1 & { method_1132: () => unknown }).method_1132();
        const var3 = field_6571.field_1583.method_1150(var2);
        if (var3 !== undefined) {
            arg0.field_3005 = var3;
            arg0.field_2758[arg0.field_2759++] = 1;
            return;
        }
    }
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._ruf._bbz
ClientScriptOpCode._formatminimenu.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 12;
    field_6572.method_1371();
    field_6572.method_1366();
    const var1 = field_6572.method_1364();
    var1.method_1220(arg0.field_2758[arg0.field_2759]);
    var1.method_1221(arg0.field_2758[arg0.field_2759 + 1]);
    var1.method_1222(arg0.field_2758[arg0.field_2759 + 2]);
    var1.method_1223(arg0.field_2758[arg0.field_2759 + 3]);
    var1.method_1225(arg0.field_2758[arg0.field_2759 + 4]);
    var1.method_1224(arg0.field_2758[arg0.field_2759 + 5]);
    var1.method_1227(arg0.field_2758[arg0.field_2759 + 6]);
    var1.method_1226(arg0.field_2758[arg0.field_2759 + 7]);
    var1.method_1228(arg0.field_2758[arg0.field_2759 + 8]);
    var1.method_1229(arg0.field_2758[arg0.field_2759 + 9]);
    var1.method_1230(arg0.field_2758[arg0.field_2759 + 10]);
    var1.method_1202(arg0.field_2758[arg0.field_2759 + 11]);
    field_6571.js5ResourceProvider.method_154(Js5Archive.JS5_SPRITES, var1.topMiddleID);
    field_6571.js5ResourceProvider.method_154(Js5Archive.JS5_SPRITES, var1.topSideID);
    field_6571.js5ResourceProvider.method_154(Js5Archive.JS5_SPRITES, var1.horizontalEdgeID);
    field_6571.js5ResourceProvider.method_154(Js5Archive.JS5_SPRITES, var1.verticalEdgeID);
    field_6571.js5ResourceProvider.method_154(Js5Archive.JS5_SPRITES, var1.cornerID);
    field_6571.js5ResourceProvider.method_154(Js5Archive.JS5_SPRITES, var1.fontID);
    field_6571.js5ResourceProvider.method_154(Js5Archive.field_397, var1.fontID);
    field_6572.method_1365(true);
};

// 855 obf: bootstrap.cbk._rug._bbz
ClientScriptOpCode._defaultminimenu.execute = (arg0?: ClientScriptState): void => {
    field_6572.method_1366();
    field_6572.method_1365(false);
};

// 855 obf: bootstrap.cbk._szi._bbz
ClientScriptOpCode._minimenuopen.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = field_6571.field_1582.method_1384(var1, var2) ? 1 : 0;
};

// 855 obf: bootstrap.cbk._ruo._bbz
ClientScriptOpCode._setsubmenuminlength.execute = (arg0: ClientScriptState): void => {
    (globalThis as typeof globalThis & { minimenu: { method_1360: (arg0: number) => void } }).minimenu.method_1360(
        arg0.field_2758[--arg0.field_2759]
    );
};

// 855 obf: bootstrap.cbk._rpq._bbz
ClientScriptOpCode._opplayer.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = arg0.field_2760[--arg0.field_2761];
    MiniMenuActionsThreeDView.method_1169(var1, var2);
};

// 855 obf: bootstrap.cbk._rpy._bbz
ClientScriptOpCode._opplayert.execute = (arg0: ClientScriptState): void => {
    MiniMenuActionsThreeDView.method_1170(arg0.field_2760[--arg0.field_2761]);
};
