// 858 bootstrap.bak (module 650)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
export const TwitchOps = {};
ClientScriptOpCode._ttv_login.execute = function (state) {
    state.objectStackPointer -= 2;
    const d = state.objectStack[state.objectStackPointer];
    const b = state.objectStack[state.objectStackPointer + 1];
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_login_getstate.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_logout.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_library_getstate.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_library_request.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_stream_getstate.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_stream_start.execute = function (state) {
    state.intStackPointer -= 4;
    const b = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1];
    const e = state.intStack[state.intStackPointer + 2];
    const g = state.intStack[state.intStackPointer + 3];
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_stream_stop.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_stream_settitle.execute = function (state) {
    const c = state.objectStack[--state.objectStackPointer];
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_stream_getviewers.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_stream_getquality.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._ttv_stream_setsmoothresize.execute = function (state) {
    const c = state.intStack[--state.intStackPointer] !== 0;
};
ClientScriptOpCode._ttv_chat_getstate.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_chat_sendmessage.execute = function (state) {
    const b = state.objectStack[--state.objectStackPointer];
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_getstate.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_supported.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._ttv_webcam_getdevice_count.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._ttv_webcam_getdevice_byindex.execute = function (state) {
    const c = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = -1;
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._ttv_webcam_getdevice_byuniquename.execute = function (state) {
    const b = state.objectStack[--state.objectStackPointer];
    state.intStack[state.intStackPointer++] = -1;
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._ttv_webcam_getcap_count.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_getcap_byindex.execute = function (state) {
    state.intStackPointer -= 2;
    const b = state.intStack[state.intStackPointer];
    const c = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_getcap_byuniqueid.execute = function (state) {
    state.intStackPointer -= 2;
    const c = state.intStack[state.intStackPointer];
    const b = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_start.execute = function (state) {
    state.intStackPointer -= 2;
    const c = state.intStack[state.intStackPointer];
    const b = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_stop.execute = function (state) {
    const b = state.intStack[--state.intStackPointer];
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_flip.execute = function (state) {
    state.intStackPointer -= 2;
    const c = state.intStack[state.intStackPointer] !== 0;
    const d = state.intStack[state.intStackPointer + 1] !== 0;
};
ClientScriptOpCode._ttv_livestreams_update.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_livestreams_getstream_start.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._ttv_livestreams_getstream_next.execute = function (state) {
    state.intStack[state.intStackPointer++] = -1;
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._ttv_setdebugouput.execute = function (state) {
    state.intStackPointer -= 3;
};
ClientScriptOpCode._ttv_hasprerequisites.execute = function (state) {
    state.intStack[state.intStackPointer++] = 0;
};
