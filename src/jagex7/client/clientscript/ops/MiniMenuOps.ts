import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceManager } from '../../interface/InterfaceManager';
import { MiniMenuActionType } from '../../minimenu/MiniMenuActionType';
import { MiniMenuActionsThreeDView } from '../../minimenu/MiniMenuActionsThreeDView';

// 822 obf: bootstrap.bsb.a
let field_6391: {
    // 822 obf: bootstrap._cng
    field_3362: {
        method_3629: (arg0: number, arg1: number) => boolean;
        isOpen: () => boolean;
        method_3630: () => unknown;
        method_3631: () => unknown;
        method_2454: () => number;
        method_3632: () => number;
        method_3478: () => void;
        method_3633: () => void;
        method_3634: () => {
            method_3635: (arg0: unknown) => void;
            method_3636: (arg0: unknown) => void;
            method_3637: (arg0: unknown) => void;
            method_3638: (arg0: unknown) => void;
            method_3639: (arg0: unknown) => void;
            method_3640: (arg0: unknown) => void;
            method_3641: (arg0: unknown) => void;
            method_3642: (arg0: unknown) => void;
            method_3643: (arg0: unknown) => void;
            method_3644: (arg0: unknown) => void;
            method_3645: (arg0: unknown) => void;
            method_3535: (arg0: unknown) => void;
            topMiddleID: unknown;
            topSideID: unknown;
            horizontalEdgeID: unknown;
            verticalEdgeID: unknown;
            cornerID: unknown;
            fontID: unknown;
        };
        method_3646: (arg0: boolean) => void;
    };
    // 822 obf: bootstrap._oe
    field_1591: { method_1617: (arg0: unknown) => unknown };
    // 822 obf: bootstrap._cnc
    field_1592: { method_1608: (arg0: unknown) => unknown };
    // 822 obf: bootstrap._bj
    js5ResourceProvider: { method_145: (arg0: unknown, arg1: unknown) => void };
};
// 822 obf: bootstrap.bsb.c
let field_6392: {
    // 822 obf: bootstrap.isOpen
    isOpen: () => boolean;

    // 822 obf: bootstrap._cdk
    method_3630: () => unknown;

    // 822 obf: bootstrap._cdl
    method_3631: () => unknown;

    // 822 obf: bootstrap._pv
    method_2454: () => number;

    // 822 obf: bootstrap._cdh
    method_3632: () => number;

    // 822 obf: bootstrap._cew
    method_3478: () => void;

    // 822 obf: bootstrap._cds
    method_3633: () => void;

    // 822 obf: bootstrap._cdp
    method_3634: () => {
        method_3635: (arg0: unknown) => void;
        method_3636: (arg0: unknown) => void;
        method_3637: (arg0: unknown) => void;
        method_3638: (arg0: unknown) => void;
        method_3639: (arg0: unknown) => void;
        method_3640: (arg0: unknown) => void;
        method_3641: (arg0: unknown) => void;
        method_3642: (arg0: unknown) => void;
        method_3643: (arg0: unknown) => void;
        method_3644: (arg0: unknown) => void;
        method_3645: (arg0: unknown) => void;
        method_3535: (arg0: unknown) => void;
        topMiddleID: unknown;
        topSideID: unknown;
        horizontalEdgeID: unknown;
        verticalEdgeID: unknown;
        cornerID: unknown;
        fontID: unknown;
    };

    // 822 obf: bootstrap._cdr
    method_3646: (arg0: boolean) => void;
};

// 822 obf: bootstrap.bsb.b
// 822 obf: bootstrap.bsb
export class MiniMenuOps {
    private constructor() {}

    // 822 obf: bootstrap.bsb._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cng
        field_3362: {
            method_3629: (arg0: number, arg1: number) => boolean;
            isOpen: () => boolean;
            method_3630: () => unknown;
            method_3631: () => unknown;
            method_2454: () => number;
            method_3632: () => number;
            method_3478: () => void;
            method_3633: () => void;
            method_3634: () => {
                method_3635: (arg0: unknown) => void;
                method_3636: (arg0: unknown) => void;
                method_3637: (arg0: unknown) => void;
                method_3638: (arg0: unknown) => void;
                method_3639: (arg0: unknown) => void;
                method_3640: (arg0: unknown) => void;
                method_3641: (arg0: unknown) => void;
                method_3642: (arg0: unknown) => void;
                method_3643: (arg0: unknown) => void;
                method_3644: (arg0: unknown) => void;
                method_3645: (arg0: unknown) => void;
                method_3535: (arg0: unknown) => void;
                topMiddleID: unknown;
                topSideID: unknown;
                horizontalEdgeID: unknown;
                verticalEdgeID: unknown;
                cornerID: unknown;
                fontID: unknown;
            };
            method_3646: (arg0: boolean) => void;
        };
        // 822 obf: bootstrap._oe
        field_1591: { method_1617: (arg0: unknown) => unknown };
        // 822 obf: bootstrap._cnc
        field_1592: { method_1608: (arg0: unknown) => unknown };
        // 822 obf: bootstrap._bj
        js5ResourceProvider: { method_145: (arg0: unknown, arg1: unknown) => void };
    }): void {
        field_6391 = arg0;
        field_6392 = field_6391.field_3362;
    }
}

// 822 obf: bootstrap.bsb.d
const method_4951 = (
    arg0: {
        // 822 obf: bootstrap._xr
        method_24: () => number;

        // 822 obf: bootstrap._qco
        method_3647: () => string;

        // 822 obf: bootstrap._qcn
        method_3648: () => string;

        // 822 obf: bootstrap._qdd
        method_3649: () => string;
    },
    arg1: ClientScriptState
): void => {
    let var1: number = field_6392.isOpen() ? MiniMenuActionType.field_3265 : MiniMenuActionType.field_1573;
    let var2 = '';
    let var3 = '';
    const var4 = '';
    if (!field_6392.isOpen() && arg0 !== undefined) {
        var1 = arg0.method_24();
        var2 = arg0.method_3647();
        var3 = arg0.method_3648();
        if (var3 === null) {
            var3 = arg0.method_3649();
        }
    }
    arg1.field_2679[arg1.field_2680++] = var1;
    arg1.field_2681[arg1.field_2682++] = var2;
    arg1.field_2681[arg1.field_2682++] = var3;
    arg1.field_2681[arg1.field_2682++] = var4;
};

// 822 obf: bootstrap.wt._sbf._bcg
ClientScriptOpCode._get_active_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_4951(
        field_6392.method_3630() as {
            // 822 obf: bootstrap._xr
            method_24: () => number;

            // 822 obf: bootstrap._qco
            method_3647: () => string;

            // 822 obf: bootstrap._qcn
            method_3648: () => string;

            // 822 obf: bootstrap._qdd
            method_3649: () => string;
        },
        arg0
    );
};

// 822 obf: bootstrap.wt._sbh._bcg
ClientScriptOpCode._get_second_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_4951(
        field_6392.method_3631() as {
            // 822 obf: bootstrap._xr
            method_24: () => number;

            // 822 obf: bootstrap._qco
            method_3647: () => string;

            // 822 obf: bootstrap._qcn
            method_3648: () => string;

            // 822 obf: bootstrap._qdd
            method_3649: () => string;
        },
        arg0
    );
};

// 822 obf: bootstrap.wt._sbj._bcg
ClientScriptOpCode._get_minimenu_length.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6392.method_2454();
    arg0.field_2679[arg0.field_2680++] = field_6392.method_3632();
};

// 822 obf: bootstrap.wt._sbu._bcg
ClientScriptOpCode._get_minimenu_target.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = InterfaceManager.method_2996() ? 1 : 0;
    arg0.field_2681[arg0.field_2682++] = (InterfaceManager.method_3328() === null ? '' : InterfaceManager.method_3328()!) as string;
    arg0.field_2681[arg0.field_2682++] = InterfaceManager.method_3326() === null ? '' : InterfaceManager.method_3326()!;
};

// 822 obf: bootstrap.wt._sbl._bcg
ClientScriptOpCode._npc_find_active_minimenu_entry.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: unknown;
    }
): void => {
    const var1 = field_6392.method_3630();
    if (!field_6392.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_24: () => number }).method_24() === MiniMenuActionType.field_1540) {
        const var2 = (var1 as typeof var1 & { method_3001: () => unknown }).method_3001();
        const var3 = field_6391.field_1591.method_1617(var2);
        if (var3 !== undefined) {
            arg0.field_3723 = var3;
            arg0.field_2679[arg0.field_2680++] = 1;
        }
    }
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sbn._bcg
ClientScriptOpCode._player_find_active_minimenu_entry.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._sm
        field_3723: unknown;
    }
) => {
    const var1 = field_6392.method_3630();
    if (!field_6392.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_24: () => number }).method_24() === MiniMenuActionType.field_1548) {
        const var2 = (var1 as typeof var1 & { method_3001: () => unknown }).method_3001();
        const var3 = field_6391.field_1592.method_1608(var2);
        if (var3 !== undefined) {
            arg0.field_3723 = var3;
            arg0.field_2679[arg0.field_2680++] = 1;
            return;
        }
    }
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._rkn._bcg
ClientScriptOpCode._formatminimenu.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 12;
    field_6392.method_3478();
    field_6392.method_3633();
    const var1 = field_6392.method_3634();
    var1.method_3635(arg0.field_2679[arg0.field_2680]);
    var1.method_3636(arg0.field_2679[arg0.field_2680 + 1]);
    var1.method_3637(arg0.field_2679[arg0.field_2680 + 2]);
    var1.method_3638(arg0.field_2679[arg0.field_2680 + 3]);
    var1.method_3639(arg0.field_2679[arg0.field_2680 + 4]);
    var1.method_3640(arg0.field_2679[arg0.field_2680 + 5]);
    var1.method_3641(arg0.field_2679[arg0.field_2680 + 6]);
    var1.method_3642(arg0.field_2679[arg0.field_2680 + 7]);
    var1.method_3643(arg0.field_2679[arg0.field_2680 + 8]);
    var1.method_3644(arg0.field_2679[arg0.field_2680 + 9]);
    var1.method_3645(arg0.field_2679[arg0.field_2680 + 10]);
    var1.method_3535(arg0.field_2679[arg0.field_2680 + 11]);
    field_6391.js5ResourceProvider.method_145(Js5Archive.JS5_SPRITES, var1.topMiddleID);
    field_6391.js5ResourceProvider.method_145(Js5Archive.JS5_SPRITES, var1.topSideID);
    field_6391.js5ResourceProvider.method_145(Js5Archive.JS5_SPRITES, var1.horizontalEdgeID);
    field_6391.js5ResourceProvider.method_145(Js5Archive.JS5_SPRITES, var1.verticalEdgeID);
    field_6391.js5ResourceProvider.method_145(Js5Archive.JS5_SPRITES, var1.cornerID);
    field_6391.js5ResourceProvider.method_145(Js5Archive.JS5_SPRITES, var1.fontID);
    field_6391.js5ResourceProvider.method_145(Js5Archive.field_572, var1.fontID);
    field_6392.method_3646(true);
};

// 822 obf: bootstrap.wt._rkp._bcg
ClientScriptOpCode._defaultminimenu.execute = (arg0?: ClientScriptState): void => {
    field_6392.method_3633();
    field_6392.method_3646(false);
};

// 822 obf: bootstrap.wt._spc._bcg
ClientScriptOpCode._minimenuopen.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = field_6391.field_3362.method_3629(var1, var2) ? 1 : 0;
};

// 822 obf: bootstrap.wt._rlb._bcg
ClientScriptOpCode._setsubmenuminlength.execute = (arg0: ClientScriptState): void => {
    (globalThis as typeof globalThis & { minimenu: { method_3650: (arg0: number) => void } }).minimenu.method_3650(
        arg0.field_2679[--arg0.field_2680]
    );
};

// 822 obf: bootstrap.wt._rfx._bcg
ClientScriptOpCode._opplayer.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = arg0.field_2681[--arg0.field_2682];
    MiniMenuActionsThreeDView.method_3003(var1, var2);
};

// 822 obf: bootstrap.wt._rgh._bcg
ClientScriptOpCode._opplayert.execute = (arg0: ClientScriptState): void => {
    MiniMenuActionsThreeDView.method_3004(arg0.field_2681[--arg0.field_2682]);
};
