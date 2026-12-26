import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceManager } from '../../interface/InterfaceManager';
import { MiniMenuActionType } from '../../minimenu/MiniMenuActionType';
import { MiniMenuActionsThreeDView } from '../../minimenu/MiniMenuActionsThreeDView';

// 783 obf: bootstrap.blc.b
let field_6187: {
    // 783 obf: bootstrap._ckf
    field_2703: {
        method_3606: (arg0: number, arg1: number) => boolean;
        isOpen: () => boolean;
        method_3607: () => unknown;
        method_3608: () => unknown;
        method_1892: () => number;
        method_3609: () => number;
        method_3610: () => void;
        method_3611: () => void;
        method_3612: () => {
            method_3613: (arg0: unknown) => void;
            method_3614: (arg0: unknown) => void;
            method_3615: (arg0: unknown) => void;
            method_3616: (arg0: unknown) => void;
            method_3617: (arg0: unknown) => void;
            method_3618: (arg0: unknown) => void;
            method_3619: (arg0: unknown) => void;
            method_3620: (arg0: unknown) => void;
            method_3621: (arg0: unknown) => void;
            method_3622: (arg0: unknown) => void;
            method_3623: (arg0: unknown) => void;
            method_3624: (arg0: unknown) => void;
            topMiddleID: unknown;
            topSideID: unknown;
            horizontalEdgeID: unknown;
            verticalEdgeID: unknown;
            cornerID: unknown;
            fontID: unknown;
        };
        method_3625: (arg0: boolean) => void;
    };
    // 783 obf: bootstrap._od
    field_2701: { method_2343: (arg0: unknown) => unknown };
    // 783 obf: bootstrap._clx
    field_2702: { method_1748: (arg0: unknown) => unknown };
    // 783 obf: bootstrap._bi
    js5ResourceProvider: { method_308: (arg0: unknown, arg1: unknown) => void };
};
// 783 obf: bootstrap.blc.a
let field_6188: {
    // 783 obf: bootstrap.isOpen
    isOpen: () => boolean;

    // 783 obf: bootstrap._cdc
    method_3607: () => unknown;

    // 783 obf: bootstrap._cde
    method_3608: () => unknown;

    // 783 obf: bootstrap._pu
    method_1892: () => number;

    // 783 obf: bootstrap._ccy
    method_3609: () => number;

    // 783 obf: bootstrap._ceq
    method_3610: () => void;

    // 783 obf: bootstrap._cdl
    method_3611: () => void;

    // 783 obf: bootstrap._cdi
    method_3612: () => {
        method_3613: (arg0: unknown) => void;
        method_3614: (arg0: unknown) => void;
        method_3615: (arg0: unknown) => void;
        method_3616: (arg0: unknown) => void;
        method_3617: (arg0: unknown) => void;
        method_3618: (arg0: unknown) => void;
        method_3619: (arg0: unknown) => void;
        method_3620: (arg0: unknown) => void;
        method_3621: (arg0: unknown) => void;
        method_3622: (arg0: unknown) => void;
        method_3623: (arg0: unknown) => void;
        method_3624: (arg0: unknown) => void;
        topMiddleID: unknown;
        topSideID: unknown;
        horizontalEdgeID: unknown;
        verticalEdgeID: unknown;
        cornerID: unknown;
        fontID: unknown;
    };

    // 783 obf: bootstrap._cdk
    method_3625: (arg0: boolean) => void;
};

// 783 obf: bootstrap.blc.c
// 783 obf: bootstrap.blc
export class MiniMenuOps {
    private constructor() {}

    // 783 obf: bootstrap.blc._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ckf
        field_2703: {
            method_3606: (arg0: number, arg1: number) => boolean;
            isOpen: () => boolean;
            method_3607: () => unknown;
            method_3608: () => unknown;
            method_1892: () => number;
            method_3609: () => number;
            method_3610: () => void;
            method_3611: () => void;
            method_3612: () => {
                method_3613: (arg0: unknown) => void;
                method_3614: (arg0: unknown) => void;
                method_3615: (arg0: unknown) => void;
                method_3616: (arg0: unknown) => void;
                method_3617: (arg0: unknown) => void;
                method_3618: (arg0: unknown) => void;
                method_3619: (arg0: unknown) => void;
                method_3620: (arg0: unknown) => void;
                method_3621: (arg0: unknown) => void;
                method_3622: (arg0: unknown) => void;
                method_3623: (arg0: unknown) => void;
                method_3624: (arg0: unknown) => void;
                topMiddleID: unknown;
                topSideID: unknown;
                horizontalEdgeID: unknown;
                verticalEdgeID: unknown;
                cornerID: unknown;
                fontID: unknown;
            };
            method_3625: (arg0: boolean) => void;
        };
        // 783 obf: bootstrap._od
        field_2701: { method_2343: (arg0: unknown) => unknown };
        // 783 obf: bootstrap._clx
        field_2702: { method_1748: (arg0: unknown) => unknown };
        // 783 obf: bootstrap._bi
        js5ResourceProvider: { method_308: (arg0: unknown, arg1: unknown) => void };
    }): void {
        field_6187 = arg0;
        field_6188 = field_6187.field_2703;
    }
}

// 783 obf: bootstrap.blc.d
const method_4913 = (
    arg0: {
        // 783 obf: bootstrap._bfk
        method_199: () => number;

        // 783 obf: bootstrap._plp
        method_3626: () => string;

        // 783 obf: bootstrap._pln
        method_2751: () => string;

        // 783 obf: bootstrap._pmb
        method_3627: () => string;
    },
    arg1: ClientScriptState
): void => {
    let var1: number = field_6188.isOpen() ? MiniMenuActionType.field_2749 : MiniMenuActionType.field_1522;
    let var2 = '';
    let var3 = '';
    const var4 = '';
    if (!field_6188.isOpen() && arg0 !== undefined) {
        var1 = arg0.method_199();
        var2 = arg0.method_3626();
        var3 = arg0.method_2751();
        if (var3 === null) {
            var3 = arg0.method_3627();
        }
    }
    arg1.field_822[arg1.field_823++] = var1;
    arg1.field_824[arg1.field_825++] = var2;
    arg1.field_824[arg1.field_825++] = var3;
    arg1.field_824[arg1.field_825++] = var4;
};

// 783 obf: bootstrap.bfl._riz._bbq
ClientScriptOpCode._get_active_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_4913(
        field_6188.method_3607() as {
            // 783 obf: bootstrap._bfk
            method_199: () => number;

            // 783 obf: bootstrap._plp
            method_3626: () => string;

            // 783 obf: bootstrap._pln
            method_2751: () => string;

            // 783 obf: bootstrap._pmb
            method_3627: () => string;
        },
        arg0
    );
};

// 783 obf: bootstrap.bfl._rjb._bbq
ClientScriptOpCode._get_second_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_4913(
        field_6188.method_3608() as {
            // 783 obf: bootstrap._bfk
            method_199: () => number;

            // 783 obf: bootstrap._plp
            method_3626: () => string;

            // 783 obf: bootstrap._pln
            method_2751: () => string;

            // 783 obf: bootstrap._pmb
            method_3627: () => string;
        },
        arg0
    );
};

// 783 obf: bootstrap.bfl._rjd._bbq
ClientScriptOpCode._get_minimenu_length.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6188.method_1892();
    arg0.field_822[arg0.field_823++] = field_6188.method_3609();
};

// 783 obf: bootstrap.bfl._rjq._bbq
ClientScriptOpCode._get_minimenu_target.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = InterfaceManager.method_2601() ? 1 : 0;
    arg0.field_824[arg0.field_825++] = (InterfaceManager.method_3574() === null ? '' : InterfaceManager.method_3574()!) as string;
    arg0.field_824[arg0.field_825++] = InterfaceManager.method_3572() === null ? '' : InterfaceManager.method_3572()!;
};

// 783 obf: bootstrap.bfl._rje._bbq
ClientScriptOpCode.field_764.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: unknown;
    }
): void => {
    const var1 = field_6188.method_3607();
    if (!field_6188.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_199: () => number }).method_199() === MiniMenuActionType.field_1804) {
        const var2 = (var1 as typeof var1 & { method_2605: () => unknown }).method_2605();
        const var3 = field_6187.field_2701.method_2343(var2);
        if (var3 !== undefined) {
            arg0.field_1695 = var3;
            arg0.field_822[arg0.field_823++] = 1;
        }
    }
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._rjf._bbq
ClientScriptOpCode.field_765.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._sn
        field_1695: unknown;
    }
): void => {
    const var1 = field_6188.method_3607();
    if (!field_6188.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_199: () => number }).method_199() === MiniMenuActionType.field_1812) {
        const var2 = (var1 as typeof var1 & { method_2605: () => unknown }).method_2605();
        const var3 = field_6187.field_2702.method_1748(var2);
        if (var3 !== undefined) {
            arg0.field_1695 = var3;
            arg0.field_822[arg0.field_823++] = 1;
        }
    }
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._qsl._bbq
ClientScriptOpCode._formatminimenu.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 12;
    field_6188.method_3610();
    field_6188.method_3611();
    const var1 = field_6188.method_3612();
    var1.method_3613(arg0.field_822[arg0.field_823]);
    var1.method_3614(arg0.field_822[arg0.field_823 + 1]);
    var1.method_3615(arg0.field_822[arg0.field_823 + 2]);
    var1.method_3616(arg0.field_822[arg0.field_823 + 3]);
    var1.method_3617(arg0.field_822[arg0.field_823 + 4]);
    var1.method_3618(arg0.field_822[arg0.field_823 + 5]);
    var1.method_3619(arg0.field_822[arg0.field_823 + 6]);
    var1.method_3620(arg0.field_822[arg0.field_823 + 7]);
    var1.method_3621(arg0.field_822[arg0.field_823 + 8]);
    var1.method_3622(arg0.field_822[arg0.field_823 + 9]);
    var1.method_3623(arg0.field_822[arg0.field_823 + 10]);
    var1.method_3624(arg0.field_822[arg0.field_823 + 11]);
    field_6187.js5ResourceProvider.method_308(Js5Archive.JS5_SPRITES, var1.topMiddleID);
    field_6187.js5ResourceProvider.method_308(Js5Archive.JS5_SPRITES, var1.topSideID);
    field_6187.js5ResourceProvider.method_308(Js5Archive.JS5_SPRITES, var1.horizontalEdgeID);
    field_6187.js5ResourceProvider.method_308(Js5Archive.JS5_SPRITES, var1.verticalEdgeID);
    field_6187.js5ResourceProvider.method_308(Js5Archive.JS5_SPRITES, var1.cornerID);
    field_6187.js5ResourceProvider.method_308(Js5Archive.JS5_SPRITES, var1.fontID);
    field_6187.js5ResourceProvider.method_308(Js5Archive.field_1000, var1.fontID);
    field_6188.method_3625(true);
};

// 783 obf: bootstrap.bfl._qsm._bbq
ClientScriptOpCode._defaultminimenu.execute = (arg0?: ClientScriptState): void => {
    field_6188.method_3611();
    field_6188.method_3625(false);
};

// 783 obf: bootstrap.bfl._rwh._bbq
ClientScriptOpCode._minimenuopen.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    arg0.field_822[arg0.field_823++] = field_6187.field_2703.method_3606(var1, var2) ? 1 : 0;
};

// 783 obf: bootstrap.bfl._qsx._bbq
ClientScriptOpCode._setsubmenuminlength.execute = (arg0: ClientScriptState): void => {
    (globalThis as typeof globalThis & { minimenu: { method_3628: (arg0: number) => void } }).minimenu.method_3628(
        arg0.field_822[--arg0.field_823]
    );
};

// 783 obf: bootstrap.bfl._qnd._bbq
ClientScriptOpCode._opplayer.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = arg0.field_824[--arg0.field_825];
    MiniMenuActionsThreeDView.method_2607(var1, var2);
};

// 783 obf: bootstrap.bfl._qnp._bbq
ClientScriptOpCode._opplayert.execute = (arg0: ClientScriptState): void => {
    MiniMenuActionsThreeDView.method_2608(arg0.field_824[--arg0.field_825]);
};
