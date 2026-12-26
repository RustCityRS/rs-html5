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

// 783 obf: bootstrap.hj.b
let field_6561: {
    // 783 obf: bootstrap._cjm
    method_2116: () => {
        field_1608: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        method_1587: () => void;
        field_1627: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1622: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        field_1614: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1605: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1607: {
            method_638: (arg0: unknown) => boolean;
            getValue: () => number;
            setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
        };
        method_1582: () => unknown;
        field_1612: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1611: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1615: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1613: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1620: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1606: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1623: { getValue: () => unknown };
        field_1626: { getValue: () => unknown };
        field_1624: { getValue: () => unknown };
        field_1625: { getValue: () => unknown };
        field_1610: { getValue: () => unknown };
        field_1629: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        field_1603: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
        method_1595: (arg0: unknown, arg1: unknown) => void;
        method_1592: (arg0: unknown, arg1: unknown) => void;
        method_1593: (arg0: unknown, arg1: unknown) => void;
        method_1594: (arg0: unknown, arg1: unknown) => void;
        field_1628: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
        grounDecor: { getValue: () => unknown };
        method_1581: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
    };
    // 783 obf: bootstrap._bh
    field_159: unknown;
    // 783 obf: bootstrap._cmu
    field_1691: typeof MainLogicManager;
    // 783 obf: bootstrap._clv
    field_3073: typeof ClientWatch;
    // 783 obf: bootstrap._ckj
    field_1694: typeof InterfaceManager;
    // 783 obf: bootstrap._bwm
    field_1693: typeof GameStateManager;
    // 783 obf: bootstrap._bi
    js5ResourceProvider: { method_555: () => void };
};
// 783 obf: bootstrap.hj.a
let field_6562: {
    // 783 obf: bootstrap._dxv
    field_1608: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };

    // 783 obf: bootstrap._dzb
    method_1587: () => void;
    // 783 obf: bootstrap._dza
    field_1627: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 783 obf: bootstrap._dyr
    field_1622: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 783 obf: bootstrap._dyi
    field_1614: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 783 obf: bootstrap._dxr
    field_1605: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 783 obf: bootstrap._dxu
    field_1607: {
        method_638: (arg0: unknown) => boolean;
        getValue: () => number;
        setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
    };

    // 783 obf: bootstrap._dxi
    method_1582: () => unknown;
    // 783 obf: bootstrap._dyb
    field_1612: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 783 obf: bootstrap._dxz
    field_1611: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 783 obf: bootstrap._dyg
    field_1615: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 783 obf: bootstrap._dyd
    field_1613: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 783 obf: bootstrap._dyo
    field_1620: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 783 obf: bootstrap._dxt
    field_1606: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 783 obf: bootstrap._dyw
    field_1623: { getValue: () => unknown };
    // 783 obf: bootstrap._dyz
    field_1626: { getValue: () => unknown };
    // 783 obf: bootstrap._dyx
    field_1624: { getValue: () => unknown };
    // 783 obf: bootstrap._dyy
    field_1625: { getValue: () => unknown };
    // 783 obf: bootstrap._dxy
    field_1610: { getValue: () => unknown };
    // 783 obf: bootstrap._dyu
    field_1629: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
    // 783 obf: bootstrap._dxo
    field_1603: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };

    // 783 obf: bootstrap._dzn
    method_1595: (arg0: unknown, arg1: unknown) => void;

    // 783 obf: bootstrap._dzi
    method_1592: (arg0: unknown, arg1: unknown) => void;

    // 783 obf: bootstrap._dzk
    method_1593: (arg0: unknown, arg1: unknown) => void;

    // 783 obf: bootstrap._dzm
    method_1594: (arg0: unknown, arg1: unknown) => void;
    // 783 obf: bootstrap._dys
    field_1628: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
    // 783 obf: bootstrap.grounDecor
    grounDecor: { getValue: () => unknown };

    // 783 obf: bootstrap._dxg
    method_1581: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
};

// 783 obf: bootstrap.hj.c
// 783 obf: bootstrap.hj
export class DetailOptions {
    private constructor() {}

    // 783 obf: bootstrap.hj._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cjm
        method_2116: () => {
            field_1608: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            method_1587: () => void;
            field_1627: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1622: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            field_1614: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1605: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1607: {
                method_638: (arg0: unknown) => boolean;
                getValue: () => number;
                setValue: (arg0: unknown, arg1: unknown, arg2: number) => void;
            };
            method_1582: () => unknown;
            field_1612: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1611: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1615: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1613: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1620: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1606: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1623: { getValue: () => unknown };
            field_1626: { getValue: () => unknown };
            field_1624: { getValue: () => unknown };
            field_1625: { getValue: () => unknown };
            field_1610: { getValue: () => unknown };
            field_1629: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            field_1603: { getValue: () => number; setValue: (arg0: unknown, arg1: unknown, arg2: number) => void };
            method_1595: (arg0: unknown, arg1: unknown) => void;
            method_1592: (arg0: unknown, arg1: unknown) => void;
            method_1593: (arg0: unknown, arg1: unknown) => void;
            method_1594: (arg0: unknown, arg1: unknown) => void;
            field_1628: { setValue: (arg0: unknown, arg1: unknown, arg2: number) => void; getValue: () => number };
            grounDecor: { getValue: () => unknown };
            method_1581: (arg0: unknown, arg1: unknown, arg2: unknown) => void;
        };
        // 783 obf: bootstrap._bh
        field_159: unknown;
        // 783 obf: bootstrap._cmu
        field_1691: typeof MainLogicManager;
        // 783 obf: bootstrap._clv
        field_3073: typeof ClientWatch;
        // 783 obf: bootstrap._ckj
        field_1694: typeof InterfaceManager;
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: { method_555: () => void };
    }): void {
        field_6561 = arg0;
        field_6562 = field_6561.method_2116();
    }
}

// 783 obf: bootstrap.bfl._qyf._bbq
ClientScriptOpCode._detail_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qyp._bbq
ClientScriptOpCode._detail_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
};

// 783 obf: bootstrap.bfl._qwy._bbq
ClientScriptOpCode._detail_brightness.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6562.field_1608.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._qyx._bbq
ClientScriptOpCode._detail_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qyv._bbq
ClientScriptOpCode._detail_loginvol.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6562.field_1627.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._qyj._bbq
ClientScriptOpCode._detail_customcursors.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6562.field_1622.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._qyb._bbq
ClientScriptOpCode._detail_removeroofs_option_override.execute = (arg0?: ClientScriptState): void => {};

// 783 obf: bootstrap.bfl._see._bbq
ClientScriptOpCode._detailcanmod_grounddecor.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sef._bbq
ClientScriptOpCode._detailcanmod_spotshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._seg._bbq
ClientScriptOpCode._detailcanmod_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._sei._bbq
ClientScriptOpCode._detailcanmod_shadowquality.execute = (arg0: ClientScriptState): void => {
    if (field_6562.field_1614.getValue() === HardShadowsOption.field_663) {
        arg0.field_822[arg0.field_823++] = 0;
    } else {
        arg0.field_822[arg0.field_823++] = 1;
    }
};

// 783 obf: bootstrap.bfl._sek._bbq
ClientScriptOpCode._detailcanmod_waterdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._sel._bbq
ClientScriptOpCode._detailcanmod_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._sem._bbq
ClientScriptOpCode._detailcanmod_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1605.getValue() === AntialiasingOption.field_663 ? 0 : 1;
};

// 783 obf: bootstrap.bfl._seo._bbq
ClientScriptOpCode._detailcanmod_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._ses._bbq
ClientScriptOpCode._detailcanmod_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._seu._bbq
ClientScriptOpCode._detailcanmod_bloom.execute = (arg0: ClientScriptState): void => {
    if (!field_6562.field_1607.method_638(field_6561.field_159)) {
        arg0.field_822[arg0.field_823++] = 0;
    } else {
        arg0.field_822[arg0.field_823++] = 1;
    }
};

// 783 obf: bootstrap.bfl._sev._bbq
ClientScriptOpCode._detailcanmod_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sew._bbq
ClientScriptOpCode._detailcanmod_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sex._bbq
ClientScriptOpCode._detailcanmod_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sey._bbq
ClientScriptOpCode._detailcanmod_fog.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sfa._bbq
ClientScriptOpCode._detailcanmod_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sfc._bbq
ClientScriptOpCode._detailcanmod_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sfe._bbq
ClientScriptOpCode._detailcanmod_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sff._bbq
ClientScriptOpCode._detailcanmod_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._sfg._bbq
ClientScriptOpCode._detailcanset_grounddecor.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sfh._bbq
ClientScriptOpCode._detailcanset_spotshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sfi._bbq
ClientScriptOpCode._detailcanset_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._sfj._bbq
ClientScriptOpCode._detailcanset_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (field_6562.field_1614.getValue() === HardShadowsOption.field_663) {
        arg0.field_822[arg0.field_823++] = 0;
    } else {
        arg0.field_822[arg0.field_823++] = 1;
    }
};

// 783 obf: bootstrap.bfl._sfk._bbq
ClientScriptOpCode._detailcanset_waterdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._sfm._bbq
ClientScriptOpCode._detailcanset_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._sfo._bbq
ClientScriptOpCode._detailcanset_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (var1 < AntialiasingQualityOption.LOW || var1 > AntialiasingQualityOption.field_961) {
        arg0.field_822[arg0.field_823++] = 0;
    } else {
        arg0.field_822[arg0.field_823++] = field_6562.field_1605.getValue() === AntialiasingOption.field_663 ? 0 : 1;
    }
};

// 783 obf: bootstrap.bfl._sfq._bbq
ClientScriptOpCode._detailcanset_particles.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sfr._bbq
ClientScriptOpCode._detailcanset_buildarea.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sfs._bbq
ClientScriptOpCode._detailcanset_bloom.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (!field_6562.field_1607.method_638(field_6561.field_159)) {
        arg0.field_822[arg0.field_823++] = 0;
    } else {
        arg0.field_822[arg0.field_823++] = 1;
    }
};

// 783 obf: bootstrap.bfl._sft._bbq
ClientScriptOpCode._detailcanset_groundblending.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sfu._bbq
ClientScriptOpCode._detailcanset_texturing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sfw._bbq
ClientScriptOpCode._detailcanset_maxscreensize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sfx._bbq
ClientScriptOpCode._detailcanset_fog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sfy._bbq
ClientScriptOpCode._detailcanset_orthographic.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sga._bbq
ClientScriptOpCode._detailcanset_toolkit_default.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sgc._bbq
ClientScriptOpCode._detailcanset_skydetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sgd._bbq
ClientScriptOpCode._detailcanset_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._rwc._bbq
ClientScriptOpCode._getwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = LockedClientOption.method_1493();
};

// 783 obf: bootstrap.bfl._rwd._bbq
ClientScriptOpCode._getdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = LockedClientOption.method_1493();
};

// 783 obf: bootstrap.bfl._ryw._bbq
ClientScriptOpCode._detailget_brightness.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1608.getValue();
};

// 783 obf: bootstrap.bfl._ryx._bbq
ClientScriptOpCode.field_806.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.method_1582() === RemoveRoofsOption.field_1467 ? 1 : 0;
};

// 783 obf: bootstrap.bfl._ryz._bbq
ClientScriptOpCode._detailget_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1612.getValue();
};

// 783 obf: bootstrap.bfl._rza._bbq
ClientScriptOpCode._detailget_idleanims_many.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._rzc._bbq
ClientScriptOpCode._detailget_flickering_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1611.getValue();
};

// 783 obf: bootstrap.bfl._rze._bbq
ClientScriptOpCode._detailget_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._rzg._bbq
ClientScriptOpCode._detailget_hardshadows.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1614.getValue();
};

// 783 obf: bootstrap.bfl._rzh._bbq
ClientScriptOpCode._detailget_shadowquality.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1615.getValue();
};

// 783 obf: bootstrap.bfl._rzi._bbq
ClientScriptOpCode._detailget_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1613.getValue();
};

// 783 obf: bootstrap.bfl._rzk._bbq
ClientScriptOpCode._detailget_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1620.getValue();
};

// 783 obf: bootstrap.bfl._rzl._bbq
ClientScriptOpCode._detailget_fog_on.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = LockedClientOption.getFogOnValue();
};

// 783 obf: bootstrap.bfl._rzn._bbq
ClientScriptOpCode._detailget_antialiasing.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1605.getValue();
};

// 783 obf: bootstrap.bfl._rzp._bbq
ClientScriptOpCode._detailget_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1606.getValue();
};

// 783 obf: bootstrap.bfl._rzq._bbq
ClientScriptOpCode._detailget_stereo.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = LockedClientOption.getStereoValue();
};

// 783 obf: bootstrap.bfl._rzr._bbq
ClientScriptOpCode._detailget_soundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1623.getValue() as number;
};

// 783 obf: bootstrap.bfl._rzs._bbq
ClientScriptOpCode._detailget_musicvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1626.getValue() as number;
};

// 783 obf: bootstrap.bfl._rzt._bbq
ClientScriptOpCode._detailget_bgsoundvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1624.getValue() as number;
};

// 783 obf: bootstrap.bfl._rzu._bbq
ClientScriptOpCode._detailget_particles.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = LockedClientOption.getParticlesValue();
};

// 783 obf: bootstrap.bfl._rzw._bbq
ClientScriptOpCode._detailget_antialiasing_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._rzy._bbq
ClientScriptOpCode._detailget_buildarea.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = LockedClientOption.getBuildAreaValue();
};

// 783 obf: bootstrap.bfl._saa._bbq
ClientScriptOpCode._detailget_bloom.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1607.getValue();
};

// 783 obf: bootstrap.bfl._sac._bbq
ClientScriptOpCode._detailget_customcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1622.getValue();
};

// 783 obf: bootstrap.bfl._sad._bbq
ClientScriptOpCode._detailget_idleanims.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._saf._bbq
ClientScriptOpCode._detailget_groundblending.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1612.getValue();
};

// 783 obf: bootstrap.bfl._sag._bbq
ClientScriptOpCode._detailget_toolkit.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._sah._bbq
ClientScriptOpCode._detailget_toolkit_default.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = LockedClientOption.getDefaultToolkitValue();
};

// 783 obf: bootstrap.bfl._saj._bbq
ClientScriptOpCode._detailget_cpuusage.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = LockedClientOption.getCPUUsageValue();
};

// 783 obf: bootstrap.bfl._sak._bbq
ClientScriptOpCode._detailget_texturing.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = LockedClientOption.getTexturingValue();
};

// 783 obf: bootstrap.bfl._sal._bbq
ClientScriptOpCode._detailget_performance_metric.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sam._bbq
ClientScriptOpCode._detailget_maxscreensize.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 1;
};

// 783 obf: bootstrap.bfl._san._bbq
ClientScriptOpCode._detailget_speechvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1625.getValue() as number;
};

// 783 obf: bootstrap.bfl._sap._bbq
ClientScriptOpCode._detailget_loginvol.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1627.getValue();
};

// 783 obf: bootstrap.bfl._sar._bbq
ClientScriptOpCode._detailget_safemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = LockedClientOption.getSafeModeValue();
};

// 783 obf: bootstrap.bfl._sas._bbq
ClientScriptOpCode._detailget_loadingscreentype.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sat._bbq
ClientScriptOpCode._detailget_orthographic.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = LockedClientOption.getOrthographicValue();
};

// 783 obf: bootstrap.bfl._sav._bbq
ClientScriptOpCode._detailget_canchoosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._sax._bbq
ClientScriptOpCode._detailget_chosesafemode.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._saz._bbq
ClientScriptOpCode._detailget_drawdistance.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1610.getValue() as number;
};

// 783 obf: bootstrap.bfl._say._bbq
ClientScriptOpCode._detailget_skydetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = LockedClientOption.getSkyDetailValue();
};

// 783 obf: bootstrap.bfl._sbe._bbq
ClientScriptOpCode._detailget_diskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1629.getValue();
};

// 783 obf: bootstrap.bfl._sbb._bbq
ClientScriptOpCode._detailget_maxdiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = DiskCacheSizeOption.field_990;
};

// 783 obf: bootstrap.bfl._sbc._bbq
ClientScriptOpCode._detailget_mindiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = DiskCacheSizeOption.field_988;
};

// 783 obf: bootstrap.bfl._sbd._bbq
ClientScriptOpCode._detailget_recommendeddiskcachesize.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = DiskCacheSizeOption.field_989;
};

// 783 obf: bootstrap.bfl._sbg._bbq
ClientScriptOpCode._detailget_animdetail.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1603.getValue();
};

// 783 obf: bootstrap.bfl._rvv._bbq
ClientScriptOpCode._fullscreen_enter.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._qrt._bbq
ClientScriptOpCode._fullscreen_exit.execute = (arg0?: ClientScriptState): void => {};

// 783 obf: bootstrap.bfl._rvx._bbq
ClientScriptOpCode._fullscreen_modecount.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._rvy._bbq
ClientScriptOpCode._fullscreen_getmode.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    arg0.field_822[arg0.field_823++] = 0;
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._rwa._bbq
ClientScriptOpCode._fullscreen_lastmode.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = -1;
};

// 783 obf: bootstrap.bfl._sdu._bbq
ClientScriptOpCode._autosetup_dosetup.execute = (arg0: ClientScriptState): void => {
    field_6562.method_1595(field_6561.field_159, field_6561.field_1691.method_2665());
    arg0.field_822[arg0.field_823++] = 1;
    arg0.field_822[arg0.field_823++] = -1;
};

// 783 obf: bootstrap.bfl._ram._bbq
ClientScriptOpCode._autosetup_sethigh.execute = (arg0?: ClientScriptState): void => {
    field_6562.method_1592(field_6561.field_159, field_6561.field_1691.method_2665());
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._ran._bbq
ClientScriptOpCode._autosetup_setmedium.execute = (arg0?: ClientScriptState): void => {
    field_6562.method_1593(field_6561.field_159, field_6561.field_1691.method_2665());
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._rao._bbq
ClientScriptOpCode._autosetup_setlow.execute = (arg0?: ClientScriptState): void => {
    field_6562.method_1594(field_6561.field_159, field_6561.field_1691.method_2665());
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};
// 783 obf: bootstrap.bfl._rap._bbq
ClientScriptOpCode._autosetup_setmin.execute = ClientScriptOpCode._autosetup_setlow.execute;

// 783 obf: bootstrap.bfl._raq._bbq
ClientScriptOpCode._autosetup_setcustom.execute = (arg0?: ClientScriptState): void => {
    field_6562.field_1628.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), 0);
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._rar._bbq
ClientScriptOpCode._autosetup_blackflaglast.execute = (arg0?: ClientScriptState): void => {};

// 783 obf: bootstrap.bfl._sdw._bbq
ClientScriptOpCode._autosetup_getlevel.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = field_6562.field_1628.getValue();
};

// 783 obf: bootstrap.bfl._riq._bbq
ClientScriptOpCode._profile_cpu.execute = (arg0: ClientScriptState): void => {
    arg0.field_822[arg0.field_823++] = 0;
};

// 783 obf: bootstrap.bfl._qrv._bbq
ClientScriptOpCode._setwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qrw._bbq
ClientScriptOpCode._setdefaultwindowmode.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qso._bbq
ClientScriptOpCode._setdefaultcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    field_6561.field_1694.method_3582(arg0.field_822[arg0.field_823]);
    field_6561.field_1694.method_3585(arg0.field_822[arg0.field_823 + 1]);
};

// 783 obf: bootstrap.bfl._qsq._bbq
ClientScriptOpCode._sethardcodedopcursors.execute = (arg0: ClientScriptState): void => {
    arg0.field_823 -= 2;
    field_6561.field_1694.method_3580(arg0.field_822[arg0.field_823]);
    field_6561.field_1694.method_3581(arg0.field_822[arg0.field_823 + 1]);
};

// 783 obf: bootstrap.bfl._qzb._bbq
ClientScriptOpCode._detail_animdetail.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6562.field_1603.getValue();
    if (var1 !== var2) {
        field_6562.field_1603.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
        field_6562.method_1587();
        field_6561.field_3073.method_2664(false);
        field_6561.field_1691.method_3557();
    }
};

// 783 obf: bootstrap.bfl._qxs._bbq
ClientScriptOpCode._detail_antialiasing.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6562.field_1605.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
    field_6561.field_3073.method_2663();
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._qxu._bbq
ClientScriptOpCode._detail_antialiasing_quality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6562.field_1606.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
    field_6561.field_3073.method_2663();
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._qyi._bbq
ClientScriptOpCode._detail_bloom.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    if (var1 !== 0 && !field_6562.field_1607.method_638(field_6561.field_159)) {
        return;
    }
    field_6562.field_1607.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._qyg._bbq
ClientScriptOpCode._detail_buildarea.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qyq._bbq
ClientScriptOpCode._detail_cpuusage.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qxg._bbq
ClientScriptOpCode._detail_flickering_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6562.field_1611.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._qxq._bbq
ClientScriptOpCode._detail_fog_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qym._bbq
ClientScriptOpCode._detail_groundblending.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qxc._bbq
ClientScriptOpCode._detail_grounddecor_on.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_6562.grounDecor.getValue();
    if (var1 !== var2) {
        field_6562.field_1612.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
        field_6562.method_1587();
        field_6561.field_3073.method_2664(false);
        field_6561.field_1691.method_3557();
    }
};

// 783 obf: bootstrap.bfl._qxk._bbq
ClientScriptOpCode._detail_hardshadows.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6562.field_1614.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._qxl._bbq
ClientScriptOpCode._detail_shadowquality.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6562.field_1615.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._qyl._bbq
ClientScriptOpCode._detail_idleanims.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qxe._bbq
ClientScriptOpCode._detail_idleanims_many.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qxn._bbq
ClientScriptOpCode._detail_lightdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6562.field_1613.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._qys._bbq
ClientScriptOpCode._detail_maxscreensize.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qyd._bbq
ClientScriptOpCode._detail_particles.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qxa._bbq
ClientScriptOpCode.field_733.execute = (arg0: ClientScriptState): void => {
    field_6562.method_1581(
        field_6561.field_159,
        field_6561.field_1691.method_2665(),
        arg0.field_822[--arg0.field_823] === 1 ? RemoveRoofsOption.field_1467 : RemoveRoofsOption.field_1466
    );
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._qza._bbq
ClientScriptOpCode._detail_skydetail.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qyz._bbq
ClientScriptOpCode._detail_drawdistance.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6561.field_1693.method_2675(var1);
};

// 783 obf: bootstrap.bfl._qxi._bbq
ClientScriptOpCode._detail_spotshadows_on.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qxv._bbq
ClientScriptOpCode._detail_stereo.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qyr._bbq
ClientScriptOpCode._detail_texturing.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qyn._bbq
ClientScriptOpCode._detail_toolkit.execute = (arg0: ClientScriptState): void => {
    --arg0.field_823;
};

// 783 obf: bootstrap.bfl._qxp._bbq
ClientScriptOpCode._detail_waterdetail_high.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6562.field_1620.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};

// 783 obf: bootstrap.bfl._qzd._bbq
ClientScriptOpCode._detail_diskcachesize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_822[--arg0.field_823];
    field_6562.field_1629.setValue(field_6561.field_159, field_6561.field_1691.method_2665(), var1);
    Js5Archive.method_405(var1);
    field_6561.js5ResourceProvider.method_555();
    field_6562.method_1587();
    field_6561.field_3073.method_2664(false);
};
