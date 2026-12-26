import type { LoginManager } from '../../login/LoginManager';
import type { GWCWorld } from '../../../game/shared/framework/gwc/GWCWorld';
import { ServerPorts_ } from '../../../game/runetek5/network/ServerPorts';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';

// 854 obf: bootstrap.no.a
let field_6367: {
    // 854 obf: bootstrap._ckn
    getMainState: () => number;
    // 854 obf: bootstrap.clientParameters
    clientParameters: { field_2584: { value: unknown } };
};
// 854 obf: bootstrap.no.d
let field_6368: {
    // 854 obf: bootstrap._mzl
    method_2892: (arg0: unknown) => GWCWorld | { flags: number };

    // 854 obf: bootstrap._myt
    method_2883: () => { getWorldID: () => unknown };

    // 854 obf: bootstrap._mzq
    method_2896: () => unknown;

    // 854 obf: bootstrap._mzw
    method_2900: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

    // 854 obf: bootstrap._mzu
    method_2898: () => GWCWorld;

    // 854 obf: bootstrap._mzv
    method_2899: () => GWCWorld;

    // 854 obf: bootstrap._mzp
    method_2895: () => void;

    // 854 obf: bootstrap._mzm
    method_2893: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
};
// 854 obf: bootstrap.no.b
let field_6369: typeof LoginManager;

// 854 obf: bootstrap.no.c
// 854 obf: bootstrap.no
export class WorldSwitcher_ {
    private constructor() {}

    // 854 obf: bootstrap.no._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap._ckn
            getMainState: () => number;
            // 854 obf: bootstrap.clientParameters
            clientParameters: { field_2584: { value: unknown } };
        },
        arg1: {
            // 854 obf: bootstrap._mzl
            method_2892: (arg0: unknown) => GWCWorld | { flags: number };

            // 854 obf: bootstrap._myt
            method_2883: () => { getWorldID: () => unknown };

            // 854 obf: bootstrap._mzq
            method_2896: () => unknown;

            // 854 obf: bootstrap._mzw
            method_2900: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

            // 854 obf: bootstrap._mzu
            method_2898: () => GWCWorld;

            // 854 obf: bootstrap._mzv
            method_2899: () => GWCWorld;

            // 854 obf: bootstrap._mzp
            method_2895: () => void;

            // 854 obf: bootstrap._mzm
            method_2893: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
        },
        arg2: typeof LoginManager
    ): void {
        field_6367 = arg0;
        field_6368 = arg1;
        field_6369 = arg2;
    }
}

// 854 obf: bootstrap.zv._tft._bcb
ClientScriptOpCode._worldlist_specific.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6368.method_2892(var1);
    if (var2 !== undefined) {
        arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { getFlags: () => number }).getFlags();
        arg0.field_2645[arg0.field_2646++] = (var2 as typeof var2 & { getActivity: () => string }).getActivity();
        arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { getLocationCode: () => number }).getLocationCode();
        arg0.field_2645[arg0.field_2646++] = (var2 as typeof var2 & { getLocationName: () => string }).getLocationName() as string;
        arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { getPopulation: () => number }).getPopulation();
        arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { getPing: () => number }).getPing();
        arg0.field_2645[arg0.field_2646++] = (var2 as typeof var2 & { getHost: () => string }).getHost();
    } else {
        arg0.field_2643[arg0.field_2644++] = -1;
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2645[arg0.field_2646++] = '';
    }
};

// 854 obf: bootstrap.zv._tfv._bcb
ClientScriptOpCode._worldlist_specific_thisworld.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6368.method_2892(field_6368.method_2883().getWorldID());
    arg0.field_2643[arg0.field_2644++] = var1 === undefined ? 0 : var1.flags;
};

// 854 obf: bootstrap.zv._sce._bcb
ClientScriptOpCode._worldlist_pingworlds.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644--;
};

// 854 obf: bootstrap.zv._tfo._bcb
ClientScriptOpCode._worldlist_fetch.execute = (arg0: ClientScriptState) => {
    if ((field_6367.getMainState() !== ClientState.field_3397 && field_6367.getMainState() !== ClientState.field_3411) || field_6369.method_2909()) {
        arg0.field_2643[arg0.field_2644++] = 1;
        return;
    }
    if (field_6368.method_2896()) {
        arg0.field_2643[arg0.field_2644++] = 1;
    } else {
        arg0.field_2643[arg0.field_2644++] = 0;
    }
};

// 854 obf: bootstrap.zv._sca._bcb
ClientScriptOpCode._worldlist_sort.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1] === 1;
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3] === 1;
    field_6368.method_2900(var1, var2, var3, var4);
};

// 854 obf: bootstrap.zv._tfp._bcb
ClientScriptOpCode._worldlist_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6368.method_2898();
    if (var1 !== null) {
        arg0.field_2643[arg0.field_2644++] = var1.method_2858();
        arg0.field_2643[arg0.field_2644++] = var1.getFlags();
        arg0.field_2645[arg0.field_2646++] = var1.getActivity();
        arg0.field_2643[arg0.field_2644++] = var1.getLocationCode();
        arg0.field_2645[arg0.field_2646++] = var1.getLocationName() as string;
        arg0.field_2643[arg0.field_2644++] = var1.getPopulation();
        arg0.field_2643[arg0.field_2644++] = var1.getPing();
        arg0.field_2645[arg0.field_2646++] = var1.getHost();
    } else {
        arg0.field_2643[arg0.field_2644++] = -1;
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2645[arg0.field_2646++] = '';
    }
};

// 854 obf: bootstrap.zv._tfq._bcb
ClientScriptOpCode._worldlist_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6368.method_2899();
    if (var1 !== null) {
        arg0.field_2643[arg0.field_2644++] = var1.method_2858();
        arg0.field_2643[arg0.field_2644++] = var1.getFlags();
        arg0.field_2645[arg0.field_2646++] = var1.getActivity();
        arg0.field_2643[arg0.field_2644++] = var1.getLocationCode();
        arg0.field_2645[arg0.field_2646++] = var1.getLocationName() as string;
        arg0.field_2643[arg0.field_2644++] = var1.getPopulation();
        arg0.field_2643[arg0.field_2644++] = var1.getPing();
        arg0.field_2645[arg0.field_2646++] = var1.getHost();
    } else {
        arg0.field_2643[arg0.field_2644++] = -1;
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2645[arg0.field_2646++] = '';
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2643[arg0.field_2644++] = 0;
        arg0.field_2645[arg0.field_2646++] = '';
    }
};

// 854 obf: bootstrap.zv._scc._bcb
ClientScriptOpCode._worldlist_autoworld.execute = (arg0?: ClientScriptState): void => {
    field_6368.method_2895();
};

// 854 obf: bootstrap.zv._tfs._bcb
ClientScriptOpCode._worldlist_switch.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = arg0.field_2645[--arg0.field_2646];
    if (field_6367.getMainState() !== ClientState.field_3397 || field_6369.method_2909()) {
        arg0.field_2643[arg0.field_2644++] = 0;
    } else {
        const var3 = field_6367.clientParameters.field_2584.value;
        const var4 = ServerPorts_.method_2920(var3, ServerPorts_.field_3396.field_3743, var1);
        const var5 = ServerPorts_.method_2921(var3, ServerPorts_.field_3396.field_3743, var1);
        arg0.field_2643[arg0.field_2644++] = field_6368.method_2893(var1, var2, var4, var5) ? 1 : 0;
    }
};
