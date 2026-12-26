import type { Client } from '../../../../Client';
import type { LoginManager } from '../../login/LoginManager';
import type { GWCWorld } from '../../../game/shared/framework/gwc/GWCWorld';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';

// 822 obf: bootstrap.jb.a
let field_6706: typeof Client;
// 822 obf: bootstrap.jb.c
let field_6707: {
    // 822 obf: bootstrap._muh
    method_2099: (arg0: unknown) => GWCWorld | { flags: number };

    // 822 obf: bootstrap._mtm
    method_2090: () => { getWorldID: () => unknown };

    // 822 obf: bootstrap._mur
    method_2104: () => unknown;

    // 822 obf: bootstrap._mux
    method_2108: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

    // 822 obf: bootstrap._muv
    method_2106: () => GWCWorld;

    // 822 obf: bootstrap._muw
    method_2107: () => GWCWorld;

    // 822 obf: bootstrap._mup
    method_2103: () => void;

    // 822 obf: bootstrap._muj
    method_2100: (arg0: number, arg1: unknown) => unknown;
};
// 822 obf: bootstrap.jb.b
let field_6708: typeof LoginManager;

// 822 obf: bootstrap.jb.d
// 822 obf: bootstrap.jb
export class WorldSwitcher_ {
    private constructor() {}

    // 822 obf: bootstrap.jb._bg
    static method_1(
        arg0: typeof Client,
        arg1: {
            // 822 obf: bootstrap._muh
            method_2099: (arg0: unknown) => GWCWorld | { flags: number };

            // 822 obf: bootstrap._mtm
            method_2090: () => { getWorldID: () => unknown };

            // 822 obf: bootstrap._mur
            method_2104: () => unknown;

            // 822 obf: bootstrap._mux
            method_2108: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

            // 822 obf: bootstrap._muv
            method_2106: () => GWCWorld;

            // 822 obf: bootstrap._muw
            method_2107: () => GWCWorld;

            // 822 obf: bootstrap._mup
            method_2103: () => void;

            // 822 obf: bootstrap._muj
            method_2100: (arg0: number, arg1: unknown) => unknown;
        },
        arg2: typeof LoginManager
    ): void {
        field_6706 = arg0;
        field_6707 = arg1;
        field_6708 = arg2;
    }
}

// 822 obf: bootstrap.wt._sux._bcg
ClientScriptOpCode._worldlist_specific.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6707.method_2099(var1);
    if (var2 !== undefined) {
        arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { getFlags: () => number }).getFlags();
        arg0.field_2681[arg0.field_2682++] = (var2 as typeof var2 & { getActivity: () => string }).getActivity();
        arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { getLocationCode: () => number }).getLocationCode();
        arg0.field_2681[arg0.field_2682++] = (var2 as typeof var2 & { getLocationName: () => string }).getLocationName() as string;
        arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { getPopulation: () => number }).getPopulation();
        arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { getPing: () => number }).getPing();
        arg0.field_2681[arg0.field_2682++] = (var2 as typeof var2 & { getHost: () => string }).getHost();
    } else {
        arg0.field_2679[arg0.field_2680++] = -1;
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._suz._bcg
ClientScriptOpCode._worldlist_specific_thisworld.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6707.method_2099(field_6707.method_2090().getWorldID());
    arg0.field_2679[arg0.field_2680++] = var1 === undefined ? 0 : var1.flags;
};

// 822 obf: bootstrap.wt._rrw._bcg
ClientScriptOpCode._worldlist_pingworlds.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680--;
};

// 822 obf: bootstrap.wt._suq._bcg
ClientScriptOpCode.field_2666.execute = (arg0: ClientScriptState) => {
    if (field_6706.getMainState() !== ClientState.field_3248 || field_6708.method_3413()) {
        arg0.field_2679[arg0.field_2680++] = 1;
        return;
    }
    if (field_6707.method_2104()) {
        arg0.field_2679[arg0.field_2680++] = 1;
    } else {
        arg0.field_2679[arg0.field_2680++] = 0;
    }
};

// 822 obf: bootstrap.wt._rrt._bcg
ClientScriptOpCode._worldlist_sort.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1] === 1;
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3] === 1;
    field_6707.method_2108(var1, var2, var3, var4);
};

// 822 obf: bootstrap.wt._sus._bcg
ClientScriptOpCode._worldlist_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6707.method_2106();
    if (var1 !== null) {
        arg0.field_2679[arg0.field_2680++] = var1.method_1942();
        arg0.field_2679[arg0.field_2680++] = var1.getFlags();
        arg0.field_2681[arg0.field_2682++] = var1.getActivity();
        arg0.field_2679[arg0.field_2680++] = var1.getLocationCode();
        arg0.field_2681[arg0.field_2682++] = var1.getLocationName() as string;
        arg0.field_2679[arg0.field_2680++] = var1.getPopulation();
        arg0.field_2679[arg0.field_2680++] = var1.getPing();
        arg0.field_2681[arg0.field_2682++] = var1.getHost();
    } else {
        arg0.field_2679[arg0.field_2680++] = -1;
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._sut._bcg
ClientScriptOpCode._worldlist_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6707.method_2107();
    if (var1 !== null) {
        arg0.field_2679[arg0.field_2680++] = var1.method_1942();
        arg0.field_2679[arg0.field_2680++] = var1.getFlags();
        arg0.field_2681[arg0.field_2682++] = var1.getActivity();
        arg0.field_2679[arg0.field_2680++] = var1.getLocationCode();
        arg0.field_2681[arg0.field_2682++] = var1.getLocationName() as string;
        arg0.field_2679[arg0.field_2680++] = var1.getPopulation();
        arg0.field_2679[arg0.field_2680++] = var1.getPing();
        arg0.field_2681[arg0.field_2682++] = var1.getHost();
    } else {
        arg0.field_2679[arg0.field_2680++] = -1;
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2681[arg0.field_2682++] = '';
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2679[arg0.field_2680++] = 0;
        arg0.field_2681[arg0.field_2682++] = '';
    }
};

// 822 obf: bootstrap.wt._rrv._bcg
ClientScriptOpCode._worldlist_autoworld.execute = (arg0?: ClientScriptState): void => {
    field_6707.method_2103();
};

// 822 obf: bootstrap.wt._suv._bcg
ClientScriptOpCode.field_2667.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = arg0.field_2681[--arg0.field_2682];
    if (field_6706.getMainState() !== ClientState.field_3248 || field_6708.method_3413()) {
        arg0.field_2679[arg0.field_2680++] = 0;
    } else {
        arg0.field_2679[arg0.field_2680++] = field_6707.method_2100(var1, var2) ? 1 : 0;
    }
};
