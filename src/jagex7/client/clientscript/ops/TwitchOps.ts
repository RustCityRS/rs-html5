import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 854 obf: bootstrap.bxo.a
// 854 obf: bootstrap.bxo
export const TwitchOps = {};

// 854 obf: bootstrap.zv._tpa._bcb
ClientScriptOpCode._ttv_login.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2646 -= 2;
    const var1 = arg0.field_2645[arg0.field_2646];
    const var2 = arg0.field_2645[arg0.field_2646 + 1];
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tpb._bcb
ClientScriptOpCode._ttv_login_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tpd._bcb
ClientScriptOpCode._ttv_logout.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tpf._bcb
ClientScriptOpCode._ttv_library_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tph._bcb
ClientScriptOpCode._ttv_library_request.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tpi._bcb
ClientScriptOpCode._ttv_stream_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tpk._bcb
ClientScriptOpCode._ttv_stream_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 4;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = arg0.field_2643[arg0.field_2644 + 3];
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tpl._bcb
ClientScriptOpCode._ttv_stream_stop.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tpm._bcb
ClientScriptOpCode._ttv_stream_settitle.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tpn._bcb
ClientScriptOpCode._ttv_stream_getviewers.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tpo._bcb
ClientScriptOpCode._ttv_stream_getquality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tpp._bcb
ClientScriptOpCode._ttv_stream_setsmoothresize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644] !== 0;
};

// 854 obf: bootstrap.zv._tpr._bcb
ClientScriptOpCode._ttv_chat_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tps._bcb
ClientScriptOpCode._ttv_chat_sendmessage.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tpt._bcb
ClientScriptOpCode._ttv_webcam_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tpu._bcb
ClientScriptOpCode._ttv_webcam_supported.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tpw._bcb
ClientScriptOpCode._ttv_webcam_getdevice_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};

// 854 obf: bootstrap.zv._tpy._bcb
ClientScriptOpCode._ttv_webcam_getdevice_byindex.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = -1;
    arg0.field_2645[arg0.field_2646++] = '';
    arg0.field_2645[arg0.field_2646++] = '';
};

// 854 obf: bootstrap.zv._tpz._bcb
ClientScriptOpCode._ttv_webcam_getdevice_byuniquename.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2645[--arg0.field_2646];
    arg0.field_2643[arg0.field_2644++] = -1;
    arg0.field_2645[arg0.field_2646++] = '';
    arg0.field_2645[arg0.field_2646++] = '';
};

// 854 obf: bootstrap.zv._tqa._bcb
ClientScriptOpCode._ttv_webcam_getcap_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tqb._bcb
ClientScriptOpCode._ttv_webcam_getcap_byindex.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = -1;
    arg0.field_2643[arg0.field_2644++] = -1;
    arg0.field_2643[arg0.field_2644++] = -1;
    arg0.field_2643[arg0.field_2644++] = -1;
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tqc._bcb
ClientScriptOpCode._ttv_webcam_getcap_byuniqueid.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = -1;
    arg0.field_2643[arg0.field_2644++] = -1;
    arg0.field_2643[arg0.field_2644++] = -1;
    arg0.field_2643[arg0.field_2644++] = -1;
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tqd._bcb
ClientScriptOpCode._ttv_webcam_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tqf._bcb
ClientScriptOpCode._ttv_webcam_stop.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tqg._bcb
ClientScriptOpCode._ttv_webcam_flip.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644] !== 0;
    const var2 = arg0.field_2643[arg0.field_2644 + 1] !== 0;
};

// 854 obf: bootstrap.zv._tqi._bcb
ClientScriptOpCode._ttv_livestreams_update.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
};

// 854 obf: bootstrap.zv._tqk._bcb
ClientScriptOpCode._ttv_livestreams_getstream_start.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
    arg0.field_2645[arg0.field_2646++] = '';
    arg0.field_2645[arg0.field_2646++] = '';
    arg0.field_2645[arg0.field_2646++] = '';
    arg0.field_2645[arg0.field_2646++] = '';
};

// 854 obf: bootstrap.zv._tql._bcb
ClientScriptOpCode._ttv_livestreams_getstream_next.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2643[arg0.field_2644++] = -1;
    arg0.field_2645[arg0.field_2646++] = '';
    arg0.field_2645[arg0.field_2646++] = '';
    arg0.field_2645[arg0.field_2646++] = '';
    arg0.field_2645[arg0.field_2646++] = '';
};

// 854 obf: bootstrap.zv._tqm._bcb
ClientScriptOpCode._ttv_setdebugoutput.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
};

// 854 obf: bootstrap.zv._tqo._bcb
ClientScriptOpCode._ttv_hasprerequisites.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = 0;
};
