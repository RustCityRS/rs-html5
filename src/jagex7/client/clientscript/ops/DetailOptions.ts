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

// 822 obf: bootstrap.bfh.a
let field_6510: {
    // 822 obf: bootstrap._ckr
    method_2034: () => {
        field_1031: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        method_1034: () => void;
        field_1050: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1045: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1037: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1028: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1030: {
            method_210: (arg0: unknown) => boolean;
            getValue: () => number;
            setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
        };
        method_1029: () => unknown;
        field_1035: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1034: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1038: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1036: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1043: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1029: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1046: { getValue: () => unknown };
        field_1049: { getValue: () => unknown };
        field_1047: { getValue: () => unknown };
        field_1048: { getValue: () => unknown };
        field_1033: { getValue: () => unknown };
        field_1023: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1026: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1041: (arg0: unknown, arg1: unknown) => void;
        method_1038: (arg0: unknown, arg1: unknown) => void;
        method_1039: (arg0: unknown, arg1: unknown) => void;
        method_1040: (arg0: unknown, arg1: unknown) => void;
        field_1051: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        grounDecor: { getValue: () => unknown };
        method_1028: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
    };
    // 822 obf: bootstrap._bi
    field_236: unknown;
    // 822 obf: bootstrap._coc
    field_1653: typeof MainLogicManager;
    // 822 obf: bootstrap._cog
    field_2876: typeof ClientWatch;
    // 822 obf: bootstrap._coy
    interfaceManager: typeof InterfaceManager;
    // 822 obf: bootstrap._bwx
    field_1612: typeof GameStateManager;
    // 822 obf: bootstrap._bj
    js5ResourceProvider: { method_473: () => void };
};
// 822 obf: bootstrap.bfh.b
let field_6511: {
    // 822 obf: bootstrap._ede
    field_1031: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };

    // 822 obf: bootstrap._eem
    method_1034: () => void;
    // 822 obf: bootstrap._eel
    field_1050: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 822 obf: bootstrap._eea
    field_1045: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 822 obf: bootstrap._edq
    field_1037: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 822 obf: bootstrap._edb
    field_1028: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 822 obf: bootstrap._edd
    field_1030: {
        method_210: (arg0: unknown) => boolean;
        getValue: () => number;
        setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
    };

    // 822 obf: bootstrap._ecp
    method_1029: () => unknown;
    // 822 obf: bootstrap._edj
    field_1035: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 822 obf: bootstrap._edi
    field_1034: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 822 obf: bootstrap._edo
    field_1038: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 822 obf: bootstrap._edl
    field_1036: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 822 obf: bootstrap._edx
    field_1043: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 822 obf: bootstrap._edc
    field_1029: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 822 obf: bootstrap._eeg
    field_1046: { getValue: () => unknown };
    // 822 obf: bootstrap._eek
    field_1049: { getValue: () => unknown };
    // 822 obf: bootstrap._eei
    field_1047: { getValue: () => unknown };
    // 822 obf: bootstrap._eej
    field_1048: { getValue: () => unknown };
    // 822 obf: bootstrap._edg
    field_1033: { getValue: () => unknown };
    // 822 obf: bootstrap._eed
    field_1023: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 822 obf: bootstrap._ecx
    field_1026: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 822 obf: bootstrap._eey
    method_1041: (arg0: unknown, arg1: unknown) => void;

    // 822 obf: bootstrap._eet
    method_1038: (arg0: unknown, arg1: unknown) => void;

    // 822 obf: bootstrap._eev
    method_1039: (arg0: unknown, arg1: unknown) => void;

    // 822 obf: bootstrap._eew
    method_1040: (arg0: unknown, arg1: unknown) => void;
    // 822 obf: bootstrap._eeb
    field_1051: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 822 obf: bootstrap.grounDecor
    grounDecor: { getValue: () => unknown };

    // 822 obf: bootstrap._ecn
    method_1028: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
};

// 822 obf: bootstrap.bfh.c
// 822 obf: bootstrap.bfh
export class DetailOptions {
    private constructor() {}

    // 822 obf: bootstrap.bfh._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._ckr
        method_2034: () => {
            field_1031: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            method_1034: () => void;
            field_1050: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1045: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1037: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1028: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1030: {
                method_210: (arg0: unknown) => boolean;
                getValue: () => number;
                setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
            };
            method_1029: () => unknown;
            field_1035: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1034: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1038: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1036: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1043: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1029: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1046: { getValue: () => unknown };
            field_1049: { getValue: () => unknown };
            field_1047: { getValue: () => unknown };
            field_1048: { getValue: () => unknown };
            field_1033: { getValue: () => unknown };
            field_1023: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1026: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            method_1041: (arg0: unknown, arg1: unknown) => void;
            method_1038: (arg0: unknown, arg1: unknown) => void;
            method_1039: (arg0: unknown, arg1: unknown) => void;
            method_1040: (arg0: unknown, arg1: unknown) => void;
            field_1051: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            grounDecor: { getValue: () => unknown };
            method_1028: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        };
        // 822 obf: bootstrap._bi
        field_236: unknown;
        // 822 obf: bootstrap._coc
        field_1653: typeof MainLogicManager;
        // 822 obf: bootstrap._cog
        field_2876: typeof ClientWatch;
        // 822 obf: bootstrap._coy
        interfaceManager: typeof InterfaceManager;
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: { method_473: () => void };
    }): void {
        field_6510 = arg0;
        field_6511 = field_6510.method_2034();
    }
}

// 822 obf: bootstrap.wt._rqn._bcg
ClientScriptOpCode._detail_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rqy._bcg
ClientScriptOpCode._detail_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
};

// 822 obf: bootstrap.wt._rpm._bcg
ClientScriptOpCode._detail_brightness.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6511.field_1031.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rrg._bcg
ClientScriptOpCode._detail_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rre._bcg
ClientScriptOpCode._detail_loginvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6511.field_1050.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rqr._bcg
ClientScriptOpCode._detail_customcursors.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6511.field_1045.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rqk._bcg
ClientScriptOpCode._detail_removeroofs_option_override.execute = (arg0?: ClientScriptState): void => {};

// 822 obf: bootstrap.wt._sww._bcg
ClientScriptOpCode._detailcanmod_grounddecor.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._swx._bcg
ClientScriptOpCode._detailcanmod_spotshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._swy._bcg
ClientScriptOpCode._detailcanmod_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._sxa._bcg
ClientScriptOpCode._detailcanmod_shadowquality.execute = (arg0: ClientScriptState): void => {
    if (field_6511.field_1037.getValue() === HardShadowsOption.field_526) {
        arg0.field_2679[arg0.field_2680++] = 0;
    } else {
        arg0.field_2679[arg0.field_2680++] = 1;
    }
};

// 822 obf: bootstrap.wt._sxc._bcg
ClientScriptOpCode._detailcanmod_waterdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._sxd._bcg
ClientScriptOpCode._detailcanmod_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._sxe._bcg
ClientScriptOpCode._detailcanmod_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1028.getValue() === AntialiasingOption.field_526 ? 0 : 1;
};

// 822 obf: bootstrap.wt._sxf._bcg
ClientScriptOpCode._detailcanmod_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sxh._bcg
ClientScriptOpCode._detailcanmod_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sxj._bcg
ClientScriptOpCode._detailcanmod_bloom.execute = (arg0: ClientScriptState): void => {
    if (!field_6511.field_1030.method_210(field_6510.field_236)) {
        arg0.field_2679[arg0.field_2680++] = 0;
    } else {
        arg0.field_2679[arg0.field_2680++] = 1;
    }
};

// 822 obf: bootstrap.wt._sxk._bcg
ClientScriptOpCode._detailcanmod_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sxl._bcg
ClientScriptOpCode._detailcanmod_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sxm._bcg
ClientScriptOpCode._detailcanmod_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sxn._bcg
ClientScriptOpCode._detailcanmod_fog.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sxp._bcg
ClientScriptOpCode._detailcanmod_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sxq._bcg
ClientScriptOpCode._detailcanmod_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sxs._bcg
ClientScriptOpCode._detailcanmod_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sxt._bcg
ClientScriptOpCode._detailcanmod_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._sxu._bcg
ClientScriptOpCode._detailcanset_grounddecor.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sxw._bcg
ClientScriptOpCode._detailcanset_spotshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sxy._bcg
ClientScriptOpCode._detailcanset_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._sxz._bcg
ClientScriptOpCode._detailcanset_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (field_6511.field_1037.getValue() === HardShadowsOption.field_526) {
        arg0.field_2679[arg0.field_2680++] = 0;
    } else {
        arg0.field_2679[arg0.field_2680++] = 1;
    }
};

// 822 obf: bootstrap.wt._sya._bcg
ClientScriptOpCode._detailcanset_waterdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._syc._bcg
ClientScriptOpCode._detailcanset_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._sye._bcg
ClientScriptOpCode._detailcanset_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (var1 < AntialiasingQualityOption.LOW || var1 > AntialiasingQualityOption.field_397) {
        arg0.field_2679[arg0.field_2680++] = 0;
    } else {
        arg0.field_2679[arg0.field_2680++] = field_6511.field_1028.getValue() === AntialiasingOption.field_526 ? 0 : 1;
    }
};

// 822 obf: bootstrap.wt._syg._bcg
ClientScriptOpCode._detailcanset_particles.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._syi._bcg
ClientScriptOpCode._detailcanset_buildarea.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._syk._bcg
ClientScriptOpCode._detailcanset_bloom.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (!field_6511.field_1030.method_210(field_6510.field_236)) {
        arg0.field_2679[arg0.field_2680++] = 0;
    } else {
        arg0.field_2679[arg0.field_2680++] = 1;
    }
};

// 822 obf: bootstrap.wt._sym._bcg
ClientScriptOpCode._detailcanset_groundblending.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._syn._bcg
ClientScriptOpCode._detailcanset_texturing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._syo._bcg
ClientScriptOpCode._detailcanset_maxscreensize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._syq._bcg
ClientScriptOpCode._detailcanset_fog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._syr._bcg
ClientScriptOpCode._detailcanset_orthographic.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._syt._bcg
ClientScriptOpCode._detailcanset_toolkit_default.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._syu._bcg
ClientScriptOpCode._detailcanset_skydetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._syv._bcg
ClientScriptOpCode._detailcanset_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._sov._bcg
ClientScriptOpCode._getwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = LockedClientOption.method_1024();
};

// 822 obf: bootstrap.wt._sox._bcg
ClientScriptOpCode._getdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = LockedClientOption.method_1024();
};

// 822 obf: bootstrap.wt._srp._bcg
ClientScriptOpCode._detailget_brightness.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1031.getValue();
};

// 822 obf: bootstrap.wt._srr._bcg
ClientScriptOpCode.field_2665.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.method_1029() === RemoveRoofsOption.field_1015 ? 1 : 0;
};

// 822 obf: bootstrap.wt._srs._bcg
ClientScriptOpCode._detailget_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1035.getValue();
};

// 822 obf: bootstrap.wt._sru._bcg
ClientScriptOpCode._detailget_idleanims_many.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._srv._bcg
ClientScriptOpCode._detailget_flickering_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1034.getValue();
};

// 822 obf: bootstrap.wt._srx._bcg
ClientScriptOpCode._detailget_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sry._bcg
ClientScriptOpCode._detailget_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1037.getValue();
};

// 822 obf: bootstrap.wt._srz._bcg
ClientScriptOpCode._detailget_shadowquality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1038.getValue();
};

// 822 obf: bootstrap.wt._ssa._bcg
ClientScriptOpCode._detailget_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1036.getValue();
};

// 822 obf: bootstrap.wt._ssb._bcg
ClientScriptOpCode._detailget_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1043.getValue();
};

// 822 obf: bootstrap.wt._ssc._bcg
ClientScriptOpCode._detailget_fog_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = LockedClientOption.getFogOnValue();
};

// 822 obf: bootstrap.wt._ssd._bcg
ClientScriptOpCode._detailget_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1028.getValue();
};

// 822 obf: bootstrap.wt._ssf._bcg
ClientScriptOpCode._detailget_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1029.getValue();
};

// 822 obf: bootstrap.wt._ssg._bcg
ClientScriptOpCode._detailget_stereo.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = LockedClientOption.getStereoValue();
};

// 822 obf: bootstrap.wt._ssi._bcg
ClientScriptOpCode._detailget_soundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1046.getValue() as number;
};

// 822 obf: bootstrap.wt._ssj._bcg
ClientScriptOpCode._detailget_musicvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1049.getValue() as number;
};

// 822 obf: bootstrap.wt._ssk._bcg
ClientScriptOpCode._detailget_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1047.getValue() as number;
};

// 822 obf: bootstrap.wt._ssn._bcg
ClientScriptOpCode._detailget_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = LockedClientOption.getParticlesValue();
};

// 822 obf: bootstrap.wt._sso._bcg
ClientScriptOpCode._detailget_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._ssp._bcg
ClientScriptOpCode._detailget_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = LockedClientOption.getBuildAreaValue();
};

// 822 obf: bootstrap.wt._ssq._bcg
ClientScriptOpCode._detailget_bloom.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1030.getValue();
};

// 822 obf: bootstrap.wt._ssr._bcg
ClientScriptOpCode._detailget_customcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1045.getValue();
};

// 822 obf: bootstrap.wt._sst._bcg
ClientScriptOpCode._detailget_idleanims.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._ssu._bcg
ClientScriptOpCode._detailget_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1035.getValue();
};

// 822 obf: bootstrap.wt._ssw._bcg
ClientScriptOpCode._detailget_toolkit.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._ssy._bcg
ClientScriptOpCode._detailget_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = LockedClientOption.getDefaultToolkitValue();
};

// 822 obf: bootstrap.wt._ssz._bcg
ClientScriptOpCode._detailget_cpuusage.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = LockedClientOption.getCPUUsageValue();
};

// 822 obf: bootstrap.wt._sta._bcg
ClientScriptOpCode._detailget_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = LockedClientOption.getTexturingValue();
};

// 822 obf: bootstrap.wt._stc._bcg
ClientScriptOpCode._detailget_performance_metric.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._ste._bcg
ClientScriptOpCode._detailget_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 1;
};

// 822 obf: bootstrap.wt._stf._bcg
ClientScriptOpCode._detailget_speechvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1048.getValue() as number;
};

// 822 obf: bootstrap.wt._sth._bcg
ClientScriptOpCode._detailget_loginvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1050.getValue();
};

// 822 obf: bootstrap.wt._sti._bcg
ClientScriptOpCode._detailget_safemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = LockedClientOption.getSafeModeValue();
};

// 822 obf: bootstrap.wt._stj._bcg
ClientScriptOpCode._detailget_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._stl._bcg
ClientScriptOpCode._detailget_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = LockedClientOption.getOrthographicValue();
};

// 822 obf: bootstrap.wt._stm._bcg
ClientScriptOpCode._detailget_canchoosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._stn._bcg
ClientScriptOpCode._detailget_chosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._stq._bcg
ClientScriptOpCode._detailget_drawdistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1033.getValue() as number;
};

// 822 obf: bootstrap.wt._stp._bcg
ClientScriptOpCode._detailget_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = LockedClientOption.getSkyDetailValue();
};

// 822 obf: bootstrap.wt._stw._bcg
ClientScriptOpCode._detailget_diskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1023.getValue();
};

// 822 obf: bootstrap.wt._sts._bcg
ClientScriptOpCode._detailget_maxdiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = DiskCacheSizeOption.maxDiskCacheSize;
};

// 822 obf: bootstrap.wt._stu._bcg
ClientScriptOpCode._detailget_mindiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = DiskCacheSizeOption.minDiskCacheSize;
};

// 822 obf: bootstrap.wt._stv._bcg
ClientScriptOpCode._detailget_recommendeddiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = DiskCacheSizeOption.recommendedDiskCacheSize;
};

// 822 obf: bootstrap.wt._sty._bcg
ClientScriptOpCode._detailget_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1026.getValue();
};

// 822 obf: bootstrap.wt._soq._bcg
ClientScriptOpCode._fullscreen_enter.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._rjy._bcg
ClientScriptOpCode._fullscreen_exit.execute = (arg0?: ClientScriptState): void => {};

// 822 obf: bootstrap.wt._sor._bcg
ClientScriptOpCode._fullscreen_modecount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sos._bcg
ClientScriptOpCode._fullscreen_getmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = 0;
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._sot._bcg
ClientScriptOpCode._fullscreen_lastmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._swo._bcg
ClientScriptOpCode._autosetup_dosetup.execute = (arg0: ClientScriptState): void => {
    field_6511.method_1041(field_6510.field_236, field_6510.field_1653.method_2354());
    arg0.field_2679[arg0.field_2680++] = 1;
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._rsw._bcg
ClientScriptOpCode._autosetup_sethigh.execute = (arg0?: ClientScriptState): void => {
    field_6511.method_1038(field_6510.field_236, field_6510.field_1653.method_2354());
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rsy._bcg
ClientScriptOpCode._autosetup_setmedium.execute = (arg0?: ClientScriptState): void => {
    field_6511.method_1039(field_6510.field_236, field_6510.field_1653.method_2354());
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rta._bcg
ClientScriptOpCode._autosetup_setlow.execute = (arg0?: ClientScriptState): void => {
    field_6511.method_1040(field_6510.field_236, field_6510.field_1653.method_2354());
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};
// 822 obf: bootstrap.wt._rtb._bcg
ClientScriptOpCode._autosetup_setmin.execute = ClientScriptOpCode._autosetup_setlow.execute;

// 822 obf: bootstrap.wt._rtc._bcg
ClientScriptOpCode._autosetup_setcustom.execute = (arg0?: ClientScriptState): void => {
    field_6511.field_1051.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), 0);
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rte._bcg
ClientScriptOpCode._autosetup_blackflaglast.execute = (arg0?: ClientScriptState): void => {};

// 822 obf: bootstrap.wt._swq._bcg
ClientScriptOpCode._autosetup_getlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6511.field_1051.getValue();
};

// 822 obf: bootstrap.wt._sav._bcg
ClientScriptOpCode._profile_cpu.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._rjz._bcg
ClientScriptOpCode._setwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rkb._bcg
ClientScriptOpCode._setdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rkr._bcg
ClientScriptOpCode._setdefaultcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    field_6510.interfaceManager.method_3333(arg0.field_2679[arg0.field_2680]);
    field_6510.interfaceManager.method_3336(arg0.field_2679[arg0.field_2680 + 1]);
};

// 822 obf: bootstrap.wt._rkt._bcg
ClientScriptOpCode._sethardcodedopcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    field_6510.interfaceManager.method_3331(arg0.field_2679[arg0.field_2680]);
    field_6510.interfaceManager.method_3332(arg0.field_2679[arg0.field_2680 + 1]);
};

// 822 obf: bootstrap.wt._rrm._bcg
ClientScriptOpCode._detail_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6511.field_1026.getValue();
    if (var1 !== var2) {
        field_6511.field_1026.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
        field_6511.method_1034();
        field_6510.field_2876.method_2355(false);
        field_6510.field_1653.method_3295();
    }
};

// 822 obf: bootstrap.wt._rqb._bcg
ClientScriptOpCode._detail_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6511.field_1028.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
    field_6510.field_2876.method_2928();
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rqc._bcg
ClientScriptOpCode._detail_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6511.field_1029.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
    field_6510.field_2876.method_2928();
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rqp._bcg
ClientScriptOpCode._detail_bloom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    if (var1 !== 0 && !field_6511.field_1030.method_210(field_6510.field_236)) {
        return;
    }
    field_6511.field_1030.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rqo._bcg
ClientScriptOpCode._detail_buildarea.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rqz._bcg
ClientScriptOpCode._detail_cpuusage.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rpr._bcg
ClientScriptOpCode._detail_flickering_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6511.field_1034.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rqa._bcg
ClientScriptOpCode._detail_fog_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rqu._bcg
ClientScriptOpCode._detail_groundblending.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rpo._bcg
ClientScriptOpCode._detail_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6511.grounDecor.getValue();
    if (var1 !== var2) {
        field_6511.field_1035.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
        field_6511.method_1034();
        field_6510.field_2876.method_2355(false);
        field_6510.field_1653.method_3295();
    }
};

// 822 obf: bootstrap.wt._rpu._bcg
ClientScriptOpCode._detail_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6511.field_1037.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rpv._bcg
ClientScriptOpCode._detail_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6511.field_1038.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rqs._bcg
ClientScriptOpCode._detail_idleanims.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rpp._bcg
ClientScriptOpCode._detail_idleanims_many.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rpx._bcg
ClientScriptOpCode._detail_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6511.field_1036.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rrb._bcg
ClientScriptOpCode._detail_maxscreensize.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rqm._bcg
ClientScriptOpCode._detail_particles.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rpn._bcg
ClientScriptOpCode.field_2614.execute = (arg0: ClientScriptState): void => {
    field_6511.method_1028(
        field_6510.field_236,
        field_6510.field_1653.method_2354(),
        arg0.field_2679[--arg0.field_2680] === 1 ? RemoveRoofsOption.field_1015 : RemoveRoofsOption.field_1014
    );
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rrk._bcg
ClientScriptOpCode._detail_skydetail.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rri._bcg
ClientScriptOpCode._detail_drawdistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6510.field_1612.method_3034(var1);
};

// 822 obf: bootstrap.wt._rps._bcg
ClientScriptOpCode._detail_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rqd._bcg
ClientScriptOpCode._detail_stereo.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rra._bcg
ClientScriptOpCode._detail_texturing.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rqw._bcg
ClientScriptOpCode._detail_toolkit.execute = (arg0: ClientScriptState): void => {
    --arg0.field_2680;
};

// 822 obf: bootstrap.wt._rpz._bcg
ClientScriptOpCode._detail_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6511.field_1043.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};

// 822 obf: bootstrap.wt._rrn._bcg
ClientScriptOpCode._detail_diskcachesize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    field_6511.field_1023.setValue(field_6510.field_236, field_6510.field_1653.method_2354(), var1);
    Js5Archive.method_447(var1);
    field_6510.js5ResourceProvider.method_473();
    field_6511.method_1034();
    field_6510.field_2876.method_2355(false);
};
