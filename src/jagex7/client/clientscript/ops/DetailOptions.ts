// 858 bootstrap.buh (module 642)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import type { ClientPreferences } from '../../../game/runetek5/clientoptions/ClientOptions';
import { HardShadowsOption } from '../../../game/runetek5/clientoptions/options/HardShadowsOption';
import { AntialiasingOption } from '../../../game/runetek5/clientoptions/options/AntialiasingOption';
import { AntialiasingQualityOption } from '../../../game/runetek5/clientoptions/options/AntialiasingQualityOption';
import { LockedClientOption } from '../../../game/runetek5/clientoptions/options/LockedClientOption';
import { RemoveRoofsOption } from '../../../game/runetek5/clientoptions/options/RemoveRoofsOption';
import { DiskCacheSizeOption } from '../../../game/runetek5/clientoptions/options/DiskCacheSizeOption';
import { AutoSetupOption } from '../../../game/runetek5/clientoptions/options/AutoSetupOption';
import { BloomQuality } from '../../../graphics/postprocess/effects/BloomQuality';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
export const DetailOptions = {} as { init: typeof d };
let client;
let b: ClientPreferences;
const d = function (e) {
    client = e;
    b = client.getOptions();
};
DetailOptions.init = d;
ClientScriptOpCode._detail_antialiasing_default.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_toolkit_default.execute = function (state) {
    state.intStackPointer -= 2;
};
ClientScriptOpCode._detail_brightness.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    b.brightness.setValue(client.rt7Core, client.mainLogicManager.member5985(), e);
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_loadingscreentype.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_loginvol.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    b.loginVolume.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_customcursors.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    b.customCursors.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_removeroofs_option_override.execute = function (state) {};
ClientScriptOpCode._detailcanmod_grounddecor.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_spotshadows.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_hardshadows.execute = function (state) {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanmod_shadowquality.execute = function (state) {
    if (b.hardShadows.getValue() === HardShadowsOption.OFF) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = 1;
    }
};
ClientScriptOpCode._detailcanmod_waterdetail.execute = function (state) {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanmod_antialiasing.execute = function (state) {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanmod_antialiasing_quality.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.antialiasing.getValue() === AntialiasingOption.OFF ? 0 : 1;
};
ClientScriptOpCode._detailcanmod_particles.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_buildarea.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_bloom.execute = function (state) {
    if (!b.bloom.isSupported(client.rt7Core)) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = 1;
    }
};
ClientScriptOpCode._detailcanmod_groundblending.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_texturing.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_maxscreensize.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_fog.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_orthographic.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_toolkit_default.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_skydetail.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_animdetail.execute = function (state) {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanset_grounddecor.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_spotshadows.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_hardshadows.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanset_shadowquality.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    if (b.hardShadows.getValue() === HardShadowsOption.OFF) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = 1;
    }
};
ClientScriptOpCode._detailcanset_waterdetail.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanset_antialiasing.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanset_antialiasing_quality.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    if (g < AntialiasingQualityOption.LOW || g > AntialiasingQualityOption.ULTRA$0) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = b.antialiasing.getValue() === AntialiasingOption.OFF ? 0 : 1;
    }
};
ClientScriptOpCode._detailcanset_particles.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_buildarea.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_bloom.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    if (!b.bloom.isSupported(client.rt7Core)) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = 1;
    }
};
ClientScriptOpCode._detailcanset_groundblending.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_texturing.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_maxscreensize.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_fog.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_orthographic.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_toolkit_default.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_skydetail.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_animdetail.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._getwindowmode.execute = function (state) {
    state.intStack[state.intStackPointer++] = LockedClientOption.member3727();
};
ClientScriptOpCode._getdefaultwindowmode.execute = function (state) {
    state.intStack[state.intStackPointer++] = LockedClientOption.member3727();
};
ClientScriptOpCode._detailget_brightness.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.brightness.getValue();
};
ClientScriptOpCode._detailget_removeroofs_option.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.getRemoveRoofs() == RemoveRoofsOption.member3763 ? 3 : 1;
};
ClientScriptOpCode._detailget_grounddecor_on.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.groundDecor.getValue();
};
ClientScriptOpCode._detailget_idleanims_many.execute = function (state) {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailget_flickering_on.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.flickeringEffects.getValue();
};
ClientScriptOpCode._detailget_spotshadows_on.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailget_hardshadows.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.hardShadows.getValue();
};
ClientScriptOpCode._detailget_shadowquality.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.shadowQuality.getValue();
};
ClientScriptOpCode._detailget_lightdetail_high.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.lightDetail.getValue();
};
ClientScriptOpCode._detailget_waterdetail_high.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.waterDetail.getValue();
};
ClientScriptOpCode._detailget_fog_on.execute = function (state) {
    state.intStack[state.intStackPointer++] = LockedClientOption.getFogOnValue();
};
ClientScriptOpCode._detailget_antialiasing.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.antialiasing.getValue();
};
ClientScriptOpCode._detailget_antialiasing_quality.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.antialiasingQuality.getValue();
};
ClientScriptOpCode._detailget_stereo.execute = function (state) {
    state.intStack[state.intStackPointer++] = LockedClientOption.getStereoValue();
};
ClientScriptOpCode._detailget_soundvol.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.soundVolume.getValue();
};
ClientScriptOpCode._detailget_musicvol.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.musicVolume.getValue();
};
ClientScriptOpCode._detailget_bgsoundvol.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.backgroundSoundVolume.getValue();
};
ClientScriptOpCode._detailget_particles.execute = function (state) {
    state.intStack[state.intStackPointer++] = LockedClientOption.getParticlesValue();
};
ClientScriptOpCode._detailget_antialiasing_default.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailget_buildarea.execute = function (state) {
    state.intStack[state.intStackPointer++] = LockedClientOption.getBuildAreaValue();
};
ClientScriptOpCode._detailget_bloom.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.bloom.getValue();
};
ClientScriptOpCode._detailget_customcursors.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.customCursors.getValue();
};
ClientScriptOpCode._detailget_idleanims.execute = function (state) {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailget_groundblending.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.groundDecor.getValue();
};
ClientScriptOpCode._detailget_toolkit.execute = function (state) {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailget_toolkit_default.execute = function (state) {
    state.intStack[state.intStackPointer++] = LockedClientOption.getDefaultToolkitValue();
};
ClientScriptOpCode._detailget_cpuusage.execute = function (state) {
    state.intStack[state.intStackPointer++] = LockedClientOption.getCPUUsageValue();
};
ClientScriptOpCode._detailget_texturing.execute = function (state) {
    state.intStack[state.intStackPointer++] = LockedClientOption.getTexturingValue();
};
ClientScriptOpCode._detailget_performance_metric.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailget_maxscreensize.execute = function (state) {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailget_speechvol.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.speechVolume.getValue();
};
ClientScriptOpCode._detailget_loginvol.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.loginVolume.getValue();
};
ClientScriptOpCode._detailget_safemode.execute = function (state) {
    state.intStack[state.intStackPointer++] = LockedClientOption.getSafeModeValue();
};
ClientScriptOpCode._detailget_loadingscreentype.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailget_orthographic.execute = function (state) {
    state.intStack[state.intStackPointer++] = LockedClientOption.getOrthographicValue();
};
ClientScriptOpCode._detailget_canchoosesafemode.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailget_chosesafemode.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailget_drawdistance.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.drawDistance.getValue();
};
ClientScriptOpCode._detailget_skydetail.execute = function (state) {
    state.intStack[state.intStackPointer++] = LockedClientOption.getSkyDetailValue();
};
ClientScriptOpCode._detailget_diskcachesize.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.diskCacheSize.getValue();
};
ClientScriptOpCode._detailget_maxdiskcachesize.execute = function (state) {
    state.intStack[state.intStackPointer++] = DiskCacheSizeOption.maxDiskCacheSize;
};
ClientScriptOpCode._detailget_mindiskcachesize.execute = function (state) {
    state.intStack[state.intStackPointer++] = DiskCacheSizeOption.minDiskCacheSize;
};
ClientScriptOpCode._detailget_recommendeddiskcachesize.execute = function (state) {
    state.intStack[state.intStackPointer++] = DiskCacheSizeOption.recommendedDiskCacheSize;
};
ClientScriptOpCode._detailget_animdetail.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.animDetail.getValue();
};
ClientScriptOpCode._fullscreen_enter.execute = function (state) {
    state.intStackPointer -= 2;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._fullscreen_exit.execute = function (state) {};
ClientScriptOpCode._fullscreen_modecount.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._fullscreen_getmode.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = 0;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._fullscreen_lastmode.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._autosetup_dosetup.execute = function (state) {
    b.startAutoSetup(client.rt7Core, client.mainLogicManager.member5985());
    state.intStack[state.intStackPointer++] = 1;
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._autosetup_sethigh.execute = function (state) {
    b.autoSetupHigh(client.rt7Core, client.mainLogicManager.member5985());
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._autosetup_setmedium.execute = function (state) {
    b.autoSetupMedium(client.rt7Core, client.mainLogicManager.member5985());
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._autosetup_setlow.execute = function (state) {
    b.autoSetupLow(client.rt7Core, client.mainLogicManager.member5985());
    client.clientWatch.setDetailsTransmitted(false);
};
// Low is the lowest profile implemented by the HTML5 renderer.
ClientScriptOpCode._autosetup_setmin.execute = ClientScriptOpCode._autosetup_setlow.execute;
ClientScriptOpCode._autosetup_setcustom.execute = function (state) {
    b.autoSetup.setValue(client.rt7Core, client.mainLogicManager.member5985(), AutoSetupOption.AUTOSETUP_CUSTOM);
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._autosetup_blackflaglast.execute = function (state) {};
ClientScriptOpCode._autosetup_getlevel.execute = function (state) {
    state.intStack[state.intStackPointer++] = b.autoSetup.getValue();
};
ClientScriptOpCode._profile_cpu.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._setwindowmode.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._setdefaultwindowmode.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._setdefaultcursors.execute = function (state) {
    state.intStackPointer -= 2;
    client.interfaceManager.member9135(state.intStack[state.intStackPointer]);
    client.interfaceManager.member9138(state.intStack[state.intStackPointer + 1]);
};
ClientScriptOpCode._sethardcodedopcursors.execute = function (state) {
    state.intStackPointer -= 2;
    client.interfaceManager.member9133(state.intStack[state.intStackPointer]);
    client.interfaceManager.member9134(state.intStack[state.intStackPointer + 1]);
};
ClientScriptOpCode._detail_animdetail.execute = function (state) {
    const h = state.intStack[--state.intStackPointer];
    const e = b.animDetail.getValue();
    if (h !== e) {
        b.animDetail.setValue(client.rt7Core, client.mainLogicManager.member5985(), h);
        b.savePreferences();
        client.clientWatch.setDetailsTransmitted(false);
        client.mainLogicManager.member8962();
    }
};
ClientScriptOpCode._detail_antialiasing.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    b.antialiasing.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    client.clientWatch.member9588();
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_antialiasing_quality.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    b.antialiasingQuality.setValue(client.rt7Core, client.mainLogicManager.member5985(), e);
    client.clientWatch.member9588();
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_bloom.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    if (g !== BloomQuality.member2845 && !b.bloom.isSupported(client.rt7Core)) {
        return;
    }
    b.bloom.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_buildarea.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_cpuusage.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_flickering_on.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    b.flickeringEffects.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_fog_on.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_groundblending.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_grounddecor_on.execute = function (state) {
    const h = state.intStack[--state.intStackPointer];
    const e = b.groundDecor.getValue();
    if (h !== e) {
        b.groundDecor.setValue(client.rt7Core, client.mainLogicManager.member5985(), h);
        b.savePreferences();
        client.clientWatch.setDetailsTransmitted(false);
        client.mainLogicManager.member8962();
    }
};
ClientScriptOpCode._detail_hardshadows.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    b.hardShadows.setValue(client.rt7Core, client.mainLogicManager.member5985(), e);
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_shadowquality.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    b.shadowQuality.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_idleanims.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_idleanims_many.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_lightdetail_high.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    b.lightDetail.setValue(client.rt7Core, client.mainLogicManager.member5985(), e);
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_maxscreensize.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_particles.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_removeroofs_option.execute = function (state) {
    b.setRemoveRoofs(
        client.rt7Core,
        client.mainLogicManager.member5985(),
        state.intStack[--state.intStackPointer] === 3 ? RemoveRoofsOption.member3763 : RemoveRoofsOption.member3765
    );
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_skydetail.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_drawdistance.execute = function (state) {
    const e = state.intStack[--state.intStackPointer];
    client.gameStateManager.member9589(e);
};
ClientScriptOpCode._detail_spotshadows_on.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_stereo.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_texturing.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_toolkit.execute = function (state) {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_waterdetail_high.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    b.waterDetail.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_diskcachesize.execute = function (state) {
    const g = state.intStack[--state.intStackPointer];
    b.diskCacheSize.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    Js5Archive.member774(g);
    client.js5ResourceProvider.member773();
    b.savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
