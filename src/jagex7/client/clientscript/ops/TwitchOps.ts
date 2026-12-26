import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.bak.a
// 858 obf: bootstrap.bak
export const TwitchOps = {};

// 858 obf: bootstrap.bli._tnm._bcc
ClientScriptOpCode._ttv_login.execute = (arg0: ClientScriptState<string>): void => {
    arg0.objectStackPointer -= 2;
    const var1 = arg0.objectStack[arg0.objectStackPointer];
    const var2 = arg0.objectStack[arg0.objectStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tno._bcc
ClientScriptOpCode._ttv_login_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tnq._bcc
ClientScriptOpCode._ttv_logout.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tnr._bcc
ClientScriptOpCode._ttv_library_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tnt._bcc
ClientScriptOpCode._ttv_library_request.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tnu._bcc
ClientScriptOpCode._ttv_stream_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tnv._bcc
ClientScriptOpCode._ttv_stream_start.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 4;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = arg0.intStack[arg0.intStackPointer + 3];
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tnx._bcc
ClientScriptOpCode._ttv_stream_stop.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tnz._bcc
ClientScriptOpCode._ttv_stream_settitle.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._toa._bcc
ClientScriptOpCode._ttv_stream_getviewers.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tob._bcc
ClientScriptOpCode._ttv_stream_getquality.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tod._bcc
ClientScriptOpCode._ttv_stream_setsmoothresize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer] !== 0;
};

// 858 obf: bootstrap.bli._tof._bcc
ClientScriptOpCode._ttv_chat_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tog._bcc
ClientScriptOpCode._ttv_chat_sendmessage.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._toi._bcc
ClientScriptOpCode._ttv_webcam_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._toj._bcc
ClientScriptOpCode._ttv_webcam_supported.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tok._bcc
ClientScriptOpCode._ttv_webcam_getdevice_count.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};

// 858 obf: bootstrap.bli._tol._bcc
ClientScriptOpCode._ttv_webcam_getdevice_byindex.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = -1;
    arg0.objectStack[arg0.objectStackPointer++] = '';
    arg0.objectStack[arg0.objectStackPointer++] = '';
};

// 858 obf: bootstrap.bli._tom._bcc
ClientScriptOpCode._ttv_webcam_getdevice_byuniquename.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    arg0.intStack[arg0.intStackPointer++] = -1;
    arg0.objectStack[arg0.objectStackPointer++] = '';
    arg0.objectStack[arg0.objectStackPointer++] = '';
};

// 858 obf: bootstrap.bli._too._bcc
ClientScriptOpCode._ttv_webcam_getcap_count.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._toq._bcc
ClientScriptOpCode._ttv_webcam_getcap_byindex.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = -1;
    arg0.intStack[arg0.intStackPointer++] = -1;
    arg0.intStack[arg0.intStackPointer++] = -1;
    arg0.intStack[arg0.intStackPointer++] = -1;
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tos._bcc
ClientScriptOpCode._ttv_webcam_getcap_byuniqueid.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = -1;
    arg0.intStack[arg0.intStackPointer++] = -1;
    arg0.intStack[arg0.intStackPointer++] = -1;
    arg0.intStack[arg0.intStackPointer++] = -1;
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tou._bcc
ClientScriptOpCode._ttv_webcam_start.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tov._bcc
ClientScriptOpCode._ttv_webcam_stop.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tox._bcc
ClientScriptOpCode._ttv_webcam_flip.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer] !== 0;
    const var2 = arg0.intStack[arg0.intStackPointer + 1] !== 0;
};

// 858 obf: bootstrap.bli._toz._bcc
ClientScriptOpCode._ttv_livestreams_update.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
};

// 858 obf: bootstrap.bli._tpb._bcc
ClientScriptOpCode._ttv_livestreams_getstream_start.execute = (arg0: ClientScriptState<string>): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
    arg0.objectStack[arg0.objectStackPointer++] = '';
    arg0.objectStack[arg0.objectStackPointer++] = '';
    arg0.objectStack[arg0.objectStackPointer++] = '';
    arg0.objectStack[arg0.objectStackPointer++] = '';
};

// 858 obf: bootstrap.bli._tpd._bcc
ClientScriptOpCode._ttv_livestreams_getstream_next.execute = (arg0: ClientScriptState<string>): void => {
    arg0.intStack[arg0.intStackPointer++] = -1;
    arg0.objectStack[arg0.objectStackPointer++] = '';
    arg0.objectStack[arg0.objectStackPointer++] = '';
    arg0.objectStack[arg0.objectStackPointer++] = '';
    arg0.objectStack[arg0.objectStackPointer++] = '';
};

// 858 obf: bootstrap.bli._tpe._bcc
ClientScriptOpCode._ttv_setdebugoutput.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
};

// 858 obf: bootstrap.bli._tpf._bcc
ClientScriptOpCode._ttv_hasprerequisites.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = 0;
};
