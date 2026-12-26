import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 855 obf: bootstrap.brw.a
// 855 obf: bootstrap.brw
export const TwitchOps = {};

// 855 obf: bootstrap.cbk._tod._bbz
ClientScriptOpCode._ttv_login.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2761 -= 2;
    const var1 = arg0.field_2760[arg0.field_2761];
    const var2 = arg0.field_2760[arg0.field_2761 + 1];
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tof._bbz
ClientScriptOpCode._ttv_login_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tog._bbz
ClientScriptOpCode._ttv_logout.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._toi._bbz
ClientScriptOpCode._ttv_library_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._toj._bbz
ClientScriptOpCode._ttv_library_request.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tok._bbz
ClientScriptOpCode._ttv_stream_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tom._bbz
ClientScriptOpCode._ttv_stream_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 4;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = arg0.field_2758[arg0.field_2759 + 3];
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._too._bbz
ClientScriptOpCode._ttv_stream_stop.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._toq._bbz
ClientScriptOpCode._ttv_stream_settitle.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tos._bbz
ClientScriptOpCode._ttv_stream_getviewers.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tot._bbz
ClientScriptOpCode._ttv_stream_getquality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tov._bbz
ClientScriptOpCode._ttv_stream_setsmoothresize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759] !== 0;
};

// 855 obf: bootstrap.cbk._tox._bbz
ClientScriptOpCode._ttv_chat_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._toy._bbz
ClientScriptOpCode._ttv_chat_sendmessage.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._toz._bbz
ClientScriptOpCode._ttv_webcam_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tpa._bbz
ClientScriptOpCode._ttv_webcam_supported.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tpb._bbz
ClientScriptOpCode._ttv_webcam_getdevice_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};

// 855 obf: bootstrap.cbk._tpc._bbz
ClientScriptOpCode._ttv_webcam_getdevice_byindex.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = -1;
    arg0.field_2760[arg0.field_2761++] = '';
    arg0.field_2760[arg0.field_2761++] = '';
};

// 855 obf: bootstrap.cbk._tpe._bbz
ClientScriptOpCode._ttv_webcam_getdevice_byuniquename.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2760[--arg0.field_2761];
    arg0.field_2758[arg0.field_2759++] = -1;
    arg0.field_2760[arg0.field_2761++] = '';
    arg0.field_2760[arg0.field_2761++] = '';
};

// 855 obf: bootstrap.cbk._tpg._bbz
ClientScriptOpCode._ttv_webcam_getcap_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tpi._bbz
ClientScriptOpCode._ttv_webcam_getcap_byindex.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = -1;
    arg0.field_2758[arg0.field_2759++] = -1;
    arg0.field_2758[arg0.field_2759++] = -1;
    arg0.field_2758[arg0.field_2759++] = -1;
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tpj._bbz
ClientScriptOpCode._ttv_webcam_getcap_byuniqueid.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = -1;
    arg0.field_2758[arg0.field_2759++] = -1;
    arg0.field_2758[arg0.field_2759++] = -1;
    arg0.field_2758[arg0.field_2759++] = -1;
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tpl._bbz
ClientScriptOpCode._ttv_webcam_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tpn._bbz
ClientScriptOpCode._ttv_webcam_stop.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tpo._bbz
ClientScriptOpCode._ttv_webcam_flip.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759] !== 0;
    const var2 = arg0.field_2758[arg0.field_2759 + 1] !== 0;
};

// 855 obf: bootstrap.cbk._tpq._bbz
ClientScriptOpCode._ttv_livestreams_update.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
};

// 855 obf: bootstrap.cbk._tpr._bbz
ClientScriptOpCode._ttv_livestreams_getstream_start.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
    arg0.field_2760[arg0.field_2761++] = '';
    arg0.field_2760[arg0.field_2761++] = '';
    arg0.field_2760[arg0.field_2761++] = '';
    arg0.field_2760[arg0.field_2761++] = '';
};

// 855 obf: bootstrap.cbk._tpt._bbz
ClientScriptOpCode._ttv_livestreams_getstream_next.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2758[arg0.field_2759++] = -1;
    arg0.field_2760[arg0.field_2761++] = '';
    arg0.field_2760[arg0.field_2761++] = '';
    arg0.field_2760[arg0.field_2761++] = '';
    arg0.field_2760[arg0.field_2761++] = '';
};

// 855 obf: bootstrap.cbk._tpv._bbz
ClientScriptOpCode._ttv_setdebugoutput.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
};

// 855 obf: bootstrap.cbk._tpx._bbz
ClientScriptOpCode._ttv_hasprerequisites.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = 0;
};
