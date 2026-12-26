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

// 855 obf: bootstrap.bvj.a
let field_6564: {
    // 855 obf: bootstrap._ckn
    method_1315: () => {
        field_1907: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        method_1644: () => void;
        field_1926: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1921: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1913: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1904: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1906: {
            method_131: (arg0: unknown) => boolean;
            getValue: () => number;
            setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
        };
        method_1640: () => unknown;
        field_1911: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1910: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1914: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1912: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1919: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1905: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1922: { getValue: () => unknown };
        field_1925: { getValue: () => unknown };
        field_1923: { getValue: () => unknown };
        field_1924: { getValue: () => unknown };
        field_1909: { getValue: () => unknown };
        field_1867: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1902: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1651: (arg0: unknown, arg1: unknown) => void;
        method_1648: (arg0: unknown, arg1: unknown) => void;
        method_1649: (arg0: unknown, arg1: unknown) => void;
        method_1650: (arg0: unknown, arg1: unknown) => void;
        field_1927: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        grounDecor: { getValue: () => unknown };
        method_1639: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
    };
    // 855 obf: bootstrap._bi
    field_129: unknown;
    // 855 obf: bootstrap._cnr
    field_2774: typeof MainLogicManager;
    // 855 obf: bootstrap._cnv
    field_3616: typeof ClientWatch;
    // 855 obf: bootstrap._coj
    interfaceManager: typeof InterfaceManager;
    // 855 obf: bootstrap._bwq
    field_1322: typeof GameStateManager;
    // 855 obf: bootstrap._bj
    js5ResourceProvider: { method_127: () => void };
};
// 855 obf: bootstrap.bvj.b
let field_6565: {
    // 855 obf: bootstrap._dzz
    field_1907: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };

    // 855 obf: bootstrap._ebi
    method_1644: () => void;
    // 855 obf: bootstrap._ebg
    field_1926: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 855 obf: bootstrap._eat
    field_1921: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 855 obf: bootstrap._eaj
    field_1913: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 855 obf: bootstrap._dzv
    field_1904: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 855 obf: bootstrap._dzy
    field_1906: {
        method_131: (arg0: unknown) => boolean;
        getValue: () => number;
        setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
    };

    // 855 obf: bootstrap._dzm
    method_1640: () => unknown;
    // 855 obf: bootstrap._eaf
    field_1911: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 855 obf: bootstrap._eae
    field_1910: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 855 obf: bootstrap._eai
    field_1914: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 855 obf: bootstrap._eag
    field_1912: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 855 obf: bootstrap._eaq
    field_1919: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 855 obf: bootstrap._dzx
    field_1905: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 855 obf: bootstrap._eba
    field_1922: { getValue: () => unknown };
    // 855 obf: bootstrap._ebe
    field_1925: { getValue: () => unknown };
    // 855 obf: bootstrap._ebb
    field_1923: { getValue: () => unknown };
    // 855 obf: bootstrap._ebd
    field_1924: { getValue: () => unknown };
    // 855 obf: bootstrap._eac
    field_1909: { getValue: () => unknown };
    // 855 obf: bootstrap._eax
    field_1867: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 855 obf: bootstrap._dzt
    field_1902: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 855 obf: bootstrap._ebw
    method_1651: (arg0: unknown, arg1: unknown) => void;

    // 855 obf: bootstrap._ebr
    method_1648: (arg0: unknown, arg1: unknown) => void;

    // 855 obf: bootstrap._ebt
    method_1649: (arg0: unknown, arg1: unknown) => void;

    // 855 obf: bootstrap._ebu
    method_1650: (arg0: unknown, arg1: unknown) => void;
    // 855 obf: bootstrap._eav
    field_1927: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 855 obf: bootstrap.grounDecor
    grounDecor: { getValue: () => unknown };

    // 855 obf: bootstrap._dzl
    method_1639: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
};

// 855 obf: bootstrap.bvj.c
// 855 obf: bootstrap.bvj
export class DetailOptions {
    private constructor() {}

    // 855 obf: bootstrap.bvj._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._ckn
        method_1315: () => {
            field_1907: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            method_1644: () => void;
            field_1926: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1921: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1913: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1904: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1906: {
                method_131: (arg0: unknown) => boolean;
                getValue: () => number;
                setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
            };
            method_1640: () => unknown;
            field_1911: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1910: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1914: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1912: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1919: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1905: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1922: { getValue: () => unknown };
            field_1925: { getValue: () => unknown };
            field_1923: { getValue: () => unknown };
            field_1924: { getValue: () => unknown };
            field_1909: { getValue: () => unknown };
            field_1867: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1902: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            method_1651: (arg0: unknown, arg1: unknown) => void;
            method_1648: (arg0: unknown, arg1: unknown) => void;
            method_1649: (arg0: unknown, arg1: unknown) => void;
            method_1650: (arg0: unknown, arg1: unknown) => void;
            field_1927: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            grounDecor: { getValue: () => unknown };
            method_1639: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        };
        // 855 obf: bootstrap._bi
        field_129: unknown;
        // 855 obf: bootstrap._cnr
        field_2774: typeof MainLogicManager;
        // 855 obf: bootstrap._cnv
        field_3616: typeof ClientWatch;
        // 855 obf: bootstrap._coj
        interfaceManager: typeof InterfaceManager;
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: { method_127: () => void };
    }): void {
        field_6564 = arg0;
        field_6565 = field_6564.method_1315();
    }
}

// 855 obf: bootstrap.cbk._sac._bbz
ClientScriptOpCode._detail_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._san._bbz
ClientScriptOpCode._detail_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
};

// 855 obf: bootstrap.cbk._ryy._bbz
ClientScriptOpCode._detail_brightness.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6565.field_1907.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._saz._bbz
ClientScriptOpCode._detail_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._sax._bbz
ClientScriptOpCode._detail_loginvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6565.field_1926.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._sah._bbz
ClientScriptOpCode._detail_customcursors.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6565.field_1921.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._rzy._bbz
ClientScriptOpCode._detail_removeroofs_option_override.execute = (arg0?: ClientScriptState): void => {};

// 855 obf: bootstrap.cbk._thb._bbz
ClientScriptOpCode._detailcanmod_grounddecor.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._thc._bbz
ClientScriptOpCode._detailcanmod_spotshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._the._bbz
ClientScriptOpCode._detailcanmod_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 1;
};

// 855 obf: bootstrap.cbk._thf._bbz
ClientScriptOpCode._detailcanmod_shadowquality.execute = (arg0: ClientScriptState): void => {
    if (field_6565.field_1913.getValue() === HardShadowsOption.field_838) {
        arg0.field_2758[arg0.field_2759++] = 0;
    } else {
        arg0.field_2758[arg0.field_2759++] = 1;
    }
};

// 855 obf: bootstrap.cbk._thg._bbz
ClientScriptOpCode._detailcanmod_waterdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 1;
};

// 855 obf: bootstrap.cbk._thh._bbz
ClientScriptOpCode._detailcanmod_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 1;
};

// 855 obf: bootstrap.cbk._thi._bbz
ClientScriptOpCode._detailcanmod_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1904.getValue() === AntialiasingOption.field_838 ? 0 : 1;
};

// 855 obf: bootstrap.cbk._thj._bbz
ClientScriptOpCode._detailcanmod_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._thk._bbz
ClientScriptOpCode._detailcanmod_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._thl._bbz
ClientScriptOpCode._detailcanmod_bloom.execute = (arg0: ClientScriptState): void => {
    if (!field_6565.field_1906.method_131(field_6564.field_129)) {
        arg0.field_2758[arg0.field_2759++] = 0;
    } else {
        arg0.field_2758[arg0.field_2759++] = 1;
    }
};

// 855 obf: bootstrap.cbk._thm._bbz
ClientScriptOpCode._detailcanmod_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._thn._bbz
ClientScriptOpCode._detailcanmod_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._thp._bbz
ClientScriptOpCode._detailcanmod_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._thq._bbz
ClientScriptOpCode._detailcanmod_fog.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._thr._bbz
ClientScriptOpCode._detailcanmod_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._ths._bbz
ClientScriptOpCode._detailcanmod_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._thu._bbz
ClientScriptOpCode._detailcanmod_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._thw._bbz
ClientScriptOpCode._detailcanmod_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 1;
};

// 855 obf: bootstrap.cbk._thy._bbz
ClientScriptOpCode._detailcanset_grounddecor.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tia._bbz
ClientScriptOpCode._detailcanset_spotshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tib._bbz
ClientScriptOpCode._detailcanset_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 1;
};

// 855 obf: bootstrap.cbk._tid._bbz
ClientScriptOpCode._detailcanset_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (field_6565.field_1913.getValue() === HardShadowsOption.field_838) {
        arg0.field_2758[arg0.field_2759++] = 0;
    } else {
        arg0.field_2758[arg0.field_2759++] = 1;
    }
};

// 855 obf: bootstrap.cbk._tif._bbz
ClientScriptOpCode._detailcanset_waterdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 1;
};

// 855 obf: bootstrap.cbk._tig._bbz
ClientScriptOpCode._detailcanset_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 1;
};

// 855 obf: bootstrap.cbk._tih._bbz
ClientScriptOpCode._detailcanset_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (var1 < AntialiasingQualityOption.LOW || var1 > AntialiasingQualityOption.field_810) {
        arg0.field_2758[arg0.field_2759++] = 0;
    } else {
        arg0.field_2758[arg0.field_2759++] = field_6565.field_1904.getValue() === AntialiasingOption.field_838 ? 0 : 1;
    }
};

// 855 obf: bootstrap.cbk._tij._bbz
ClientScriptOpCode._detailcanset_particles.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._til._bbz
ClientScriptOpCode._detailcanset_buildarea.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tim._bbz
ClientScriptOpCode._detailcanset_bloom.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (!field_6565.field_1906.method_131(field_6564.field_129)) {
        arg0.field_2758[arg0.field_2759++] = 0;
    } else {
        arg0.field_2758[arg0.field_2759++] = 1;
    }
};

// 855 obf: bootstrap.cbk._tin._bbz
ClientScriptOpCode._detailcanset_groundblending.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tio._bbz
ClientScriptOpCode._detailcanset_texturing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tiq._bbz
ClientScriptOpCode._detailcanset_maxscreensize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tir._bbz
ClientScriptOpCode._detailcanset_fog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tis._bbz
ClientScriptOpCode._detailcanset_orthographic.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tit._bbz
ClientScriptOpCode._detailcanset_toolkit_default.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tiv._bbz
ClientScriptOpCode._detailcanset_skydetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tiw._bbz
ClientScriptOpCode._detailcanset_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 1;
};

// 855 obf: bootstrap.cbk._szc._bbz
ClientScriptOpCode._getwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = LockedClientOption.method_1621();
};

// 855 obf: bootstrap.cbk._szd._bbz
ClientScriptOpCode._getdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = LockedClientOption.method_1621();
};

// 855 obf: bootstrap.cbk._tbx._bbz
ClientScriptOpCode._detailget_brightness.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1907.getValue();
};

// 855 obf: bootstrap.cbk._tby._bbz
ClientScriptOpCode._detailget_removeroofs_option.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.method_1640() == RemoveRoofsOption.field_1901 ? 3 : 1;
};

// 855 obf: bootstrap.cbk._tbz._bbz
ClientScriptOpCode._detailget_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1911.getValue();
};

// 855 obf: bootstrap.cbk._tca._bbz
ClientScriptOpCode._detailget_idleanims_many.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 1;
};

// 855 obf: bootstrap.cbk._tcb._bbz
ClientScriptOpCode._detailget_flickering_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1910.getValue();
};

// 855 obf: bootstrap.cbk._tcc._bbz
ClientScriptOpCode._detailget_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tce._bbz
ClientScriptOpCode._detailget_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1913.getValue();
};

// 855 obf: bootstrap.cbk._tcg._bbz
ClientScriptOpCode._detailget_shadowquality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1914.getValue();
};

// 855 obf: bootstrap.cbk._tch._bbz
ClientScriptOpCode._detailget_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1912.getValue();
};

// 855 obf: bootstrap.cbk._tci._bbz
ClientScriptOpCode._detailget_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1919.getValue();
};

// 855 obf: bootstrap.cbk._tck._bbz
ClientScriptOpCode._detailget_fog_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = LockedClientOption.getFogOnValue();
};

// 855 obf: bootstrap.cbk._tcl._bbz
ClientScriptOpCode._detailget_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1904.getValue();
};

// 855 obf: bootstrap.cbk._tcm._bbz
ClientScriptOpCode._detailget_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1905.getValue();
};

// 855 obf: bootstrap.cbk._tcn._bbz
ClientScriptOpCode._detailget_stereo.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = LockedClientOption.getStereoValue();
};

// 855 obf: bootstrap.cbk._tco._bbz
ClientScriptOpCode._detailget_soundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1922.getValue() as number;
};

// 855 obf: bootstrap.cbk._tcq._bbz
ClientScriptOpCode._detailget_musicvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1925.getValue() as number;
};

// 855 obf: bootstrap.cbk._tcr._bbz
ClientScriptOpCode._detailget_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1923.getValue() as number;
};

// 855 obf: bootstrap.cbk._tcs._bbz
ClientScriptOpCode._detailget_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = LockedClientOption.getParticlesValue();
};

// 855 obf: bootstrap.cbk._tcu._bbz
ClientScriptOpCode._detailget_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tcw._bbz
ClientScriptOpCode._detailget_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = LockedClientOption.getBuildAreaValue();
};

// 855 obf: bootstrap.cbk._tcx._bbz
ClientScriptOpCode._detailget_bloom.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1906.getValue();
};

// 855 obf: bootstrap.cbk._tcy._bbz
ClientScriptOpCode._detailget_customcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1921.getValue();
};

// 855 obf: bootstrap.cbk._tda._bbz
ClientScriptOpCode._detailget_idleanims.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 1;
};

// 855 obf: bootstrap.cbk._tdb._bbz
ClientScriptOpCode._detailget_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1911.getValue();
};

// 855 obf: bootstrap.cbk._tdc._bbz
ClientScriptOpCode._detailget_toolkit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 1;
};

// 855 obf: bootstrap.cbk._tdd._bbz
ClientScriptOpCode._detailget_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = LockedClientOption.getDefaultToolkitValue();
};

// 855 obf: bootstrap.cbk._tdf._bbz
ClientScriptOpCode._detailget_cpuusage.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = LockedClientOption.getCPUUsageValue();
};

// 855 obf: bootstrap.cbk._tdh._bbz
ClientScriptOpCode._detailget_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = LockedClientOption.getTexturingValue();
};

// 855 obf: bootstrap.cbk._tdj._bbz
ClientScriptOpCode._detailget_performance_metric.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tdk._bbz
ClientScriptOpCode._detailget_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 1;
};

// 855 obf: bootstrap.cbk._tdl._bbz
ClientScriptOpCode._detailget_speechvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1924.getValue() as number;
};

// 855 obf: bootstrap.cbk._tdn._bbz
ClientScriptOpCode._detailget_loginvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1926.getValue();
};

// 855 obf: bootstrap.cbk._tdo._bbz
ClientScriptOpCode._detailget_safemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = LockedClientOption.getSafeModeValue();
};

// 855 obf: bootstrap.cbk._tdp._bbz
ClientScriptOpCode._detailget_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tdq._bbz
ClientScriptOpCode._detailget_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = LockedClientOption.getOrthographicValue();
};

// 855 obf: bootstrap.cbk._tds._bbz
ClientScriptOpCode._detailget_canchoosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tdt._bbz
ClientScriptOpCode._detailget_chosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tdw._bbz
ClientScriptOpCode._detailget_drawdistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1909.getValue() as number;
};

// 855 obf: bootstrap.cbk._tdu._bbz
ClientScriptOpCode._detailget_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = LockedClientOption.getSkyDetailValue();
};

// 855 obf: bootstrap.cbk._tec._bbz
ClientScriptOpCode._detailget_diskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1867.getValue();
};

// 855 obf: bootstrap.cbk._tdx._bbz
ClientScriptOpCode._detailget_maxdiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = DiskCacheSizeOption.maxDiskCacheSize;
};

// 855 obf: bootstrap.cbk._tdy._bbz
ClientScriptOpCode._detailget_mindiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = DiskCacheSizeOption.minDiskCacheSize;
};

// 855 obf: bootstrap.cbk._tea._bbz
ClientScriptOpCode._detailget_recommendeddiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = DiskCacheSizeOption.recommendedDiskCacheSize;
};

// 855 obf: bootstrap.cbk._tee._bbz
ClientScriptOpCode._detailget_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1902.getValue();
};

// 855 obf: bootstrap.cbk._syx._bbz
ClientScriptOpCode._fullscreen_enter.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._rtp._bbz
ClientScriptOpCode._fullscreen_exit.execute = (arg0?: ClientScriptState): void => {};

// 855 obf: bootstrap.cbk._syy._bbz
ClientScriptOpCode._fullscreen_modecount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._syz._bbz
ClientScriptOpCode._fullscreen_getmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = 0;
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._sza._bbz
ClientScriptOpCode._fullscreen_lastmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tgw._bbz
ClientScriptOpCode._autosetup_dosetup.execute = (arg0: ClientScriptState): void => {
    field_6565.method_1651(field_6564.field_129, field_6564.field_2774.method_2387());
    arg0.field_2758[arg0.field_2759++] = 1;
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._scr._bbz
ClientScriptOpCode._autosetup_sethigh.execute = (arg0?: ClientScriptState): void => {
    field_6565.method_1648(field_6564.field_129, field_6564.field_2774.method_2387());
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._sct._bbz
ClientScriptOpCode._autosetup_setmedium.execute = (arg0?: ClientScriptState): void => {
    field_6565.method_1649(field_6564.field_129, field_6564.field_2774.method_2387());
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._scv._bbz
ClientScriptOpCode._autosetup_setlow.execute = (arg0?: ClientScriptState): void => {
    field_6565.method_1650(field_6564.field_129, field_6564.field_2774.method_2387());
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};
// 855 obf: bootstrap.cbk._scw._bbz
ClientScriptOpCode._autosetup_setmin.execute = ClientScriptOpCode._autosetup_setlow.execute;

// 855 obf: bootstrap.cbk._scx._bbz
ClientScriptOpCode._autosetup_setcustom.execute = (arg0?: ClientScriptState): void => {
    field_6565.field_1927.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), 0);
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._scz._bbz
ClientScriptOpCode._autosetup_blackflaglast.execute = (arg0?: ClientScriptState): void => {};

// 855 obf: bootstrap.cbk._tgx._bbz
ClientScriptOpCode._autosetup_getlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6565.field_1927.getValue();
};

// 855 obf: bootstrap.cbk._sko._bbz
ClientScriptOpCode._profile_cpu.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._rtr._bbz
ClientScriptOpCode._setwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._rtt._bbz
ClientScriptOpCode._setdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._ruh._bbz
ClientScriptOpCode._setdefaultcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    field_6564.interfaceManager.method_3321(arg0.field_2758[arg0.field_2759]);
    field_6564.interfaceManager.method_3322(arg0.field_2758[arg0.field_2759 + 1]);
};

// 855 obf: bootstrap.cbk._rui._bbz
ClientScriptOpCode._sethardcodedopcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    field_6564.interfaceManager.method_3319(arg0.field_2758[arg0.field_2759]);
    field_6564.interfaceManager.method_3320(arg0.field_2758[arg0.field_2759 + 1]);
};

// 855 obf: bootstrap.cbk._sbe._bbz
ClientScriptOpCode._detail_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6565.field_1902.getValue();
    if (var1 !== var2) {
        field_6565.field_1902.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
        field_6565.method_1644();
        field_6564.field_3616.method_3493(false);
        field_6564.field_2774.method_2408();
    }
};

// 855 obf: bootstrap.cbk._rzq._bbz
ClientScriptOpCode._detail_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6565.field_1904.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
    field_6564.field_3616.method_3491();
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._rzr._bbz
ClientScriptOpCode._detail_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6565.field_1905.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
    field_6564.field_3616.method_3491();
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._saf._bbz
ClientScriptOpCode._detail_bloom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    if (var1 !== 0 && !field_6565.field_1906.method_131(field_6564.field_129)) {
        return;
    }
    field_6565.field_1906.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._sad._bbz
ClientScriptOpCode._detail_buildarea.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._sap._bbz
ClientScriptOpCode._detail_cpuusage.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._rzg._bbz
ClientScriptOpCode._detail_flickering_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6565.field_1910.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._rzp._bbz
ClientScriptOpCode._detail_fog_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._sal._bbz
ClientScriptOpCode._detail_groundblending.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._rzc._bbz
ClientScriptOpCode._detail_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6565.grounDecor.getValue();
    if (var1 !== var2) {
        field_6565.field_1911.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
        field_6565.method_1644();
        field_6564.field_3616.method_3493(false);
        field_6564.field_2774.method_2408();
    }
};

// 855 obf: bootstrap.cbk._rzj._bbz
ClientScriptOpCode._detail_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6565.field_1913.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._rzl._bbz
ClientScriptOpCode._detail_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6565.field_1914.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._saj._bbz
ClientScriptOpCode._detail_idleanims.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._rze._bbz
ClientScriptOpCode._detail_idleanims_many.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._rzm._bbz
ClientScriptOpCode._detail_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6565.field_1912.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._sat._bbz
ClientScriptOpCode._detail_maxscreensize.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._saa._bbz
ClientScriptOpCode._detail_particles.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._rza._bbz
ClientScriptOpCode._detail_removeroofs_option.execute = (arg0: ClientScriptState): void => {
    field_6565.method_1639(
        field_6564.field_129,
        field_6564.field_2774.method_2387(),
        arg0.field_2758[--arg0.field_2759] === 3 ? RemoveRoofsOption.field_1901 : RemoveRoofsOption.field_1900
    );
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._sbc._bbz
ClientScriptOpCode._detail_skydetail.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._sbb._bbz
ClientScriptOpCode._detail_drawdistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6564.field_1322.method_3567(var1);
};

// 855 obf: bootstrap.cbk._rzi._bbz
ClientScriptOpCode._detail_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._rzs._bbz
ClientScriptOpCode._detail_stereo.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._sar._bbz
ClientScriptOpCode._detail_texturing.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._sam._bbz
ClientScriptOpCode._detail_toolkit.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2759;
};

// 855 obf: bootstrap.cbk._rzn._bbz
ClientScriptOpCode._detail_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6565.field_1919.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};

// 855 obf: bootstrap.cbk._sbf._bbz
ClientScriptOpCode._detail_diskcachesize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    field_6565.field_1867.setValue(field_6564.field_129, field_6564.field_2774.method_2387(), var1);
    Js5Archive.method_128(var1);
    field_6564.js5ResourceProvider.method_127();
    field_6565.method_1644();
    field_6564.field_3616.method_3493(false);
};
