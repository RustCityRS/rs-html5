import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceManager } from '../../interface/InterfaceManager';
import { MiniMenuActionType } from '../../minimenu/MiniMenuActionType';
import { MiniMenuActionsThreeDView } from '../../minimenu/MiniMenuActionsThreeDView';

// 780 obf: bootstrap.tf.b
let field_6392: {
    // 780 obf: bootstrap._ckq
    field_3047: {
        method_3751: (arg0: number, arg1: number) => boolean;
        isOpen: () => boolean;
        method_3752: () => unknown;
        method_3753: () => unknown;
        method_1806: () => number;
        method_3754: () => number;
        method_3080: () => void;
        method_3755: () => void;
        method_3756: () => {
            method_3757: (arg0: unknown) => void;
            method_3758: (arg0: unknown) => void;
            method_3759: (arg0: unknown) => void;
            method_3760: (arg0: unknown) => void;
            method_3761: (arg0: unknown) => void;
            method_3762: (arg0: unknown) => void;
            method_3763: (arg0: unknown) => void;
            method_3764: (arg0: unknown) => void;
            method_3765: (arg0: unknown) => void;
            method_3766: (arg0: unknown) => void;
            method_3767: (arg0: unknown) => void;
            method_3768: (arg0: unknown) => void;
            topMiddleID: unknown;
            topSideID: unknown;
            horizontalEdgeID: unknown;
            verticalEdgeID: unknown;
            cornerID: unknown;
            fontID: unknown;
        };
        method_3769: (arg0: boolean) => void;
    };
    // 780 obf: bootstrap._nv
    field_1461: { method_1482: (arg0: unknown) => unknown };
    // 780 obf: bootstrap._cmm
    field_1460: { method_1481: (arg0: unknown) => unknown };
    // 780 obf: bootstrap._bo
    js5ResourceProvider: { method_541: (arg0: unknown, arg1: unknown) => void };
};
// 780 obf: bootstrap.tf.a
let field_6393: {
    // 780 obf: bootstrap.isOpen
    isOpen: () => boolean;

    // 780 obf: bootstrap._cdt
    method_3752: () => unknown;

    // 780 obf: bootstrap._cdu
    method_3753: () => unknown;

    // 780 obf: bootstrap._pv
    method_1806: () => number;

    // 780 obf: bootstrap._cdo
    method_3754: () => number;

    // 780 obf: bootstrap._cey
    method_3080: () => void;

    // 780 obf: bootstrap._cdz
    method_3755: () => void;

    // 780 obf: bootstrap._cdx
    method_3756: () => {
        method_3757: (arg0: unknown) => void;
        method_3758: (arg0: unknown) => void;
        method_3759: (arg0: unknown) => void;
        method_3760: (arg0: unknown) => void;
        method_3761: (arg0: unknown) => void;
        method_3762: (arg0: unknown) => void;
        method_3763: (arg0: unknown) => void;
        method_3764: (arg0: unknown) => void;
        method_3765: (arg0: unknown) => void;
        method_3766: (arg0: unknown) => void;
        method_3767: (arg0: unknown) => void;
        method_3768: (arg0: unknown) => void;
        topMiddleID: unknown;
        topSideID: unknown;
        horizontalEdgeID: unknown;
        verticalEdgeID: unknown;
        cornerID: unknown;
        fontID: unknown;
    };

    // 780 obf: bootstrap._cdy
    method_3769: (arg0: boolean) => void;
};

// 780 obf: bootstrap.tf.c
// 780 obf: bootstrap.tf
export class MiniMenuOps {
    private constructor() {}

    // 780 obf: bootstrap.tf._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._ckq
        field_3047: {
            method_3751: (arg0: number, arg1: number) => boolean;
            isOpen: () => boolean;
            method_3752: () => unknown;
            method_3753: () => unknown;
            method_1806: () => number;
            method_3754: () => number;
            method_3080: () => void;
            method_3755: () => void;
            method_3756: () => {
                method_3757: (arg0: unknown) => void;
                method_3758: (arg0: unknown) => void;
                method_3759: (arg0: unknown) => void;
                method_3760: (arg0: unknown) => void;
                method_3761: (arg0: unknown) => void;
                method_3762: (arg0: unknown) => void;
                method_3763: (arg0: unknown) => void;
                method_3764: (arg0: unknown) => void;
                method_3765: (arg0: unknown) => void;
                method_3766: (arg0: unknown) => void;
                method_3767: (arg0: unknown) => void;
                method_3768: (arg0: unknown) => void;
                topMiddleID: unknown;
                topSideID: unknown;
                horizontalEdgeID: unknown;
                verticalEdgeID: unknown;
                cornerID: unknown;
                fontID: unknown;
            };
            method_3769: (arg0: boolean) => void;
        };
        // 780 obf: bootstrap._nv
        field_1461: { method_1482: (arg0: unknown) => unknown };
        // 780 obf: bootstrap._cmm
        field_1460: { method_1481: (arg0: unknown) => unknown };
        // 780 obf: bootstrap._bo
        js5ResourceProvider: { method_541: (arg0: unknown, arg1: unknown) => void };
    }): void {
        field_6392 = arg0;
        field_6393 = field_6392.field_3047;
    }
}

// 780 obf: bootstrap.tf.e
const method_4968 = (
    arg0: {
        // 780 obf: bootstrap._bfv
        method_1099: () => number;

        // 780 obf: bootstrap._plp
        method_3590: () => string;

        // 780 obf: bootstrap._pln
        method_3142: () => string;

        // 780 obf: bootstrap._pmf
        method_3597: () => string;
    },
    arg1: ClientScriptState
): void => {
    let var1: number = field_6393.isOpen() ? MiniMenuActionType.field_2212 : MiniMenuActionType.field_543;
    let var2 = '';
    let var3 = '';
    const var4 = '';
    if (!field_6393.isOpen() && arg0 !== undefined) {
        var1 = arg0.method_1099();
        var2 = arg0.method_3590();
        var3 = arg0.method_3142();
        if (var3 === null) {
            var3 = arg0.method_3597();
        }
    }
    arg1.field_1998[arg1.field_1999++] = var1;
    arg1.field_2000[arg1.field_2001++] = var2;
    arg1.field_2000[arg1.field_2001++] = var3;
    arg1.field_2000[arg1.field_2001++] = var4;
};

// 780 obf: bootstrap.bfm._rid._bce
ClientScriptOpCode._get_active_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_4968(
        field_6393.method_3752() as {
            // 780 obf: bootstrap._bfv
            method_1099: () => number;

            // 780 obf: bootstrap._plp
            method_3590: () => string;

            // 780 obf: bootstrap._pln
            method_3142: () => string;

            // 780 obf: bootstrap._pmf
            method_3597: () => string;
        },
        arg0
    );
};

// 780 obf: bootstrap.bfm._rie._bce
ClientScriptOpCode._get_second_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_4968(
        field_6393.method_3753() as {
            // 780 obf: bootstrap._bfv
            method_1099: () => number;

            // 780 obf: bootstrap._plp
            method_3590: () => string;

            // 780 obf: bootstrap._pln
            method_3142: () => string;

            // 780 obf: bootstrap._pmf
            method_3597: () => string;
        },
        arg0
    );
};

// 780 obf: bootstrap.bfm._rig._bce
ClientScriptOpCode._get_minimenu_length.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_6393.method_1806();
    arg0.field_1998[arg0.field_1999++] = field_6393.method_3754();
};

// 780 obf: bootstrap.bfm._rit._bce
ClientScriptOpCode._get_minimenu_target.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = InterfaceManager.method_2695() ? 1 : 0;
    arg0.field_2000[arg0.field_2001++] = (InterfaceManager.method_2720() === null ? '' : InterfaceManager.method_2720()!) as string;
    arg0.field_2000[arg0.field_2001++] = InterfaceManager.method_2718() === null ? '' : InterfaceManager.method_2718()!;
};

// 780 obf: bootstrap.bfm._rii._bce
ClientScriptOpCode.field_1942.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: unknown;
    }
): void => {
    const var1 = field_6393.method_3752();
    if (!field_6393.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_1099: () => number }).method_1099() === MiniMenuActionType.field_1439) {
        const var2 = (var1 as typeof var1 & { method_2799: () => unknown }).method_2799();
        const var3 = field_6392.field_1461.method_1482(var2);
        if (var3 !== undefined) {
            arg0.field_3540 = var3;
            arg0.field_1998[arg0.field_1999++] = 1;
        }
    }
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._rik._bce
ClientScriptOpCode.field_1943.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._sk
        field_3540: unknown;
    }
): void => {
    const var1 = field_6393.method_3752();
    if (!field_6393.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_1099: () => number }).method_1099() === MiniMenuActionType.field_1440) {
        const var2 = (var1 as typeof var1 & { method_2799: () => unknown }).method_2799();
        const var3 = field_6392.field_1460.method_1481(var2);
        if (var3 !== undefined) {
            arg0.field_3540 = var3;
            arg0.field_1998[arg0.field_1999++] = 1;
        }
    }
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._qsc._bce
ClientScriptOpCode._formatminimenu.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 12;
    field_6393.method_3080();
    field_6393.method_3755();
    const var1 = field_6393.method_3756();
    var1.method_3757(arg0.field_1998[arg0.field_1999]);
    var1.method_3758(arg0.field_1998[arg0.field_1999 + 1]);
    var1.method_3759(arg0.field_1998[arg0.field_1999 + 2]);
    var1.method_3760(arg0.field_1998[arg0.field_1999 + 3]);
    var1.method_3761(arg0.field_1998[arg0.field_1999 + 4]);
    var1.method_3762(arg0.field_1998[arg0.field_1999 + 5]);
    var1.method_3763(arg0.field_1998[arg0.field_1999 + 6]);
    var1.method_3764(arg0.field_1998[arg0.field_1999 + 7]);
    var1.method_3765(arg0.field_1998[arg0.field_1999 + 8]);
    var1.method_3766(arg0.field_1998[arg0.field_1999 + 9]);
    var1.method_3767(arg0.field_1998[arg0.field_1999 + 10]);
    var1.method_3768(arg0.field_1998[arg0.field_1999 + 11]);
    field_6392.js5ResourceProvider.method_541(Js5Archive.JS5_SPRITES, var1.topMiddleID);
    field_6392.js5ResourceProvider.method_541(Js5Archive.JS5_SPRITES, var1.topSideID);
    field_6392.js5ResourceProvider.method_541(Js5Archive.JS5_SPRITES, var1.horizontalEdgeID);
    field_6392.js5ResourceProvider.method_541(Js5Archive.JS5_SPRITES, var1.verticalEdgeID);
    field_6392.js5ResourceProvider.method_541(Js5Archive.JS5_SPRITES, var1.cornerID);
    field_6392.js5ResourceProvider.method_541(Js5Archive.JS5_SPRITES, var1.fontID);
    field_6392.js5ResourceProvider.method_541(Js5Archive.field_880, var1.fontID);
    field_6393.method_3769(true);
};

// 780 obf: bootstrap.bfm._qsd._bce
ClientScriptOpCode._defaultminimenu.execute = (arg0?: ClientScriptState): void => {
    field_6393.method_3755();
    field_6393.method_3769(false);
};

// 780 obf: bootstrap.bfm._rvo._bce
ClientScriptOpCode._minimenuopen.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    arg0.field_1998[arg0.field_1999++] = field_6392.field_3047.method_3751(var1, var2) ? 1 : 0;
};

// 780 obf: bootstrap.bfm._qsk._bce
ClientScriptOpCode._setsubmenuminlength.execute = (arg0: ClientScriptState): void => {
    (globalThis as typeof globalThis & { minimenu: { method_3770: (arg0: number) => void } }).minimenu.method_3770(
        arg0.field_1998[--arg0.field_1999]
    );
};

// 780 obf: bootstrap.bfm._qnp._bce
ClientScriptOpCode._opplayer.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = arg0.field_2000[--arg0.field_2001];
    MiniMenuActionsThreeDView.method_2801(var1, var2);
};

// 780 obf: bootstrap.bfm._qnx._bce
ClientScriptOpCode._opplayert.execute = (arg0: ClientScriptState): void => {
    MiniMenuActionsThreeDView.method_2802(arg0.field_2000[--arg0.field_2001]);
};
