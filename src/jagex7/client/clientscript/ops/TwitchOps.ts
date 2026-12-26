import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 831 obf: bootstrap.xe.a
// 831 obf: bootstrap.xe
export const TwitchOps = {};

// 831 obf: bootstrap.re._tnt._bcq
ClientScriptOpCode._ttv_login.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_642 -= 2;
    const var1 = arg0.field_641[arg0.field_642];
    const var2 = arg0.field_641[arg0.field_642 + 1];
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tnv._bcq
ClientScriptOpCode._ttv_login_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tnx._bcq
ClientScriptOpCode._ttv_logout.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tnz._bcq
ClientScriptOpCode._ttv_library_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._toa._bcq
ClientScriptOpCode._ttv_library_request.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._toc._bcq
ClientScriptOpCode._ttv_stream_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._toe._bcq
ClientScriptOpCode._ttv_stream_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 4;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = arg0.field_639[arg0.field_640 + 3];
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tof._bcq
ClientScriptOpCode._ttv_stream_stop.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._toh._bcq
ClientScriptOpCode._ttv_stream_settitle.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._toj._bcq
ClientScriptOpCode._ttv_stream_getviewers.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tok._bcq
ClientScriptOpCode._ttv_stream_getquality.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tol._bcq
ClientScriptOpCode._ttv_stream_setsmoothresize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640] !== 0;
};

// 831 obf: bootstrap.re._tom._bcq
ClientScriptOpCode._ttv_chat_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._too._bcq
ClientScriptOpCode._ttv_chat_sendmessage.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tor._bcq
ClientScriptOpCode._ttv_webcam_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tot._bcq
ClientScriptOpCode._ttv_webcam_supported.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tov._bcq
ClientScriptOpCode._ttv_webcam_getdevice_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};

// 831 obf: bootstrap.re._tow._bcq
ClientScriptOpCode._ttv_webcam_getdevice_byindex.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = -1;
    arg0.field_641[arg0.field_642++] = '';
    arg0.field_641[arg0.field_642++] = '';
};

// 831 obf: bootstrap.re._tox._bcq
ClientScriptOpCode._ttv_webcam_getdevice_byuniquename.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_641[--arg0.field_642];
    arg0.field_639[arg0.field_640++] = -1;
    arg0.field_641[arg0.field_642++] = '';
    arg0.field_641[arg0.field_642++] = '';
};

// 831 obf: bootstrap.re._toz._bcq
ClientScriptOpCode._ttv_webcam_getcap_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tpb._bcq
ClientScriptOpCode._ttv_webcam_getcap_byindex.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = -1;
    arg0.field_639[arg0.field_640++] = -1;
    arg0.field_639[arg0.field_640++] = -1;
    arg0.field_639[arg0.field_640++] = -1;
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tpc._bcq
ClientScriptOpCode._ttv_webcam_getcap_byuniqueid.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = -1;
    arg0.field_639[arg0.field_640++] = -1;
    arg0.field_639[arg0.field_640++] = -1;
    arg0.field_639[arg0.field_640++] = -1;
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tpd._bcq
ClientScriptOpCode._ttv_webcam_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tpf._bcq
ClientScriptOpCode._ttv_webcam_stop.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tpg._bcq
ClientScriptOpCode._ttv_webcam_flip.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640] !== 0;
    const var2 = arg0.field_639[arg0.field_640 + 1] !== 0;
};

// 831 obf: bootstrap.re._tpi._bcq
ClientScriptOpCode._ttv_livestreams_update.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = -1;
};

// 831 obf: bootstrap.re._tpj._bcq
ClientScriptOpCode._ttv_livestreams_getstream_start.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_639[arg0.field_640++] = -1;
    arg0.field_641[arg0.field_642++] = '';
    arg0.field_641[arg0.field_642++] = '';
    arg0.field_641[arg0.field_642++] = '';
    arg0.field_641[arg0.field_642++] = '';
};

// 831 obf: bootstrap.re._tpk._bcq
ClientScriptOpCode._ttv_livestreams_getstream_next.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_639[arg0.field_640++] = -1;
    arg0.field_641[arg0.field_642++] = '';
    arg0.field_641[arg0.field_642++] = '';
    arg0.field_641[arg0.field_642++] = '';
    arg0.field_641[arg0.field_642++] = '';
};

// 831 obf: bootstrap.re._tpl._bcq
ClientScriptOpCode._ttv_setdebugoutput.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 3;
};

// 831 obf: bootstrap.re._tpm._bcq
ClientScriptOpCode._ttv_hasprerequisites.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = 0;
};
