import type { Client } from '../../../../Client';
import type { LoginManager } from '../../login/LoginManager';
import type { GWCWorld } from '../../../game/shared/framework/gwc/GWCWorld';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';

// 780 obf: bootstrap.tu.a
let field_6400: typeof Client;
// 780 obf: bootstrap.tu.e
let field_6401: {
    // 780 obf: bootstrap._mkw
    method_3546: (arg0: unknown) => GWCWorld | { flags: number };

    // 780 obf: bootstrap._mkd
    method_3320: () => { getWorldID: () => unknown };

    // 780 obf: bootstrap._mle
    method_3549: () => unknown;

    // 780 obf: bootstrap._mlj
    method_3552: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

    // 780 obf: bootstrap._mlh
    method_3550: () => GWCWorld;

    // 780 obf: bootstrap._mli
    method_3551: () => GWCWorld;

    // 780 obf: bootstrap._mlc
    method_3325: () => void;

    // 780 obf: bootstrap._mky
    method_3437: (arg0: number, arg1: unknown) => unknown;
};
// 780 obf: bootstrap.tu.b
let field_6402: typeof LoginManager;

// 780 obf: bootstrap.tu.c
// 780 obf: bootstrap.tu
export class WorldSwitcher_ {
    private constructor() {}

    // 780 obf: bootstrap.tu._bi
    static method_7(
        arg0: typeof Client,
        arg1: {
            // 780 obf: bootstrap._mkw
            method_3546: (arg0: unknown) => GWCWorld | { flags: number };

            // 780 obf: bootstrap._mkd
            method_3320: () => { getWorldID: () => unknown };

            // 780 obf: bootstrap._mle
            method_3549: () => unknown;

            // 780 obf: bootstrap._mlj
            method_3552: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

            // 780 obf: bootstrap._mlh
            method_3550: () => GWCWorld;

            // 780 obf: bootstrap._mli
            method_3551: () => GWCWorld;

            // 780 obf: bootstrap._mlc
            method_3325: () => void;

            // 780 obf: bootstrap._mky
            method_3437: (arg0: number, arg1: unknown) => unknown;
        },
        arg2: typeof LoginManager
    ): void {
        field_6400 = arg0;
        field_6401 = arg1;
        field_6402 = arg2;
    }
}

// 780 obf: bootstrap.bfm._sbi._bce
ClientScriptOpCode._worldlist_specific.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6401.method_3546(var1);
    if (var2 !== undefined) {
        arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { getFlags: () => number }).getFlags();
        arg0.field_2000[arg0.field_2001++] = (var2 as typeof var2 & { getActivity: () => string }).getActivity();
        arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { getLocationCode: () => number }).getLocationCode();
        arg0.field_2000[arg0.field_2001++] = (var2 as typeof var2 & { getLocationName: () => string }).getLocationName() as string;
        arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { getPopulation: () => number }).getPopulation();
        arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { getPing: () => number }).getPing();
        arg0.field_2000[arg0.field_2001++] = (var2 as typeof var2 & { getHost: () => string }).getHost();
    } else {
        arg0.field_1998[arg0.field_1999++] = -1;
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._sbk._bce
ClientScriptOpCode._worldlist_specific_thisworld.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6401.method_3546(field_6401.method_3320().getWorldID());
    arg0.field_1998[arg0.field_1999++] = var1 === undefined ? 0 : var1.flags;
};

// 780 obf: bootstrap.bfm._qym._bce
ClientScriptOpCode._worldlist_pingworlds.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999--;
};

// 780 obf: bootstrap.bfm._sbc._bce
ClientScriptOpCode.field_1985.execute = (arg0: ClientScriptState) => {
    if (field_6400.getMainState() !== ClientState.field_3076 || field_6402.method_3350()) {
        arg0.field_1998[arg0.field_1999++] = 1;
        return;
    }
    if (field_6401.method_3549()) {
        arg0.field_1998[arg0.field_1999++] = 1;
    } else {
        arg0.field_1998[arg0.field_1999++] = 0;
    }
};

// 780 obf: bootstrap.bfm._qyk._bce
ClientScriptOpCode._worldlist_sort.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 4;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1] === 1;
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = arg0.field_1998[arg0.field_1999 + 3] === 1;
    field_6401.method_3552(var1, var2, var3, var4);
};

// 780 obf: bootstrap.bfm._sbe._bce
ClientScriptOpCode._worldlist_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6401.method_3550();
    if (var1 !== null) {
        arg0.field_1998[arg0.field_1999++] = var1.method_3520();
        arg0.field_1998[arg0.field_1999++] = var1.getFlags();
        arg0.field_2000[arg0.field_2001++] = var1.getActivity();
        arg0.field_1998[arg0.field_1999++] = var1.getLocationCode();
        arg0.field_2000[arg0.field_2001++] = var1.getLocationName() as string;
        arg0.field_1998[arg0.field_1999++] = var1.getPopulation();
        arg0.field_1998[arg0.field_1999++] = var1.getPing();
        arg0.field_2000[arg0.field_2001++] = var1.getHost();
    } else {
        arg0.field_1998[arg0.field_1999++] = -1;
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._sbf._bce
ClientScriptOpCode._worldlist_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6401.method_3551();
    if (var1 !== null) {
        arg0.field_1998[arg0.field_1999++] = var1.method_3520();
        arg0.field_1998[arg0.field_1999++] = var1.getFlags();
        arg0.field_2000[arg0.field_2001++] = var1.getActivity();
        arg0.field_1998[arg0.field_1999++] = var1.getLocationCode();
        arg0.field_2000[arg0.field_2001++] = var1.getLocationName() as string;
        arg0.field_1998[arg0.field_1999++] = var1.getPopulation();
        arg0.field_1998[arg0.field_1999++] = var1.getPing();
        arg0.field_2000[arg0.field_2001++] = var1.getHost();
    } else {
        arg0.field_1998[arg0.field_1999++] = -1;
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_2000[arg0.field_2001++] = '';
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_1998[arg0.field_1999++] = 0;
        arg0.field_2000[arg0.field_2001++] = '';
    }
};

// 780 obf: bootstrap.bfm._qyl._bce
ClientScriptOpCode._worldlist_autoworld.execute = (arg0?: ClientScriptState): void => {
    field_6401.method_3325();
};

// 780 obf: bootstrap.bfm._sbg._bce
ClientScriptOpCode.field_1986.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = arg0.field_2000[--arg0.field_2001];
    if (field_6400.getMainState() !== ClientState.field_3076 || field_6402.method_3350()) {
        arg0.field_1998[arg0.field_1999++] = 0;
    } else {
        arg0.field_1998[arg0.field_1999++] = field_6401.method_3437(var1, var2) ? 1 : 0;
    }
};
