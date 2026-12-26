import type { LoginManager } from '../../login/LoginManager';
import type { GWCWorld } from '../../../game/shared/framework/gwc/GWCWorld';
import { ServerPorts_ } from '../../../game/runetek5/network/ServerPorts';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { ClientState } from '../../ClientState';

// 855 obf: bootstrap.cae.a
let field_6544: {
    // 855 obf: bootstrap._cjx
    getMainState: () => number;
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_3326: { value: unknown } };
};
// 855 obf: bootstrap.cae.b
let field_6545: {
    // 855 obf: bootstrap._mzl
    method_3801: (arg0: unknown) => GWCWorld | { flags: number };

    // 855 obf: bootstrap._myt
    method_2440: () => { getWorldID: () => unknown };

    // 855 obf: bootstrap._mzr
    method_3802: () => unknown;

    // 855 obf: bootstrap._mzx
    method_3803: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

    // 855 obf: bootstrap._mzt
    method_3804: () => GWCWorld;

    // 855 obf: bootstrap._mzv
    method_3805: () => GWCWorld;

    // 855 obf: bootstrap._mzq
    method_3806: () => void;

    // 855 obf: bootstrap._mzn
    method_3624: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
};
// 855 obf: bootstrap.cae.e
let field_6546: typeof LoginManager;

// 855 obf: bootstrap.cae.c
// 855 obf: bootstrap.cae
export class WorldSwitcher {
    private constructor() {}

    // 855 obf: bootstrap.cae._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap._cjx
            getMainState: () => number;
            // 855 obf: bootstrap.clientParameters
            clientParameters: { field_3326: { value: unknown } };
        },
        arg1: {
            // 855 obf: bootstrap._mzl
            method_3801: (arg0: unknown) => GWCWorld | { flags: number };

            // 855 obf: bootstrap._myt
            method_2440: () => { getWorldID: () => unknown };

            // 855 obf: bootstrap._mzr
            method_3802: () => unknown;

            // 855 obf: bootstrap._mzx
            method_3803: (arg0: number, arg1: boolean, arg2: number, arg3: boolean) => void;

            // 855 obf: bootstrap._mzt
            method_3804: () => GWCWorld;

            // 855 obf: bootstrap._mzv
            method_3805: () => GWCWorld;

            // 855 obf: bootstrap._mzq
            method_3806: () => void;

            // 855 obf: bootstrap._mzn
            method_3624: (arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
        },
        arg2: typeof LoginManager
    ): void {
        field_6544 = arg0;
        field_6545 = arg1;
        field_6546 = arg2;
    }
}

// 855 obf: bootstrap.cbk._tez._bbz
ClientScriptOpCode._worldlist_specific.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6545.method_3801(var1);
    if (var2 !== undefined) {
        arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { getFlags: () => number }).getFlags();
        arg0.field_2760[arg0.field_2761++] = (var2 as typeof var2 & { getActivity: () => string }).getActivity();
        arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { getLocationCode: () => number }).getLocationCode();
        arg0.field_2760[arg0.field_2761++] = (var2 as typeof var2 & { getLocationName: () => string }).getLocationName() as string;
        arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { getPopulation: () => number }).getPopulation();
        arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { getPing: () => number }).getPing();
        arg0.field_2760[arg0.field_2761++] = (var2 as typeof var2 & { getHost: () => string }).getHost();
    } else {
        arg0.field_2758[arg0.field_2759++] = -1;
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2760[arg0.field_2761++] = '';
    }
};

// 855 obf: bootstrap.cbk._tfa._bbz
ClientScriptOpCode._worldlist_specific_thisworld.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6545.method_3801(field_6545.method_2440().getWorldID());
    arg0.field_2758[arg0.field_2759++] = var1 === undefined ? 0 : var1.flags;
};

// 855 obf: bootstrap.cbk._sbp._bbz
ClientScriptOpCode._worldlist_pingworlds.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759--;
};

// 855 obf: bootstrap.cbk._teu._bbz
ClientScriptOpCode._worldlist_fetch.execute = (arg0: ClientScriptState) => {
    if ((field_6544.getMainState() !== ClientState.field_785 && field_6544.getMainState() !== ClientState.field_787) || field_6546.method_3121()) {
        arg0.field_2758[arg0.field_2759++] = 1;
        return;
    }
    if (field_6545.method_3802()) {
        arg0.field_2758[arg0.field_2759++] = 1;
    } else {
        arg0.field_2758[arg0.field_2759++] = 0;
    }
};

// 855 obf: bootstrap.cbk._sbl._bbz
ClientScriptOpCode._worldlist_sort.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1] === 1;
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3] === 1;
    field_6545.method_3803(var1, var2, var3, var4);
};

// 855 obf: bootstrap.cbk._tev._bbz
ClientScriptOpCode._worldlist_start.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6545.method_3804();
    if (var1 !== null) {
        arg0.field_2758[arg0.field_2759++] = var1.method_3353();
        arg0.field_2758[arg0.field_2759++] = var1.getFlags();
        arg0.field_2760[arg0.field_2761++] = var1.getActivity();
        arg0.field_2758[arg0.field_2759++] = var1.getLocationCode();
        arg0.field_2760[arg0.field_2761++] = var1.getLocationName() as string;
        arg0.field_2758[arg0.field_2759++] = var1.getPopulation();
        arg0.field_2758[arg0.field_2759++] = var1.getPing();
        arg0.field_2760[arg0.field_2761++] = var1.getHost();
    } else {
        arg0.field_2758[arg0.field_2759++] = -1;
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2760[arg0.field_2761++] = '';
    }
};

// 855 obf: bootstrap.cbk._tex._bbz
ClientScriptOpCode._worldlist_next.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6545.method_3805();
    if (var1 !== null) {
        arg0.field_2758[arg0.field_2759++] = var1.method_3353();
        arg0.field_2758[arg0.field_2759++] = var1.getFlags();
        arg0.field_2760[arg0.field_2761++] = var1.getActivity();
        arg0.field_2758[arg0.field_2759++] = var1.getLocationCode();
        arg0.field_2760[arg0.field_2761++] = var1.getLocationName() as string;
        arg0.field_2758[arg0.field_2759++] = var1.getPopulation();
        arg0.field_2758[arg0.field_2759++] = var1.getPing();
        arg0.field_2760[arg0.field_2761++] = var1.getHost();
    } else {
        arg0.field_2758[arg0.field_2759++] = -1;
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2760[arg0.field_2761++] = '';
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2758[arg0.field_2759++] = 0;
        arg0.field_2760[arg0.field_2761++] = '';
    }
};

// 855 obf: bootstrap.cbk._sbn._bbz
ClientScriptOpCode._worldlist_autoworld.execute = (arg0?: ClientScriptState): void => {
    field_6545.method_3806();
};

// 855 obf: bootstrap.cbk._tey._bbz
ClientScriptOpCode._worldlist_switch.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = arg0.field_2760[--arg0.field_2761];
    if (field_6544.getMainState() !== ClientState.field_785 || field_6546.method_3121()) {
        arg0.field_2758[arg0.field_2759++] = 0;
    } else {
        const var3 = field_6544.clientParameters.field_3326.value;
        const var4 = ServerPorts_.method_3800(var3, ServerPorts_.field_3928.field_3929, var1);
        const var5 = ServerPorts_.method_3799(var3, ServerPorts_.field_3928.field_3929, var1);
        arg0.field_2758[arg0.field_2759++] = field_6545.method_3624(var1, var2, var4, var5) ? 1 : 0;
    }
};
