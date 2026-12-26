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

// 780 obf: bootstrap.pd.a
let field_5875: {
    // 780 obf: bootstrap._cjx
    method_2625: () => {
        field_1308: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        method_1323: () => void;
        field_1327: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1322: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1314: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1305: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1307: {
            method_132: (arg0: unknown) => boolean;
            getValue: () => number;
            setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
        };
        method_1318: () => unknown;
        field_1312: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1311: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1315: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1313: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1320: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1306: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1323: { getValue: () => unknown };
        field_1326: { getValue: () => unknown };
        field_1324: { getValue: () => unknown };
        field_1325: { getValue: () => unknown };
        field_1310: { getValue: () => unknown };
        field_1329: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1303: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1331: (arg0: unknown, arg1: unknown) => void;
        method_1328: (arg0: unknown, arg1: unknown) => void;
        method_1329: (arg0: unknown, arg1: unknown) => void;
        method_1330: (arg0: unknown, arg1: unknown) => void;
        field_1328: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        grounDecor: { getValue: () => unknown };
        method_1317: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
    };
    // 780 obf: bootstrap._bk
    field_266: unknown;
    // 780 obf: bootstrap._cnh
    field_1689: typeof MainLogicManager;
    // 780 obf: bootstrap._cmj
    field_3514: typeof ClientWatch;
    // 780 obf: bootstrap._cku
    field_3094: typeof InterfaceManager;
    // 780 obf: bootstrap._bwp
    field_1459: typeof GameStateManager;
    // 780 obf: bootstrap._bo
    js5ResourceProvider: { method_510: () => void };
};
// 780 obf: bootstrap.pd.b
let field_5876: {
    // 780 obf: bootstrap._dyq
    field_1308: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };

    // 780 obf: bootstrap._dzy
    method_1323: () => void;
    // 780 obf: bootstrap._dzw
    field_1327: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 780 obf: bootstrap._dzk
    field_1322: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 780 obf: bootstrap._dzc
    field_1314: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 780 obf: bootstrap._dym
    field_1305: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 780 obf: bootstrap._dyp
    field_1307: {
        method_132: (arg0: unknown) => boolean;
        getValue: () => number;
        setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
    };

    // 780 obf: bootstrap._dya
    method_1318: () => unknown;
    // 780 obf: bootstrap._dyx
    field_1312: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 780 obf: bootstrap._dyw
    field_1311: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 780 obf: bootstrap._dzb
    field_1315: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 780 obf: bootstrap._dyz
    field_1313: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 780 obf: bootstrap._dzh
    field_1320: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 780 obf: bootstrap._dyo
    field_1306: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 780 obf: bootstrap._dzo
    field_1323: { getValue: () => unknown };
    // 780 obf: bootstrap._dzu
    field_1326: { getValue: () => unknown };
    // 780 obf: bootstrap._dzq
    field_1324: { getValue: () => unknown };
    // 780 obf: bootstrap._dzs
    field_1325: { getValue: () => unknown };
    // 780 obf: bootstrap._dyu
    field_1310: { getValue: () => unknown };
    // 780 obf: bootstrap._dzm
    field_1329: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 780 obf: bootstrap._dyi
    field_1303: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 780 obf: bootstrap._eaj
    method_1331: (arg0: unknown, arg1: unknown) => void;

    // 780 obf: bootstrap._eaf
    method_1328: (arg0: unknown, arg1: unknown) => void;

    // 780 obf: bootstrap._eag
    method_1329: (arg0: unknown, arg1: unknown) => void;

    // 780 obf: bootstrap._eah
    method_1330: (arg0: unknown, arg1: unknown) => void;
    // 780 obf: bootstrap._dzl
    field_1328: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 780 obf: bootstrap.grounDecor
    grounDecor: { getValue: () => unknown };

    // 780 obf: bootstrap._dxz
    method_1317: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
};

// 780 obf: bootstrap.pd.c
// 780 obf: bootstrap.pd
export class DetailOptions {
    private constructor() {}

    // 780 obf: bootstrap.pd._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cjx
        method_2625: () => {
            field_1308: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            method_1323: () => void;
            field_1327: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1322: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1314: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1305: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1307: {
                method_132: (arg0: unknown) => boolean;
                getValue: () => number;
                setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
            };
            method_1318: () => unknown;
            field_1312: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1311: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1315: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1313: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1320: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1306: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1323: { getValue: () => unknown };
            field_1326: { getValue: () => unknown };
            field_1324: { getValue: () => unknown };
            field_1325: { getValue: () => unknown };
            field_1310: { getValue: () => unknown };
            field_1329: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1303: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            method_1331: (arg0: unknown, arg1: unknown) => void;
            method_1328: (arg0: unknown, arg1: unknown) => void;
            method_1329: (arg0: unknown, arg1: unknown) => void;
            method_1330: (arg0: unknown, arg1: unknown) => void;
            field_1328: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            grounDecor: { getValue: () => unknown };
            method_1317: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        };
        // 780 obf: bootstrap._bk
        field_266: unknown;
        // 780 obf: bootstrap._cnh
        field_1689: typeof MainLogicManager;
        // 780 obf: bootstrap._cmj
        field_3514: typeof ClientWatch;
        // 780 obf: bootstrap._cku
        field_3094: typeof InterfaceManager;
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: { method_510: () => void };
    }): void {
        field_5875 = arg0;
        field_5876 = field_5875.method_2625();
    }
}

// 780 obf: bootstrap.bfm._qxe._bce
ClientScriptOpCode._detail_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qxo._bce
ClientScriptOpCode._detail_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
};

// 780 obf: bootstrap.bfm._qwc._bce
ClientScriptOpCode._detail_brightness.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5876.field_1308.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qxw._bce
ClientScriptOpCode._detail_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qxv._bce
ClientScriptOpCode._detail_loginvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5876.field_1327.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qxj._bce
ClientScriptOpCode._detail_customcursors.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5876.field_1322.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qxb._bce
ClientScriptOpCode._detail_removeroofs_option_override.execute = (arg0?: ClientScriptState): void => {};

// 780 obf: bootstrap.bfm._sdi._bce
ClientScriptOpCode._detailcanmod_grounddecor.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sdk._bce
ClientScriptOpCode._detailcanmod_spotshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sdl._bce
ClientScriptOpCode._detailcanmod_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._sdm._bce
ClientScriptOpCode._detailcanmod_shadowquality.execute = (arg0: ClientScriptState): void => {
    if (field_5876.field_1314.getValue() === HardShadowsOption.field_264) {
        arg0.field_1998[arg0.field_1999++] = 0;
    } else {
        arg0.field_1998[arg0.field_1999++] = 1;
    }
};

// 780 obf: bootstrap.bfm._sdo._bce
ClientScriptOpCode._detailcanmod_waterdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._sdq._bce
ClientScriptOpCode._detailcanmod_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._sdr._bce
ClientScriptOpCode._detailcanmod_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1305.getValue() === AntialiasingOption.field_264 ? 0 : 1;
};

// 780 obf: bootstrap.bfm._sdt._bce
ClientScriptOpCode._detailcanmod_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sdv._bce
ClientScriptOpCode._detailcanmod_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sdw._bce
ClientScriptOpCode._detailcanmod_bloom.execute = (arg0: ClientScriptState): void => {
    if (!field_5876.field_1307.method_132(field_5875.field_266)) {
        arg0.field_1998[arg0.field_1999++] = 0;
    } else {
        arg0.field_1998[arg0.field_1999++] = 1;
    }
};

// 780 obf: bootstrap.bfm._sdx._bce
ClientScriptOpCode._detailcanmod_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sdy._bce
ClientScriptOpCode._detailcanmod_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sea._bce
ClientScriptOpCode._detailcanmod_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._seb._bce
ClientScriptOpCode._detailcanmod_fog.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sec._bce
ClientScriptOpCode._detailcanmod_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._see._bce
ClientScriptOpCode._detailcanmod_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._seg._bce
ClientScriptOpCode._detailcanmod_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._seh._bce
ClientScriptOpCode._detailcanmod_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._sej._bce
ClientScriptOpCode._detailcanset_grounddecor.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sek._bce
ClientScriptOpCode._detailcanset_spotshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sel._bce
ClientScriptOpCode._detailcanset_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._sen._bce
ClientScriptOpCode._detailcanset_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (field_5876.field_1314.getValue() === HardShadowsOption.field_264) {
        arg0.field_1998[arg0.field_1999++] = 0;
    } else {
        arg0.field_1998[arg0.field_1999++] = 1;
    }
};

// 780 obf: bootstrap.bfm._seo._bce
ClientScriptOpCode._detailcanset_waterdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._sep._bce
ClientScriptOpCode._detailcanset_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._ser._bce
ClientScriptOpCode._detailcanset_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (var1 < AntialiasingQualityOption.LOW || var1 > AntialiasingQualityOption.field_862) {
        arg0.field_1998[arg0.field_1999++] = 0;
    } else {
        arg0.field_1998[arg0.field_1999++] = field_5876.field_1305.getValue() === AntialiasingOption.field_264 ? 0 : 1;
    }
};

// 780 obf: bootstrap.bfm._ses._bce
ClientScriptOpCode._detailcanset_particles.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._seu._bce
ClientScriptOpCode._detailcanset_buildarea.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sew._bce
ClientScriptOpCode._detailcanset_bloom.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (!field_5876.field_1307.method_132(field_5875.field_266)) {
        arg0.field_1998[arg0.field_1999++] = 0;
    } else {
        arg0.field_1998[arg0.field_1999++] = 1;
    }
};

// 780 obf: bootstrap.bfm._sex._bce
ClientScriptOpCode._detailcanset_groundblending.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sez._bce
ClientScriptOpCode._detailcanset_texturing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sfb._bce
ClientScriptOpCode._detailcanset_maxscreensize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sfd._bce
ClientScriptOpCode._detailcanset_fog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sff._bce
ClientScriptOpCode._detailcanset_orthographic.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sfg._bce
ClientScriptOpCode._detailcanset_toolkit_default.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sfh._bce
ClientScriptOpCode._detailcanset_skydetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sfj._bce
ClientScriptOpCode._detailcanset_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._rvi._bce
ClientScriptOpCode._getwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = LockedClientOption.method_67();
};

// 780 obf: bootstrap.bfm._rvk._bce
ClientScriptOpCode._getdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = LockedClientOption.method_67();
};

// 780 obf: bootstrap.bfm._rxz._bce
ClientScriptOpCode._detailget_brightness.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1308.getValue();
};

// 780 obf: bootstrap.bfm._rya._bce
ClientScriptOpCode.field_1984.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.method_1318() === RemoveRoofsOption.field_1287 ? 1 : 0;
};

// 780 obf: bootstrap.bfm._ryb._bce
ClientScriptOpCode._detailget_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1312.getValue();
};

// 780 obf: bootstrap.bfm._ryc._bce
ClientScriptOpCode._detailget_idleanims_many.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._ryd._bce
ClientScriptOpCode._detailget_flickering_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1311.getValue();
};

// 780 obf: bootstrap.bfm._rye._bce
ClientScriptOpCode._detailget_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._ryf._bce
ClientScriptOpCode._detailget_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1314.getValue();
};

// 780 obf: bootstrap.bfm._ryh._bce
ClientScriptOpCode._detailget_shadowquality.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1315.getValue();
};

// 780 obf: bootstrap.bfm._ryi._bce
ClientScriptOpCode._detailget_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1313.getValue();
};

// 780 obf: bootstrap.bfm._ryk._bce
ClientScriptOpCode._detailget_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1320.getValue();
};

// 780 obf: bootstrap.bfm._ryl._bce
ClientScriptOpCode._detailget_fog_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = LockedClientOption.getFogOnValue();
};

// 780 obf: bootstrap.bfm._rym._bce
ClientScriptOpCode._detailget_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1305.getValue();
};

// 780 obf: bootstrap.bfm._ryn._bce
ClientScriptOpCode._detailget_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1306.getValue();
};

// 780 obf: bootstrap.bfm._ryp._bce
ClientScriptOpCode._detailget_stereo.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = LockedClientOption.getStereoValue();
};

// 780 obf: bootstrap.bfm._ryr._bce
ClientScriptOpCode._detailget_soundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1323.getValue() as number;
};

// 780 obf: bootstrap.bfm._rys._bce
ClientScriptOpCode._detailget_musicvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1326.getValue() as number;
};

// 780 obf: bootstrap.bfm._ryu._bce
ClientScriptOpCode._detailget_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1324.getValue() as number;
};

// 780 obf: bootstrap.bfm._ryw._bce
ClientScriptOpCode._detailget_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = LockedClientOption.getParticlesValue();
};

// 780 obf: bootstrap.bfm._ryx._bce
ClientScriptOpCode._detailget_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._ryz._bce
ClientScriptOpCode._detailget_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = LockedClientOption.getBuildAreaValue();
};

// 780 obf: bootstrap.bfm._rzb._bce
ClientScriptOpCode._detailget_bloom.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1307.getValue();
};

// 780 obf: bootstrap.bfm._rzd._bce
ClientScriptOpCode._detailget_customcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1322.getValue();
};

// 780 obf: bootstrap.bfm._rzf._bce
ClientScriptOpCode._detailget_idleanims.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._rzg._bce
ClientScriptOpCode._detailget_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1312.getValue();
};

// 780 obf: bootstrap.bfm._rzh._bce
ClientScriptOpCode._detailget_toolkit.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._rzi._bce
ClientScriptOpCode._detailget_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = LockedClientOption.getDefaultToolkitValue();
};

// 780 obf: bootstrap.bfm._rzk._bce
ClientScriptOpCode._detailget_cpuusage.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = LockedClientOption.getCPUUsageValue();
};

// 780 obf: bootstrap.bfm._rzm._bce
ClientScriptOpCode._detailget_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = LockedClientOption.getTexturingValue();
};

// 780 obf: bootstrap.bfm._rzo._bce
ClientScriptOpCode._detailget_performance_metric.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._rzp._bce
ClientScriptOpCode._detailget_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 1;
};

// 780 obf: bootstrap.bfm._rzr._bce
ClientScriptOpCode._detailget_speechvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1325.getValue() as number;
};

// 780 obf: bootstrap.bfm._rzs._bce
ClientScriptOpCode._detailget_loginvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1327.getValue();
};

// 780 obf: bootstrap.bfm._rzu._bce
ClientScriptOpCode._detailget_safemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = LockedClientOption.getSafeModeValue();
};

// 780 obf: bootstrap.bfm._rzv._bce
ClientScriptOpCode._detailget_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._rzw._bce
ClientScriptOpCode._detailget_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = LockedClientOption.getOrthographicValue();
};

// 780 obf: bootstrap.bfm._rzx._bce
ClientScriptOpCode._detailget_canchoosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._rzz._bce
ClientScriptOpCode._detailget_chosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._sad._bce
ClientScriptOpCode._detailget_drawdistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1310.getValue() as number;
};

// 780 obf: bootstrap.bfm._sab._bce
ClientScriptOpCode._detailget_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = LockedClientOption.getSkyDetailValue();
};

// 780 obf: bootstrap.bfm._saj._bce
ClientScriptOpCode._detailget_diskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1329.getValue();
};

// 780 obf: bootstrap.bfm._sae._bce
ClientScriptOpCode._detailget_maxdiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = DiskCacheSizeOption.field_852;
};

// 780 obf: bootstrap.bfm._sag._bce
ClientScriptOpCode._detailget_mindiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = DiskCacheSizeOption.field_850;
};

// 780 obf: bootstrap.bfm._sah._bce
ClientScriptOpCode._detailget_recommendeddiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = DiskCacheSizeOption.field_851;
};

// 780 obf: bootstrap.bfm._sak._bce
ClientScriptOpCode._detailget_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1303.getValue();
};

// 780 obf: bootstrap.bfm._rvd._bce
ClientScriptOpCode._fullscreen_enter.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._qrm._bce
ClientScriptOpCode._fullscreen_exit.execute = (arg0?: ClientScriptState): void => {};

// 780 obf: bootstrap.bfm._rve._bce
ClientScriptOpCode._fullscreen_modecount.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._rvg._bce
ClientScriptOpCode._fullscreen_getmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    arg0.field_1998[arg0.field_1999++] = 0;
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._rvh._bce
ClientScriptOpCode._fullscreen_lastmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = -1;
};

// 780 obf: bootstrap.bfm._sda._bce
ClientScriptOpCode._autosetup_dosetup.execute = (arg0: ClientScriptState): void => {
    field_5876.method_1331(field_5875.field_266, field_5875.field_1689.method_2637());
    arg0.field_1998[arg0.field_1999++] = 1;
    arg0.field_1998[arg0.field_1999++] = -1;
};

// 780 obf: bootstrap.bfm._qzh._bce
ClientScriptOpCode._autosetup_sethigh.execute = (arg0?: ClientScriptState): void => {
    field_5876.method_1328(field_5875.field_266, field_5875.field_1689.method_2637());
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qzi._bce
ClientScriptOpCode._autosetup_setmedium.execute = (arg0?: ClientScriptState): void => {
    field_5876.method_1329(field_5875.field_266, field_5875.field_1689.method_2637());
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qzk._bce
ClientScriptOpCode._autosetup_setlow.execute = (arg0?: ClientScriptState): void => {
    field_5876.method_1330(field_5875.field_266, field_5875.field_1689.method_2637());
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};
// 780 obf: bootstrap.bfm._qzm._bce
ClientScriptOpCode._autosetup_setmin.execute = ClientScriptOpCode._autosetup_setlow.execute;

// 780 obf: bootstrap.bfm._qzn._bce
ClientScriptOpCode._autosetup_setcustom.execute = (arg0?: ClientScriptState): void => {
    field_5876.field_1328.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), 0);
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qzo._bce
ClientScriptOpCode._autosetup_blackflaglast.execute = (arg0?: ClientScriptState): void => {};

// 780 obf: bootstrap.bfm._sdb._bce
ClientScriptOpCode._autosetup_getlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = field_5876.field_1328.getValue();
};

// 780 obf: bootstrap.bfm._rhu._bce
ClientScriptOpCode._profile_cpu.execute = (arg0: ClientScriptState): void => {
    arg0.field_1998[arg0.field_1999++] = 0;
};

// 780 obf: bootstrap.bfm._qro._bce
ClientScriptOpCode._setwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qrp._bce
ClientScriptOpCode._setdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qse._bce
ClientScriptOpCode._setdefaultcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    field_5875.field_3094.method_2740(arg0.field_1998[arg0.field_1999]);
    field_5875.field_3094.method_2743(arg0.field_1998[arg0.field_1999 + 1]);
};

// 780 obf: bootstrap.bfm._qsf._bce
ClientScriptOpCode._sethardcodedopcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_1999 -= 2;
    field_5875.field_3094.method_2738(arg0.field_1998[arg0.field_1999]);
    field_5875.field_3094.method_2739(arg0.field_1998[arg0.field_1999 + 1]);
};

// 780 obf: bootstrap.bfm._qya._bce
ClientScriptOpCode._detail_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5876.field_1303.getValue();
    if (var1 !== var2) {
        field_5876.field_1303.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
        field_5876.method_1323();
        field_5875.field_3514.method_3176(false);
        field_5875.field_1689.method_2656();
    }
};

// 780 obf: bootstrap.bfm._qwr._bce
ClientScriptOpCode._detail_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5876.field_1305.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
    field_5875.field_3514.method_3183();
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qwt._bce
ClientScriptOpCode._detail_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5876.field_1306.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
    field_5875.field_3514.method_3183();
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qxh._bce
ClientScriptOpCode._detail_bloom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    if (var1 !== 0 && !field_5876.field_1307.method_132(field_5875.field_266)) {
        return;
    }
    field_5876.field_1307.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qxf._bce
ClientScriptOpCode._detail_buildarea.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qxp._bce
ClientScriptOpCode._detail_cpuusage.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qwg._bce
ClientScriptOpCode._detail_flickering_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5876.field_1311.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qwp._bce
ClientScriptOpCode._detail_fog_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qxm._bce
ClientScriptOpCode._detail_groundblending.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qwe._bce
ClientScriptOpCode._detail_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_5876.grounDecor.getValue();
    if (var1 !== var2) {
        field_5876.field_1312.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
        field_5876.method_1323();
        field_5875.field_3514.method_3176(false);
        field_5875.field_1689.method_2656();
    }
};

// 780 obf: bootstrap.bfm._qwj._bce
ClientScriptOpCode._detail_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5876.field_1314.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qwl._bce
ClientScriptOpCode._detail_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5876.field_1315.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qxk._bce
ClientScriptOpCode._detail_idleanims.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qwf._bce
ClientScriptOpCode._detail_idleanims_many.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qwm._bce
ClientScriptOpCode._detail_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5876.field_1313.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qxs._bce
ClientScriptOpCode._detail_maxscreensize.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qxc._bce
ClientScriptOpCode._detail_particles.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qwd._bce
ClientScriptOpCode.field_1911.execute = (arg0: ClientScriptState): void => {
    field_5876.method_1317(
        field_5875.field_266,
        field_5875.field_1689.method_2637(),
        arg0.field_1998[--arg0.field_1999] === 1 ? RemoveRoofsOption.field_1287 : RemoveRoofsOption.field_1286
    );
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qxz._bce
ClientScriptOpCode._detail_skydetail.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qxy._bce
ClientScriptOpCode._detail_drawdistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5875.field_1459.method_3184(var1);
};

// 780 obf: bootstrap.bfm._qwi._bce
ClientScriptOpCode._detail_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qwv._bce
ClientScriptOpCode._detail_stereo.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qxq._bce
ClientScriptOpCode._detail_texturing.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qxn._bce
ClientScriptOpCode._detail_toolkit.execute = (arg0: ClientScriptState): void => {
    --arg0.field_1999;
};

// 780 obf: bootstrap.bfm._qwo._bce
ClientScriptOpCode._detail_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5876.field_1320.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};

// 780 obf: bootstrap.bfm._qyc._bce
ClientScriptOpCode._detail_diskcachesize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    field_5876.field_1329.setValue(field_5875.field_266, field_5875.field_1689.method_2637(), var1);
    Js5Archive.method_430(var1);
    field_5875.js5ResourceProvider.method_510();
    field_5876.method_1323();
    field_5875.field_3514.method_3176(false);
};
