import type { Client } from '../../../../Client';
import type { LoginManager } from '../../login/LoginManager';
import type { GWCWorld } from '../../../game/shared/framework/gwc/GWCWorld';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';

// 783 obf: bootstrap.boc.b
let field_6234: typeof Client;
// 783 obf: bootstrap.boc.a
let field_6235: {
    // 783 obf: bootstrap._mkf
    method_2184: (arg0: unknown) => GWCWorld | { flags: number };

    // 783 obf: bootstrap._mjp
    method_2175: () => { getWorldID: () => unknown };

    // 783 obf: bootstrap._mkl
    method_2189: () => unknown;

    // 783 obf: bootstrap._mkr
    method_2193: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

    // 783 obf: bootstrap._mko
    method_2191: () => GWCWorld;

    // 783 obf: bootstrap._mkp
    method_2192: () => GWCWorld;

    // 783 obf: bootstrap._mkk
    method_2188: () => void;

    // 783 obf: bootstrap._mkg
    method_2185: (arg0: number, arg1: unknown) => unknown;
};
// 783 obf: bootstrap.boc.d
let field_6236: typeof LoginManager;

// 783 obf: bootstrap.boc.c
// 783 obf: bootstrap.boc
export class WorldSwitcher_ {
    private constructor() {}

    // 783 obf: bootstrap.boc._bg
    static method_1(
        arg0: typeof Client,
        arg1: {
            // 783 obf: bootstrap._mkf
            method_2184: (arg0: unknown) => GWCWorld | { flags: number };

            // 783 obf: bootstrap._mjp
            method_2175: () => { getWorldID: () => unknown };

            // 783 obf: bootstrap._mkl
            method_2189: () => unknown;

            // 783 obf: bootstrap._mkr
            method_2193: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

            // 783 obf: bootstrap._mko
            method_2191: () => GWCWorld;

            // 783 obf: bootstrap._mkp
            method_2192: () => GWCWorld;

            // 783 obf: bootstrap._mkk
            method_2188: () => void;

            // 783 obf: bootstrap._mkg
            method_2185: (arg0: number, arg1: unknown) => unknown;
        },
        arg2: typeof LoginManager
    ): void {
        field_6234 = arg0;
        field_6235 = arg1;
        field_6236 = arg2;
    }
}

// 783 obf: bootstrap.bfl._scd._bbq
ClientScriptOpCode._worldlist_specific.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6235.method_2184(var1);
    if (var2 !== undefined) {
        arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { getFlags: () => number }).getFlags();
        arg0.field_824[arg0.field_825++] = (var2 as typeof var2 & { getActivity: () => string }).getActivity();
        arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { getLocationCode: () => number }).getLocationCode();
        arg0.field_824[arg0.field_825++] = (var2 as typeof var2 & { getLocationName: () => string }).getLocationName() as string;
        arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { getPopulation: () => number }).getPopulation();
        arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { getPing: () => number }).getPing();
        arg0.field_824[arg0.field_825++] = (var2 as typeof var2 & { getHost: () => string }).getHost();
    } else {
        arg0.field_822[arg0.field_823++] = -1;
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._scf._bbq
ClientScriptOpCode._worldlist_specific_thisworld.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6235.method_2184(field_6235.method_2175().getWorldID());
    arg0.field_822[arg0.field_823++] = var1 === undefined ? 0 : var1.flags;
};

// 783 obf: bootstrap.bfl._qzl._bbq
ClientScriptOpCode._worldlist_pingworlds.execute = (arg0: ClientScriptState): void => {
    arg0.field_823--;
};

// 783 obf: bootstrap.bfl._sby._bbq
ClientScriptOpCode.field_807.execute = (arg0: ClientScriptState) => {
    if (field_6234.getMainState() !== ClientState.field_3065 || field_6236.method_2878()) {
        arg0.field_822[arg0.field_823++] = 1;
        return;
    }
    if (field_6235.method_2189()) {
        arg0.field_822[arg0.field_823++] = 1;
    } else {
        arg0.field_822[arg0.field_823++] = 0;
    }
};

// 783 obf: bootstrap.bfl._qzh._bbq
ClientScriptOpCode._worldlist_sort.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 4;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1] === 1;
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = arg0.field_822[arg0.field_823 + 3] === 1;
    field_6235.method_2193(var1, var2, var3, var4);
};

// 783 obf: bootstrap.bfl._sca._bbq
ClientScriptOpCode._worldlist_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6235.method_2191();
    if (var1 !== null) {
        arg0.field_822[arg0.field_823++] = var1.method_2122();
        arg0.field_822[arg0.field_823++] = var1.getFlags();
        arg0.field_824[arg0.field_825++] = var1.getActivity();
        arg0.field_822[arg0.field_823++] = var1.getLocationCode();
        arg0.field_824[arg0.field_825++] = var1.getLocationName() as string;
        arg0.field_822[arg0.field_823++] = var1.getPopulation();
        arg0.field_822[arg0.field_823++] = var1.getPing();
        arg0.field_824[arg0.field_825++] = var1.getHost();
    } else {
        arg0.field_822[arg0.field_823++] = -1;
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._scb._bbq
ClientScriptOpCode._worldlist_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6235.method_2192();
    if (var1 !== null) {
        arg0.field_822[arg0.field_823++] = var1.method_2122();
        arg0.field_822[arg0.field_823++] = var1.getFlags();
        arg0.field_824[arg0.field_825++] = var1.getActivity();
        arg0.field_822[arg0.field_823++] = var1.getLocationCode();
        arg0.field_824[arg0.field_825++] = var1.getLocationName() as string;
        arg0.field_822[arg0.field_823++] = var1.getPopulation();
        arg0.field_822[arg0.field_823++] = var1.getPing();
        arg0.field_824[arg0.field_825++] = var1.getHost();
    } else {
        arg0.field_822[arg0.field_823++] = -1;
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_824[arg0.field_825++] = '';
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_822[arg0.field_823++] = 0;
        arg0.field_824[arg0.field_825++] = '';
    }
};

// 783 obf: bootstrap.bfl._qzj._bbq
ClientScriptOpCode._worldlist_autoworld.execute = (arg0?: ClientScriptState): void => {
    field_6235.method_2188();
};

// 783 obf: bootstrap.bfl._scc._bbq
ClientScriptOpCode.field_808.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = arg0.field_824[--arg0.field_825];
    if (field_6234.getMainState() !== ClientState.field_3065 || field_6236.method_2878()) {
        arg0.field_822[arg0.field_823++] = 0;
    } else {
        arg0.field_822[arg0.field_823++] = field_6235.method_2185(var1, var2) ? 1 : 0;
    }
};
