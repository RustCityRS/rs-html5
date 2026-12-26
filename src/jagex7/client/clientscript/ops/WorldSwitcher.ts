import type { Client } from '../../../../Client';
import type { LoginManager } from '../../login/LoginManager';
import type { GWCWorld } from '../../../game/shared/framework/gwc/GWCWorld';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';

// 789 obf: bootstrap.je.b
let field_6482: typeof Client;
// 789 obf: bootstrap.je.a
let field_6483: {
    // 789 obf: bootstrap._mpl
    method_3852: (arg0: unknown) => GWCWorld | { flags: number };

    // 789 obf: bootstrap._mor
    method_2220: () => { getWorldID: () => unknown };

    // 789 obf: bootstrap._mps
    method_3853: () => unknown;

    // 789 obf: bootstrap._mpx
    method_3854: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

    // 789 obf: bootstrap._mpu
    method_3855: () => GWCWorld;

    // 789 obf: bootstrap._mpv
    method_3857: () => GWCWorld;

    // 789 obf: bootstrap._mpr
    method_2225: () => void;

    // 789 obf: bootstrap._mpm
    method_3858: (arg0: number, arg1: unknown) => unknown;
};
// 789 obf: bootstrap.je.e
let field_6484: typeof LoginManager;

// 789 obf: bootstrap.je.c
// 789 obf: bootstrap.je
export class WorldSwitcher {
    private constructor() {}

    // 789 obf: bootstrap.je._bi
    static method_27(
        arg0: typeof Client,
        arg1: {
            // 789 obf: bootstrap._mpl
            method_3852: (arg0: unknown) => GWCWorld | { flags: number };

            // 789 obf: bootstrap._mor
            method_2220: () => { getWorldID: () => unknown };

            // 789 obf: bootstrap._mps
            method_3853: () => unknown;

            // 789 obf: bootstrap._mpx
            method_3854: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

            // 789 obf: bootstrap._mpu
            method_3855: () => GWCWorld;

            // 789 obf: bootstrap._mpv
            method_3857: () => GWCWorld;

            // 789 obf: bootstrap._mpr
            method_2225: () => void;

            // 789 obf: bootstrap._mpm
            method_3858: (arg0: number, arg1: unknown) => unknown;
        },
        arg2: typeof LoginManager
    ): void {
        field_6482 = arg0;
        field_6483 = arg1;
        field_6484 = arg2;
    }
}

// 789 obf: bootstrap.ww._sli._bbn
ClientScriptOpCode._worldlist_specific.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6483.method_3852(var1);
    if (var2 !== undefined) {
        arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { getFlags: () => number }).getFlags();
        arg0.field_2155[arg0.field_2156++] = (var2 as typeof var2 & { getActivity: () => string }).getActivity();
        arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { getLocationCode: () => number }).getLocationCode();
        arg0.field_2155[arg0.field_2156++] = (var2 as typeof var2 & { getLocationName: () => string }).getLocationName() as string;
        arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { getPopulation: () => number }).getPopulation();
        arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { getPing: () => number }).getPing();
        arg0.field_2155[arg0.field_2156++] = (var2 as typeof var2 & { getHost: () => string }).getHost();
    } else {
        arg0.field_2153[arg0.field_2154++] = -1;
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._slj._bbn
ClientScriptOpCode._worldlist_specific_thisworld.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6483.method_3852(field_6483.method_2220().getWorldID());
    arg0.field_2153[arg0.field_2154++] = var1 === undefined ? 0 : var1.flags;
};

// 789 obf: bootstrap.ww._rhi._bbn
ClientScriptOpCode._worldlist_pingworlds.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154--;
};

// 789 obf: bootstrap.ww._sld._bbn
ClientScriptOpCode.field_2137.execute = (arg0: ClientScriptState) => {
    if (field_6482.getMainState() !== ClientState.field_2239 || field_6484.method_2271()) {
        arg0.field_2153[arg0.field_2154++] = 1;
        return;
    }
    if (field_6483.method_3853()) {
        arg0.field_2153[arg0.field_2154++] = 1;
    } else {
        arg0.field_2153[arg0.field_2154++] = 0;
    }
};

// 789 obf: bootstrap.ww._rhf._bbn
ClientScriptOpCode._worldlist_sort.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 4;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1] === 1;
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = arg0.field_2153[arg0.field_2154 + 3] === 1;
    field_6483.method_3854(var1, var2, var3, var4);
};

// 789 obf: bootstrap.ww._sle._bbn
ClientScriptOpCode._worldlist_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6483.method_3855();
    if (var1 !== null) {
        arg0.field_2153[arg0.field_2154++] = var1.method_3856();
        arg0.field_2153[arg0.field_2154++] = var1.getFlags();
        arg0.field_2155[arg0.field_2156++] = var1.getActivity();
        arg0.field_2153[arg0.field_2154++] = var1.getLocationCode();
        arg0.field_2155[arg0.field_2156++] = var1.getLocationName() as string;
        arg0.field_2153[arg0.field_2154++] = var1.getPopulation();
        arg0.field_2153[arg0.field_2154++] = var1.getPing();
        arg0.field_2155[arg0.field_2156++] = var1.getHost();
    } else {
        arg0.field_2153[arg0.field_2154++] = -1;
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._slf._bbn
ClientScriptOpCode._worldlist_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6483.method_3857();
    if (var1 !== null) {
        arg0.field_2153[arg0.field_2154++] = var1.method_3856();
        arg0.field_2153[arg0.field_2154++] = var1.getFlags();
        arg0.field_2155[arg0.field_2156++] = var1.getActivity();
        arg0.field_2153[arg0.field_2154++] = var1.getLocationCode();
        arg0.field_2155[arg0.field_2156++] = var1.getLocationName() as string;
        arg0.field_2153[arg0.field_2154++] = var1.getPopulation();
        arg0.field_2153[arg0.field_2154++] = var1.getPing();
        arg0.field_2155[arg0.field_2156++] = var1.getHost();
    } else {
        arg0.field_2153[arg0.field_2154++] = -1;
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2155[arg0.field_2156++] = '';
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2153[arg0.field_2154++] = 0;
        arg0.field_2155[arg0.field_2156++] = '';
    }
};

// 789 obf: bootstrap.ww._rhg._bbn
ClientScriptOpCode._worldlist_autoworld.execute = (arg0?: ClientScriptState): void => {
    field_6483.method_2225();
};

// 789 obf: bootstrap.ww._slg._bbn
ClientScriptOpCode.field_2138.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = arg0.field_2155[--arg0.field_2156];
    if (field_6482.getMainState() !== ClientState.field_2239 || field_6484.method_2271()) {
        arg0.field_2153[arg0.field_2154++] = 0;
    } else {
        arg0.field_2153[arg0.field_2154++] = field_6483.method_3858(var1, var2) ? 1 : 0;
    }
};
