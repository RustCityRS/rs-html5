import type { Client } from '../../../../Client';
import type { LoginManager } from '../../login/LoginManager';
import type { GWCWorld } from '../../../game/shared/framework/gwc/GWCWorld';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';

// 831 obf: bootstrap.sb.b
let field_6405: typeof Client;
// 831 obf: bootstrap.sb.d
let field_6406: {
    // 831 obf: bootstrap._nay
    method_3582: (arg0: unknown) => GWCWorld | { flags: number };

    // 831 obf: bootstrap._nag
    method_2076: () => { getWorldID: () => unknown };

    // 831 obf: bootstrap._nbh
    method_3583: () => unknown;

    // 831 obf: bootstrap._nbn
    method_3584: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

    // 831 obf: bootstrap._nbk
    method_3585: () => GWCWorld;

    // 831 obf: bootstrap._nbl
    method_3587: () => GWCWorld;

    // 831 obf: bootstrap._nbg
    method_3588: () => void;

    // 831 obf: bootstrap._nba
    method_3589: (arg0: number, arg1: unknown) => unknown;
};
// 831 obf: bootstrap.sb.a
let field_6407: typeof LoginManager;

// 831 obf: bootstrap.sb.c
// 831 obf: bootstrap.sb
export class WorldSwitcher {
    private constructor() {}

    // 831 obf: bootstrap.sb._bg
    static method_21(
        arg0: typeof Client,
        arg1: {
            // 831 obf: bootstrap._nay
            method_3582: (arg0: unknown) => GWCWorld | { flags: number };

            // 831 obf: bootstrap._nag
            method_2076: () => { getWorldID: () => unknown };

            // 831 obf: bootstrap._nbh
            method_3583: () => unknown;

            // 831 obf: bootstrap._nbn
            method_3584: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

            // 831 obf: bootstrap._nbk
            method_3585: () => GWCWorld;

            // 831 obf: bootstrap._nbl
            method_3587: () => GWCWorld;

            // 831 obf: bootstrap._nbg
            method_3588: () => void;

            // 831 obf: bootstrap._nba
            method_3589: (arg0: number, arg1: unknown) => unknown;
        },
        arg2: typeof LoginManager
    ): void {
        field_6405 = arg0;
        field_6406 = arg1;
        field_6407 = arg2;
    }
}

// 831 obf: bootstrap.re._ten._bcq
ClientScriptOpCode._worldlist_specific.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6406.method_3582(var1);
    if (var2 !== undefined) {
        arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { getFlags: () => number }).getFlags();
        arg0.field_641[arg0.field_642++] = (var2 as typeof var2 & { getActivity: () => string }).getActivity();
        arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { getLocationCode: () => number }).getLocationCode();
        arg0.field_641[arg0.field_642++] = (var2 as typeof var2 & { getLocationName: () => string }).getLocationName() as string;
        arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { getPopulation: () => number }).getPopulation();
        arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { getPing: () => number }).getPing();
        arg0.field_641[arg0.field_642++] = (var2 as typeof var2 & { getHost: () => string }).getHost();
    } else {
        arg0.field_639[arg0.field_640++] = -1;
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._teo._bcq
ClientScriptOpCode._worldlist_specific_thisworld.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6406.method_3582(field_6406.method_2076().getWorldID());
    arg0.field_639[arg0.field_640++] = var1 === undefined ? 0 : var1.flags;
};

// 831 obf: bootstrap.re._saz._bcq
ClientScriptOpCode._worldlist_pingworlds.execute = (arg0: ClientScriptState): void => {
    arg0.field_640--;
};

// 831 obf: bootstrap.re._teg._bcq
ClientScriptOpCode.field_625.execute = (arg0: ClientScriptState) => {
    if (field_6405.getMainState() !== ClientState.field_555 || field_6407.method_3178()) {
        arg0.field_639[arg0.field_640++] = 1;
        return;
    }
    if (field_6406.method_3583()) {
        arg0.field_639[arg0.field_640++] = 1;
    } else {
        arg0.field_639[arg0.field_640++] = 0;
    }
};

// 831 obf: bootstrap.re._sav._bcq
ClientScriptOpCode._worldlist_sort.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1] === 1;
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3] === 1;
    field_6406.method_3584(var1, var2, var3, var4);
};

// 831 obf: bootstrap.re._tei._bcq
ClientScriptOpCode._worldlist_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6406.method_3585();
    if (var1 !== null) {
        arg0.field_639[arg0.field_640++] = var1.method_3586();
        arg0.field_639[arg0.field_640++] = var1.getFlags();
        arg0.field_641[arg0.field_642++] = var1.getActivity();
        arg0.field_639[arg0.field_640++] = var1.getLocationCode();
        arg0.field_641[arg0.field_642++] = var1.getLocationName() as string;
        arg0.field_639[arg0.field_640++] = var1.getPopulation();
        arg0.field_639[arg0.field_640++] = var1.getPing();
        arg0.field_641[arg0.field_642++] = var1.getHost();
    } else {
        arg0.field_639[arg0.field_640++] = -1;
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._tek._bcq
ClientScriptOpCode._worldlist_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6406.method_3587();
    if (var1 !== null) {
        arg0.field_639[arg0.field_640++] = var1.method_3586();
        arg0.field_639[arg0.field_640++] = var1.getFlags();
        arg0.field_641[arg0.field_642++] = var1.getActivity();
        arg0.field_639[arg0.field_640++] = var1.getLocationCode();
        arg0.field_641[arg0.field_642++] = var1.getLocationName() as string;
        arg0.field_639[arg0.field_640++] = var1.getPopulation();
        arg0.field_639[arg0.field_640++] = var1.getPing();
        arg0.field_641[arg0.field_642++] = var1.getHost();
    } else {
        arg0.field_639[arg0.field_640++] = -1;
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_641[arg0.field_642++] = '';
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_639[arg0.field_640++] = 0;
        arg0.field_641[arg0.field_642++] = '';
    }
};

// 831 obf: bootstrap.re._sax._bcq
ClientScriptOpCode._worldlist_autoworld.execute = (arg0?: ClientScriptState): void => {
    field_6406.method_3588();
};

// 831 obf: bootstrap.re._tel._bcq
ClientScriptOpCode.field_626.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = arg0.field_641[--arg0.field_642];
    if (field_6405.getMainState() !== ClientState.field_555 || field_6407.method_3178()) {
        arg0.field_639[arg0.field_640++] = 0;
    } else {
        arg0.field_639[arg0.field_640++] = field_6406.method_3589(var1, var2) ? 1 : 0;
    }
};
