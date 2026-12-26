import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 822 obf: bootstrap.bpi.a
// 822 obf: bootstrap.bpi
export const TwitchOps = {};

// 822 obf: bootstrap.wt._tel._bcg
ClientScriptOpCode._ttv_login.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2682 -= 2;
    const var1 = arg0.field_2681[arg0.field_2682];
    const var2 = arg0.field_2681[arg0.field_2682 + 1];
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tem._bcg
ClientScriptOpCode._ttv_login_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._ten._bcg
ClientScriptOpCode._ttv_logout.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tep._bcg
ClientScriptOpCode._ttv_library_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._teq._bcg
ClientScriptOpCode._ttv_library_request.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._ter._bcg
ClientScriptOpCode._ttv_stream_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tes._bcg
ClientScriptOpCode._ttv_stream_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 4;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = arg0.field_2679[arg0.field_2680 + 3];
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tet._bcg
ClientScriptOpCode._ttv_stream_stop.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tev._bcg
ClientScriptOpCode._ttv_stream_settitle.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tew._bcg
ClientScriptOpCode._ttv_stream_getviewers.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tex._bcg
ClientScriptOpCode._ttv_stream_getquality.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._tey._bcg
ClientScriptOpCode._ttv_stream_setsmoothresize.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680] !== 0;
};

// 822 obf: bootstrap.wt._tez._bcg
ClientScriptOpCode._ttv_chat_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tfa._bcg
ClientScriptOpCode._ttv_chat_sendmessage.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tfb._bcg
ClientScriptOpCode._ttv_webcam_getstate.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tfd._bcg
ClientScriptOpCode._ttv_webcam_supported.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._tfe._bcg
ClientScriptOpCode._ttv_webcam_getdevice_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};

// 822 obf: bootstrap.wt._tfg._bcg
ClientScriptOpCode._ttv_webcam_getdevice_byindex.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = -1;
    arg0.field_2681[arg0.field_2682++] = '';
    arg0.field_2681[arg0.field_2682++] = '';
};

// 822 obf: bootstrap.wt._tfh._bcg
ClientScriptOpCode._ttv_webcam_getdevice_byuniquename.execute = (arg0: ClientScriptState<string>): void => {
    const var1 = arg0.field_2681[--arg0.field_2682];
    arg0.field_2679[arg0.field_2680++] = -1;
    arg0.field_2681[arg0.field_2682++] = '';
    arg0.field_2681[arg0.field_2682++] = '';
};

// 822 obf: bootstrap.wt._tfj._bcg
ClientScriptOpCode._ttv_webcam_getcap_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tfk._bcg
ClientScriptOpCode._ttv_webcam_getcap_byindex.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = -1;
    arg0.field_2679[arg0.field_2680++] = -1;
    arg0.field_2679[arg0.field_2680++] = -1;
    arg0.field_2679[arg0.field_2680++] = -1;
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tfl._bcg
ClientScriptOpCode._ttv_webcam_getcap_byuniqueid.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = -1;
    arg0.field_2679[arg0.field_2680++] = -1;
    arg0.field_2679[arg0.field_2680++] = -1;
    arg0.field_2679[arg0.field_2680++] = -1;
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tfm._bcg
ClientScriptOpCode._ttv_webcam_start.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tfo._bcg
ClientScriptOpCode._ttv_webcam_stop.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tfq._bcg
ClientScriptOpCode._ttv_webcam_flip.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680] !== 0;
    const var2 = arg0.field_2679[arg0.field_2680 + 1] !== 0;
};

// 822 obf: bootstrap.wt._tfr._bcg
ClientScriptOpCode._ttv_livestreams_update.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
};

// 822 obf: bootstrap.wt._tfs._bcg
ClientScriptOpCode._ttv_livestreams_getstream_start.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
    arg0.field_2681[arg0.field_2682++] = '';
    arg0.field_2681[arg0.field_2682++] = '';
    arg0.field_2681[arg0.field_2682++] = '';
    arg0.field_2681[arg0.field_2682++] = '';
};

// 822 obf: bootstrap.wt._tft._bcg
ClientScriptOpCode._ttv_livestreams_getstream_next.execute = (arg0: ClientScriptState<string>): void => {
    arg0.field_2679[arg0.field_2680++] = -1;
    arg0.field_2681[arg0.field_2682++] = '';
    arg0.field_2681[arg0.field_2682++] = '';
    arg0.field_2681[arg0.field_2682++] = '';
    arg0.field_2681[arg0.field_2682++] = '';
};

// 822 obf: bootstrap.wt._tfu._bcg
ClientScriptOpCode._ttv_setdebugoutput.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 3;
};

// 822 obf: bootstrap.wt._tfv._bcg
ClientScriptOpCode._ttv_hasprerequisites.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = 0;
};
