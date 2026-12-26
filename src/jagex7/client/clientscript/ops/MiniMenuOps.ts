import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { InterfaceManager } from '../../interface/InterfaceManager';
import { MiniMenuActionType } from '../../minimenu/MiniMenuActionType';
import { MiniMenuActionsThreeDView } from '../../minimenu/MiniMenuActionsThreeDView';

// 858 obf: bootstrap.caf.a
let field_4542: {
    // 858 obf: bootstrap._cof
    miniMenu: {
        method_2544: (arg0: number, arg1: number) => boolean;
        isOpen: () => boolean;
        method_2545: () => unknown;
        method_2546: () => unknown;
        method_642: () => number;
        method_2547: () => number;
        method_2548: () => void;
        method_2549: () => void;
        method_2550: () => {
            method_2551: (arg0: number) => void;
            method_2552: (arg0: number) => void;
            method_2553: (arg0: number) => void;
            method_2554: (arg0: number) => void;
            method_2555: (arg0: number) => void;
            method_2556: (arg0: number) => void;
            method_2557: (arg0: number) => void;
            method_2558: (arg0: number) => void;
            method_2559: (arg0: number) => void;
            method_2560: (arg0: number) => void;
            method_2561: (arg0: number) => void;
            method_2562: (arg0: number) => void;
            topMiddleID: unknown;
            topSideID: unknown;
            horizontalEdgeID: unknown;
            verticalEdgeID: unknown;
            cornerID: unknown;
            fontID: unknown;
        };
        method_2563: (arg0: boolean) => void;
        method_2564: (arg0: number) => void;
    };
    // 858 obf: bootstrap._od
    npcList: { getNPC: (arg0: unknown) => unknown };
    // 858 obf: bootstrap._cod
    playerList: { getPlayer: (arg0: unknown) => unknown };
    // 858 obf: bootstrap._bi
    js5ResourceProvider: { groupReady: (arg0: unknown, arg1: unknown) => void };
};
// 858 obf: bootstrap.caf.e
let field_4543: {
    // 858 obf: bootstrap.isOpen
    isOpen: () => boolean;

    // 858 obf: bootstrap._cet
    method_2545: () => unknown;

    // 858 obf: bootstrap._ceu
    method_2546: () => unknown;

    // 858 obf: bootstrap._qb
    method_642: () => number;

    // 858 obf: bootstrap._cep
    method_2547: () => number;

    // 858 obf: bootstrap._cgc
    method_2548: () => void;

    // 858 obf: bootstrap._cfb
    method_2549: () => void;

    // 858 obf: bootstrap._cex
    method_2550: () => {
        method_2551: (arg0: number) => void;
        method_2552: (arg0: number) => void;
        method_2553: (arg0: number) => void;
        method_2554: (arg0: number) => void;
        method_2555: (arg0: number) => void;
        method_2556: (arg0: number) => void;
        method_2557: (arg0: number) => void;
        method_2558: (arg0: number) => void;
        method_2559: (arg0: number) => void;
        method_2560: (arg0: number) => void;
        method_2561: (arg0: number) => void;
        method_2562: (arg0: number) => void;
        topMiddleID: unknown;
        topSideID: unknown;
        horizontalEdgeID: unknown;
        verticalEdgeID: unknown;
        cornerID: unknown;
        fontID: unknown;
    };

    // 858 obf: bootstrap._cez
    method_2563: (arg0: boolean) => void;

    // 858 obf: bootstrap._ces
    method_2564: (arg0: number) => void;
};

// 858 obf: bootstrap.caf.b
// 858 obf: bootstrap.caf
export class MiniMenuOps {
    private constructor() {}

    // 858 obf: bootstrap.caf._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cof
        miniMenu: {
            method_2544: (arg0: number, arg1: number) => boolean;
            isOpen: () => boolean;
            method_2545: () => unknown;
            method_2546: () => unknown;
            method_642: () => number;
            method_2547: () => number;
            method_2548: () => void;
            method_2549: () => void;
            method_2550: () => {
                method_2551: (arg0: number) => void;
                method_2552: (arg0: number) => void;
                method_2553: (arg0: number) => void;
                method_2554: (arg0: number) => void;
                method_2555: (arg0: number) => void;
                method_2556: (arg0: number) => void;
                method_2557: (arg0: number) => void;
                method_2558: (arg0: number) => void;
                method_2559: (arg0: number) => void;
                method_2560: (arg0: number) => void;
                method_2561: (arg0: number) => void;
                method_2562: (arg0: number) => void;
                topMiddleID: unknown;
                topSideID: unknown;
                horizontalEdgeID: unknown;
                verticalEdgeID: unknown;
                cornerID: unknown;
                fontID: unknown;
            };
            method_2563: (arg0: boolean) => void;
            method_2564: (arg0: number) => void;
        };
        // 858 obf: bootstrap._od
        npcList: { getNPC: (arg0: unknown) => unknown };
        // 858 obf: bootstrap._cod
        playerList: { getPlayer: (arg0: unknown) => unknown };
        // 858 obf: bootstrap._bi
        js5ResourceProvider: { groupReady: (arg0: unknown, arg1: unknown) => void };
    }): void {
        field_4542 = arg0;
        field_4543 = field_4542.miniMenu;
    }
}

// 858 obf: bootstrap.caf.c
const method_3899 = (
    arg0: {
        // 858 obf: bootstrap._xu
        method_33: () => number;

        // 858 obf: bootstrap._qkr
        method_2565: () => string;

        // 858 obf: bootstrap._qkq
        method_2566: () => string;

        // 858 obf: bootstrap._qlf
        method_2567: () => string;
    },
    arg1: ClientScriptState
): void => {
    let var1: number = field_4543.isOpen() ? MiniMenuActionType.MINIMENU : MiniMenuActionType.NONE;
    let var2 = '';
    let var3 = '';
    const var4 = '';
    if (!field_4543.isOpen() && arg0 !== undefined) {
        var1 = arg0.method_33();
        var2 = arg0.method_2565();
        var3 = arg0.method_2566();
        if (var3 === null) {
            var3 = arg0.method_2567();
        }
    }
    arg1.intStack[arg1.intStackPointer++] = var1;
    arg1.objectStack[arg1.objectStackPointer++] = var2;
    arg1.objectStack[arg1.objectStackPointer++] = var3;
    arg1.objectStack[arg1.objectStackPointer++] = var4;
};

// 858 obf: bootstrap.bli._sju._bcc
ClientScriptOpCode._get_active_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_3899(
        field_4543.method_2545() as {
            // 858 obf: bootstrap._xu
            method_33: () => number;

            // 858 obf: bootstrap._qkr
            method_2565: () => string;

            // 858 obf: bootstrap._qkq
            method_2566: () => string;

            // 858 obf: bootstrap._qlf
            method_2567: () => string;
        },
        arg0
    );
};

// 858 obf: bootstrap.bli._sjw._bcc
ClientScriptOpCode._get_second_minimenu_entry.execute = (arg0: ClientScriptState): void => {
    method_3899(
        field_4543.method_2546() as {
            // 858 obf: bootstrap._xu
            method_33: () => number;

            // 858 obf: bootstrap._qkr
            method_2565: () => string;

            // 858 obf: bootstrap._qkq
            method_2566: () => string;

            // 858 obf: bootstrap._qlf
            method_2567: () => string;
        },
        arg0
    );
};

// 858 obf: bootstrap.bli._sjy._bcc
ClientScriptOpCode._get_minimenu_length.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4543.method_642();
    arg0.intStack[arg0.intStackPointer++] = field_4543.method_2547();
};

// 858 obf: bootstrap.bli._skk._bcc
ClientScriptOpCode._get_minimenu_target.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = InterfaceManager.method_2213() ? 1 : 0;
    arg0.objectStack[arg0.objectStackPointer++] = (
        InterfaceManager.method_2456() === null ? '' : InterfaceManager.method_2456()!
    ) as string;
    arg0.objectStack[arg0.objectStackPointer++] = InterfaceManager.method_2454() === null ? '' : InterfaceManager.method_2454()!;
};

// 858 obf: bootstrap.bli._sjz._bcc
ClientScriptOpCode._npc_find_active_minimenu_entry.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: unknown;
    }
): void => {
    const var1 = field_4543.method_2545();
    if (!field_4543.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_33: () => number }).method_33() === MiniMenuActionType.NPC) {
        const var2 = (var1 as typeof var1 & { method_2540: () => unknown }).method_2540();
        const var3 = field_4542.npcList.getNPC(var2);
        if (var3 !== undefined) {
            arg0.field_1931 = var3;
            arg0.intStack[arg0.intStackPointer++] = 1;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._ska._bcc
ClientScriptOpCode._player_find_active_minimenu_entry.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._sz
        field_1931: unknown;
    }
) => {
    const var1 = field_4543.method_2545();
    if (!field_4543.isOpen() && var1 !== undefined && (var1 as typeof var1 & { method_33: () => number }).method_33() === MiniMenuActionType.PLAYER) {
        const var2 = (var1 as typeof var1 & { method_2540: () => unknown }).method_2540();
        const var3 = field_4542.playerList.getPlayer(var2);
        if (var3 !== undefined) {
            arg0.field_1931 = var3;
            arg0.intStack[arg0.intStackPointer++] = 1;
            return;
        }
    }
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._rte._bcc
ClientScriptOpCode._formatminimenu.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 12;
    field_4543.method_2548();
    field_4543.method_2549();
    const var1 = field_4543.method_2550();
    var1.method_2551(arg0.intStack[arg0.intStackPointer]);
    var1.method_2552(arg0.intStack[arg0.intStackPointer + 1]);
    var1.method_2553(arg0.intStack[arg0.intStackPointer + 2]);
    var1.method_2554(arg0.intStack[arg0.intStackPointer + 3]);
    var1.method_2555(arg0.intStack[arg0.intStackPointer + 4]);
    var1.method_2556(arg0.intStack[arg0.intStackPointer + 5]);
    var1.method_2557(arg0.intStack[arg0.intStackPointer + 6]);
    var1.method_2558(arg0.intStack[arg0.intStackPointer + 7]);
    var1.method_2559(arg0.intStack[arg0.intStackPointer + 8]);
    var1.method_2560(arg0.intStack[arg0.intStackPointer + 9]);
    var1.method_2561(arg0.intStack[arg0.intStackPointer + 10]);
    var1.method_2562(arg0.intStack[arg0.intStackPointer + 11]);
    field_4542.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, var1.topMiddleID);
    field_4542.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, var1.topSideID);
    field_4542.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, var1.horizontalEdgeID);
    field_4542.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, var1.verticalEdgeID);
    field_4542.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, var1.cornerID);
    field_4542.js5ResourceProvider.groupReady(Js5Archive.JS5_SPRITES, var1.fontID);
    field_4542.js5ResourceProvider.groupReady(Js5Archive.JS5_FONTMETRICS, var1.fontID);
    field_4543.method_2563(true);
};

// 858 obf: bootstrap.bli._rtf._bcc
ClientScriptOpCode._defaultminimenu.execute = (arg0?: ClientScriptState): void => {
    field_4543.method_2549();
    field_4543.method_2563(false);
};

// 858 obf: bootstrap.bli._sym._bcc
ClientScriptOpCode._minimenuopen.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = field_4542.miniMenu.method_2544(var1, var2) ? 1 : 0;
};

// 858 obf: bootstrap.bli._rtq._bcc
ClientScriptOpCode._setsubmenuminlength.execute = (arg0: ClientScriptState): void => {
    field_4543.method_2564(arg0.intStack[--arg0.intStackPointer]);
};

// 858 obf: bootstrap.bli._roj._bcc
ClientScriptOpCode._opplayer.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = arg0.objectStack[--arg0.objectStackPointer];
    MiniMenuActionsThreeDView.method_2541(var1, var2);
};

// 858 obf: bootstrap.bli._ror._bcc
ClientScriptOpCode._opplayert.execute = (arg0: ClientScriptState): void => {
    MiniMenuActionsThreeDView.method_2542(arg0.objectStack[--arg0.objectStackPointer]);
};
