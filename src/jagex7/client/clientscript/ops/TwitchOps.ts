// 858 bootstrap.bak (module 650)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';

ClientScriptOpCode._ttv_login.execute = (state) => {
    state.objectStackPointer -= 2;

    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_login_getstate.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_logout.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_library_getstate.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_library_request.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_stream_getstate.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_stream_start.execute = (state) => {
    state.intStackPointer -= 4;

    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_stream_stop.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_stream_settitle.execute = (state) => {
    --state.objectStackPointer;
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_stream_getviewers.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_stream_getquality.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._ttv_stream_setsmoothresize.execute = (state) => {
    --state.intStackPointer;
};
ClientScriptOpCode._ttv_chat_getstate.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_chat_sendmessage.execute = (state) => {
    --state.objectStackPointer;
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_getstate.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_supported.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._ttv_webcam_getdevice_count.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
ClientScriptOpCode._ttv_webcam_getdevice_byindex.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = -1;
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._ttv_webcam_getdevice_byuniquename.execute = (state) => {
    --state.objectStackPointer;
    state.intStack[state.intStackPointer++] = -1;
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._ttv_webcam_getcap_count.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_getcap_byindex.execute = (state) => {
    state.intStackPointer -= 2;

    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_getcap_byuniqueid.execute = (state) => {
    state.intStackPointer -= 2;

    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_start.execute = (state) => {
    state.intStackPointer -= 2;

    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_stop.execute = (state) => {
    --state.intStackPointer;
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_webcam_flip.execute = (state) => {
    state.intStackPointer -= 2;
};
ClientScriptOpCode._ttv_livestreams_update.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
};
ClientScriptOpCode._ttv_livestreams_getstream_start.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._ttv_livestreams_getstream_next.execute = (state) => {
    state.intStack[state.intStackPointer++] = -1;
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
    state.objectStack[state.objectStackPointer++] = '';
};
ClientScriptOpCode._ttv_setdebugouput.execute = (state) => {
    state.intStackPointer -= 3;
};
ClientScriptOpCode._ttv_hasprerequisites.execute = (state) => {
    state.intStack[state.intStackPointer++] = 0;
};
