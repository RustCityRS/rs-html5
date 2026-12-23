// 858 bootstrap.buh (module 642)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';

import { HardShadowsOption } from '../../../game/runetek5/clientoptions/options/HardShadowsOption';
import { AntialiasingOption } from '../../../game/runetek5/clientoptions/options/AntialiasingOption';
import { AntialiasingQualityOption } from '../../../game/runetek5/clientoptions/options/AntialiasingQualityOption';
import { LockedClientOption } from '../../../game/runetek5/clientoptions/options/LockedClientOption';
import { RemoveRoofsOption } from '../../../game/runetek5/clientoptions/options/RemoveRoofsOption';
import { DiskCacheSizeOption } from '../../../game/runetek5/clientoptions/options/DiskCacheSizeOption';
import { AutoSetupOption } from '../../../game/runetek5/clientoptions/options/AutoSetupOption';
import { BloomQuality } from '../../../graphics/postprocess/effects/BloomQuality';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';

ClientScriptOpCode._detail_antialiasing_default.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_toolkit_default.execute = (state) => {
    state.intStackPointer -= 2;
};
ClientScriptOpCode._detail_brightness.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    client.getOptions().brightness.setValue(client.rt7Core, client.mainLogicManager.member5985(), e);
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_loadingscreentype.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_loginvol.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    client.getOptions().loginVolume.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_customcursors.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    client.getOptions().customCursors.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_removeroofs_option_override.execute = (state) => {};
ClientScriptOpCode._detailcanmod_grounddecor.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_spotshadows.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_hardshadows.execute = (state) => {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanmod_shadowquality.execute = (state) => {
    if (client.getOptions().hardShadows.getValue() === HardShadowsOption.OFF) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = 1;
    }
};
ClientScriptOpCode._detailcanmod_waterdetail.execute = (state) => {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanmod_antialiasing.execute = (state) => {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanmod_antialiasing_quality.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().antialiasing.getValue() === AntialiasingOption.OFF ? 0 : 1;
};
ClientScriptOpCode._detailcanmod_particles.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_buildarea.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_bloom.execute = (state) => {
    if (!client.getOptions().bloom.isSupported(client.rt7Core)) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = 1;
    }
};
ClientScriptOpCode._detailcanmod_groundblending.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_texturing.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_maxscreensize.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_fog.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_orthographic.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_toolkit_default.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_skydetail.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanmod_animdetail.execute = (state) => {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanset_grounddecor.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_spotshadows.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_hardshadows.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanset_shadowquality.execute = (state) => {
    --state.intStackPointer;
    if (client.getOptions().hardShadows.getValue() === HardShadowsOption.OFF) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = 1;
    }
};
ClientScriptOpCode._detailcanset_waterdetail.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanset_antialiasing.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailcanset_antialiasing_quality.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    if (g < AntialiasingQualityOption.LOW || g > AntialiasingQualityOption.ULTRA$0) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = client.getOptions().antialiasing.getValue() === AntialiasingOption.OFF ? 0 : 1;
    }
};
ClientScriptOpCode._detailcanset_particles.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_buildarea.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_bloom.execute = (state) => {
    --state.intStackPointer;
    if (!client.getOptions().bloom.isSupported(client.rt7Core)) {
        state.intStack[state.intStackPointer++] = 0;
    } else {
        state.intStack[state.intStackPointer++] = 1;
    }
};
ClientScriptOpCode._detailcanset_groundblending.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_texturing.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_maxscreensize.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_fog.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_orthographic.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_toolkit_default.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_skydetail.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailcanset_animdetail.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._getwindowmode.execute = (state) => {
    state.intStack[state.intStackPointer++] = LockedClientOption.member3727();
};
ClientScriptOpCode._getdefaultwindowmode.execute = (state) => {
    state.intStack[state.intStackPointer++] = LockedClientOption.member3727();
};
ClientScriptOpCode._detailget_brightness.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().brightness.getValue();
};
ClientScriptOpCode._detailget_removeroofs_option.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().getRemoveRoofs() == RemoveRoofsOption.member3763 ? 3 : 1;
};
ClientScriptOpCode._detailget_grounddecor_on.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().groundDecor.getValue();
};
ClientScriptOpCode._detailget_idleanims_many.execute = (state) => {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailget_flickering_on.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().flickeringEffects.getValue();
};
ClientScriptOpCode._detailget_spotshadows_on.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailget_hardshadows.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().hardShadows.getValue();
};
ClientScriptOpCode._detailget_shadowquality.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().shadowQuality.getValue();
};
ClientScriptOpCode._detailget_lightdetail_high.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().lightDetail.getValue();
};
ClientScriptOpCode._detailget_waterdetail_high.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().waterDetail.getValue();
};
ClientScriptOpCode._detailget_fog_on.execute = (state) => {
    state.intStack[state.intStackPointer++] = LockedClientOption.getFogOnValue();
};
ClientScriptOpCode._detailget_antialiasing.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().antialiasing.getValue();
};
ClientScriptOpCode._detailget_antialiasing_quality.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().antialiasingQuality.getValue();
};
ClientScriptOpCode._detailget_stereo.execute = (state) => {
    state.intStack[state.intStackPointer++] = LockedClientOption.getStereoValue();
};
ClientScriptOpCode._detailget_soundvol.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().soundVolume.getValue();
};
ClientScriptOpCode._detailget_musicvol.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().musicVolume.getValue();
};
ClientScriptOpCode._detailget_bgsoundvol.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().backgroundSoundVolume.getValue();
};
ClientScriptOpCode._detailget_particles.execute = (state) => {
    state.intStack[state.intStackPointer++] = LockedClientOption.getParticlesValue();
};
ClientScriptOpCode._detailget_antialiasing_default.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailget_buildarea.execute = (state) => {
    state.intStack[state.intStackPointer++] = LockedClientOption.getBuildAreaValue();
};
ClientScriptOpCode._detailget_bloom.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().bloom.getValue();
};
ClientScriptOpCode._detailget_customcursors.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().customCursors.getValue();
};
ClientScriptOpCode._detailget_idleanims.execute = (state) => {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailget_groundblending.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().groundDecor.getValue();
};
ClientScriptOpCode._detailget_toolkit.execute = (state) => {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailget_toolkit_default.execute = (state) => {
    state.intStack[state.intStackPointer++] = LockedClientOption.getDefaultToolkitValue();
};
ClientScriptOpCode._detailget_cpuusage.execute = (state) => {
    state.intStack[state.intStackPointer++] = LockedClientOption.getCPUUsageValue();
};
ClientScriptOpCode._detailget_texturing.execute = (state) => {
    state.intStack[state.intStackPointer++] = LockedClientOption.getTexturingValue();
};
ClientScriptOpCode._detailget_performance_metric.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailget_maxscreensize.execute = (state) => {
    state.intStack[state.intStackPointer++] = 1;
};
ClientScriptOpCode._detailget_speechvol.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().speechVolume.getValue();
};
ClientScriptOpCode._detailget_loginvol.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().loginVolume.getValue();
};
ClientScriptOpCode._detailget_safemode.execute = (state) => {
    state.intStack[state.intStackPointer++] = LockedClientOption.getSafeModeValue();
};
ClientScriptOpCode._detailget_loadingscreentype.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailget_orthographic.execute = (state) => {
    state.intStack[state.intStackPointer++] = LockedClientOption.getOrthographicValue();
};
ClientScriptOpCode._detailget_canchoosesafemode.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailget_chosesafemode.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._detailget_drawdistance.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().drawDistance.getValue();
};
ClientScriptOpCode._detailget_skydetail.execute = (state) => {
    state.intStack[state.intStackPointer++] = LockedClientOption.getSkyDetailValue();
};
ClientScriptOpCode._detailget_diskcachesize.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().diskCacheSize.getValue();
};
ClientScriptOpCode._detailget_maxdiskcachesize.execute = (state) => {
    state.intStack[state.intStackPointer++] = DiskCacheSizeOption.maxDiskCacheSize;
};
ClientScriptOpCode._detailget_mindiskcachesize.execute = (state) => {
    state.intStack[state.intStackPointer++] = DiskCacheSizeOption.minDiskCacheSize;
};
ClientScriptOpCode._detailget_recommendeddiskcachesize.execute = (state) => {
    state.intStack[state.intStackPointer++] = DiskCacheSizeOption.recommendedDiskCacheSize;
};
ClientScriptOpCode._detailget_animdetail.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().animDetail.getValue();
};
ClientScriptOpCode._fullscreen_enter.execute = (state) => {
    state.intStackPointer -= 2;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._fullscreen_exit.execute = (state) => {};
ClientScriptOpCode._fullscreen_modecount.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._fullscreen_getmode.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = 0;
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._fullscreen_lastmode.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._autosetup_dosetup.execute = (state) => {
    client.getOptions().startAutoSetup(client.rt7Core, client.mainLogicManager.member5985());
    state.intStack[state.intStackPointer++] = 1;
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._autosetup_sethigh.execute = (state) => {
    client.getOptions().autoSetupHigh(client.rt7Core, client.mainLogicManager.member5985());
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._autosetup_setmedium.execute = (state) => {
    client.getOptions().autoSetupMedium(client.rt7Core, client.mainLogicManager.member5985());
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._autosetup_setlow.execute = (state) => {
    client.getOptions().autoSetupLow(client.rt7Core, client.mainLogicManager.member5985());
    client.clientWatch.setDetailsTransmitted(false);
};
// Low is the lowest profile implemented by the HTML5 renderer.
ClientScriptOpCode._autosetup_setmin.execute = ClientScriptOpCode._autosetup_setlow.execute;
ClientScriptOpCode._autosetup_setcustom.execute = (state) => {
    client.getOptions().autoSetup.setValue(client.rt7Core, client.mainLogicManager.member5985(), AutoSetupOption.AUTOSETUP_CUSTOM);
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._autosetup_blackflaglast.execute = (state) => {};
ClientScriptOpCode._autosetup_getlevel.execute = (state) => {
    state.intStack[state.intStackPointer++] = client.getOptions().autoSetup.getValue();
};
ClientScriptOpCode._profile_cpu.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._setwindowmode.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._setdefaultwindowmode.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._setdefaultcursors.execute = (state) => {
    state.intStackPointer -= 2;
    client.interfaceManager.member9135(state.intStack[state.intStackPointer]);
    client.interfaceManager.member9138(state.intStack[state.intStackPointer + 1]);
};
ClientScriptOpCode._sethardcodedopcursors.execute = (state) => {
    state.intStackPointer -= 2;
    client.interfaceManager.member9133(state.intStack[state.intStackPointer]);
    client.interfaceManager.member9134(state.intStack[state.intStackPointer + 1]);
};
ClientScriptOpCode._detail_animdetail.execute = (state) => {
    const h = state.intStack[--state.intStackPointer];
    const e = client.getOptions().animDetail.getValue();
    if (h !== e) {
        client.getOptions().animDetail.setValue(client.rt7Core, client.mainLogicManager.member5985(), h);
        client.getOptions().savePreferences();
        client.clientWatch.setDetailsTransmitted(false);
        client.mainLogicManager.member8962();
    }
};
ClientScriptOpCode._detail_antialiasing.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    client.getOptions().antialiasing.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    client.clientWatch.member9588();
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_antialiasing_quality.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    client.getOptions().antialiasingQuality.setValue(client.rt7Core, client.mainLogicManager.member5985(), e);
    client.clientWatch.member9588();
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_bloom.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    if (g !== BloomQuality.member2845 && !client.getOptions().bloom.isSupported(client.rt7Core)) {
        return;
    }
    client.getOptions().bloom.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_buildarea.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_cpuusage.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_flickering_on.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    client.getOptions().flickeringEffects.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_fog_on.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_groundblending.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_grounddecor_on.execute = (state) => {
    const h = state.intStack[--state.intStackPointer];
    const e = client.getOptions().groundDecor.getValue();
    if (h !== e) {
        client.getOptions().groundDecor.setValue(client.rt7Core, client.mainLogicManager.member5985(), h);
        client.getOptions().savePreferences();
        client.clientWatch.setDetailsTransmitted(false);
        client.mainLogicManager.member8962();
    }
};
ClientScriptOpCode._detail_hardshadows.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    client.getOptions().hardShadows.setValue(client.rt7Core, client.mainLogicManager.member5985(), e);
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_shadowquality.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    client.getOptions().shadowQuality.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_idleanims.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_idleanims_many.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_lightdetail_high.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    client.getOptions().lightDetail.setValue(client.rt7Core, client.mainLogicManager.member5985(), e);
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_maxscreensize.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_particles.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_removeroofs_option.execute = (state) => {
    client
        .getOptions()
        .setRemoveRoofs(
            client.rt7Core,
            client.mainLogicManager.member5985(),
            state.intStack[--state.intStackPointer] === 3 ? RemoveRoofsOption.member3763 : RemoveRoofsOption.member3765
        );
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_skydetail.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_drawdistance.execute = (state) => {
    const e = state.intStack[--state.intStackPointer];
    client.gameStateManager.member9589(e);
};
ClientScriptOpCode._detail_spotshadows_on.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_stereo.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_texturing.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_toolkit.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._detail_waterdetail_high.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    client.getOptions().waterDetail.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
ClientScriptOpCode._detail_diskcachesize.execute = (state) => {
    const g = state.intStack[--state.intStackPointer];
    client.getOptions().diskCacheSize.setValue(client.rt7Core, client.mainLogicManager.member5985(), g);
    Js5Archive.setDiskSize(g);
    client.js5ResourceProvider.refreshDiskCacheIndexes();
    client.getOptions().savePreferences();
    client.clientWatch.setDetailsTransmitted(false);
};
