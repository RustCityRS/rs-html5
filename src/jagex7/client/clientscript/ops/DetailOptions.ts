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

// 789 obf: bootstrap.bgg.b
let field_6000: {
    // 789 obf: bootstrap._cki
    method_2233: () => {
        field_1115: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        method_1054: () => void;
        field_1134: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1129: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1121: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1112: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1114: {
            method_211: (arg0: unknown) => boolean;
            getValue: () => number;
            setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
        };
        method_1049: () => unknown;
        field_1119: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1118: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1122: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1120: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1127: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1113: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1130: { getValue: () => unknown };
        field_1133: { getValue: () => unknown };
        field_1131: { getValue: () => unknown };
        field_1132: { getValue: () => unknown };
        field_1117: { getValue: () => unknown };
        field_1109: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1110: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1061: (arg0: unknown, arg1: unknown) => void;
        method_1058: (arg0: unknown, arg1: unknown) => void;
        method_1059: (arg0: unknown, arg1: unknown) => void;
        method_1060: (arg0: unknown, arg1: unknown) => void;
        field_1135: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        grounDecor: { getValue: () => unknown };
        method_1048: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
    };
    // 789 obf: bootstrap._bj
    field_259: unknown;
    // 789 obf: bootstrap._cnp
    field_1706: typeof MainLogicManager;
    // 789 obf: bootstrap._cns
    field_2512: typeof ClientWatch;
    // 789 obf: bootstrap._coj
    interfaceManager: typeof InterfaceManager;
    // 789 obf: bootstrap._bxb
    field_1482: typeof GameStateManager;
    // 789 obf: bootstrap._bk
    js5ResourceProvider: { method_147: () => void };
};
// 789 obf: bootstrap.bgg.a
let field_6001: {
    // 789 obf: bootstrap._eap
    field_1115: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };

    // 789 obf: bootstrap._ebw
    method_1054: () => void;
    // 789 obf: bootstrap._ebu
    field_1134: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 789 obf: bootstrap._ebj
    field_1129: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 789 obf: bootstrap._eaz
    field_1121: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 789 obf: bootstrap._eal
    field_1112: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 789 obf: bootstrap._eao
    field_1114: {
        method_211: (arg0: unknown) => boolean;
        getValue: () => number;
        setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
    };

    // 789 obf: bootstrap._eab
    method_1049: () => unknown;
    // 789 obf: bootstrap._eau
    field_1119: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 789 obf: bootstrap._eas
    field_1118: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 789 obf: bootstrap._eay
    field_1122: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 789 obf: bootstrap._eaw
    field_1120: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 789 obf: bootstrap._ebh
    field_1127: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 789 obf: bootstrap._ean
    field_1113: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 789 obf: bootstrap._ebo
    field_1130: { getValue: () => unknown };
    // 789 obf: bootstrap._ebt
    field_1133: { getValue: () => unknown };
    // 789 obf: bootstrap._ebq
    field_1131: { getValue: () => unknown };
    // 789 obf: bootstrap._ebs
    field_1132: { getValue: () => unknown };
    // 789 obf: bootstrap._ear
    field_1117: { getValue: () => unknown };
    // 789 obf: bootstrap._ebm
    field_1109: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 789 obf: bootstrap._eah
    field_1110: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 789 obf: bootstrap._eci
    method_1061: (arg0: unknown, arg1: unknown) => void;

    // 789 obf: bootstrap._ecd
    method_1058: (arg0: unknown, arg1: unknown) => void;

    // 789 obf: bootstrap._ecf
    method_1059: (arg0: unknown, arg1: unknown) => void;

    // 789 obf: bootstrap._ecg
    method_1060: (arg0: unknown, arg1: unknown) => void;
    // 789 obf: bootstrap._ebl
    field_1135: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 789 obf: bootstrap.grounDecor
    grounDecor: { getValue: () => unknown };

    // 789 obf: bootstrap._eaa
    method_1048: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
};

// 789 obf: bootstrap.bgg.c
// 789 obf: bootstrap.bgg
export class DetailOptions {
    private constructor() {}

    // 789 obf: bootstrap.bgg._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cki
        method_2233: () => {
            field_1115: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            method_1054: () => void;
            field_1134: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1129: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1121: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1112: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1114: {
                method_211: (arg0: unknown) => boolean;
                getValue: () => number;
                setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
            };
            method_1049: () => unknown;
            field_1119: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1118: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1122: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1120: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1127: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1113: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1130: { getValue: () => unknown };
            field_1133: { getValue: () => unknown };
            field_1131: { getValue: () => unknown };
            field_1132: { getValue: () => unknown };
            field_1117: { getValue: () => unknown };
            field_1109: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1110: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            method_1061: (arg0: unknown, arg1: unknown) => void;
            method_1058: (arg0: unknown, arg1: unknown) => void;
            method_1059: (arg0: unknown, arg1: unknown) => void;
            method_1060: (arg0: unknown, arg1: unknown) => void;
            field_1135: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            grounDecor: { getValue: () => unknown };
            method_1048: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        };
        // 789 obf: bootstrap._bj
        field_259: unknown;
        // 789 obf: bootstrap._cnp
        field_1706: typeof MainLogicManager;
        // 789 obf: bootstrap._cns
        field_2512: typeof ClientWatch;
        // 789 obf: bootstrap._coj
        interfaceManager: typeof InterfaceManager;
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: { method_147: () => void };
    }): void {
        field_6000 = arg0;
        field_6001 = field_6000.method_2233();
    }
}

// 789 obf: bootstrap.ww._rge._bbn
ClientScriptOpCode._detail_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rgn._bbn
ClientScriptOpCode._detail_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
};

// 789 obf: bootstrap.ww._rez._bbn
ClientScriptOpCode._detail_brightness.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6001.field_1115.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rgv._bbn
ClientScriptOpCode._detail_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rgu._bbn
ClientScriptOpCode._detail_loginvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6001.field_1134.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rgi._bbn
ClientScriptOpCode._detail_customcursors.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6001.field_1129.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rga._bbn
ClientScriptOpCode._detail_removeroofs_option_override.execute = (arg0?: ClientScriptState): void => {};

// 789 obf: bootstrap.ww._sno._bbn
ClientScriptOpCode._detailcanmod_grounddecor.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._snp._bbn
ClientScriptOpCode._detailcanmod_spotshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._snr._bbn
ClientScriptOpCode._detailcanmod_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._sns._bbn
ClientScriptOpCode._detailcanmod_shadowquality.execute = (arg0: ClientScriptState): void => {
    if (field_6001.field_1121.getValue() === HardShadowsOption.field_718) {
        arg0.field_2153[arg0.field_2154++] = 0;
    } else {
        arg0.field_2153[arg0.field_2154++] = 1;
    }
};

// 789 obf: bootstrap.ww._snu._bbn
ClientScriptOpCode._detailcanmod_waterdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._snv._bbn
ClientScriptOpCode._detailcanmod_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._snw._bbn
ClientScriptOpCode._detailcanmod_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1112.getValue() === AntialiasingOption.field_718 ? 0 : 1;
};

// 789 obf: bootstrap.ww._snx._bbn
ClientScriptOpCode._detailcanmod_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._snz._bbn
ClientScriptOpCode._detailcanmod_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._sob._bbn
ClientScriptOpCode._detailcanmod_bloom.execute = (arg0: ClientScriptState): void => {
    if (!field_6001.field_1114.method_211(field_6000.field_259)) {
        arg0.field_2153[arg0.field_2154++] = 0;
    } else {
        arg0.field_2153[arg0.field_2154++] = 1;
    }
};

// 789 obf: bootstrap.ww._soc._bbn
ClientScriptOpCode._detailcanmod_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._soe._bbn
ClientScriptOpCode._detailcanmod_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._sof._bbn
ClientScriptOpCode._detailcanmod_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._soh._bbn
ClientScriptOpCode._detailcanmod_fog.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._soi._bbn
ClientScriptOpCode._detailcanmod_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._soj._bbn
ClientScriptOpCode._detailcanmod_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._sok._bbn
ClientScriptOpCode._detailcanmod_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._sol._bbn
ClientScriptOpCode._detailcanmod_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._som._bbn
ClientScriptOpCode._detailcanset_grounddecor.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._soo._bbn
ClientScriptOpCode._detailcanset_spotshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._sop._bbn
ClientScriptOpCode._detailcanset_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._soq._bbn
ClientScriptOpCode._detailcanset_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (field_6001.field_1121.getValue() === HardShadowsOption.field_718) {
        arg0.field_2153[arg0.field_2154++] = 0;
    } else {
        arg0.field_2153[arg0.field_2154++] = 1;
    }
};

// 789 obf: bootstrap.ww._sos._bbn
ClientScriptOpCode._detailcanset_waterdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._sou._bbn
ClientScriptOpCode._detailcanset_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._sov._bbn
ClientScriptOpCode._detailcanset_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (var1 < AntialiasingQualityOption.LOW || var1 > AntialiasingQualityOption.field_731) {
        arg0.field_2153[arg0.field_2154++] = 0;
    } else {
        arg0.field_2153[arg0.field_2154++] = field_6001.field_1112.getValue() === AntialiasingOption.field_718 ? 0 : 1;
    }
};

// 789 obf: bootstrap.ww._sox._bbn
ClientScriptOpCode._detailcanset_particles.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._soz._bbn
ClientScriptOpCode._detailcanset_buildarea.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._spa._bbn
ClientScriptOpCode._detailcanset_bloom.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (!field_6001.field_1114.method_211(field_6000.field_259)) {
        arg0.field_2153[arg0.field_2154++] = 0;
    } else {
        arg0.field_2153[arg0.field_2154++] = 1;
    }
};

// 789 obf: bootstrap.ww._spc._bbn
ClientScriptOpCode._detailcanset_groundblending.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._spd._bbn
ClientScriptOpCode._detailcanset_texturing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._spe._bbn
ClientScriptOpCode._detailcanset_maxscreensize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._spg._bbn
ClientScriptOpCode._detailcanset_fog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._sph._bbn
ClientScriptOpCode._detailcanset_orthographic.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._spi._bbn
ClientScriptOpCode._detailcanset_toolkit_default.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._spk._bbn
ClientScriptOpCode._detailcanset_skydetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._spl._bbn
ClientScriptOpCode._detailcanset_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._sfj._bbn
ClientScriptOpCode._getwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = LockedClientOption.method_1044();
};

// 789 obf: bootstrap.ww._sfl._bbn
ClientScriptOpCode._getdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = LockedClientOption.method_1044();
};

// 789 obf: bootstrap.ww._sie._bbn
ClientScriptOpCode._detailget_brightness.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1115.getValue();
};

// 789 obf: bootstrap.ww._sig._bbn
ClientScriptOpCode.field_2136.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.method_1049() === RemoveRoofsOption.field_852 ? 1 : 0;
};

// 789 obf: bootstrap.ww._sih._bbn
ClientScriptOpCode._detailget_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1119.getValue();
};

// 789 obf: bootstrap.ww._sii._bbn
ClientScriptOpCode._detailget_idleanims_many.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._sik._bbn
ClientScriptOpCode._detailget_flickering_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1118.getValue();
};

// 789 obf: bootstrap.ww._sil._bbn
ClientScriptOpCode._detailget_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._sim._bbn
ClientScriptOpCode._detailget_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1121.getValue();
};

// 789 obf: bootstrap.ww._sio._bbn
ClientScriptOpCode._detailget_shadowquality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1122.getValue();
};

// 789 obf: bootstrap.ww._sip._bbn
ClientScriptOpCode._detailget_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1120.getValue();
};

// 789 obf: bootstrap.ww._sir._bbn
ClientScriptOpCode._detailget_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1127.getValue();
};

// 789 obf: bootstrap.ww._sit._bbn
ClientScriptOpCode._detailget_fog_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = LockedClientOption.getFogOnValue();
};

// 789 obf: bootstrap.ww._siv._bbn
ClientScriptOpCode._detailget_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1112.getValue();
};

// 789 obf: bootstrap.ww._siw._bbn
ClientScriptOpCode._detailget_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1113.getValue();
};

// 789 obf: bootstrap.ww._siy._bbn
ClientScriptOpCode._detailget_stereo.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = LockedClientOption.getStereoValue();
};

// 789 obf: bootstrap.ww._siz._bbn
ClientScriptOpCode._detailget_soundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1130.getValue() as number;
};

// 789 obf: bootstrap.ww._sja._bbn
ClientScriptOpCode._detailget_musicvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1133.getValue() as number;
};

// 789 obf: bootstrap.ww._sjb._bbn
ClientScriptOpCode._detailget_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1131.getValue() as number;
};

// 789 obf: bootstrap.ww._sjd._bbn
ClientScriptOpCode._detailget_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = LockedClientOption.getParticlesValue();
};

// 789 obf: bootstrap.ww._sjf._bbn
ClientScriptOpCode._detailget_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._sjh._bbn
ClientScriptOpCode._detailget_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = LockedClientOption.getBuildAreaValue();
};

// 789 obf: bootstrap.ww._sjj._bbn
ClientScriptOpCode._detailget_bloom.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1114.getValue();
};

// 789 obf: bootstrap.ww._sjk._bbn
ClientScriptOpCode._detailget_customcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1129.getValue();
};

// 789 obf: bootstrap.ww._sjm._bbn
ClientScriptOpCode._detailget_idleanims.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._sjo._bbn
ClientScriptOpCode._detailget_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1119.getValue();
};

// 789 obf: bootstrap.ww._sjp._bbn
ClientScriptOpCode._detailget_toolkit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._sjr._bbn
ClientScriptOpCode._detailget_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = LockedClientOption.getDefaultToolkitValue();
};

// 789 obf: bootstrap.ww._sjs._bbn
ClientScriptOpCode._detailget_cpuusage.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = LockedClientOption.getCPUUsageValue();
};

// 789 obf: bootstrap.ww._sjt._bbn
ClientScriptOpCode._detailget_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = LockedClientOption.getTexturingValue();
};

// 789 obf: bootstrap.ww._sjv._bbn
ClientScriptOpCode._detailget_performance_metric.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._sjx._bbn
ClientScriptOpCode._detailget_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 1;
};

// 789 obf: bootstrap.ww._sjy._bbn
ClientScriptOpCode._detailget_speechvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1132.getValue() as number;
};

// 789 obf: bootstrap.ww._ska._bbn
ClientScriptOpCode._detailget_loginvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1134.getValue();
};

// 789 obf: bootstrap.ww._skc._bbn
ClientScriptOpCode._detailget_safemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = LockedClientOption.getSafeModeValue();
};

// 789 obf: bootstrap.ww._ske._bbn
ClientScriptOpCode._detailget_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._skf._bbn
ClientScriptOpCode._detailget_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = LockedClientOption.getOrthographicValue();
};

// 789 obf: bootstrap.ww._skg._bbn
ClientScriptOpCode._detailget_canchoosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._skh._bbn
ClientScriptOpCode._detailget_chosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._skj._bbn
ClientScriptOpCode._detailget_drawdistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1117.getValue() as number;
};

// 789 obf: bootstrap.ww._ski._bbn
ClientScriptOpCode._detailget_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = LockedClientOption.getSkyDetailValue();
};

// 789 obf: bootstrap.ww._skn._bbn
ClientScriptOpCode._detailget_diskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1109.getValue();
};

// 789 obf: bootstrap.ww._skk._bbn
ClientScriptOpCode._detailget_maxdiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = DiskCacheSizeOption.field_271;
};

// 789 obf: bootstrap.ww._skl._bbn
ClientScriptOpCode._detailget_mindiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = DiskCacheSizeOption.field_269;
};

// 789 obf: bootstrap.ww._skm._bbn
ClientScriptOpCode._detailget_recommendeddiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = DiskCacheSizeOption.field_270;
};

// 789 obf: bootstrap.ww._sko._bbn
ClientScriptOpCode._detailget_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1110.getValue();
};

// 789 obf: bootstrap.ww._sfd._bbn
ClientScriptOpCode._fullscreen_enter.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._rab._bbn
ClientScriptOpCode._fullscreen_exit.execute = (arg0?: ClientScriptState): void => {};

// 789 obf: bootstrap.ww._sff._bbn
ClientScriptOpCode._fullscreen_modecount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._sfg._bbn
ClientScriptOpCode._fullscreen_getmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    arg0.field_2153[arg0.field_2154++] = 0;
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._sfh._bbn
ClientScriptOpCode._fullscreen_lastmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = -1;
};

// 789 obf: bootstrap.ww._snb._bbn
ClientScriptOpCode._autosetup_dosetup.execute = (arg0: ClientScriptState): void => {
    field_6001.method_1061(field_6000.field_259, field_6000.field_1706.method_1998());
    arg0.field_2153[arg0.field_2154++] = 1;
    arg0.field_2153[arg0.field_2154++] = -1;
};

// 789 obf: bootstrap.ww._rij._bbn
ClientScriptOpCode._autosetup_sethigh.execute = (arg0?: ClientScriptState): void => {
    field_6001.method_1058(field_6000.field_259, field_6000.field_1706.method_1998());
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._ril._bbn
ClientScriptOpCode._autosetup_setmedium.execute = (arg0?: ClientScriptState): void => {
    field_6001.method_1059(field_6000.field_259, field_6000.field_1706.method_1998());
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rim._bbn
ClientScriptOpCode._autosetup_setlow.execute = (arg0?: ClientScriptState): void => {
    field_6001.method_1060(field_6000.field_259, field_6000.field_1706.method_1998());
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};
// 789 obf: bootstrap.ww._rio._bbn
ClientScriptOpCode._autosetup_setmin.execute = ClientScriptOpCode._autosetup_setlow.execute;

// 789 obf: bootstrap.ww._riq._bbn
ClientScriptOpCode._autosetup_setcustom.execute = (arg0?: ClientScriptState): void => {
    field_6001.field_1135.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), 0);
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rir._bbn
ClientScriptOpCode._autosetup_blackflaglast.execute = (arg0?: ClientScriptState): void => {};

// 789 obf: bootstrap.ww._snd._bbn
ClientScriptOpCode._autosetup_getlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = field_6001.field_1135.getValue();
};

// 789 obf: bootstrap.ww._rqo._bbn
ClientScriptOpCode._profile_cpu.execute = (arg0: ClientScriptState): void => {
    arg0.field_2153[arg0.field_2154++] = 0;
};

// 789 obf: bootstrap.ww._raf._bbn
ClientScriptOpCode._setwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rah._bbn
ClientScriptOpCode._setdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._raw._bbn
ClientScriptOpCode._setdefaultcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    field_6000.interfaceManager.method_3131(arg0.field_2153[arg0.field_2154]);
    field_6000.interfaceManager.method_3132(arg0.field_2153[arg0.field_2154 + 1]);
};

// 789 obf: bootstrap.ww._rax._bbn
ClientScriptOpCode._sethardcodedopcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_2154 -= 2;
    field_6000.interfaceManager.method_3133(arg0.field_2153[arg0.field_2154]);
    field_6000.interfaceManager.method_3134(arg0.field_2153[arg0.field_2154 + 1]);
};

// 789 obf: bootstrap.ww._rgy._bbn
ClientScriptOpCode._detail_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6001.field_1110.getValue();
    if (var1 !== var2) {
        field_6001.field_1110.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
        field_6001.method_1054();
        field_6000.field_2512.method_2232(false);
        field_6000.field_1706.method_3054();
    }
};

// 789 obf: bootstrap.ww._rfr._bbn
ClientScriptOpCode._detail_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6001.field_1112.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
    field_6000.field_2512.method_2812();
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rft._bbn
ClientScriptOpCode._detail_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6001.field_1113.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
    field_6000.field_2512.method_2812();
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rgg._bbn
ClientScriptOpCode._detail_bloom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    if (var1 !== 0 && !field_6001.field_1114.method_211(field_6000.field_259)) {
        return;
    }
    field_6001.field_1114.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rgf._bbn
ClientScriptOpCode._detail_buildarea.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rgp._bbn
ClientScriptOpCode._detail_cpuusage.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rff._bbn
ClientScriptOpCode._detail_flickering_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6001.field_1118.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rfq._bbn
ClientScriptOpCode._detail_fog_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rgl._bbn
ClientScriptOpCode._detail_groundblending.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rfc._bbn
ClientScriptOpCode._detail_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6001.grounDecor.getValue();
    if (var1 !== var2) {
        field_6001.field_1119.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
        field_6001.method_1054();
        field_6000.field_2512.method_2232(false);
        field_6000.field_1706.method_3054();
    }
};

// 789 obf: bootstrap.ww._rfi._bbn
ClientScriptOpCode._detail_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6001.field_1121.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rfk._bbn
ClientScriptOpCode._detail_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6001.field_1122.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rgk._bbn
ClientScriptOpCode._detail_idleanims.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rfe._bbn
ClientScriptOpCode._detail_idleanims_many.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rfm._bbn
ClientScriptOpCode._detail_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6001.field_1120.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rgs._bbn
ClientScriptOpCode._detail_maxscreensize.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rgd._bbn
ClientScriptOpCode._detail_particles.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rfb._bbn
ClientScriptOpCode.field_2074.execute = (arg0: ClientScriptState): void => {
    field_6001.method_1048(
        field_6000.field_259,
        field_6000.field_1706.method_1998(),
        arg0.field_2153[--arg0.field_2154] === 1 ? RemoveRoofsOption.field_852 : RemoveRoofsOption.field_851
    );
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rgx._bbn
ClientScriptOpCode._detail_skydetail.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rgw._bbn
ClientScriptOpCode._detail_drawdistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6000.field_1482.method_2826(var1);
};

// 789 obf: bootstrap.ww._rfg._bbn
ClientScriptOpCode._detail_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rfv._bbn
ClientScriptOpCode._detail_stereo.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rgr._bbn
ClientScriptOpCode._detail_texturing.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rgm._bbn
ClientScriptOpCode._detail_toolkit.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2154;
};

// 789 obf: bootstrap.ww._rfo._bbn
ClientScriptOpCode._detail_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6001.field_1127.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};

// 789 obf: bootstrap.ww._rgz._bbn
ClientScriptOpCode._detail_diskcachesize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    field_6001.field_1109.setValue(field_6000.field_259, field_6000.field_1706.method_1998(), var1);
    Js5Archive.method_148(var1);
    field_6000.js5ResourceProvider.method_147();
    field_6001.method_1054();
    field_6000.field_2512.method_2232(false);
};
