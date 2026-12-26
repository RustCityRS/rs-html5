import type { LoginManager } from '../../login/LoginManager';
import type { GWCWorld } from '../../../game/shared/framework/gwc/GWCWorld';
import { ServerPorts_ } from '../../../game/runetek5/network/ServerPorts';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';

// 858 obf: bootstrap.bgw.a
let field_4580: {
    // 858 obf: bootstrap._cli
    getMainState: () => number;
    // 858 obf: bootstrap.clientParameters
    clientParameters: { MODEWHERE: { value: unknown } };
};
// 858 obf: bootstrap.bgw.d
let field_4581: {
    // 858 obf: bootstrap._mzf
    getGWCWorld: (arg0: unknown) => GWCWorld | { flags: number };

    // 858 obf: bootstrap._myq
    method_1645: () => { getWorldID: () => unknown };

    // 858 obf: bootstrap._mzk
    fetchWorldList: () => unknown;

    // 858 obf: bootstrap._mzq
    listSort: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

    // 858 obf: bootstrap._mzm
    firstWorld: () => GWCWorld;

    // 858 obf: bootstrap._mzo
    nextWorld: () => GWCWorld;

    // 858 obf: bootstrap._mzj
    autoWorld: () => void;

    // 858 obf: bootstrap._mzg
    setGWCWorld: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
};
// 858 obf: bootstrap.bgw.c
let field_4582: typeof LoginManager;

// 858 obf: bootstrap.bgw.b
// 858 obf: bootstrap.bgw
export class WorldSwitcher {
    private constructor() {}

    // 858 obf: bootstrap.bgw._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap._cli
            getMainState: () => number;
            // 858 obf: bootstrap.clientParameters
            clientParameters: { MODEWHERE: { value: unknown } };
        },
        arg1: {
            // 858 obf: bootstrap._mzf
            getGWCWorld: (arg0: unknown) => GWCWorld | { flags: number };

            // 858 obf: bootstrap._myq
            method_1645: () => { getWorldID: () => unknown };

            // 858 obf: bootstrap._mzk
            fetchWorldList: () => unknown;

            // 858 obf: bootstrap._mzq
            listSort: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

            // 858 obf: bootstrap._mzm
            firstWorld: () => GWCWorld;

            // 858 obf: bootstrap._mzo
            nextWorld: () => GWCWorld;

            // 858 obf: bootstrap._mzj
            autoWorld: () => void;

            // 858 obf: bootstrap._mzg
            setGWCWorld: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
        },
        arg2: typeof LoginManager
    ): void {
        field_4580 = arg0;
        field_4581 = arg1;
        field_4582 = arg2;
    }
}

// 858 obf: bootstrap.bli._teg._bcc
ClientScriptOpCode._worldlist_specific.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4581.getGWCWorld(var1);
    if (var2 !== undefined) {
        arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { getFlags: () => number }).getFlags();
        arg0.objectStack[arg0.objectStackPointer++] = (var2 as typeof var2 & { getActivity: () => string }).getActivity();
        arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { getLocationCode: () => number }).getLocationCode();
        arg0.objectStack[arg0.objectStackPointer++] = (var2 as typeof var2 & { getLocationName: () => string }).getLocationName() as string;
        arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { getPopulation: () => number }).getPopulation();
        arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { getPing: () => number }).getPing();
        arg0.objectStack[arg0.objectStackPointer++] = (var2 as typeof var2 & { getHost: () => string }).getHost();
    } else {
        arg0.intStack[arg0.intStackPointer++] = -1;
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.objectStack[arg0.objectStackPointer++] = '';
    }
};

// 858 obf: bootstrap.bli._tei._bcc
ClientScriptOpCode._worldlist_specific_thisworld.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4581.getGWCWorld(field_4581.method_1645().getWorldID());
    arg0.intStack[arg0.intStackPointer++] = var1 === undefined ? 0 : var1.flags;
};

// 858 obf: bootstrap.bli._san._bcc
ClientScriptOpCode._worldlist_pingworlds.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer--;
};

// 858 obf: bootstrap.bli._tdz._bcc
ClientScriptOpCode._worldlist_fetch.execute = (arg0: ClientScriptState) => {
    if ((field_4580.getMainState() !== ClientState.LOBBY && field_4580.getMainState() !== ClientState.GAME) || field_4582.isLoginInProgress()) {
        arg0.intStack[arg0.intStackPointer++] = 1;
        return;
    }
    if (field_4581.fetchWorldList()) {
        arg0.intStack[arg0.intStackPointer++] = 1;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 0;
    }
};

// 858 obf: bootstrap.bli._sak._bcc
ClientScriptOpCode._worldlist_sort.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1] === 1;
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3] === 1;
    field_4581.listSort(var1, var2, var3, var4);
};

// 858 obf: bootstrap.bli._tea._bcc
ClientScriptOpCode._worldlist_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4581.firstWorld();
    if (var1 !== null) {
        arg0.intStack[arg0.intStackPointer++] = var1.method_2583();
        arg0.intStack[arg0.intStackPointer++] = var1.getFlags();
        arg0.objectStack[arg0.objectStackPointer++] = var1.getActivity();
        arg0.intStack[arg0.intStackPointer++] = var1.getLocationCode();
        arg0.objectStack[arg0.objectStackPointer++] = var1.getLocationName() as string;
        arg0.intStack[arg0.intStackPointer++] = var1.getPopulation();
        arg0.intStack[arg0.intStackPointer++] = var1.getPing();
        arg0.objectStack[arg0.objectStackPointer++] = var1.getHost();
    } else {
        arg0.intStack[arg0.intStackPointer++] = -1;
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.objectStack[arg0.objectStackPointer++] = '';
    }
};

// 858 obf: bootstrap.bli._tec._bcc
ClientScriptOpCode._worldlist_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4581.nextWorld();
    if (var1 !== null) {
        arg0.intStack[arg0.intStackPointer++] = var1.method_2583();
        arg0.intStack[arg0.intStackPointer++] = var1.getFlags();
        arg0.objectStack[arg0.objectStackPointer++] = var1.getActivity();
        arg0.intStack[arg0.intStackPointer++] = var1.getLocationCode();
        arg0.objectStack[arg0.objectStackPointer++] = var1.getLocationName() as string;
        arg0.intStack[arg0.intStackPointer++] = var1.getPopulation();
        arg0.intStack[arg0.intStackPointer++] = var1.getPing();
        arg0.objectStack[arg0.objectStackPointer++] = var1.getHost();
    } else {
        arg0.intStack[arg0.intStackPointer++] = -1;
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.objectStack[arg0.objectStackPointer++] = '';
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.intStack[arg0.intStackPointer++] = 0;
        arg0.objectStack[arg0.objectStackPointer++] = '';
    }
};

// 858 obf: bootstrap.bli._sal._bcc
ClientScriptOpCode._worldlist_autoworld.execute = (arg0?: ClientScriptState): void => {
    field_4581.autoWorld();
};

// 858 obf: bootstrap.bli._tee._bcc
ClientScriptOpCode._worldlist_switch.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = arg0.objectStack[--arg0.objectStackPointer];
    if (field_4580.getMainState() !== ClientState.LOBBY || field_4582.isLoginInProgress()) {
        arg0.intStack[arg0.intStackPointer++] = 0;
    } else {
        const var3 = field_4580.clientParameters.MODEWHERE.value;
        const var4 = ServerPorts_.method_2498(var3, ServerPorts_.field_2012.field_2013, var1);
        const var5 = ServerPorts_.method_2497(var3, ServerPorts_.field_2012.field_2013, var1);
        arg0.intStack[arg0.intStackPointer++] = field_4581.setGWCWorld(var1, var2, var4, var5) ? 1 : 0;
    }
};
