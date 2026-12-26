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

// 831 obf: bootstrap.gp.a
let field_6027: {
    // 831 obf: bootstrap._clk
    method_2743: () => {
        field_1883: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        method_1428: () => void;
        field_1902: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1897: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1889: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1880: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1882: {
            method_142: (arg0: unknown) => boolean;
            getValue: () => number;
            setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
        };
        method_1423: () => unknown;
        field_1887: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1886: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1890: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1888: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1895: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1881: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1898: { getValue: () => unknown };
        field_1901: { getValue: () => unknown };
        field_1899: { getValue: () => unknown };
        field_1900: { getValue: () => unknown };
        field_1885: { getValue: () => unknown };
        field_1869: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1878: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1435: (arg0: unknown, arg1: unknown) => void;
        method_1432: (arg0: unknown, arg1: unknown) => void;
        method_1433: (arg0: unknown, arg1: unknown) => void;
        method_1434: (arg0: unknown, arg1: unknown) => void;
        field_1903: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        grounDecor: { getValue: () => unknown };
        method_1422: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
    };
    // 831 obf: bootstrap._bh
    field_936: unknown;
    // 831 obf: bootstrap._coy
    field_2255: typeof MainLogicManager;
    // 831 obf: bootstrap._cpb
    field_3196: typeof ClientWatch;
    // 831 obf: bootstrap._cpq
    interfaceManager: typeof InterfaceManager;
    // 831 obf: bootstrap._bxs
    field_2119: typeof GameStateManager;
    // 831 obf: bootstrap._bi
    js5ResourceProvider: { method_475: () => void };
};
// 831 obf: bootstrap.gp.b
let field_6028: {
    // 831 obf: bootstrap._edj
    field_1883: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };

    // 831 obf: bootstrap._eeu
    method_1428: () => void;
    // 831 obf: bootstrap._ees
    field_1902: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 831 obf: bootstrap._eeg
    field_1897: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 831 obf: bootstrap._edv
    field_1889: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 831 obf: bootstrap._ede
    field_1880: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 831 obf: bootstrap._edi
    field_1882: {
        method_142: (arg0: unknown) => boolean;
        getValue: () => number;
        setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
    };

    // 831 obf: bootstrap._ect
    method_1423: () => unknown;
    // 831 obf: bootstrap._edq
    field_1887: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 831 obf: bootstrap._edo
    field_1886: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 831 obf: bootstrap._edt
    field_1890: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 831 obf: bootstrap._edr
    field_1888: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 831 obf: bootstrap._eed
    field_1895: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 831 obf: bootstrap._edg
    field_1881: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 831 obf: bootstrap._eem
    field_1898: { getValue: () => unknown };
    // 831 obf: bootstrap._eer
    field_1901: { getValue: () => unknown };
    // 831 obf: bootstrap._eeo
    field_1899: { getValue: () => unknown };
    // 831 obf: bootstrap._eep
    field_1900: { getValue: () => unknown };
    // 831 obf: bootstrap._edm
    field_1885: { getValue: () => unknown };
    // 831 obf: bootstrap._eei
    field_1869: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 831 obf: bootstrap._edb
    field_1878: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 831 obf: bootstrap._efg
    method_1435: (arg0: unknown, arg1: unknown) => void;

    // 831 obf: bootstrap._efb
    method_1432: (arg0: unknown, arg1: unknown) => void;

    // 831 obf: bootstrap._efc
    method_1433: (arg0: unknown, arg1: unknown) => void;

    // 831 obf: bootstrap._efe
    method_1434: (arg0: unknown, arg1: unknown) => void;
    // 831 obf: bootstrap._eeh
    field_1903: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 831 obf: bootstrap.grounDecor
    grounDecor: { getValue: () => unknown };

    // 831 obf: bootstrap._ecs
    method_1422: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
};

// 831 obf: bootstrap.gp.c
// 831 obf: bootstrap.gp
export class DetailOptions {
    private constructor() {}

    // 831 obf: bootstrap.gp._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._clk
        method_2743: () => {
            field_1883: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            method_1428: () => void;
            field_1902: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1897: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1889: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1880: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1882: {
                method_142: (arg0: unknown) => boolean;
                getValue: () => number;
                setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
            };
            method_1423: () => unknown;
            field_1887: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1886: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1890: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1888: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1895: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1881: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1898: { getValue: () => unknown };
            field_1901: { getValue: () => unknown };
            field_1899: { getValue: () => unknown };
            field_1900: { getValue: () => unknown };
            field_1885: { getValue: () => unknown };
            field_1869: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1878: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            method_1435: (arg0: unknown, arg1: unknown) => void;
            method_1432: (arg0: unknown, arg1: unknown) => void;
            method_1433: (arg0: unknown, arg1: unknown) => void;
            method_1434: (arg0: unknown, arg1: unknown) => void;
            field_1903: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            grounDecor: { getValue: () => unknown };
            method_1422: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        };
        // 831 obf: bootstrap._bh
        field_936: unknown;
        // 831 obf: bootstrap._coy
        field_2255: typeof MainLogicManager;
        // 831 obf: bootstrap._cpb
        field_3196: typeof ClientWatch;
        // 831 obf: bootstrap._cpq
        interfaceManager: typeof InterfaceManager;
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: { method_475: () => void };
    }): void {
        field_6027 = arg0;
        field_6028 = field_6027.method_2743();
    }
}

// 831 obf: bootstrap.re._rzo._bcq
ClientScriptOpCode._detail_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._saa._bcq
ClientScriptOpCode._detail_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
};

// 831 obf: bootstrap.re._ryk._bcq
ClientScriptOpCode._detail_brightness.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6028.field_1883.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._sak._bcq
ClientScriptOpCode._detail_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._sai._bcq
ClientScriptOpCode._detail_loginvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6028.field_1902.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._rzt._bcq
ClientScriptOpCode._detail_customcursors.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6028.field_1897.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._rzm._bcq
ClientScriptOpCode._detail_removeroofs_option_override.execute = (arg0?: ClientScriptState): void => {};

// 831 obf: bootstrap.re._tgh._bcq
ClientScriptOpCode._detailcanmod_grounddecor.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tgj._bcq
ClientScriptOpCode._detailcanmod_spotshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tgl._bcq
ClientScriptOpCode._detailcanmod_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._tgn._bcq
ClientScriptOpCode._detailcanmod_shadowquality.execute = (arg0: ClientScriptState): void => {
    if (field_6028.field_1889.getValue() === HardShadowsOption.field_1103) {
        arg0.field_639[arg0.field_640++] = 0;
    } else {
        arg0.field_639[arg0.field_640++] = 1;
    }
};

// 831 obf: bootstrap.re._tgo._bcq
ClientScriptOpCode._detailcanmod_waterdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._tgq._bcq
ClientScriptOpCode._detailcanmod_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._tgr._bcq
ClientScriptOpCode._detailcanmod_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1880.getValue() === AntialiasingOption.field_1103 ? 0 : 1;
};

// 831 obf: bootstrap.re._tgs._bcq
ClientScriptOpCode._detailcanmod_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tgt._bcq
ClientScriptOpCode._detailcanmod_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tgu._bcq
ClientScriptOpCode._detailcanmod_bloom.execute = (arg0: ClientScriptState): void => {
    if (!field_6028.field_1882.method_142(field_6027.field_936)) {
        arg0.field_639[arg0.field_640++] = 0;
    } else {
        arg0.field_639[arg0.field_640++] = 1;
    }
};

// 831 obf: bootstrap.re._tgv._bcq
ClientScriptOpCode._detailcanmod_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tgx._bcq
ClientScriptOpCode._detailcanmod_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tgz._bcq
ClientScriptOpCode._detailcanmod_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tha._bcq
ClientScriptOpCode._detailcanmod_fog.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._thc._bcq
ClientScriptOpCode._detailcanmod_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._the._bcq
ClientScriptOpCode._detailcanmod_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._thf._bcq
ClientScriptOpCode._detailcanmod_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._thg._bcq
ClientScriptOpCode._detailcanmod_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._thi._bcq
ClientScriptOpCode._detailcanset_grounddecor.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._thk._bcq
ClientScriptOpCode._detailcanset_spotshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._thm._bcq
ClientScriptOpCode._detailcanset_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._thn._bcq
ClientScriptOpCode._detailcanset_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (field_6028.field_1889.getValue() === HardShadowsOption.field_1103) {
        arg0.field_639[arg0.field_640++] = 0;
    } else {
        arg0.field_639[arg0.field_640++] = 1;
    }
};

// 831 obf: bootstrap.re._thp._bcq
ClientScriptOpCode._detailcanset_waterdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._thr._bcq
ClientScriptOpCode._detailcanset_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._ths._bcq
ClientScriptOpCode._detailcanset_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (var1 < AntialiasingQualityOption.LOW || var1 > AntialiasingQualityOption.field_1104) {
        arg0.field_639[arg0.field_640++] = 0;
    } else {
        arg0.field_639[arg0.field_640++] = field_6028.field_1880.getValue() === AntialiasingOption.field_1103 ? 0 : 1;
    }
};

// 831 obf: bootstrap.re._thu._bcq
ClientScriptOpCode._detailcanset_particles.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._thw._bcq
ClientScriptOpCode._detailcanset_buildarea.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._thx._bcq
ClientScriptOpCode._detailcanset_bloom.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (!field_6028.field_1882.method_142(field_6027.field_936)) {
        arg0.field_639[arg0.field_640++] = 0;
    } else {
        arg0.field_639[arg0.field_640++] = 1;
    }
};

// 831 obf: bootstrap.re._thy._bcq
ClientScriptOpCode._detailcanset_groundblending.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._thz._bcq
ClientScriptOpCode._detailcanset_texturing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tib._bcq
ClientScriptOpCode._detailcanset_maxscreensize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tie._bcq
ClientScriptOpCode._detailcanset_fog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tig._bcq
ClientScriptOpCode._detailcanset_orthographic.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tih._bcq
ClientScriptOpCode._detailcanset_toolkit_default.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tij._bcq
ClientScriptOpCode._detailcanset_skydetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tik._bcq
ClientScriptOpCode._detailcanset_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._syn._bcq
ClientScriptOpCode._getwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = LockedClientOption.method_1383();
};

// 831 obf: bootstrap.re._syp._bcq
ClientScriptOpCode._getdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = LockedClientOption.method_1383();
};

// 831 obf: bootstrap.re._tbc._bcq
ClientScriptOpCode._detailget_brightness.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1883.getValue();
};

// 831 obf: bootstrap.re._tbe._bcq
ClientScriptOpCode.field_624.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.method_1423() === RemoveRoofsOption.field_1837 ? 1 : 0;
};

// 831 obf: bootstrap.re._tbf._bcq
ClientScriptOpCode._detailget_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1887.getValue();
};

// 831 obf: bootstrap.re._tbh._bcq
ClientScriptOpCode._detailget_idleanims_many.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._tbj._bcq
ClientScriptOpCode._detailget_flickering_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1886.getValue();
};

// 831 obf: bootstrap.re._tbk._bcq
ClientScriptOpCode._detailget_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tbm._bcq
ClientScriptOpCode._detailget_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1889.getValue();
};

// 831 obf: bootstrap.re._tbo._bcq
ClientScriptOpCode._detailget_shadowquality.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1890.getValue();
};

// 831 obf: bootstrap.re._tbq._bcq
ClientScriptOpCode._detailget_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1888.getValue();
};

// 831 obf: bootstrap.re._tbs._bcq
ClientScriptOpCode._detailget_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1895.getValue();
};

// 831 obf: bootstrap.re._tbu._bcq
ClientScriptOpCode._detailget_fog_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = LockedClientOption.getFogOnValue();
};

// 831 obf: bootstrap.re._tbw._bcq
ClientScriptOpCode._detailget_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1880.getValue();
};

// 831 obf: bootstrap.re._tbx._bcq
ClientScriptOpCode._detailget_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1881.getValue();
};

// 831 obf: bootstrap.re._tby._bcq
ClientScriptOpCode._detailget_stereo.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = LockedClientOption.getStereoValue();
};

// 831 obf: bootstrap.re._tca._bcq
ClientScriptOpCode._detailget_soundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1898.getValue() as number;
};

// 831 obf: bootstrap.re._tcc._bcq
ClientScriptOpCode._detailget_musicvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1901.getValue() as number;
};

// 831 obf: bootstrap.re._tce._bcq
ClientScriptOpCode._detailget_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1899.getValue() as number;
};

// 831 obf: bootstrap.re._tcf._bcq
ClientScriptOpCode._detailget_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = LockedClientOption.getParticlesValue();
};

// 831 obf: bootstrap.re._tch._bcq
ClientScriptOpCode._detailget_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tci._bcq
ClientScriptOpCode._detailget_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = LockedClientOption.getBuildAreaValue();
};

// 831 obf: bootstrap.re._tcj._bcq
ClientScriptOpCode._detailget_bloom.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1882.getValue();
};

// 831 obf: bootstrap.re._tck._bcq
ClientScriptOpCode._detailget_customcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1897.getValue();
};

// 831 obf: bootstrap.re._tcm._bcq
ClientScriptOpCode._detailget_idleanims.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._tcn._bcq
ClientScriptOpCode._detailget_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1887.getValue();
};

// 831 obf: bootstrap.re._tco._bcq
ClientScriptOpCode._detailget_toolkit.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._tcp._bcq
ClientScriptOpCode._detailget_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = LockedClientOption.getDefaultToolkitValue();
};

// 831 obf: bootstrap.re._tcq._bcq
ClientScriptOpCode._detailget_cpuusage.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = LockedClientOption.getCPUUsageValue();
};

// 831 obf: bootstrap.re._tcs._bcq
ClientScriptOpCode._detailget_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = LockedClientOption.getTexturingValue();
};

// 831 obf: bootstrap.re._tcu._bcq
ClientScriptOpCode._detailget_performance_metric.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tcw._bcq
ClientScriptOpCode._detailget_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 1;
};

// 831 obf: bootstrap.re._tcy._bcq
ClientScriptOpCode._detailget_speechvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1900.getValue() as number;
};

// 831 obf: bootstrap.re._tda._bcq
ClientScriptOpCode._detailget_loginvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1902.getValue();
};

// 831 obf: bootstrap.re._tdb._bcq
ClientScriptOpCode._detailget_safemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = LockedClientOption.getSafeModeValue();
};

// 831 obf: bootstrap.re._tdc._bcq
ClientScriptOpCode._detailget_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tde._bcq
ClientScriptOpCode._detailget_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = LockedClientOption.getOrthographicValue();
};

// 831 obf: bootstrap.re._tdf._bcq
ClientScriptOpCode._detailget_canchoosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tdh._bcq
ClientScriptOpCode._detailget_chosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tdj._bcq
ClientScriptOpCode._detailget_drawdistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1885.getValue() as number;
};

// 831 obf: bootstrap.re._tdi._bcq
ClientScriptOpCode._detailget_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = LockedClientOption.getSkyDetailValue();
};

// 831 obf: bootstrap.re._tdp._bcq
ClientScriptOpCode._detailget_diskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1869.getValue();
};

// 831 obf: bootstrap.re._tdl._bcq
ClientScriptOpCode._detailget_maxdiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = DiskCacheSizeOption.maxDiskCacheSize;
};

// 831 obf: bootstrap.re._tdn._bcq
ClientScriptOpCode._detailget_mindiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = DiskCacheSizeOption.minDiskCacheSize;
};

// 831 obf: bootstrap.re._tdo._bcq
ClientScriptOpCode._detailget_recommendeddiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = DiskCacheSizeOption.recommendedDiskCacheSize;
};

// 831 obf: bootstrap.re._tdq._bcq
ClientScriptOpCode._detailget_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1878.getValue();
};

// 831 obf: bootstrap.re._syg._bcq
ClientScriptOpCode._fullscreen_enter.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._rsx._bcq
ClientScriptOpCode._fullscreen_exit.execute = (arg0?: ClientScriptState): void => {};

// 831 obf: bootstrap.re._syi._bcq
ClientScriptOpCode._fullscreen_modecount.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._syk._bcq
ClientScriptOpCode._fullscreen_getmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = 0;
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._syl._bcq
ClientScriptOpCode._fullscreen_lastmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tgd._bcq
ClientScriptOpCode._autosetup_dosetup.execute = (arg0: ClientScriptState): void => {
    field_6028.method_1435(field_6027.field_936, field_6027.field_2255.method_2744());
    arg0.field_639[arg0.field_640++] = 1;
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._scc._bcq
ClientScriptOpCode._autosetup_sethigh.execute = (arg0?: ClientScriptState): void => {
    field_6028.method_1432(field_6027.field_936, field_6027.field_2255.method_2744());
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._sce._bcq
ClientScriptOpCode._autosetup_setmedium.execute = (arg0?: ClientScriptState): void => {
    field_6028.method_1433(field_6027.field_936, field_6027.field_2255.method_2744());
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._scg._bcq
ClientScriptOpCode._autosetup_setlow.execute = (arg0?: ClientScriptState): void => {
    field_6028.method_1434(field_6027.field_936, field_6027.field_2255.method_2744());
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};
// 831 obf: bootstrap.re._sch._bcq
ClientScriptOpCode._autosetup_setmin.execute = ClientScriptOpCode._autosetup_setlow.execute;

// 831 obf: bootstrap.re._sci._bcq
ClientScriptOpCode._autosetup_setcustom.execute = (arg0?: ClientScriptState): void => {
    field_6028.field_1903.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), 0);
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._sck._bcq
ClientScriptOpCode._autosetup_blackflaglast.execute = (arg0?: ClientScriptState): void => {};

// 831 obf: bootstrap.re._tge._bcq
ClientScriptOpCode._autosetup_getlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6028.field_1903.getValue();
};

// 831 obf: bootstrap.re._sjt._bcq
ClientScriptOpCode._profile_cpu.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._rsz._bcq
ClientScriptOpCode._setwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._rta._bcq
ClientScriptOpCode._setdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._rtt._bcq
ClientScriptOpCode._setdefaultcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    field_6027.interfaceManager.method_2748(arg0.field_639[arg0.field_640]);
    field_6027.interfaceManager.method_2749(arg0.field_639[arg0.field_640 + 1]);
};

// 831 obf: bootstrap.re._rtv._bcq
ClientScriptOpCode._sethardcodedopcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    field_6027.interfaceManager.method_2750(arg0.field_639[arg0.field_640]);
    field_6027.interfaceManager.method_2751(arg0.field_639[arg0.field_640 + 1]);
};

// 831 obf: bootstrap.re._sao._bcq
ClientScriptOpCode._detail_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6028.field_1878.getValue();
    if (var1 !== var2) {
        field_6028.field_1878.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
        field_6028.method_1428();
        field_6027.field_3196.method_2746(false);
        field_6027.field_2255.method_2745();
    }
};

// 831 obf: bootstrap.re._rzd._bcq
ClientScriptOpCode._detail_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6028.field_1880.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
    field_6027.field_3196.method_2747();
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._rzf._bcq
ClientScriptOpCode._detail_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6028.field_1881.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
    field_6027.field_3196.method_2747();
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._rzr._bcq
ClientScriptOpCode._detail_bloom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    if (var1 !== 0 && !field_6028.field_1882.method_142(field_6027.field_936)) {
        return;
    }
    field_6028.field_1882.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._rzq._bcq
ClientScriptOpCode._detail_buildarea.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._sab._bcq
ClientScriptOpCode._detail_cpuusage.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._ryq._bcq
ClientScriptOpCode._detail_flickering_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6028.field_1886.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._rzb._bcq
ClientScriptOpCode._detail_fog_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._rzx._bcq
ClientScriptOpCode._detail_groundblending.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._ryn._bcq
ClientScriptOpCode._detail_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_6028.grounDecor.getValue();
    if (var1 !== var2) {
        field_6028.field_1887.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
        field_6028.method_1428();
        field_6027.field_3196.method_2746(false);
        field_6027.field_2255.method_2745();
    }
};

// 831 obf: bootstrap.re._ryu._bcq
ClientScriptOpCode._detail_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6028.field_1889.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._ryv._bcq
ClientScriptOpCode._detail_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6028.field_1890.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._rzv._bcq
ClientScriptOpCode._detail_idleanims.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._ryp._bcq
ClientScriptOpCode._detail_idleanims_many.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._ryx._bcq
ClientScriptOpCode._detail_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6028.field_1888.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._sae._bcq
ClientScriptOpCode._detail_maxscreensize.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._rzn._bcq
ClientScriptOpCode._detail_particles.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._rym._bcq
ClientScriptOpCode.field_581.execute = (arg0: ClientScriptState): void => {
    field_6028.method_1422(
        field_6027.field_936,
        field_6027.field_2255.method_2744(),
        arg0.field_639[--arg0.field_640] === 1 ? RemoveRoofsOption.field_1837 : RemoveRoofsOption.field_1836
    );
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._sam._bcq
ClientScriptOpCode._detail_skydetail.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._sal._bcq
ClientScriptOpCode._detail_drawdistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6027.field_2119.method_2752(var1);
};

// 831 obf: bootstrap.re._rys._bcq
ClientScriptOpCode._detail_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._rzh._bcq
ClientScriptOpCode._detail_stereo.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._sad._bcq
ClientScriptOpCode._detail_texturing.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._rzy._bcq
ClientScriptOpCode._detail_toolkit.execute = (arg0: ClientScriptState): void => {
    --arg0.field_640;
};

// 831 obf: bootstrap.re._ryz._bcq
ClientScriptOpCode._detail_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6028.field_1895.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};

// 831 obf: bootstrap.re._saq._bcq
ClientScriptOpCode._detail_diskcachesize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    field_6028.field_1869.setValue(field_6027.field_936, field_6027.field_2255.method_2744(), var1);
    Js5Archive.method_467(var1);
    field_6027.js5ResourceProvider.method_475();
    field_6028.method_1428();
    field_6027.field_3196.method_2746(false);
};
