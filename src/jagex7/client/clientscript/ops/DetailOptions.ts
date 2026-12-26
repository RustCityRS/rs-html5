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

// 858 obf: bootstrap.buh.a
let field_4589: {
    // 858 obf: bootstrap._clx
    getOptions: () => {
        brightness: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        method_1034: () => void;
        field_1066: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1061: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        hardShadows$1: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        antialiasing: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        bloom: {
            method_308: (arg0: unknown) => boolean;
            getValue: () => number;
            setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
        };
        method_1029: () => unknown;
        groundDecor: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        flickeringEffects: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        shadowQuality: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        lightDetail: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        waterDetail: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        antialiasingQuality: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1062: { getValue: () => number };
        field_1065: { getValue: () => number };
        field_1063: { getValue: () => number };
        field_1064: { getValue: () => number };
        drawDistance: { getValue: () => number };
        field_817: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        animDetail: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1037: (arg0: unknown, arg1: unknown) => void;
        autoSetupHigh: (arg0: unknown, arg1: unknown) => void;
        autoSetupMedium: (arg0: unknown, arg1: unknown) => void;
        autoSetupLow: (arg0: unknown, arg1: unknown) => void;
        field_1067: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        grounDecor: { getValue: () => number };
        method_1028: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
    };
    // 858 obf: bootstrap._bg
    field_33: unknown;
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;
    // 858 obf: bootstrap._cpd
    clientWatch: typeof ClientWatch;
    // 858 obf: bootstrap._cpt
    interfaceManager: typeof InterfaceManager;
    // 858 obf: bootstrap._bxu
    field_1434: typeof GameStateManager;
    // 858 obf: bootstrap._bi
    js5ResourceProvider: { method_384: () => void };
};
// 858 obf: bootstrap.buh.b
let field_4590: {
    // 858 obf: bootstrap._eau
    brightness: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };

    // 858 obf: bootstrap._ecg
    method_1034: () => void;
    // 858 obf: bootstrap._ecf
    field_1066: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 858 obf: bootstrap._ebr
    field_1061: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 858 obf: bootstrap._ebg
    hardShadows$1: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 858 obf: bootstrap._eaq
    antialiasing: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 858 obf: bootstrap._eas
    bloom: {
        method_308: (arg0: unknown) => boolean;
        getValue: () => number;
        setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
    };

    // 858 obf: bootstrap._eae
    method_1029: () => unknown;
    // 858 obf: bootstrap._eaz
    groundDecor: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 858 obf: bootstrap._eay
    flickeringEffects: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 858 obf: bootstrap._ebe
    shadowQuality: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 858 obf: bootstrap._ebb
    lightDetail: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 858 obf: bootstrap._ebo
    waterDetail: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 858 obf: bootstrap._ear
    antialiasingQuality: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 858 obf: bootstrap._eby
    field_1062: { getValue: () => number };
    // 858 obf: bootstrap._ecd
    field_1065: { getValue: () => number };
    // 858 obf: bootstrap._ebz
    field_1063: { getValue: () => number };
    // 858 obf: bootstrap._ecb
    field_1064: { getValue: () => number };
    // 858 obf: bootstrap._eaw
    drawDistance: { getValue: () => number };
    // 858 obf: bootstrap._ebu
    field_817: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 858 obf: bootstrap._eam
    animDetail: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 858 obf: bootstrap._ecs
    method_1037: (arg0: unknown, arg1: unknown) => void;

    // 858 obf: bootstrap._eco
    autoSetupHigh: (arg0: unknown, arg1: unknown) => void;

    // 858 obf: bootstrap._ecp
    autoSetupMedium: (arg0: unknown, arg1: unknown) => void;

    // 858 obf: bootstrap._ecr
    autoSetupLow: (arg0: unknown, arg1: unknown) => void;
    // 858 obf: bootstrap._ebs
    field_1067: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 858 obf: bootstrap.grounDecor
    grounDecor: { getValue: () => number };

    // 858 obf: bootstrap._eac
    method_1028: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
};

// 858 obf: bootstrap.buh.c
// 858 obf: bootstrap.buh
export class DetailOptions {
    private constructor() {}

    // 858 obf: bootstrap.buh._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._clx
        getOptions: () => {
            brightness: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            method_1034: () => void;
            field_1066: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1061: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            hardShadows$1: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            antialiasing: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            bloom: {
                method_308: (arg0: unknown) => boolean;
                getValue: () => number;
                setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
            };
            method_1029: () => unknown;
            groundDecor: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            flickeringEffects: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            shadowQuality: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            lightDetail: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            waterDetail: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            antialiasingQuality: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1062: { getValue: () => number };
            field_1065: { getValue: () => number };
            field_1063: { getValue: () => number };
            field_1064: { getValue: () => number };
            drawDistance: { getValue: () => number };
            field_817: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            animDetail: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            method_1037: (arg0: unknown, arg1: unknown) => void;
            autoSetupHigh: (arg0: unknown, arg1: unknown) => void;
            autoSetupMedium: (arg0: unknown, arg1: unknown) => void;
            autoSetupLow: (arg0: unknown, arg1: unknown) => void;
            field_1067: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            grounDecor: { getValue: () => number };
            method_1028: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        };
        // 858 obf: bootstrap._bg
        field_33: unknown;
        // 858 obf: bootstrap._cpb
        mainLogicManager: typeof MainLogicManager;
        // 858 obf: bootstrap._cpd
        clientWatch: typeof ClientWatch;
        // 858 obf: bootstrap._cpt
        interfaceManager: typeof InterfaceManager;
        // 858 obf: bootstrap._bxu
        field_1434: typeof GameStateManager;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: { method_384: () => void };
    }): void {
        field_4589 = arg0;
        field_4590 = field_4589.getOptions();
    }
}

// 858 obf: bootstrap.bli._rzh._bcc
ClientScriptOpCode._detail_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._rzr._bcc
ClientScriptOpCode._detail_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
};

// 858 obf: bootstrap.bli._ryd._bcc
ClientScriptOpCode._detail_brightness.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4590.brightness.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._rzz._bcc
ClientScriptOpCode._detail_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._rzx._bcc
ClientScriptOpCode._detail_loginvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4590.field_1066.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._rzk._bcc
ClientScriptOpCode._detail_customcursors.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4590.field_1061.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._rzd._bcc
ClientScriptOpCode._detail_removeroofs_option_override.execute = (arg0?: ClientScriptState): void => {};

// 858 obf: bootstrap.bli._tgl._bcc
ClientScriptOpCode._detailcanmod_grounddecor.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tgn._bcc
ClientScriptOpCode._detailcanmod_spotshadows.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tgp._bcc
ClientScriptOpCode._detailcanmod_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 1;
};

// 858 obf: bootstrap.bli._tgq._bcc
ClientScriptOpCode._detailcanmod_shadowquality.execute = (arg0: ClientScriptState): void => {
    if (field_4590.hardShadows$1.getValue() === HardShadowsOption.OFF) {
        arg0.intStack[arg0.intStackPointer++] = 0;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 1;
    }
};

// 858 obf: bootstrap.bli._tgr._bcc
ClientScriptOpCode._detailcanmod_waterdetail.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 1;
};

// 858 obf: bootstrap.bli._tgs._bcc
ClientScriptOpCode._detailcanmod_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 1;
};

// 858 obf: bootstrap.bli._tgu._bcc
ClientScriptOpCode._detailcanmod_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.antialiasing.getValue() === AntialiasingOption.OFF ? 0 : 1;
};

// 858 obf: bootstrap.bli._tgv._bcc
ClientScriptOpCode._detailcanmod_particles.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tgw._bcc
ClientScriptOpCode._detailcanmod_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tgy._bcc
ClientScriptOpCode._detailcanmod_bloom.execute = (arg0: ClientScriptState): void => {
    if (!field_4590.bloom.method_308(field_4589.field_33)) {
        arg0.intStack[arg0.intStackPointer++] = 0;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 1;
    }
};

// 858 obf: bootstrap.bli._tgz._bcc
ClientScriptOpCode._detailcanmod_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._thb._bcc
ClientScriptOpCode._detailcanmod_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._thd._bcc
ClientScriptOpCode._detailcanmod_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._the._bcc
ClientScriptOpCode._detailcanmod_fog.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._thg._bcc
ClientScriptOpCode._detailcanmod_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._thh._bcc
ClientScriptOpCode._detailcanmod_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._thj._bcc
ClientScriptOpCode._detailcanmod_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._thk._bcc
ClientScriptOpCode._detailcanmod_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 1;
};

// 858 obf: bootstrap.bli._thl._bcc
ClientScriptOpCode._detailcanset_grounddecor.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._thn._bcc
ClientScriptOpCode._detailcanset_spotshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tho._bcc
ClientScriptOpCode._detailcanset_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 1;
};

// 858 obf: bootstrap.bli._thp._bcc
ClientScriptOpCode._detailcanset_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (field_4590.hardShadows$1.getValue() === HardShadowsOption.OFF) {
        arg0.intStack[arg0.intStackPointer++] = 0;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 1;
    }
};

// 858 obf: bootstrap.bli._thq._bcc
ClientScriptOpCode._detailcanset_waterdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 1;
};

// 858 obf: bootstrap.bli._thr._bcc
ClientScriptOpCode._detailcanset_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 1;
};

// 858 obf: bootstrap.bli._ths._bcc
ClientScriptOpCode._detailcanset_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (var1 < AntialiasingQualityOption.LOW || var1 > AntialiasingQualityOption.ULTRA$0) {
        arg0.intStack[arg0.intStackPointer++] = 0;
    } else {
        arg0.intStack[arg0.intStackPointer++] = field_4590.antialiasing.getValue() === AntialiasingOption.OFF ? 0 : 1;
    }
};

// 858 obf: bootstrap.bli._thu._bcc
ClientScriptOpCode._detailcanset_particles.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._thv._bcc
ClientScriptOpCode._detailcanset_buildarea.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._thw._bcc
ClientScriptOpCode._detailcanset_bloom.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (!field_4590.bloom.method_308(field_4589.field_33)) {
        arg0.intStack[arg0.intStackPointer++] = 0;
    } else {
        arg0.intStack[arg0.intStackPointer++] = 1;
    }
};

// 858 obf: bootstrap.bli._thx._bcc
ClientScriptOpCode._detailcanset_groundblending.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._thz._bcc
ClientScriptOpCode._detailcanset_texturing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tib._bcc
ClientScriptOpCode._detailcanset_maxscreensize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tid._bcc
ClientScriptOpCode._detailcanset_fog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tie._bcc
ClientScriptOpCode._detailcanset_orthographic.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tig._bcc
ClientScriptOpCode._detailcanset_toolkit_default.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tih._bcc
ClientScriptOpCode._detailcanset_skydetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tij._bcc
ClientScriptOpCode._detailcanset_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 1;
};

// 858 obf: bootstrap.bli._syg._bcc
ClientScriptOpCode._getwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = LockedClientOption.method_963();
};

// 858 obf: bootstrap.bli._syh._bcc
ClientScriptOpCode._getdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = LockedClientOption.method_963();
};

// 858 obf: bootstrap.bli._taw._bcc
ClientScriptOpCode._detailget_brightness.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.brightness.getValue();
};

// 858 obf: bootstrap.bli._tay._bcc
ClientScriptOpCode._detailget_removeroofs_option.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.method_1029() == RemoveRoofsOption.field_976 ? 3 : 1;
};

// 858 obf: bootstrap.bli._taz._bcc
ClientScriptOpCode._detailget_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.groundDecor.getValue();
};

// 858 obf: bootstrap.bli._tbb._bcc
ClientScriptOpCode._detailget_idleanims_many.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 1;
};

// 858 obf: bootstrap.bli._tbd._bcc
ClientScriptOpCode._detailget_flickering_on.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.flickeringEffects.getValue();
};

// 858 obf: bootstrap.bli._tbf._bcc
ClientScriptOpCode._detailget_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tbh._bcc
ClientScriptOpCode._detailget_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.hardShadows$1.getValue();
};

// 858 obf: bootstrap.bli._tbj._bcc
ClientScriptOpCode._detailget_shadowquality.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.shadowQuality.getValue();
};

// 858 obf: bootstrap.bli._tbl._bcc
ClientScriptOpCode._detailget_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.lightDetail.getValue();
};

// 858 obf: bootstrap.bli._tbm._bcc
ClientScriptOpCode._detailget_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.waterDetail.getValue();
};

// 858 obf: bootstrap.bli._tbo._bcc
ClientScriptOpCode._detailget_fog_on.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = LockedClientOption.getFogOnValue();
};

// 858 obf: bootstrap.bli._tbq._bcc
ClientScriptOpCode._detailget_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.antialiasing.getValue();
};

// 858 obf: bootstrap.bli._tbr._bcc
ClientScriptOpCode._detailget_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.antialiasingQuality.getValue();
};

// 858 obf: bootstrap.bli._tbs._bcc
ClientScriptOpCode._detailget_stereo.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = LockedClientOption.getStereoValue();
};

// 858 obf: bootstrap.bli._tbt._bcc
ClientScriptOpCode._detailget_soundvol.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.field_1062.getValue();
};

// 858 obf: bootstrap.bli._tbv._bcc
ClientScriptOpCode._detailget_musicvol.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.field_1065.getValue();
};

// 858 obf: bootstrap.bli._tbw._bcc
ClientScriptOpCode._detailget_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.field_1063.getValue();
};

// 858 obf: bootstrap.bli._tby._bcc
ClientScriptOpCode._detailget_particles.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = LockedClientOption.getParticlesValue();
};

// 858 obf: bootstrap.bli._tbz._bcc
ClientScriptOpCode._detailget_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tca._bcc
ClientScriptOpCode._detailget_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = LockedClientOption.getBuildAreaValue();
};

// 858 obf: bootstrap.bli._tcc._bcc
ClientScriptOpCode._detailget_bloom.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.bloom.getValue();
};

// 858 obf: bootstrap.bli._tce._bcc
ClientScriptOpCode._detailget_customcursors.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.field_1061.getValue();
};

// 858 obf: bootstrap.bli._tcg._bcc
ClientScriptOpCode._detailget_idleanims.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 1;
};

// 858 obf: bootstrap.bli._tch._bcc
ClientScriptOpCode._detailget_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.groundDecor.getValue();
};

// 858 obf: bootstrap.bli._tci._bcc
ClientScriptOpCode._detailget_toolkit.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 1;
};

// 858 obf: bootstrap.bli._tck._bcc
ClientScriptOpCode._detailget_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = LockedClientOption.getDefaultToolkitValue();
};

// 858 obf: bootstrap.bli._tcm._bcc
ClientScriptOpCode._detailget_cpuusage.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = LockedClientOption.getCPUUsageValue();
};

// 858 obf: bootstrap.bli._tcn._bcc
ClientScriptOpCode._detailget_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = LockedClientOption.getTexturingValue();
};

// 858 obf: bootstrap.bli._tco._bcc
ClientScriptOpCode._detailget_performance_metric.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tcq._bcc
ClientScriptOpCode._detailget_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 1;
};

// 858 obf: bootstrap.bli._tcs._bcc
ClientScriptOpCode._detailget_speechvol.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.field_1064.getValue();
};

// 858 obf: bootstrap.bli._tct._bcc
ClientScriptOpCode._detailget_loginvol.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.field_1066.getValue();
};

// 858 obf: bootstrap.bli._tcv._bcc
ClientScriptOpCode._detailget_safemode.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = LockedClientOption.getSafeModeValue();
};

// 858 obf: bootstrap.bli._tcw._bcc
ClientScriptOpCode._detailget_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tcy._bcc
ClientScriptOpCode._detailget_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = LockedClientOption.getOrthographicValue();
};

// 858 obf: bootstrap.bli._tda._bcc
ClientScriptOpCode._detailget_canchoosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tdb._bcc
ClientScriptOpCode._detailget_chosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tdd._bcc
ClientScriptOpCode._detailget_drawdistance.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.drawDistance.getValue();
};

// 858 obf: bootstrap.bli._tdc._bcc
ClientScriptOpCode._detailget_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = LockedClientOption.getSkyDetailValue();
};

// 858 obf: bootstrap.bli._tdj._bcc
ClientScriptOpCode._detailget_diskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.field_817.getValue();
};

// 858 obf: bootstrap.bli._tdf._bcc
ClientScriptOpCode._detailget_maxdiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = DiskCacheSizeOption.maxDiskCacheSize;
};

// 858 obf: bootstrap.bli._tdg._bcc
ClientScriptOpCode._detailget_mindiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = DiskCacheSizeOption.minDiskCacheSize;
};

// 858 obf: bootstrap.bli._tdh._bcc
ClientScriptOpCode._detailget_recommendeddiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = DiskCacheSizeOption.recommendedDiskCacheSize;
};

// 858 obf: bootstrap.bli._tdk._bcc
ClientScriptOpCode._detailget_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.animDetail.getValue();
};

// 858 obf: bootstrap.bli._sya._bcc
ClientScriptOpCode._fullscreen_enter.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._rsn._bcc
ClientScriptOpCode._fullscreen_exit.execute = (arg0?: ClientScriptState): void => {};

// 858 obf: bootstrap.bli._syb._bcc
ClientScriptOpCode._fullscreen_modecount.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._syc._bcc
ClientScriptOpCode._fullscreen_getmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = 0;
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._sye._bcc
ClientScriptOpCode._fullscreen_lastmode.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tge._bcc
ClientScriptOpCode._autosetup_dosetup.execute = (arg0: ClientScriptState): void => {
    field_4590.method_1037(field_4589.field_33, field_4589.mainLogicManager.method_1433());
    arg0.intStack[arg0.intStackPointer++] = 1;
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._sbn._bcc
ClientScriptOpCode._autosetup_sethigh.execute = (arg0?: ClientScriptState): void => {
    field_4590.autoSetupHigh(field_4589.field_33, field_4589.mainLogicManager.method_1433());
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._sbp._bcc
ClientScriptOpCode._autosetup_setmedium.execute = (arg0?: ClientScriptState): void => {
    field_4590.autoSetupMedium(field_4589.field_33, field_4589.mainLogicManager.method_1433());
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._sbr._bcc
ClientScriptOpCode._autosetup_setlow.execute = (arg0?: ClientScriptState): void => {
    field_4590.autoSetupLow(field_4589.field_33, field_4589.mainLogicManager.method_1433());
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};
// 858 obf: bootstrap.bli._sbt._bcc
ClientScriptOpCode._autosetup_setmin.execute = ClientScriptOpCode._autosetup_setlow.execute;

// 858 obf: bootstrap.bli._sbv._bcc
ClientScriptOpCode._autosetup_setcustom.execute = (arg0?: ClientScriptState): void => {
    field_4590.field_1067.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), 0);
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._sbx._bcc
ClientScriptOpCode._autosetup_blackflaglast.execute = (arg0?: ClientScriptState): void => {};

// 858 obf: bootstrap.bli._tgg._bcc
ClientScriptOpCode._autosetup_getlevel.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4590.field_1067.getValue();
};

// 858 obf: bootstrap.bli._sjm._bcc
ClientScriptOpCode._profile_cpu.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._rsp._bcc
ClientScriptOpCode._setwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._rsr._bcc
ClientScriptOpCode._setdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._rth._bcc
ClientScriptOpCode._setdefaultcursors.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    field_4589.interfaceManager.method_2464(arg0.intStack[arg0.intStackPointer]);
    field_4589.interfaceManager.method_2467(arg0.intStack[arg0.intStackPointer + 1]);
};

// 858 obf: bootstrap.bli._rti._bcc
ClientScriptOpCode._sethardcodedopcursors.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    field_4589.interfaceManager.method_2462(arg0.intStack[arg0.intStackPointer]);
    field_4589.interfaceManager.method_2463(arg0.intStack[arg0.intStackPointer + 1]);
};

// 858 obf: bootstrap.bli._sac._bcc
ClientScriptOpCode._detail_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4590.animDetail.getValue();
    if (var1 !== var2) {
        field_4590.animDetail.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
        field_4590.method_1034();
        field_4589.clientWatch.setDetailsTransmitted(false);
        field_4589.mainLogicManager.method_2349();
    }
};

// 858 obf: bootstrap.bli._ryv._bcc
ClientScriptOpCode._detail_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4590.antialiasing.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
    field_4589.clientWatch.method_2584();
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._ryx._bcc
ClientScriptOpCode._detail_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4590.antialiasingQuality.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
    field_4589.clientWatch.method_2584();
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._rzj._bcc
ClientScriptOpCode._detail_bloom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    if (var1 !== 0 && !field_4590.bloom.method_308(field_4589.field_33)) {
        return;
    }
    field_4590.bloom.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._rzi._bcc
ClientScriptOpCode._detail_buildarea.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._rzs._bcc
ClientScriptOpCode._detail_cpuusage.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._ryi._bcc
ClientScriptOpCode._detail_flickering_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4590.flickeringEffects.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._ryt._bcc
ClientScriptOpCode._detail_fog_on.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._rzn._bcc
ClientScriptOpCode._detail_groundblending.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._ryg._bcc
ClientScriptOpCode._detail_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4590.grounDecor.getValue();
    if (var1 !== var2) {
        field_4590.groundDecor.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
        field_4590.method_1034();
        field_4589.clientWatch.setDetailsTransmitted(false);
        field_4589.mainLogicManager.method_2349();
    }
};

// 858 obf: bootstrap.bli._rym._bcc
ClientScriptOpCode._detail_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4590.hardShadows$1.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._ryo._bcc
ClientScriptOpCode._detail_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4590.shadowQuality.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._rzl._bcc
ClientScriptOpCode._detail_idleanims.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._ryh._bcc
ClientScriptOpCode._detail_idleanims_many.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._ryp._bcc
ClientScriptOpCode._detail_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4590.lightDetail.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._rzv._bcc
ClientScriptOpCode._detail_maxscreensize.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._rzf._bcc
ClientScriptOpCode._detail_particles.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._ryf._bcc
ClientScriptOpCode._detail_removeroofs_option.execute = (arg0: ClientScriptState): void => {
    field_4590.method_1028(
        field_4589.field_33,
        field_4589.mainLogicManager.method_1433(),
        arg0.intStack[--arg0.intStackPointer] === 3 ? RemoveRoofsOption.field_976 : RemoveRoofsOption.field_975
    );
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._sab._bcc
ClientScriptOpCode._detail_skydetail.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._saa._bcc
ClientScriptOpCode._detail_drawdistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4589.field_1434.method_2585(var1);
};

// 858 obf: bootstrap.bli._ryk._bcc
ClientScriptOpCode._detail_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._ryy._bcc
ClientScriptOpCode._detail_stereo.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._rzt._bcc
ClientScriptOpCode._detail_texturing.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._rzp._bcc
ClientScriptOpCode._detail_toolkit.execute = (arg0: ClientScriptState): void => {
    --arg0.intStackPointer;
};

// 858 obf: bootstrap.bli._ryr._bcc
ClientScriptOpCode._detail_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4590.waterDetail.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};

// 858 obf: bootstrap.bli._sae._bcc
ClientScriptOpCode._detail_diskcachesize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    field_4590.field_817.setValue(field_4589.field_33, field_4589.mainLogicManager.method_1433(), var1);
    Js5Archive.method_378(var1);
    field_4589.js5ResourceProvider.method_384();
    field_4590.method_1034();
    field_4589.clientWatch.setDetailsTransmitted(false);
};
