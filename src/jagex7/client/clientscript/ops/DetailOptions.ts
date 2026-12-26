import type { InterfaceManager } from '../../interface/InterfaceManager';
import type { GameStateManager } from '../../GameStateManager';
import type { ClientWatch } from '../../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import { AntialiasingOption } from '../../../game/runetek5/clientoptions/options/AntialiasingOption';
import { AntialiasingQualityOption } from '../../../game/runetek5/clientoptions/options/AntialiasingQualityOption';
import { DiskCacheSizeOption } from '../../../game/runetek5/clientoptions/options/DiskCacheSizeOption';
import { HardShadowsOption } from '../../../game/runetek5/clientoptions/options/HardShadowsOption';
import { LockedClientOption } from '../../../game/runetek5/clientoptions/options/LockedClientOption';
import { RemoveRoofsOption } from '../../../game/runetek5/clientoptions/options/RemoveRoofsOption';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.bxx.a
let field_5850: {
    // 854 obf: bootstrap._cld
    method_1704: () => {
        field_1413: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        method_1359: () => void;
        field_1432: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1427: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1419: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1410: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1412: {
            method_529: (arg0: unknown) => boolean;
            getValue: () => number;
            setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
        };
        method_1354: () => unknown;
        field_1417: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1416: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1420: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1418: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1425: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1411: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1428: { getValue: () => unknown };
        field_1431: { getValue: () => unknown };
        field_1429: { getValue: () => unknown };
        field_1430: { getValue: () => unknown };
        field_1415: { getValue: () => unknown };
        field_974: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1408: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1366: (arg0: unknown, arg1: unknown) => void;
        method_1363: (arg0: unknown, arg1: unknown) => void;
        method_1364: (arg0: unknown, arg1: unknown) => void;
        method_1365: (arg0: unknown, arg1: unknown) => void;
        field_1433: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        grounDecor: { getValue: () => unknown };
        method_1353: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
    };
    // 854 obf: bootstrap._bi
    field_261: unknown;
    // 854 obf: bootstrap._coq
    field_2582: typeof MainLogicManager;
    // 854 obf: bootstrap._cou
    field_2904: typeof ClientWatch;
    // 854 obf: bootstrap._cpi
    interfaceManager: typeof InterfaceManager;
    // 854 obf: bootstrap._bwz
    field_2329: typeof GameStateManager;
    // 854 obf: bootstrap._bj
    js5ResourceProvider: { method_547: () => void };
};
// 854 obf: bootstrap.bxx.b
let field_5851: {
    // 854 obf: bootstrap._eas
    field_1413: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };

    // 854 obf: bootstrap._ebz
    method_1359: () => void;
    // 854 obf: bootstrap._ebx
    field_1432: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 854 obf: bootstrap._ebn
    field_1427: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 854 obf: bootstrap._ebd
    field_1419: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 854 obf: bootstrap._eao
    field_1410: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 854 obf: bootstrap._eaq
    field_1412: {
        method_529: (arg0: unknown) => boolean;
        getValue: () => number;
        setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
    };

    // 854 obf: bootstrap._ead
    method_1354: () => unknown;
    // 854 obf: bootstrap._eay
    field_1417: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 854 obf: bootstrap._eaw
    field_1416: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 854 obf: bootstrap._ebc
    field_1420: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 854 obf: bootstrap._eaz
    field_1418: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 854 obf: bootstrap._ebk
    field_1425: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 854 obf: bootstrap._eap
    field_1411: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 854 obf: bootstrap._ebt
    field_1428: { getValue: () => unknown };
    // 854 obf: bootstrap._ebw
    field_1431: { getValue: () => unknown };
    // 854 obf: bootstrap._ebu
    field_1429: { getValue: () => unknown };
    // 854 obf: bootstrap._ebv
    field_1430: { getValue: () => unknown };
    // 854 obf: bootstrap._eav
    field_1415: { getValue: () => unknown };
    // 854 obf: bootstrap._ebq
    field_974: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 854 obf: bootstrap._eak
    field_1408: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 854 obf: bootstrap._ecm
    method_1366: (arg0: unknown, arg1: unknown) => void;

    // 854 obf: bootstrap._ech
    method_1363: (arg0: unknown, arg1: unknown) => void;

    // 854 obf: bootstrap._eci
    method_1364: (arg0: unknown, arg1: unknown) => void;

    // 854 obf: bootstrap._eck
    method_1365: (arg0: unknown, arg1: unknown) => void;
    // 854 obf: bootstrap._ebo
    field_1433: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 854 obf: bootstrap.grounDecor
    grounDecor: { getValue: () => unknown };

    // 854 obf: bootstrap._eab
    method_1353: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
};

// 854 obf: bootstrap.bxx.c
// 854 obf: bootstrap.bxx
export class DetailOptions {
    private constructor() {}

    // 854 obf: bootstrap.bxx._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cld
        method_1704: () => {
            field_1413: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            method_1359: () => void;
            field_1432: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1427: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1419: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1410: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1412: {
                method_529: (arg0: unknown) => boolean;
                getValue: () => number;
                setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
            };
            method_1354: () => unknown;
            field_1417: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1416: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1420: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1418: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1425: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1411: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1428: { getValue: () => unknown };
            field_1431: { getValue: () => unknown };
            field_1429: { getValue: () => unknown };
            field_1430: { getValue: () => unknown };
            field_1415: { getValue: () => unknown };
            field_974: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1408: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            method_1366: (arg0: unknown, arg1: unknown) => void;
            method_1363: (arg0: unknown, arg1: unknown) => void;
            method_1364: (arg0: unknown, arg1: unknown) => void;
            method_1365: (arg0: unknown, arg1: unknown) => void;
            field_1433: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            grounDecor: { getValue: () => unknown };
            method_1353: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        };
        // 854 obf: bootstrap._bi
        field_261: unknown;
        // 854 obf: bootstrap._coq
        field_2582: typeof MainLogicManager;
        // 854 obf: bootstrap._cou
        field_2904: typeof ClientWatch;
        // 854 obf: bootstrap._cpi
        interfaceManager: typeof InterfaceManager;
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: { method_547: () => void };
    }): void {
        field_5850 = arg0;
        field_5851 = field_5850.method_1704();
    }
}

// 854 obf: bootstrap.zv._sba._bcb
ClientScriptOpCode._detail_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._sbk._bcb
ClientScriptOpCode._detail_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
};

// 854 obf: bootstrap.zv._rzw._bcb
ClientScriptOpCode._detail_brightness.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5851.field_1413.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._sbr._bcb
ClientScriptOpCode._detail_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._sbq._bcb
ClientScriptOpCode._detail_loginvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5851.field_1432.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._sbe._bcb
ClientScriptOpCode._detail_customcursors.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5851.field_1427.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._say._bcb
ClientScriptOpCode._detail_removeroofs_option_override.execute = (arg0?: ClientScriptState): void => {};

// 854 obf: bootstrap.zv._tht._bcb
ClientScriptOpCode._detailcanmod_grounddecor.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._thv._bcb
ClientScriptOpCode._detailcanmod_spotshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._thw._bcb
ClientScriptOpCode._detailcanmod_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 1;
};

// 854 obf: bootstrap.zv._thy._bcb
ClientScriptOpCode._detailcanmod_shadowquality.execute = (arg0: ClientScriptState): void => {
    if (field_5851.field_1419.getValue() === HardShadowsOption.field_568) {
        arg0.field_2643[arg0.field_2644++] = 0;
    } else {
        arg0.field_2643[arg0.field_2644++] = 1;
    }
};

// 854 obf: bootstrap.zv._tia._bcb
ClientScriptOpCode._detailcanmod_waterdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 1;
};

// 854 obf: bootstrap.zv._tib._bcb
ClientScriptOpCode._detailcanmod_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 1;
};

// 854 obf: bootstrap.zv._tid._bcb
ClientScriptOpCode._detailcanmod_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1410.getValue() === AntialiasingOption.field_568 ? 0 : 1;
};

// 854 obf: bootstrap.zv._tie._bcb
ClientScriptOpCode._detailcanmod_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tif._bcb
ClientScriptOpCode._detailcanmod_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tig._bcb
ClientScriptOpCode._detailcanmod_bloom.execute = (arg0: ClientScriptState): void => {
    if (!field_5851.field_1412.method_529(field_5850.field_261)) {
        arg0.field_2643[arg0.field_2644++] = 0;
    } else {
        arg0.field_2643[arg0.field_2644++] = 1;
    }
};

// 854 obf: bootstrap.zv._tii._bcb
ClientScriptOpCode._detailcanmod_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tij._bcb
ClientScriptOpCode._detailcanmod_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tik._bcb
ClientScriptOpCode._detailcanmod_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tim._bcb
ClientScriptOpCode._detailcanmod_fog.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tio._bcb
ClientScriptOpCode._detailcanmod_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tiq._bcb
ClientScriptOpCode._detailcanmod_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tis._bcb
ClientScriptOpCode._detailcanmod_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tiu._bcb
ClientScriptOpCode._detailcanmod_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 1;
};

// 854 obf: bootstrap.zv._tiv._bcb
ClientScriptOpCode._detailcanset_grounddecor.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tiw._bcb
ClientScriptOpCode._detailcanset_spotshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tix._bcb
ClientScriptOpCode._detailcanset_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 1;
};

// 854 obf: bootstrap.zv._tiy._bcb
ClientScriptOpCode._detailcanset_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (field_5851.field_1419.getValue() === HardShadowsOption.field_568) {
        arg0.field_2643[arg0.field_2644++] = 0;
    } else {
        arg0.field_2643[arg0.field_2644++] = 1;
    }
};

// 854 obf: bootstrap.zv._tja._bcb
ClientScriptOpCode._detailcanset_waterdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 1;
};

// 854 obf: bootstrap.zv._tjb._bcb
ClientScriptOpCode._detailcanset_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 1;
};

// 854 obf: bootstrap.zv._tjc._bcb
ClientScriptOpCode._detailcanset_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (var1 < AntialiasingQualityOption.LOW || var1 > AntialiasingQualityOption.field_569) {
        arg0.field_2643[arg0.field_2644++] = 0;
    } else {
        arg0.field_2643[arg0.field_2644++] = field_5851.field_1410.getValue() === AntialiasingOption.field_568 ? 0 : 1;
    }
};

// 854 obf: bootstrap.zv._tjd._bcb
ClientScriptOpCode._detailcanset_particles.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tje._bcb
ClientScriptOpCode._detailcanset_buildarea.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tjg._bcb
ClientScriptOpCode._detailcanset_bloom.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (!field_5851.field_1412.method_529(field_5850.field_261)) {
        arg0.field_2643[arg0.field_2644++] = 0;
    } else {
        arg0.field_2643[arg0.field_2644++] = 1;
    }
};

// 854 obf: bootstrap.zv._tjh._bcb
ClientScriptOpCode._detailcanset_groundblending.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tji._bcb
ClientScriptOpCode._detailcanset_texturing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tjj._bcb
ClientScriptOpCode._detailcanset_maxscreensize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tjl._bcb
ClientScriptOpCode._detailcanset_fog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tjn._bcb
ClientScriptOpCode._detailcanset_orthographic.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tjo._bcb
ClientScriptOpCode._detailcanset_toolkit_default.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tjq._bcb
ClientScriptOpCode._detailcanset_skydetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tjs._bcb
ClientScriptOpCode._detailcanset_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 1;
};

// 854 obf: bootstrap.zv._szp._bcb
ClientScriptOpCode._getwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = LockedClientOption.method_1344();
};

// 854 obf: bootstrap.zv._szq._bcb
ClientScriptOpCode._getdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = LockedClientOption.method_1344();
};

// 854 obf: bootstrap.zv._tco._bcb
ClientScriptOpCode._detailget_brightness.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1413.getValue();
};

// 854 obf: bootstrap.zv._tcq._bcb
ClientScriptOpCode._detailget_removeroofs_option.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.method_1354() == RemoveRoofsOption.field_1407 ? 3 : 1;
};

// 854 obf: bootstrap.zv._tcs._bcb
ClientScriptOpCode._detailget_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1417.getValue();
};

// 854 obf: bootstrap.zv._tct._bcb
ClientScriptOpCode._detailget_idleanims_many.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 1;
};

// 854 obf: bootstrap.zv._tcv._bcb
ClientScriptOpCode._detailget_flickering_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1416.getValue();
};

// 854 obf: bootstrap.zv._tcw._bcb
ClientScriptOpCode._detailget_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tcx._bcb
ClientScriptOpCode._detailget_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1419.getValue();
};

// 854 obf: bootstrap.zv._tcz._bcb
ClientScriptOpCode._detailget_shadowquality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1420.getValue();
};

// 854 obf: bootstrap.zv._tda._bcb
ClientScriptOpCode._detailget_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1418.getValue();
};

// 854 obf: bootstrap.zv._tdb._bcb
ClientScriptOpCode._detailget_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1425.getValue();
};

// 854 obf: bootstrap.zv._tdc._bcb
ClientScriptOpCode._detailget_fog_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = LockedClientOption.getFogOnValue();
};

// 854 obf: bootstrap.zv._tdd._bcb
ClientScriptOpCode._detailget_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1410.getValue();
};

// 854 obf: bootstrap.zv._tdf._bcb
ClientScriptOpCode._detailget_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1411.getValue();
};

// 854 obf: bootstrap.zv._tdg._bcb
ClientScriptOpCode._detailget_stereo.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = LockedClientOption.getStereoValue();
};

// 854 obf: bootstrap.zv._tdh._bcb
ClientScriptOpCode._detailget_soundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1428.getValue() as number;
};

// 854 obf: bootstrap.zv._tdi._bcb
ClientScriptOpCode._detailget_musicvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1431.getValue() as number;
};

// 854 obf: bootstrap.zv._tdk._bcb
ClientScriptOpCode._detailget_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1429.getValue() as number;
};

// 854 obf: bootstrap.zv._tdl._bcb
ClientScriptOpCode._detailget_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = LockedClientOption.getParticlesValue();
};

// 854 obf: bootstrap.zv._tdm._bcb
ClientScriptOpCode._detailget_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tdo._bcb
ClientScriptOpCode._detailget_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = LockedClientOption.getBuildAreaValue();
};

// 854 obf: bootstrap.zv._tdp._bcb
ClientScriptOpCode._detailget_bloom.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1412.getValue();
};

// 854 obf: bootstrap.zv._tdr._bcb
ClientScriptOpCode._detailget_customcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1427.getValue();
};

// 854 obf: bootstrap.zv._tds._bcb
ClientScriptOpCode._detailget_idleanims.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 1;
};

// 854 obf: bootstrap.zv._tdt._bcb
ClientScriptOpCode._detailget_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1417.getValue();
};

// 854 obf: bootstrap.zv._tdv._bcb
ClientScriptOpCode._detailget_toolkit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 1;
};

// 854 obf: bootstrap.zv._tdx._bcb
ClientScriptOpCode._detailget_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = LockedClientOption.getDefaultToolkitValue();
};

// 854 obf: bootstrap.zv._tdy._bcb
ClientScriptOpCode._detailget_cpuusage.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = LockedClientOption.getCPUUsageValue();
};

// 854 obf: bootstrap.zv._tea._bcb
ClientScriptOpCode._detailget_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = LockedClientOption.getTexturingValue();
};

// 854 obf: bootstrap.zv._teb._bcb
ClientScriptOpCode._detailget_performance_metric.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tec._bcb
ClientScriptOpCode._detailget_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 1;
};

// 854 obf: bootstrap.zv._ted._bcb
ClientScriptOpCode._detailget_speechvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1430.getValue() as number;
};

// 854 obf: bootstrap.zv._tef._bcb
ClientScriptOpCode._detailget_loginvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1432.getValue();
};

// 854 obf: bootstrap.zv._teg._bcb
ClientScriptOpCode._detailget_safemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = LockedClientOption.getSafeModeValue();
};

// 854 obf: bootstrap.zv._teh._bcb
ClientScriptOpCode._detailget_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tej._bcb
ClientScriptOpCode._detailget_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = LockedClientOption.getOrthographicValue();
};

// 854 obf: bootstrap.zv._tel._bcb
ClientScriptOpCode._detailget_canchoosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._ten._bcb
ClientScriptOpCode._detailget_chosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._teq._bcb
ClientScriptOpCode._detailget_drawdistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1415.getValue() as number;
};

// 854 obf: bootstrap.zv._teo._bcb
ClientScriptOpCode._detailget_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = LockedClientOption.getSkyDetailValue();
};

// 854 obf: bootstrap.zv._tev._bcb
ClientScriptOpCode._detailget_diskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_974.getValue();
};

// 854 obf: bootstrap.zv._tes._bcb
ClientScriptOpCode._detailget_maxdiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = DiskCacheSizeOption.maxDiskCacheSize;
};

// 854 obf: bootstrap.zv._tet._bcb
ClientScriptOpCode._detailget_mindiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = DiskCacheSizeOption.minDiskCacheSize;
};

// 854 obf: bootstrap.zv._teu._bcb
ClientScriptOpCode._detailget_recommendeddiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = DiskCacheSizeOption.recommendedDiskCacheSize;
};

// 854 obf: bootstrap.zv._tew._bcb
ClientScriptOpCode._detailget_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1408.getValue();
};

// 854 obf: bootstrap.zv._szj._bcb
ClientScriptOpCode._fullscreen_enter.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._rul._bcb
ClientScriptOpCode._fullscreen_exit.execute = (arg0?: ClientScriptState): void => {};

// 854 obf: bootstrap.zv._szl._bcb
ClientScriptOpCode._fullscreen_modecount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._szm._bcb
ClientScriptOpCode._fullscreen_getmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = 0;
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._szo._bcb
ClientScriptOpCode._fullscreen_lastmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._thn._bcb
ClientScriptOpCode._autosetup_dosetup.execute = (arg0: ClientScriptState): void => {
    field_5851.method_1366(field_5850.field_261, field_5850.field_2582.method_2194());
    arg0.field_2643[arg0.field_2644++] = 1;
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._sdf._bcb
ClientScriptOpCode._autosetup_sethigh.execute = (arg0?: ClientScriptState): void => {
    field_5851.method_1363(field_5850.field_261, field_5850.field_2582.method_2194());
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._sdg._bcb
ClientScriptOpCode._autosetup_setmedium.execute = (arg0?: ClientScriptState): void => {
    field_5851.method_1364(field_5850.field_261, field_5850.field_2582.method_2194());
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._sdi._bcb
ClientScriptOpCode._autosetup_setlow.execute = (arg0?: ClientScriptState): void => {
    field_5851.method_1365(field_5850.field_261, field_5850.field_2582.method_2194());
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};
// 854 obf: bootstrap.zv._sdk._bcb
ClientScriptOpCode._autosetup_setmin.execute = ClientScriptOpCode._autosetup_setlow.execute;

// 854 obf: bootstrap.zv._sdl._bcb
ClientScriptOpCode._autosetup_setcustom.execute = (arg0?: ClientScriptState): void => {
    field_5851.field_1433.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), 0);
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._sdn._bcb
ClientScriptOpCode._autosetup_blackflaglast.execute = (arg0?: ClientScriptState): void => {};

// 854 obf: bootstrap.zv._tho._bcb
ClientScriptOpCode._autosetup_getlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_5851.field_1433.getValue();
};

// 854 obf: bootstrap.zv._sla._bcb
ClientScriptOpCode._profile_cpu.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._rum._bcb
ClientScriptOpCode._setwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._run._bcb
ClientScriptOpCode._setdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._rvd._bcb
ClientScriptOpCode._setdefaultcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    field_5850.interfaceManager.method_2348(arg0.field_2643[arg0.field_2644]);
    field_5850.interfaceManager.method_2349(arg0.field_2643[arg0.field_2644 + 1]);
};

// 854 obf: bootstrap.zv._rve._bcb
ClientScriptOpCode._sethardcodedopcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    field_5850.interfaceManager.method_2350(arg0.field_2643[arg0.field_2644]);
    field_5850.interfaceManager.method_2351(arg0.field_2643[arg0.field_2644 + 1]);
};

// 854 obf: bootstrap.zv._sbv._bcb
ClientScriptOpCode._detail_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_5851.field_1408.getValue();
    if (var1 !== var2) {
        field_5851.field_1408.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
        field_5851.method_1359();
        field_5850.field_2904.method_2346(false);
        field_5850.field_2582.method_2345();
    }
};

// 854 obf: bootstrap.zv._sap._bcb
ClientScriptOpCode._detail_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5851.field_1410.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
    field_5850.field_2904.method_2347();
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._saq._bcb
ClientScriptOpCode._detail_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5851.field_1411.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
    field_5850.field_2904.method_2347();
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._sbd._bcb
ClientScriptOpCode._detail_bloom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    if (var1 !== 0 && !field_5851.field_1412.method_529(field_5850.field_261)) {
        return;
    }
    field_5851.field_1412.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._sbc._bcb
ClientScriptOpCode._detail_buildarea.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._sbl._bcb
ClientScriptOpCode._detail_cpuusage.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._sad._bcb
ClientScriptOpCode._detail_flickering_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5851.field_1416.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._san._bcb
ClientScriptOpCode._detail_fog_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._sbi._bcb
ClientScriptOpCode._detail_groundblending.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._saa._bcb
ClientScriptOpCode._detail_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_5851.grounDecor.getValue();
    if (var1 !== var2) {
        field_5851.field_1417.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
        field_5851.method_1359();
        field_5850.field_2904.method_2346(false);
        field_5850.field_2582.method_2345();
    }
};

// 854 obf: bootstrap.zv._sah._bcb
ClientScriptOpCode._detail_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5851.field_1419.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._sai._bcb
ClientScriptOpCode._detail_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5851.field_1420.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._sbg._bcb
ClientScriptOpCode._detail_idleanims.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._sab._bcb
ClientScriptOpCode._detail_idleanims_many.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._saj._bcb
ClientScriptOpCode._detail_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5851.field_1418.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._sbo._bcb
ClientScriptOpCode._detail_maxscreensize.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._saz._bcb
ClientScriptOpCode._detail_particles.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._rzy._bcb
ClientScriptOpCode._detail_removeroofs_option.execute = (arg0: ClientScriptState): void => {
    field_5851.method_1353(
        field_5850.field_261,
        field_5850.field_2582.method_2194(),
        arg0.field_2643[--arg0.field_2644] === 3 ? RemoveRoofsOption.field_1407 : RemoveRoofsOption.field_1406
    );
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._sbu._bcb
ClientScriptOpCode._detail_skydetail.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._sbs._bcb
ClientScriptOpCode._detail_drawdistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5850.field_2329.method_2352(var1);
};

// 854 obf: bootstrap.zv._saf._bcb
ClientScriptOpCode._detail_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._sar._bcb
ClientScriptOpCode._detail_stereo.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._sbn._bcb
ClientScriptOpCode._detail_texturing.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._sbj._bcb
ClientScriptOpCode._detail_toolkit.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2644;
};

// 854 obf: bootstrap.zv._sal._bcb
ClientScriptOpCode._detail_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5851.field_1425.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};

// 854 obf: bootstrap.zv._sbw._bcb
ClientScriptOpCode._detail_diskcachesize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    field_5851.field_974.setValue(field_5850.field_261, field_5850.field_2582.method_2194(), var1);
    Js5Archive.method_539(var1);
    field_5850.js5ResourceProvider.method_547();
    field_5851.method_1359();
    field_5850.field_2904.method_2346(false);
};
