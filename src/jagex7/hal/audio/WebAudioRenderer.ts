import type { AudioBuss } from './AudioBuss';
import { AudioChannelConstants } from './AudioChannelConstants';
import { AudioDecodeRequest } from './AudioDecodeRequest';
import { AudioMixer } from './AudioMixer';
import { AudioNodeHandle } from './AudioNodeHandle';
import { AudioNodeList } from './AudioNodeList';
import { AudioNodeType } from './AudioNodeType';
import { VoiceInstance } from './VoiceInstance';
import { VoiceState } from './VoiceState';

// 789 obf: bootstrap.bwt
export interface WebAudioRenderer {
    // 789 obf: bootstrap.bwt._jqv
    method_1290: () => boolean;

    // 789 obf: bootstrap.bwt._gga
    releaseResources: () => void;

    // 789 obf: bootstrap._ehp
    closeAudio: () => void;

    // 789 obf: bootstrap.bwt._jqx
    method_1240: () =>
        | {
              // 789 obf: bootstrap._buh
              method_1086: () => void;

              // 789 obf: bootstrap._bi
              method_27: (arg0: {
                  method_1290: () => boolean;
                  releaseResources: () => void;
                  closeAudio: () => void;
                  method_1240: () => undefined;
                  method_1239: (arg0: unknown, arg1?: unknown) => undefined;
                  toRotationMat4: (arg0?: unknown) => undefined;
                  createPanner: () => undefined;
                  createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                  createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                  createGain: () => undefined;
                  method_1291: () => undefined;
                  method_1285: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: unknown,
                      arg5: number,
                      arg6: number,
                      arg7: { method_1079: () => unknown },
                      arg8: unknown,
                      arg9: unknown,
                      arg10: number
                  ) => null | undefined;
                  method_1284: (
                      arg0: {
                          // 789 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;
                      },
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: unknown,
                      arg5: number,
                      arg6: number,
                      arg7: { method_1079: () => unknown },
                      arg8: unknown,
                      arg9: {
                          // 789 obf: bootstrap._khi
                          field_1317: unknown;
                          // 789 obf: bootstrap._jrf
                          field_1320: number;
                      },
                      arg10: number,
                      arg11: unknown,
                      arg12?: unknown,
                      arg13?: unknown,
                      arg14?: unknown
                  ) => undefined;
                  method_1286: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: {
                          // 789 obf: bootstrap._fsp
                          method_1266: () => unknown;
                      },
                      arg4: unknown,
                      arg5: unknown
                  ) => undefined;
                  method_1292: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                  method_1267: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number) => undefined;
                  method_1265: (arg0?: AudioNodeList) => boolean;
                  method_1268: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1269: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1087: (arg0?: AudioBuss) => unknown[] | undefined;
                  method_1074: (arg0: { method_1072: unknown }[], arg1: number) => undefined;
                  method_1071: (arg0?: { method_1266: unknown }[], arg1?: AudioBuss) => undefined;
                  method_1073: (
                      arg0: {
                          // 789 obf: bootstrap._fsp
                          method_1266: () => unknown;
                      },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => void;
                  method_1277: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                  method_1293: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                  method_1273: (
                      arg0: { method_1131: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1274: (
                      arg0: { method_1130: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1280: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                  method_1281: (arg0?: { method_1130: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                  method_1294: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                  method_1282: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                  method_1295: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                  method_1283: (
                      arg0: { method_1130: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1272: (
                      arg0: { method_1131: (arg0: unknown) => unknown },
                      arg1: number[],
                      arg2: unknown,
                      arg3: number
                  ) => undefined;
                  method_1278: (arg0: { method_1131: (arg0: unknown) => unknown }) => number;
                  method_1296: () => undefined;
                  decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                  method_1279: (arg0: unknown) => boolean;
                  method_1297: () => number;
                  method_1070: () => number;
                  method_1287: (arg0: unknown) => unknown;
                  method_1298: (arg0: unknown[], arg1: unknown[]) => void;
                  field_1321: AudioContext | undefined;
              }) => boolean;
          }
        | undefined;

    // 789 obf: bootstrap.bwt._jqz
    method_1239: (arg0: unknown, arg1?: unknown) => unknown;

    // 789 obf: bootstrap.bwt._ehw
    toRotationMat4: (arg0?: unknown) => unknown;

    // 789 obf: bootstrap.bwt.createPanner
    createPanner: () => PannerNode | undefined;

    // 789 obf: bootstrap.bwt.createChannelSplitter
    createChannelSplitter: (arg0: number, arg1?: unknown) => ChannelSplitterNode | undefined;

    // 789 obf: bootstrap.bwt.createChannelMerger
    createChannelMerger: (arg0: number, arg1?: unknown) => ChannelMergerNode | undefined;

    // 789 obf: bootstrap.bwt.createGain
    createGain: () => unknown;

    // 789 obf: bootstrap.bwt._jrb
    method_1291: () =>
        | {
              // 789 obf: bootstrap.type
              type: string;
              // 789 obf: bootstrap.frequency
              frequency: { value: number };
          }
        | undefined;

    // 789 obf: bootstrap.bwt._jrd
    method_1285: (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: number,
        arg7: {
            // 789 obf: bootstrap._ntf
            method_1079: () => { method_1266: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => null | undefined;

    // 789 obf: bootstrap.bwt._jrh
    method_1284: (
        arg0: {
            // 789 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: number,
        arg7: {
            // 789 obf: bootstrap._ntf
            method_1079: () => { method_1266: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 789 obf: bootstrap._khi
            field_1317: unknown;
            // 789 obf: bootstrap._jrf
            field_1320: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;

    // 789 obf: bootstrap.bwt._jri
    method_1286: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._fsp
            method_1266: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 789 obf: bootstrap.bwt._jrk
    method_1292: (
        arg0: {
            // 789 obf: bootstrap._mom
            method_1130: (arg0: number) => { method_1266: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => void;

    // 789 obf: bootstrap.bwt._jrl
    method_1267: (
        arg0: {
            // 789 obf: bootstrap._mom
            method_1130: (
                arg0: number
            ) =>
                | { method_1266: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1266: () => { gain: unknown } };
        },
        arg1: number
    ) => void;

    // 789 obf: bootstrap.bwt._jrn
    method_1265: (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (
            arg0: number
        ) =>
            | { method_1266: () => { playbackState: unknown } | { PLAYING_STATE: unknown } }
            | { method_1266: () => { gain: { value: unknown } } };

        // 789 obf: bootstrap._moo
        method_1131: (arg0: number) => { method_1266: () => { gain: unknown } }[];
    }) => boolean;

    // 789 obf: bootstrap.bwt._jrp
    method_1268: (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (arg0: number) => { method_1266: () => { playbackState: unknown } | { FINISHED_STATE: unknown } };
    }) => boolean | undefined;

    // 789 obf: bootstrap.bwt._jrr
    method_1269: (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (arg0: number) => { method_1266: () => { playbackState: unknown } | { SCHEDULED_STATE: unknown } };
    }) => boolean | undefined;

    // 789 obf: bootstrap.bwt._jrt
    method_1087: (arg0?: AudioBuss) => unknown[] | undefined;

    // 789 obf: bootstrap.bwt._jrv
    method_1074: (arg0: { method_1072: () => number }[], arg1: number) => void;

    // 789 obf: bootstrap.bwt._jrx
    method_1071: (
        arg0?: { method_1266: () => unknown }[],
        arg1?: {
            // 789 obf: bootstrap._nte
            method_1078: () => { method_1266: () => unknown };
        }
    ) => undefined;

    // 789 obf: bootstrap.bwt._jry
    method_1073: (
        arg0: {
            // 789 obf: bootstrap._fsp
            method_1266: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 789 obf: bootstrap.bwt._jsa
    method_1277: (
        arg0: {
            // 789 obf: bootstrap._mom
            method_1130: (arg0: number) => {
                method_1288: () => number;
                method_1266: () => { gain: unknown };
                method_1289: (arg0: number) => void;
            };
        },
        arg1: number,
        arg2: number
    ) => void;

    // 789 obf: bootstrap.bwt._jsb
    method_1293: (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (arg0: number) => { method_1288: () => unknown };
    }) => unknown;

    // 789 obf: bootstrap.bwt._jsc
    method_1273: (
        arg0: {
            // 789 obf: bootstrap._moo
            method_1131: (arg0: number) => { method_1266: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 789 obf: bootstrap.bwt._jse
    method_1274: (
        arg0: {
            // 789 obf: bootstrap._mom
            method_1130: (arg0: number) => {
                method_1266: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 789 obf: bootstrap.bwt._jsf
    method_1280: (
        arg0: {
            // 789 obf: bootstrap._mom
            method_1130: (arg0: number) => {
                method_1288: () => unknown;
                method_1266: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1289: (arg0: unknown[]) => void;
            };
        },
        arg1: unknown[]
    ) => void;

    // 789 obf: bootstrap.bwt._jsh
    method_1281: (
        arg0?: {
            // 789 obf: bootstrap._mom
            method_1130: (arg0: number) => {
                method_1288: () => unknown;
                method_1266: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1289: (arg0: unknown[]) => void;
            };
        },
        arg1?: unknown[]
    ) => void;

    // 789 obf: bootstrap.bwt._jsj
    method_1294: (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (arg0: number) => { method_1266: () => { distanceModel: string } };
    }) => void;

    // 789 obf: bootstrap.bwt._jsk
    method_1282: (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (arg0: number) => { method_1266: () => { distanceModel: string } };
    }) => void;

    // 789 obf: bootstrap.bwt._jsl
    method_1295: (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (arg0: number) => { method_1266: () => { distanceModel: string } };
    }) => void;

    // 789 obf: bootstrap.bwt._jsm
    method_1283: (
        arg0: {
            // 789 obf: bootstrap._mom
            method_1130: (arg0: number) => {
                method_1266: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 789 obf: bootstrap.bwt._jso
    method_1272: (
        arg0: {
            // 789 obf: bootstrap._moo
            method_1131: (
                arg0: number
            ) => { method_1288: () => number; method_1266: () => { gain: unknown }; method_1289: (arg0: number) => void }[];
        },
        arg1: number[],
        arg2: unknown,
        arg3: number
    ) => void;

    // 789 obf: bootstrap.bwt._jsq
    method_1278: (arg0: {
        // 789 obf: bootstrap._moo
        method_1131: (arg0: number) => { method_1266: () => { gain: unknown } }[];
    }) => number;

    // 789 obf: bootstrap.bwt._ehm
    method_1296: () => void;

    // 789 obf: bootstrap.bwt.decodeAudioData
    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 789 obf: bootstrap.bwt._jsr
    method_1279: (arg0: unknown) => boolean;

    // 789 obf: bootstrap.bwt._jst
    method_1297: () => number;

    // 789 obf: bootstrap.bwt._jsu
    method_1070: () => number;

    // 789 obf: bootstrap.bwt._jsw
    method_1287: (arg0: unknown) => unknown;

    // 789 obf: bootstrap.bwt._ehn
    method_1298: (arg0: unknown[], arg1: unknown[]) => void;
    // 789 obf: bootstrap.bwt._jsz
    field_1321: AudioContext | undefined;
}

// 789 obf: bootstrap.bwt.a
// 789 obf: bootstrap.bwt
export const WebAudioRenderer = (arg0: {
    // 789 obf: bootstrap._ehl
    field_1319: { field_1220: number; field_1217: number[]; field_1218: number; field_1219: number[] };
}) => {
    let var1: boolean;
    let var2: AudioContext | undefined;
    let method_7653: () => number;
    let method_7656: (
        arg0: {
            // 789 obf: bootstrap._dpz
            method_1223: () => number;
        },
        arg1: {
            // 789 obf: bootstrap._dpz
            method_1223: () => number;
        }
    ) => number;

    var1 = false;
    var2 = undefined;
    const var6: {
        method_1096: () => unknown;
        method_1098: () => unknown;
        method_1099: () => (arg0: unknown) => void;
        method_1100: () => (arg0: unknown) => void;
    }[] = [];
    const active = new Map<unknown, AudioDecodeRequest>();
    const listeners = new AbortController();
    let decodeLimit = 1;
    let var7: {
        method_1086: () => void;
        method_1271: () => number;
        method_1223: () => number;
        method_1275: () => number;
        method_1225: () => void;
        method_29: () => void;
        method_1276: () => number;
        method_1224: (arg0: unknown) => void;
        method_27: (
            arg0: number,
            arg1: number,
            arg2: {
                method_1290: () => boolean;
                releaseResources: () => unknown;
                closeAudio: () => unknown;
                method_1240: () => unknown;
                method_1239: (arg0: unknown, arg1?: unknown) => unknown;
                toRotationMat4: (arg0?: unknown) => unknown;
                createPanner: () => unknown;
                createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                createGain: () => unknown;
                method_1291: () => unknown;
                method_1285: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: number,
                    arg6: number,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: number
                ) => unknown;
                method_1284: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: unknown,
                    arg4: unknown,
                    arg5: number,
                    arg6: number,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: number,
                    arg11: unknown,
                    arg12?: unknown,
                    arg13?: unknown,
                    arg14?: unknown
                ) => unknown;
                method_1286: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                method_1292: (arg0: unknown, arg1: unknown) => unknown;
                method_1267: (arg0: unknown, arg1: number) => unknown;
                method_1265: (arg0?: unknown) => boolean;
                method_1268: (arg0?: unknown) => boolean | undefined;
                method_1269: (arg0?: unknown) => boolean | undefined;
                method_1087: (arg0?: AudioBuss) => unknown;
                method_1074: (arg0: unknown, arg1: number) => unknown;
                method_1071: (arg0?: unknown, arg1?: unknown) => unknown;
                method_1073: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1277: (arg0: unknown, arg1: number, arg2: number) => unknown;
                method_1293: (arg0?: unknown) => unknown;
                method_1273: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1274: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1280: (arg0: unknown, arg1: unknown) => unknown;
                method_1281: (arg0?: unknown, arg1?: unknown) => unknown;
                method_1294: (arg0?: unknown) => unknown;
                method_1282: (arg0?: unknown) => unknown;
                method_1295: (arg0?: unknown) => unknown;
                method_1283: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1272: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                method_1278: (arg0: unknown) => number;
                method_1296: () => unknown;
                decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                method_1279: (arg0: unknown) => boolean;
                method_1297: () => number;
                method_1070: () => number;
                method_1287: (arg0: unknown) => unknown;
                method_1298: (arg0: unknown, arg1: unknown) => unknown;
                field_1321: AudioContext | undefined;
            },
            arg3: boolean
        ) => void;
    }[][];
    let var8: AudioMixer;

    const method_7622 = (): void => {
        listeners.abort();
        var1 = false;
        var6.length = 0;
        active.clear();
        if (var2 && var2.state !== 'closed') {
            void var2.close().catch(() => {});
        }
    };

    function resumeAudio(event: {
        // 789 obf: bootstrap.type
        type: unknown;
    }) {
        if (!var1 || document.hidden || var2!.state === 'closed' || var2!.state === 'running') {
            return;
        }
        const gesture = ['pointerdown', 'pointerup', 'keydown'].includes(event.type as string);
        if (!gesture && navigator.userActivation && !navigator.userActivation.hasBeenActive) {
            return;
        }
        void var2!.resume().catch(() => {});
    }

    const method_7623 = () => {
        if (!var1) {
            return undefined;
        }
        const var1_2 = var2!.createPanner();
        var1_2.panningModel = 'equalpower';
        return var1_2;
    };

    const method_7624 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelSplitter(arg0);
    };

    const method_7625 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelMerger(arg0);
    };

    const method_7626 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: unknown;
        if (var2!.createGain !== undefined) {
            var1_2 = var2!.createGain();
        } else {
            var1_2 = (var2 as AudioContext & { createGainNode: typeof AudioContext.prototype.createGain }).createGainNode();
        }
        return var1_2;
    };

    const method_7627 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 789 obf: bootstrap.type
            type: string;
            // 789 obf: bootstrap.frequency
            frequency: { value: number };
        };
        if (var2!.createBiquadFilter !== undefined) {
            var1_2 = var2!.createBiquadFilter();
            if (var1_2 !== undefined) {
                var1_2.type = 'lowpass';
                var1_2.frequency.value = 22e3;
            }
        } else {
            return undefined;
        }
        return var1_2;
    };

    const var5 = {
        // 789 obf: bootstrap.bwt._jqv
        method_1290(): boolean {
            return var1;
        },
        releaseResources: method_7622,
        closeAudio: method_7622,

        // 789 obf: bootstrap.bwt._jqx
        method_1240() {
            if (!var1) {
                return undefined;
            }
            return var8;
        },

        // 789 obf: bootstrap.bwt._jqz
        method_1239(arg0: unknown, arg1?: unknown) {
            if (!var1) {
                return undefined;
            }
            if (arg1 === undefined || arg1 === null) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var7.length; var1_2++) {
                if (var7[var1_2].length > 0) {
                    const var2 = var7[var1_2][0];
                    if (var2.method_1276() !== arg0) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1275();
                        if (var5 === VoiceState.field_1310) {
                            var4.method_1224(arg1);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },

        // 789 obf: bootstrap.bwt._ehw
        toRotationMat4(arg0?: unknown) {
            if (!var1) {
                return undefined;
            }
            if (arg0 === undefined || arg0 === null) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var7.length; var1_2++) {
                if (var7[var1_2].length > 0) {
                    const var2 = var7[var1_2][0];
                    if (var2.method_1276() !== AudioChannelConstants.field_1158) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1275();
                        if (var5 === VoiceState.field_1310) {
                            var4.method_1224(arg0);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },
        createPanner: method_7623,
        createChannelSplitter: method_7624,
        createChannelMerger: method_7625,
        createGain: method_7626,
        method_1291: method_7627
    } as WebAudioRenderer;

    const method_7628 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 789 obf: bootstrap.type
            type: string;
            // 789 obf: bootstrap.frequency
            frequency: { value: number };
        };
        if (var2!.createBiquadFilter !== undefined) {
            var1_2 = var2!.createBiquadFilter();
            if (var1_2 !== undefined) {
                var1_2.type = 'highpass';
                var1_2.frequency.value = 0;
            }
        } else {
            return undefined;
        }
        return var1_2;
    };
    var5.method_1291 = method_7627;
    const method_7629 = (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: number,
        arg7: {
            // 789 obf: bootstrap._ntf
            method_1079: () => { method_1266: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => {
        let var1_2:
            | {
                  // 789 obf: bootstrap.connect
                  connect: (
                      arg0:
                          { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } } | undefined
                  ) => void;
              }
            | undefined = undefined;

        if (!var1) {
            return;
        }
        if (var2 == null) {
            return null;
        }
        const var2_2 = method_7626();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg7.method_1079().method_1266());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7653());
        if (arg9) {
            (var1_2 as
                | {
                      // 789 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7623();
            var1_2!.connect(
                var2_2 as { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } } | undefined
            );
        }
        const var3_2 = var2.createBufferSource();
        var3_2.buffer = arg0;
        (var3_2.connect as ((arg0: AudioNode | AudioParam) => AudioNode & void) & typeof var3_2.connect)(
            (arg9 ? var1_2 : var2_2) as AudioNode | AudioParam
        );
        if (arg4) {
            var3_2.loop = true;
            var3_2.loopStart = arg5;
            var3_2.loopEnd = arg6;
        }
        var3_2.playbackRate.value = arg10;
        (var3_2 as typeof var3_2 & { bufferOffset: unknown }).bufferOffset = arg3;
        if (var3_2.start !== undefined) {
            (var3_2 as typeof var3_2 & { scheduledStart: unknown }).scheduledStart = arg1;
            (var3_2.start as ((arg0: number | undefined, arg1: typeof arg3) => void) & typeof var3_2.start)(
                arg1 as number | undefined,
                arg3
            );
        } else {
            (var3_2 as typeof var3_2 & { noteOn: (arg0: unknown) => void }).noteOn(arg1);
        }
        (var3_2 as typeof var3_2 & { field_1318: unknown }).field_1318 = arg1;
        (var3_2 as typeof var3_2 & { endTime: number }).endTime = arg2;
        if (arg2 >= 0) {
            if (var3_2.stop !== undefined) {
                var3_2.stop(arg2);
            } else {
                (var3_2 as typeof var3_2 & { noteOff: (arg0: number) => void }).noteOff(arg2);
            }
        }
        const var4: unknown[] = [];
        const var5 = new AudioNodeHandle(AudioNodeType.field_1141, var2_2);
        const var6 = new AudioNodeHandle(AudioNodeType.field_1139, var3_2);
        var5.method_1289(arg8);
        var4.push(var5);
        if (arg9) {
            const var7 = new AudioNodeHandle(AudioNodeType.field_1140, var1_2);
            var4.push(var7);
        }
        var4.push(var6);
        return new AudioNodeList(var4 as { method_1072: () => unknown }[]);
    };
    var5.method_1285 = method_7629 as (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 789 obf: bootstrap._ntf
            method_1079: () => { method_1266: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: unknown
    ) => null | undefined;
    const method_7630 = (
        arg0: {
            // 789 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: number,
        arg7: {
            // 789 obf: bootstrap._ntf
            method_1079: () => { method_1266: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 789 obf: bootstrap._khi
            field_1317: unknown;
            // 789 obf: bootstrap._jrf
            field_1320: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => {
        let var1_2:
            | {
                  // 789 obf: bootstrap.connect
                  connect: (arg0: unknown) => void;
              }
            | undefined = undefined;

        let var2_2 = undefined;

        if (!var1) {
            return;
        }
        if (var2 === undefined || arg9 === undefined) {
            return undefined;
        }
        const var3_2 = method_7626();
        const var4 = method_7627();
        if (arg11) {
            (var1_2 as
                | {
                      // 789 obf: bootstrap.connect
                      connect: (arg0: unknown) => void;
                  }
                | {
                      // 789 obf: bootstrap.type
                      type: string;
                      // 789 obf: bootstrap.frequency
                      frequency: { value: number };
                  }
                | undefined) = method_7628();
            var1_2!.connect(arg7.method_1079().method_1266());
            (
                var4 as typeof var4 & {
                    connect: (
                        arg0:
                            | {
                                  // 789 obf: bootstrap.connect
                                  connect: (arg0: unknown) => void;
                              }
                            | undefined
                    ) => void;
                }
            ).connect(var1_2);
        } else {
            (var4 as typeof var4 & { connect: (arg0: unknown) => void }).connect(arg7.method_1079().method_1266());
        }
        (
            var3_2 as {
                connect: (
                    arg0:
                        | {
                              // 789 obf: bootstrap.type
                              type: string;
                              // 789 obf: bootstrap.frequency
                              frequency: { value: number };
                          }
                        | undefined
                ) => void;
            }
        ).connect(var4);
        (var3_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7653());
        const var5 = arg9.field_1317 ? 2 : arg0.numberOfChannels;
        const var6 = 2;
        arg9.field_1320 = var6;
        const var7 = method_7624(var6);
        const var8 = method_7625(var6);
        const var9: unknown[] = [];
        let var10_2 = 0;
        for (let var11_2 = 0; var11_2 < var6; var11_2++) {
            const var12_2 = method_7626();
            (
                var7!.connect as ((arg0: AudioNode | AudioParam, arg1: number, arg2: number) => AudioNode & void) &
                    typeof ChannelSplitterNode.prototype.connect
            )(var12_2 as AudioNode | AudioParam, var10_2, 0);
            (var12_2 as { connect: (arg0: ChannelMergerNode | undefined, arg1: number, arg2: number) => void }).connect(var8, 0, var11_2);
            (var12_2 as { gain: { setValueAtTime: (arg0: number, arg1: number) => void } }).gain.setValueAtTime(0, method_7653());
            var9.push(var12_2);
            ++var10_2;
            if (var10_2 >= var5) {
                var10_2 = var5 - 1;
            }
        }
        let var13_2:
            | {
                  // 789 obf: bootstrap.connect
                  connect: (
                      arg0:
                          | {
                                connect: (
                                    arg0:
                                        | {
                                              connect: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                              gain: { setValueAtTime: unknown };
                                          }
                                        | undefined,
                                    arg1: number,
                                    arg2: number
                                ) => void;
                            }
                          | undefined
                  ) => void;
              }
            | undefined = undefined;
        if (arg9.field_1317) {
            (var13_2 as
                | {
                      // 789 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | {
                                    connect: (
                                        arg0:
                                            | {
                                                  connect: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                                  gain: { setValueAtTime: unknown };
                                              }
                                            | undefined,
                                        arg1: number,
                                        arg2: number
                                    ) => void;
                                }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7623();
            (var13_2!.connect as (arg0: typeof var7) => void)(var7);
        }
        (var8!.connect as (arg0: AudioNode | AudioParam) => AudioNode & void)(var3_2 as AudioNode | AudioParam);
        const var14_2 = var2.createBufferSource();
        (var14_2.buffer as
            | AudioBuffer
            | {
                  // 789 obf: bootstrap.numberOfChannels
                  numberOfChannels: number;
              }
            | null) = arg0;
        (
            var14_2.connect as ((
                arg0:
                    | ChannelSplitterNode
                    | {
                          // 789 obf: bootstrap.connect
                          connect: (
                              arg0:
                                  | {
                                        connect: (
                                            arg0:
                                                | {
                                                      connect: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                                      gain: { setValueAtTime: unknown };
                                                  }
                                                | undefined,
                                            arg1: number,
                                            arg2: number
                                        ) => void;
                                    }
                                  | undefined
                          ) => void;
                      }
                    | undefined
            ) => AudioNode & void) &
                typeof var14_2.connect
        )(var13_2 ?? var7);
        if (arg4) {
            var14_2.loop = true;
            var14_2.loopStart = arg5;
            var14_2.loopEnd = arg6;
        }
        var14_2.playbackRate.value = arg10;
        (var14_2 as typeof var14_2 & { bufferOffset: unknown }).bufferOffset = arg3;
        (var14_2 as typeof var14_2 & { endTime: number }).endTime = arg2;
        if (var14_2.start !== undefined) {
            (var14_2 as typeof var14_2 & { scheduledStart: unknown }).scheduledStart = arg1;
            (var14_2.start as ((arg0: number | undefined, arg1: typeof arg3) => void) & typeof var14_2.start)(
                arg1 as number | undefined,
                arg3
            );
        } else {
            (var14_2 as typeof var14_2 & { noteOn: (arg0: unknown) => void }).noteOn(arg1);
        }
        if (arg2 >= 0) {
            if (var14_2.stop !== undefined) {
                var14_2.stop(arg2);
            } else {
                (var14_2 as typeof var14_2 & { noteOff: (arg0: number) => void }).noteOff(arg2);
            }
        }
        const var15_2: unknown[] = [];
        const var16 = new AudioNodeHandle(AudioNodeType.field_1145, var4);
        if (arg11) {
            var2_2 = new AudioNodeHandle(AudioNodeType.field_1146, var1_2);
        }
        const var17 = new AudioNodeHandle(AudioNodeType.field_1141, var3_2);
        const var18 = new AudioNodeHandle(AudioNodeType.field_1139, var14_2);
        const var19 = new AudioNodeHandle(AudioNodeType.field_1147, var7);
        const var20 = new AudioNodeHandle(AudioNodeType.field_1148, var8);
        if (var13_2 !== undefined) {
            const var21 = new AudioNodeHandle(AudioNodeType.field_1140, var13_2);
            var15_2.push(var21);
        }
        for (let var22 = 0; var22 < var6; var22++) {
            const var23 = new AudioNodeHandle(AudioNodeType.field_1149, var9[var22]);
            var23.method_1289(0);
            var15_2.push(var23);
        }
        var15_2.push(var16);
        if (arg11) {
            var15_2.push(var2_2);
        }
        var17.method_1289(arg8);
        var15_2.push(var17);
        var15_2.push(var19);
        var15_2.push(var20);
        var15_2.push(var18);
        return new AudioNodeList(var15_2 as { method_1072: () => unknown }[]);
    };
    var5.method_1284 = method_7630 as (
        arg0: {
            // 789 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 789 obf: bootstrap._ntf
            method_1079: () => { method_1266: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 789 obf: bootstrap._khi
            field_1317: unknown;
            // 789 obf: bootstrap._jrf
            field_1320: number;
        },
        arg10: unknown,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;
    const method_7631 = (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._fsp
            method_1266: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => {
        let var1_2:
            | {
                  // 789 obf: bootstrap.connect
                  connect: (
                      arg0:
                          { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } } | undefined
                  ) => void;
              }
            | undefined = undefined;

        if (!var1) {
            return;
        }
        if (var2 == undefined) {
            return undefined;
        }
        const var2_2 = method_7626();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg3.method_1266());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg4, method_7653());
        if (arg5) {
            (var1_2 as
                | {
                      // 789 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7623();
            var1_2!.connect(
                var2_2 as { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } } | undefined
            );
        }
        let var3_2: ReturnType<typeof var2.createScriptProcessor>;
        if (var2.createScriptProcessor !== undefined) {
            var3_2 = (
                var2.createScriptProcessor as ((arg0: number, arg1_2: number | undefined, arg2: typeof arg1) => ScriptProcessorNode) &
                    typeof var2.createScriptProcessor
            )(16384, arg0 as number | undefined, arg1);
        } else {
            var3_2 = (
                (var2 as AudioContext & { createJavaScriptNode: typeof AudioContext.prototype.createScriptProcessor })
                    .createJavaScriptNode as (arg0: number, arg1_2: number | undefined, arg2: typeof arg1) => ScriptProcessorNode
            )(16384, arg0 as number | undefined, arg1);
        }
        var3_2.onaudioprocess = arg2 as typeof var3_2.onaudioprocess;
        (var3_2.connect as ((arg0: unknown) => AudioNode & void) & typeof var3_2.connect)(arg5 ? var1_2 : var2_2);
        const var4: unknown[] = [];
        const var5 = new AudioNodeHandle(AudioNodeType.field_1141, var2_2);
        let var6: AudioNodeHandle = new AudioNodeHandle(AudioNodeType.field_1140, var1_2);
        const var7 = new AudioNodeHandle(AudioNodeType.field_1139, var3_2);
        var4.push(var5);
        if (arg5) {
            var6 = new AudioNodeHandle(AudioNodeType.field_1140, var1_2);
            var4.push(var6);
        }
        var4.push(var7);
        return new AudioNodeList(var4 as { method_1072: () => unknown }[]);
    };
    var5.method_1286 = method_7631 as (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._fsp
            method_1266: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;
    const method_7632 = (
        arg0: {
            // 789 obf: bootstrap._mom
            method_1130: (arg0: number) => { method_1266: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1139).method_1266();
        if (var1_2 !== undefined) {
            if (var1_2.start !== undefined) {
                var1_2.start(arg1);
            } else {
                var1_2.noteOn(arg1);
            }
        }
    };
    var5.method_1292 = method_7632;
    const method_7633 = (
        arg0: {
            // 789 obf: bootstrap._mom
            method_1130: (
                arg0: number
            ) =>
                | { method_1266: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1266: () => { gain: unknown } };
        },
        arg1: number
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1139).method_1266();
        if (var1_2 !== undefined) {
            const gain = arg0.method_1130(AudioNodeType.field_1141);
            const time = method_7653();
            if (gain && arg1 <= time && (((var1_2 as typeof var1_2 & { scheduledStart: unknown }).scheduledStart ?? 0) as number) <= time) {
                rampGain(
                    (
                        gain.method_1266() as (
                            | { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown }
                            | { gain: unknown }
                        ) & {
                            gain: {
                                // 789 obf: bootstrap.value
                                value: unknown;

                                // 789 mapped synthetic member
                                cancelScheduledValues: (arg0: number) => void;

                                // 789 obf: bootstrap.setValueAtTime
                                setValueAtTime: (arg0: unknown, arg1: number) => void;

                                // 789 obf: bootstrap.linearRampToValueAtTime
                                linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                            };
                        }
                    ).gain,
                    0
                );
                arg1 = time + gainRampSeconds;
            }
            if ((var1_2 as typeof var1_2 & { stop: unknown }).stop !== undefined) {
                (var1_2 as typeof var1_2 & { stop: (arg0: number) => void }).stop(arg1);
            } else {
                (var1_2 as typeof var1_2 & { noteOff: (arg0: number) => void }).noteOff(arg1);
            }
        }
    };
    var5.method_1267 = method_7633;
    const method_7634 = (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (
            arg0: number
        ) =>
            | { method_1266: () => { playbackState: unknown } | { PLAYING_STATE: unknown } }
            | { method_1266: () => { gain: { value: unknown } } };

        // 789 obf: bootstrap._moo
        method_1131: (arg0: number) => { method_1266: () => { gain: unknown } }[];
    }): boolean => {
        if (!var1) {
            return false;
        }
        if (arg0 === undefined) {
            return false;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1139);
        if (var1_2 === undefined) {
            return false;
        }
        const var2 = arg0.method_1130(AudioNodeType.field_1141);
        const var3 = arg0.method_1131(AudioNodeType.field_1149);
        const var4 =
            (
                var1_2.method_1266() as ({ playbackState: unknown } | { PLAYING_STATE: unknown } | { gain: { value: unknown } }) & {
                    playbackState: unknown;
                }
            ).playbackState ===
            (
                var1_2.method_1266() as ({ playbackState: unknown } | { PLAYING_STATE: unknown } | { gain: { value: unknown } }) & {
                    PLAYING_STATE: unknown;
                }
            ).PLAYING_STATE;
        if (var2 === undefined && (var3 === undefined || var3.length <= 0)) {
            return var4;
        }
        let var5 = (
            var2.method_1266() as ({ playbackState: unknown } | { PLAYING_STATE: unknown } | { gain: { value: unknown } }) & {
                gain: { value: unknown };
            }
        ).gain.value;
        let var6 = false;
        for (let var7 = 0; var7 < var3.length; var7++) {
            const var8 =
                (
                    var2.method_1266() as ({ playbackState: unknown } | { PLAYING_STATE: unknown } | { gain: { value: unknown } }) & {
                        gain: { value: number };
                    }
                ).gain.value * (var3[var7].method_1266().gain as { value: number }).value;
            if (var8 > (var5 as number) || var6 === false) {
                var5 = var8;
                var6 = true;
            }
        }
        return var4 && (var5 as number) > 0.01;
    };
    var5.method_1265 = method_7634;
    const method_7635 = (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (arg0: number) => { method_1266: () => { playbackState: unknown } | { FINISHED_STATE: unknown } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1139);
        if (var1_2 === undefined) {
            return true;
        } else {
            return (
                (var1_2.method_1266() as ({ playbackState: unknown } | { FINISHED_STATE: unknown }) & { playbackState: unknown })
                    .playbackState ===
                (var1_2.method_1266() as ({ playbackState: unknown } | { FINISHED_STATE: unknown }) & { FINISHED_STATE: unknown })
                    .FINISHED_STATE
            );
        }
    };
    var5.method_1268 = method_7635;
    const method_7636 = (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (arg0: number) => { method_1266: () => { playbackState: unknown } | { SCHEDULED_STATE: unknown } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1139);
        if (var1_2 === undefined) {
            return false;
        } else {
            return (
                (var1_2.method_1266() as ({ playbackState: unknown } | { SCHEDULED_STATE: unknown }) & { playbackState: unknown })
                    .playbackState ===
                (var1_2.method_1266() as ({ playbackState: unknown } | { SCHEDULED_STATE: unknown }) & { SCHEDULED_STATE: unknown })
                    .SCHEDULED_STATE
            );
        }
    };
    var5.method_1269 = method_7636;
    const method_7637 = (arg0?: AudioBuss) => {
        if (!var1) {
            return;
        }
        if (var2 == undefined) {
            return undefined;
        }
        const var1_2: unknown[] = [];
        const var2_2 = method_7626();
        let var3:
            | {
                  // 789 obf: bootstrap._fsp
                  method_1266: () => unknown;
              }
            | undefined = undefined;
        if (arg0 !== undefined) {
            var3 = arg0.method_1078() as
                | {
                      // 789 obf: bootstrap._fsp
                      method_1266: () => unknown;
                  }
                | undefined;
        }
        (var2_2 as { connect: (arg0: unknown) => void }).connect(var3 !== undefined ? var3.method_1266() : var2.destination);
        const var4 = new AudioNodeHandle(AudioNodeType.field_1141, var2_2);
        var1_2.push(var4);
        return var1_2;
    };
    var5.method_1087 = method_7637;

    // 789 obf: bootstrap.bwt._jrv
    var5.method_1074 = (arg0: { method_1072: () => number }[], arg1: number) => {
        if (!var1) {
            return;
        }
        if (arg0 !== undefined) {
            let var1_2:
                | {
                      // 789 obf: bootstrap._fsp
                      method_1266: () => { gain: unknown };
                  }
                | undefined = undefined;
            for (let var2 = 0; var2 < arg0.length; var2++) {
                if (arg0[var2].method_1072() === AudioNodeType.field_1141) {
                    (var1_2 as
                        | {
                              // 789 obf: bootstrap._fsp
                              method_1266: () => { gain: unknown };
                          }
                        | { method_1072: () => number }
                        | undefined) = arg0[var2];
                    break;
                }
            }
            if (var1_2 !== undefined) {
                rampGain(
                    (
                        var1_2 as {
                            method_1266: () => {
                                gain: {
                                    // 789 obf: bootstrap.value
                                    value: unknown;

                                    // 789 mapped synthetic member
                                    cancelScheduledValues: (arg0: number) => void;

                                    // 789 obf: bootstrap.setValueAtTime
                                    setValueAtTime: (arg0: unknown, arg1: number) => void;

                                    // 789 obf: bootstrap.linearRampToValueAtTime
                                    linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                                };
                            };
                        }
                    ).method_1266().gain,
                    arg1
                );
            }
        }
    };

    // 789 obf: bootstrap.bwt._jrx
    Object.defineProperty(var5, 'method_1071', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0?: { method_1266: () => unknown }[],
            arg1?: {
                // 789 obf: bootstrap._nte
                method_1078: () => { method_1266: () => unknown };
            }
        ) => {
            if (!var1) {
                return;
            }
            if (arg0 !== undefined) {
                let var1_2:
                    | {
                          // 789 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined = undefined;
                var1_2 = arg0[arg0.length - 1].method_1266() as
                    | {
                          // 789 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined;
                const var2_2 = method_7627();
                (var1_2!.connect as (arg0: typeof var2_2) => void)(var2_2);
                if (arg1 !== undefined) {
                    const var3 = arg1.method_1078();
                    (var2_2 as typeof var2_2 & { connect: (arg0: unknown) => void }).connect(var3.method_1266());
                } else {
                    (var2_2 as typeof var2_2 & { connect: (arg0: AudioDestinationNode) => void }).connect(var2!.destination);
                }
                const var4 = new AudioNodeHandle(AudioNodeType.field_1145, var2_2);
                arg0.push(var4);
            }
        }
    });
    const method_7638 = (
        arg0: {
            // 789 obf: bootstrap._fsp
            method_1266: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            arg0.method_1266() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                Q: { value: unknown };
            }
        ).Q.value = arg2;
        (
            arg0.method_1266() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                frequency: { value: unknown };
            }
        ).frequency.value = arg1;
        (
            arg0.method_1266() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                gain: { value: unknown };
            }
        ).gain.value = arg3;
    };
    var5.method_1073 = method_7638;
    const method_7639 = (
        arg0: {
            // 789 obf: bootstrap._mom
            method_1130: (arg0: number) => {
                method_1288: () => number;
                method_1266: () => { gain: unknown };
                method_1289: (arg0: number) => void;
            };
        },
        arg1: number,
        arg2: number
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined || arg1 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1141);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1288();
            if (var2 !== arg1) {
                rampGain(
                    var1_2.method_1266().gain as {
                        // 789 obf: bootstrap.value
                        value: unknown;

                        // 789 mapped synthetic member
                        cancelScheduledValues: (arg0: number) => void;

                        // 789 obf: bootstrap.setValueAtTime
                        setValueAtTime: (arg0: unknown, arg1: number) => void;

                        // 789 obf: bootstrap.linearRampToValueAtTime
                        linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                    },
                    arg1,
                    arg2
                );
                var1_2.method_1289(arg1);
            }
        }
    };
    var5.method_1277 = method_7639;
    const method_7640 = (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (arg0: number) => { method_1288: () => unknown };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1141);
        if (var1_2 !== undefined) {
            return var1_2.method_1288();
        }
    };
    var5.method_1293 = method_7640;
    const method_7641 = (
        arg0: {
            // 789 obf: bootstrap._moo
            method_1131: (arg0: number) => { method_1266: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === null || arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1131(AudioNodeType.field_1145);
        if (var1_2 !== null && var1_2 != undefined) {
            for (let var2 = 0; var2 < var1_2.length; var2++) {
                (
                    var1_2[var2].method_1266() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        frequency: { value: unknown };
                    }
                ).frequency.value = arg1;
                (
                    var1_2[var2].method_1266() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & { Q: { value: unknown } }
                ).Q.value = arg2;
                (
                    var1_2[var2].method_1266() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        gain: { value: unknown };
                    }
                ).gain.value = arg3;
            }
        }
    };
    var5.method_1273 = method_7641;
    const method_7642 = (
        arg0: {
            // 789 obf: bootstrap._mom
            method_1130: (arg0: number) => {
                method_1266: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === null || arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1146);
        if (var1_2 !== null && var1_2 != undefined) {
            (
                var1_2.method_1266() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    frequency: { value: unknown };
                }
            ).frequency.value = arg1;
            (
                var1_2.method_1266() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    Q: { value: unknown };
                }
            ).Q.value = arg2;
            (
                var1_2.method_1266() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    gain: { value: unknown };
                }
            ).gain.value = arg3;
        }
    };
    var5.method_1274 = method_7642;
    const method_7643 = (
        arg0: {
            // 789 obf: bootstrap._mom
            method_1130: (arg0: number) => {
                method_1288: () => unknown;
                method_1266: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1289: (arg0: unknown[]) => void;
            };
        },
        arg1: unknown[]
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === null || arg0 === undefined || arg1 === null) {
            return;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1140);
        if (var1_2 !== null && var1_2 != undefined) {
            const var2 = var1_2.method_1288();
            if (var2 != arg1) {
                var1_2.method_1266().setPosition(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1289(arg1);
            }
        }
    };
    var5.method_1280 = method_7643;
    const method_7644 = (
        arg0?: {
            // 789 obf: bootstrap._mom
            method_1130: (arg0: number) => {
                method_1288: () => unknown;
                method_1266: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1289: (arg0: unknown[]) => void;
            };
        },
        arg1?: unknown[]
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined || arg1 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1140);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1288();
            if (var2 !== arg1) {
                var1_2.method_1266().setVelocity?.(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1289(arg1);
            }
        }
    };
    var5.method_1281 = method_7644;
    const method_7645 = (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (arg0: number) => { method_1266: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1140);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1266().distanceModel = 'exponential';
        }
    };
    var5.method_1294 = method_7645;
    const method_7646 = (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (arg0: number) => { method_1266: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1140);
        if (var1_2 !== null && var1_2 !== undefined) {
            var1_2.method_1266().distanceModel = 'linear';
        }
    };
    var5.method_1282 = method_7646;
    const method_7647 = (arg0?: {
        // 789 obf: bootstrap._mom
        method_1130: (arg0: number) => { method_1266: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1140);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1266().distanceModel = 'inverse';
        }
    };
    var5.method_1295 = method_7647;
    const method_7648 = (
        arg0: {
            // 789 obf: bootstrap._mom
            method_1130: (arg0: number) => {
                method_1266: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1130(AudioNodeType.field_1140);
        if (var1_2 !== undefined) {
            (
                var1_2.method_1266() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    refDistance: {} | null;
                }
            ).refDistance = arg1;
            (
                var1_2.method_1266() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    maxDistance: {} | null;
                }
            ).maxDistance = arg2;
            (
                var1_2.method_1266() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    rolloffFactor: unknown;
                }
            ).rolloffFactor = arg3;
        }
    };
    var5.method_1283 = method_7648;

    // 789 obf: bootstrap.bwt._jso
    var5.method_1272 = (
        arg0: {
            // 789 obf: bootstrap._moo
            method_1131: (
                arg0: number
            ) => { method_1288: () => number; method_1266: () => { gain: unknown }; method_1289: (arg0: number) => void }[];
        },
        arg1: number[],
        arg2: unknown,
        arg3: number
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined || arg1 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1131(AudioNodeType.field_1149);
        if (var1_2.length > 0) {
            for (let var2 = 0; var2 < arg1.length; var2++) {
                const var3 = var1_2[var2].method_1288();
                if (var3 !== arg1[var2]) {
                    rampGain(
                        var1_2[var2].method_1266().gain as {
                            // 789 obf: bootstrap.value
                            value: unknown;

                            // 789 mapped synthetic member
                            cancelScheduledValues: (arg0: number) => void;

                            // 789 obf: bootstrap.setValueAtTime
                            setValueAtTime: (arg0: unknown, arg1: number) => void;

                            // 789 obf: bootstrap.linearRampToValueAtTime
                            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                        },
                        arg1[var2],
                        arg3
                    );
                    var1_2[var2].method_1289(arg1[var2]);
                }
            }
        }
    };

    // 789 obf: bootstrap.bwt._jsq
    var5.method_1278 = (arg0: {
        // 789 obf: bootstrap._moo
        method_1131: (arg0: number) => { method_1266: () => { gain: unknown } }[];
    }): number => {
        const var1 = arg0.method_1131(AudioNodeType.field_1141);
        const var2 = arg0.method_1131(AudioNodeType.field_1149);
        let var3 = 1;
        if (var1 !== undefined) {
            for (let var4 = 0; var4 < var1.length; var4++) {
                var3 *= (var1[var4].method_1266().gain as { value: number }).value;
            }
        }
        if (var2 !== undefined) {
            let var5 = 0;
            for (let var6 = 0; var6 < var2.length; var6++) {
                var5 += (var2[var6].method_1266().gain as { value: number }).value;
            }
            var5 /= var2.length;
            var3 *= var5;
        }
        return var3;
    };
    const method_7649 = () => {
        let var1_2: number;

        if (!var1) {
            return;
        }
        if (var8 != undefined) {
            var8.method_1086();
        }
        for (let var2_2 = 0; var2_2 < var7.length; var2_2++) {
            if (var7[var2_2].length > 0) {
                let var3: boolean | number = false;
                for (var1_2 = 0; var1_2 < var7[var2_2].length; var1_2++) {
                    var7[var2_2][var1_2].method_1086();
                    var3 = +var3 | +var7[var2_2][var1_2].method_1271();
                }
                if (var3) {
                    var7[var2_2].sort(method_7656);
                }
                const var4_2 = 3;
                let var5 = false;
                var1_2 = var7[var2_2].length - 1;
                while (var5 == false) {
                    const var6_2 = var7[var2_2][var1_2].method_1223();
                    const var7_2 = var7[var2_2][var1_2].method_1275();
                    if (var6_2 < 0) {
                        if (var7_2 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1225();
                            var7[var2_2][var1_2].method_29();
                        }
                    } else {
                        var5 = true;
                    }
                    --var1_2;
                    if (var1_2 < 0) {
                        var5 = true;
                    }
                }
                if (var1_2 >= var7[var2_2].length - var4_2) {
                    while (var1_2 >= var7[var2_2].length - var4_2) {
                        const var8_2 = var7[var2_2][var1_2].method_1223();
                        const var9 = var7[var2_2][var1_2].method_1275();
                        if (var9 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1225();
                            var7[var2_2][var1_2].method_29();
                        }
                        var1_2--;
                    }
                }
            }
        }
        for (let index = 0; index < var6.length && active.size < decodeLimit; index++) {
            const request = var6[index];
            const voice = request.method_1096();
            if (active.has(voice)) {
                continue;
            }
            var6.splice(index--, 1);
            (active.set as ((arg0: typeof voice, arg1: typeof request) => ReturnType<typeof active.set>) & typeof active.set)(
                voice,
                request
            );
            void var2!
                .decodeAudioData(request.method_1098() as ArrayBuffer)
                .then(
                    (buffer: unknown) => {
                        if (var1) {
                            request.method_1099()(buffer);
                        }
                    },
                    (error: unknown) => {
                        if (var1) {
                            request.method_1100()?.(error);
                        }
                    }
                )
                .finally(() => active.delete(voice));
        }
    };
    var5.method_1296 = method_7649;
    const method_7650 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        const var1 = new AudioDecodeRequest();
        var1.method_27(arg0, arg1, arg2, arg3, arg4);
        (var6.push as ((arg0: typeof var1) => number) & typeof var6.push)(var1);
    };
    var5.decodeAudioData = method_7650;
    const method_7651 = (arg0: unknown): boolean => {
        for (let index = var6.length - 1; index >= 0; index--) {
            if (var6[index].method_1096() === arg0) {
                var6.splice(index, 1);
            }
        }
        return !active.has(arg0);
    };
    var5.method_1279 = method_7651;
    const method_7652 = (): number => {
        return active.size;
    };
    var5.method_1297 = method_7652;
    const gainRampSeconds = 0.005;
    function rampGain(
        gain: {
            // 789 obf: bootstrap.value
            value: unknown;

            // 789 mapped synthetic member
            cancelScheduledValues: (arg0: number) => void;

            // 789 obf: bootstrap.setValueAtTime
            setValueAtTime: (arg0: unknown, arg1: number) => void;

            // 789 obf: bootstrap.linearRampToValueAtTime
            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
        },
        target: number,
        seconds = gainRampSeconds
    ): void {
        const time = method_7653();
        const current = gain.value;
        gain.cancelScheduledValues(time);
        gain.setValueAtTime(current, time);
        gain.linearRampToValueAtTime(target, time + Math.max(gainRampSeconds, seconds));
    }

    method_7653 = (): number => var2!.currentTime;
    var5.method_1070 = method_7653;
    const method_7654 = (arg0: unknown) => active.get(arg0)?.method_1097();
    var5.method_1287 = method_7654;
    const method_7655 = (arg0: unknown[], arg1: unknown[]): void => {
        (var2!.listener.setPosition as (arg0: number, arg1: unknown, arg2: unknown) => void)(arg0[0] as number, arg0[1], arg0[2]);
        (var2!.listener.setOrientation as (arg0: number, arg1: unknown, arg2: unknown, arg3: number, arg4: number, arg5: number) => void)(
            arg1[0] as number,
            arg1[1],
            arg1[2],
            0,
            -1,
            0
        );
    };
    var5.method_1298 = method_7655;
    method_7656 = (arg0, arg1): number => {
        const var1 = arg0.method_1223();
        const var2 = arg1.method_1223();
        return var2 - var1;
    };

    const method_7657 = (arg0: {
        // 789 obf: bootstrap._ipd
        field_1220: number;
        // 789 obf: bootstrap._ipa
        field_1217: number[];
        // 789 obf: bootstrap._ipb
        field_1218: number;
        // 789 obf: bootstrap._ipc
        field_1219: number[];
    }) => {
        if (var1 === true) {
            return;
        }
        var8 = new AudioMixer();
        if (var8.method_27(var5) === false) {
            return;
        }
        const Context =
            window.AudioContext ?? (window as typeof window & { webkitAudioContext: typeof AudioContext | undefined }).webkitAudioContext;
        if (!Context) {
            return;
        }
        try {
            var2 = new Context({ sampleRate: 44100, latencyHint: 'playback' });
        } catch {
            try {
                var2 = new Context();
            } catch {
                return;
            }
        }
        decodeLimit = Math.max(1, arg0.field_1220 || 1);
        const options = { capture: true, signal: listeners.signal };
        for (const event of ['pointerdown', 'pointerup', 'keydown', 'pageshow', 'focus']) {
            window.addEventListener(event, resumeAudio, options);
        }
        document.addEventListener('visibilitychange', resumeAudio, options);
        var5.field_1321 = var2;
        const var1_2 = arg0.field_1217[AudioChannelConstants.field_1154];
        const var2_2 = arg0.field_1217[AudioChannelConstants.field_1155];
        const var3 = arg0.field_1217[AudioChannelConstants.field_1156];
        const var4 = AudioChannelConstants.field_1157 + arg0.field_1218;
        var7 = new Array<
            {
                method_1086: () => void;
                method_1271: () => number;
                method_1223: () => number;
                method_1275: () => number;
                method_1225: () => void;
                method_29: () => void;
                method_1276: () => number;
                method_1224: (arg0: unknown) => void;
                method_27: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1290: () => boolean;
                        releaseResources: () => unknown;
                        closeAudio: () => unknown;
                        method_1240: () => unknown;
                        method_1239: (arg0: unknown, arg1?: unknown) => unknown;
                        toRotationMat4: (arg0?: unknown) => unknown;
                        createPanner: () => unknown;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                        createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                        createGain: () => unknown;
                        method_1291: () => unknown;
                        method_1285: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: number,
                            arg7: unknown,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: number
                        ) => unknown;
                        method_1284: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: number,
                            arg7: unknown,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: number,
                            arg11: unknown,
                            arg12?: unknown,
                            arg13?: unknown,
                            arg14?: unknown
                        ) => unknown;
                        method_1286: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                        method_1292: (arg0: unknown, arg1: unknown) => unknown;
                        method_1267: (arg0: unknown, arg1: number) => unknown;
                        method_1265: (arg0?: unknown) => boolean;
                        method_1268: (arg0?: unknown) => boolean | undefined;
                        method_1269: (arg0?: unknown) => boolean | undefined;
                        method_1087: (arg0?: AudioBuss) => unknown;
                        method_1074: (arg0: unknown, arg1: number) => unknown;
                        method_1071: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_1073: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1277: (arg0: unknown, arg1: number, arg2: number) => unknown;
                        method_1293: (arg0?: unknown) => unknown;
                        method_1273: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1274: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1280: (arg0: unknown, arg1: unknown) => unknown;
                        method_1281: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_1294: (arg0?: unknown) => unknown;
                        method_1282: (arg0?: unknown) => unknown;
                        method_1295: (arg0?: unknown) => unknown;
                        method_1283: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1272: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                        method_1278: (arg0: unknown) => number;
                        method_1296: () => unknown;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1279: (arg0: unknown) => boolean;
                        method_1297: () => number;
                        method_1070: () => number;
                        method_1287: (arg0: unknown) => unknown;
                        method_1298: (arg0: unknown, arg1: unknown) => unknown;
                        field_1321: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }[]
        >(var4);
        (var7[AudioChannelConstants.field_1154] as
            | NonNullable<typeof var7>[number]
            | {
                  // 789 obf: bootstrap._buh
                  method_1086: () => void;

                  // 789 obf: bootstrap._tta
                  method_1271: () => number;

                  // 789 obf: bootstrap._dpz
                  method_1223: () => number;

                  // 789 obf: bootstrap._ttl
                  method_1275: () => number;

                  // 789 obf: bootstrap._pqs
                  method_1225: () => void;

                  // 789 obf: bootstrap._cvr
                  method_29: () => void;

                  // 789 obf: bootstrap._ttm
                  method_1276: () => unknown;

                  // 789 obf: bootstrap._pqr
                  method_1224: (arg0: unknown) => void;

                  // 789 obf: bootstrap._bi
                  method_27: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1290: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1240: () => undefined;
                          method_1239: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1291: () => undefined;
                          method_1285: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1079: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1284: (
                              arg0: {
                                  // 789 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1079: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 789 obf: bootstrap._khi
                                  field_1317: unknown;
                                  // 789 obf: bootstrap._jrf
                                  field_1320: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1286: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 789 obf: bootstrap._fsp
                                  method_1266: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1292: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1267: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1265: (arg0?: {
                              method_1130: (arg0: unknown) => unknown;
                              method_1131: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1268: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1269: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1087: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1074: (arg0: { method_1072: unknown }[], arg1: number) => undefined;
                          method_1071: (arg0?: { method_1266: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1073: (
                              arg0: {
                                  // 789 obf: bootstrap._fsp
                                  method_1266: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1277: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1293: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                          method_1273: (
                              arg0: { method_1131: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1274: (
                              arg0: { method_1130: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1280: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1281: (arg0?: { method_1130: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1294: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                          method_1282: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                          method_1295: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                          method_1283: (
                              arg0: { method_1130: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1272: (
                              arg0: { method_1131: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1278: (arg0: { method_1131: (arg0: unknown) => unknown }) => number;
                          method_1296: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1279: (arg0: unknown) => boolean;
                          method_1297: () => number;
                          method_1070: () => number;
                          method_1287: (arg0: unknown) => unknown;
                          method_1298: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1321: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 789 obf: bootstrap._buh
            method_1086: () => void;

            // 789 obf: bootstrap._tta
            method_1271: () => number;

            // 789 obf: bootstrap._dpz
            method_1223: () => number;

            // 789 obf: bootstrap._ttl
            method_1275: () => number;

            // 789 obf: bootstrap._pqs
            method_1225: () => void;

            // 789 obf: bootstrap._cvr
            method_29: () => void;

            // 789 obf: bootstrap._ttm
            method_1276: () => number;

            // 789 obf: bootstrap._pqr
            method_1224: (arg0: unknown) => void;

            // 789 obf: bootstrap._bi
            method_27: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1290: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1240: () => undefined;
                    method_1239: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1291: () => undefined;
                    method_1285: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1079: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1284: (
                        arg0: {
                            // 789 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1079: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 789 obf: bootstrap._khi
                            field_1317: unknown;
                            // 789 obf: bootstrap._jrf
                            field_1320: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1286: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 789 obf: bootstrap._fsp
                            method_1266: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1292: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1267: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1265: (arg0?: AudioNodeList) => boolean;
                    method_1268: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1269: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1087: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1074: (arg0: { method_1072: unknown }[], arg1: number) => undefined;
                    method_1071: (arg0?: { method_1266: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1073: (
                        arg0: {
                            // 789 obf: bootstrap._fsp
                            method_1266: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1277: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1293: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                    method_1273: (
                        arg0: { method_1131: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1274: (
                        arg0: { method_1130: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1280: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1281: (arg0?: { method_1130: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1294: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                    method_1282: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                    method_1295: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                    method_1283: (
                        arg0: { method_1130: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1272: (
                        arg0: { method_1131: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1278: (arg0: { method_1131: (arg0: unknown) => unknown }) => number;
                    method_1296: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1279: (arg0: unknown) => boolean;
                    method_1297: () => number;
                    method_1070: () => number;
                    method_1287: (arg0: unknown) => unknown;
                    method_1298: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1321: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var1_2);
        (var7[AudioChannelConstants.field_1155] as
            | NonNullable<typeof var7>[number]
            | {
                  // 789 obf: bootstrap._buh
                  method_1086: () => void;

                  // 789 obf: bootstrap._tta
                  method_1271: () => number;

                  // 789 obf: bootstrap._dpz
                  method_1223: () => number;

                  // 789 obf: bootstrap._ttl
                  method_1275: () => number;

                  // 789 obf: bootstrap._pqs
                  method_1225: () => void;

                  // 789 obf: bootstrap._cvr
                  method_29: () => void;

                  // 789 obf: bootstrap._ttm
                  method_1276: () => unknown;

                  // 789 obf: bootstrap._pqr
                  method_1224: (arg0: unknown) => void;

                  // 789 obf: bootstrap._bi
                  method_27: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1290: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1240: () => undefined;
                          method_1239: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1291: () => undefined;
                          method_1285: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1079: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1284: (
                              arg0: {
                                  // 789 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1079: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 789 obf: bootstrap._khi
                                  field_1317: unknown;
                                  // 789 obf: bootstrap._jrf
                                  field_1320: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1286: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 789 obf: bootstrap._fsp
                                  method_1266: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1292: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1267: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1265: (arg0?: {
                              method_1130: (arg0: unknown) => unknown;
                              method_1131: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1268: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1269: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1087: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1074: (arg0: { method_1072: unknown }[], arg1: number) => undefined;
                          method_1071: (arg0?: { method_1266: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1073: (
                              arg0: {
                                  // 789 obf: bootstrap._fsp
                                  method_1266: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1277: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1293: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                          method_1273: (
                              arg0: { method_1131: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1274: (
                              arg0: { method_1130: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1280: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1281: (arg0?: { method_1130: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1294: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                          method_1282: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                          method_1295: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                          method_1283: (
                              arg0: { method_1130: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1272: (
                              arg0: { method_1131: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1278: (arg0: { method_1131: (arg0: unknown) => unknown }) => number;
                          method_1296: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1279: (arg0: unknown) => boolean;
                          method_1297: () => number;
                          method_1070: () => number;
                          method_1287: (arg0: unknown) => unknown;
                          method_1298: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1321: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 789 obf: bootstrap._buh
            method_1086: () => void;

            // 789 obf: bootstrap._tta
            method_1271: () => number;

            // 789 obf: bootstrap._dpz
            method_1223: () => number;

            // 789 obf: bootstrap._ttl
            method_1275: () => number;

            // 789 obf: bootstrap._pqs
            method_1225: () => void;

            // 789 obf: bootstrap._cvr
            method_29: () => void;

            // 789 obf: bootstrap._ttm
            method_1276: () => number;

            // 789 obf: bootstrap._pqr
            method_1224: (arg0: unknown) => void;

            // 789 obf: bootstrap._bi
            method_27: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1290: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1240: () => undefined;
                    method_1239: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1291: () => undefined;
                    method_1285: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1079: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1284: (
                        arg0: {
                            // 789 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1079: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 789 obf: bootstrap._khi
                            field_1317: unknown;
                            // 789 obf: bootstrap._jrf
                            field_1320: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1286: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 789 obf: bootstrap._fsp
                            method_1266: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1292: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1267: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1265: (arg0?: AudioNodeList) => boolean;
                    method_1268: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1269: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1087: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1074: (arg0: { method_1072: unknown }[], arg1: number) => undefined;
                    method_1071: (arg0?: { method_1266: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1073: (
                        arg0: {
                            // 789 obf: bootstrap._fsp
                            method_1266: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1277: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1293: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                    method_1273: (
                        arg0: { method_1131: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1274: (
                        arg0: { method_1130: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1280: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1281: (arg0?: { method_1130: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1294: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                    method_1282: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                    method_1295: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                    method_1283: (
                        arg0: { method_1130: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1272: (
                        arg0: { method_1131: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1278: (arg0: { method_1131: (arg0: unknown) => unknown }) => number;
                    method_1296: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1279: (arg0: unknown) => boolean;
                    method_1297: () => number;
                    method_1070: () => number;
                    method_1287: (arg0: unknown) => unknown;
                    method_1298: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1321: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var2_2);
        (var7[AudioChannelConstants.field_1156] as
            | NonNullable<typeof var7>[number]
            | {
                  // 789 obf: bootstrap._buh
                  method_1086: () => void;

                  // 789 obf: bootstrap._tta
                  method_1271: () => number;

                  // 789 obf: bootstrap._dpz
                  method_1223: () => number;

                  // 789 obf: bootstrap._ttl
                  method_1275: () => number;

                  // 789 obf: bootstrap._pqs
                  method_1225: () => void;

                  // 789 obf: bootstrap._cvr
                  method_29: () => void;

                  // 789 obf: bootstrap._ttm
                  method_1276: () => unknown;

                  // 789 obf: bootstrap._pqr
                  method_1224: (arg0: unknown) => void;

                  // 789 obf: bootstrap._bi
                  method_27: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1290: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1240: () => undefined;
                          method_1239: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1291: () => undefined;
                          method_1285: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1079: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1284: (
                              arg0: {
                                  // 789 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1079: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 789 obf: bootstrap._khi
                                  field_1317: unknown;
                                  // 789 obf: bootstrap._jrf
                                  field_1320: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1286: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 789 obf: bootstrap._fsp
                                  method_1266: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1292: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1267: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1265: (arg0?: {
                              method_1130: (arg0: unknown) => unknown;
                              method_1131: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1268: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1269: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1087: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1074: (arg0: { method_1072: unknown }[], arg1: number) => undefined;
                          method_1071: (arg0?: { method_1266: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1073: (
                              arg0: {
                                  // 789 obf: bootstrap._fsp
                                  method_1266: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1277: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1293: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                          method_1273: (
                              arg0: { method_1131: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1274: (
                              arg0: { method_1130: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1280: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1281: (arg0?: { method_1130: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1294: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                          method_1282: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                          method_1295: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                          method_1283: (
                              arg0: { method_1130: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1272: (
                              arg0: { method_1131: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1278: (arg0: { method_1131: (arg0: unknown) => unknown }) => number;
                          method_1296: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1279: (arg0: unknown) => boolean;
                          method_1297: () => number;
                          method_1070: () => number;
                          method_1287: (arg0: unknown) => unknown;
                          method_1298: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1321: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 789 obf: bootstrap._buh
            method_1086: () => void;

            // 789 obf: bootstrap._tta
            method_1271: () => number;

            // 789 obf: bootstrap._dpz
            method_1223: () => number;

            // 789 obf: bootstrap._ttl
            method_1275: () => number;

            // 789 obf: bootstrap._pqs
            method_1225: () => void;

            // 789 obf: bootstrap._cvr
            method_29: () => void;

            // 789 obf: bootstrap._ttm
            method_1276: () => number;

            // 789 obf: bootstrap._pqr
            method_1224: (arg0: unknown) => void;

            // 789 obf: bootstrap._bi
            method_27: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1290: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1240: () => undefined;
                    method_1239: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1291: () => undefined;
                    method_1285: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1079: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1284: (
                        arg0: {
                            // 789 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1079: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 789 obf: bootstrap._khi
                            field_1317: unknown;
                            // 789 obf: bootstrap._jrf
                            field_1320: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1286: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 789 obf: bootstrap._fsp
                            method_1266: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1292: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1267: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1265: (arg0?: AudioNodeList) => boolean;
                    method_1268: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1269: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1087: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1074: (arg0: { method_1072: unknown }[], arg1: number) => undefined;
                    method_1071: (arg0?: { method_1266: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1073: (
                        arg0: {
                            // 789 obf: bootstrap._fsp
                            method_1266: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1277: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1293: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                    method_1273: (
                        arg0: { method_1131: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1274: (
                        arg0: { method_1130: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1280: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1281: (arg0?: { method_1130: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1294: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                    method_1282: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                    method_1295: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                    method_1283: (
                        arg0: { method_1130: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1272: (
                        arg0: { method_1131: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1278: (arg0: { method_1131: (arg0: unknown) => unknown }) => number;
                    method_1296: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1279: (arg0: unknown) => boolean;
                    method_1297: () => number;
                    method_1070: () => number;
                    method_1287: (arg0: unknown) => unknown;
                    method_1298: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1321: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var3);
        for (let var5_2 = 0; var5_2 < arg0.field_1218; var5_2++) {
            (var7[AudioChannelConstants.field_1157 + var5_2] as
                | NonNullable<typeof var7>[number]
                | {
                      // 789 obf: bootstrap._buh
                      method_1086: () => void;

                      // 789 obf: bootstrap._tta
                      method_1271: () => number;

                      // 789 obf: bootstrap._dpz
                      method_1223: () => number;

                      // 789 obf: bootstrap._ttl
                      method_1275: () => number;

                      // 789 obf: bootstrap._pqs
                      method_1225: () => void;

                      // 789 obf: bootstrap._cvr
                      method_29: () => void;

                      // 789 obf: bootstrap._ttm
                      method_1276: () => unknown;

                      // 789 obf: bootstrap._pqr
                      method_1224: (arg0: unknown) => void;

                      // 789 obf: bootstrap._bi
                      method_27: (
                          arg0: number,
                          arg1: number,
                          arg2: {
                              method_1290: () => boolean;
                              releaseResources: () => void;
                              closeAudio: () => void;
                              method_1240: () => undefined;
                              method_1239: (arg0: unknown, arg1?: unknown) => undefined;
                              toRotationMat4: (arg0?: unknown) => undefined;
                              createPanner: () => undefined;
                              createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                              createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                              createGain: () => undefined;
                              method_1291: () => undefined;
                              method_1285: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: unknown,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_1079: () => unknown },
                                  arg8: unknown,
                                  arg9: unknown,
                                  arg10: unknown
                              ) => null | undefined;
                              method_1284: (
                                  arg0: {
                                      // 789 obf: bootstrap.numberOfChannels
                                      numberOfChannels: number;
                                  },
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: unknown,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_1079: () => unknown },
                                  arg8: unknown,
                                  arg9: {
                                      // 789 obf: bootstrap._khi
                                      field_1317: unknown;
                                      // 789 obf: bootstrap._jrf
                                      field_1320: number;
                                  },
                                  arg10: unknown,
                                  arg11: unknown,
                                  arg12?: unknown,
                                  arg13?: unknown,
                                  arg14?: unknown
                              ) => undefined;
                              method_1286: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: {
                                      // 789 obf: bootstrap._fsp
                                      method_1266: () => unknown;
                                  },
                                  arg4: unknown,
                                  arg5: unknown
                              ) => undefined;
                              method_1292: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                              method_1267: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number) => undefined;
                              method_1265: (arg0?: {
                                  method_1130: (arg0: unknown) => unknown;
                                  method_1131: (arg0: unknown) => unknown;
                              }) => boolean;
                              method_1268: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1269: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1087: (arg0?: AudioBuss) => unknown[] | undefined;
                              method_1074: (arg0: { method_1072: unknown }[], arg1: number) => undefined;
                              method_1071: (arg0?: { method_1266: unknown }[], arg1?: AudioBuss) => undefined;
                              method_1073: (
                                  arg0: {
                                      // 789 obf: bootstrap._fsp
                                      method_1266: () => unknown;
                                  },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => void;
                              method_1277: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                              method_1293: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                              method_1273: (
                                  arg0: { method_1131: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1274: (
                                  arg0: { method_1130: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1280: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                              method_1281: (arg0?: { method_1130: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                              method_1294: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                              method_1282: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                              method_1295: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                              method_1283: (
                                  arg0: { method_1130: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1272: (
                                  arg0: { method_1131: (arg0: unknown) => unknown },
                                  arg1: number[],
                                  arg2: unknown,
                                  arg3: number
                              ) => undefined;
                              method_1278: (arg0: { method_1131: (arg0: unknown) => unknown }) => number;
                              method_1296: () => undefined;
                              decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                              method_1279: (arg0: unknown) => boolean;
                              method_1297: () => number;
                              method_1070: () => number;
                              method_1287: (arg0: unknown) => unknown;
                              method_1298: (arg0: unknown[], arg1: unknown[]) => void;
                              field_1321: AudioContext | undefined;
                          },
                          arg3: boolean
                      ) => void;
                  }[]) = new Array<{
                // 789 obf: bootstrap._buh
                method_1086: () => void;

                // 789 obf: bootstrap._tta
                method_1271: () => number;

                // 789 obf: bootstrap._dpz
                method_1223: () => number;

                // 789 obf: bootstrap._ttl
                method_1275: () => number;

                // 789 obf: bootstrap._pqs
                method_1225: () => void;

                // 789 obf: bootstrap._cvr
                method_29: () => void;

                // 789 obf: bootstrap._ttm
                method_1276: () => number;

                // 789 obf: bootstrap._pqr
                method_1224: (arg0: unknown) => void;

                // 789 obf: bootstrap._bi
                method_27: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1290: () => boolean;
                        releaseResources: () => void;
                        closeAudio: () => void;
                        method_1240: () => undefined;
                        method_1239: (arg0: unknown, arg1?: unknown) => undefined;
                        toRotationMat4: (arg0?: unknown) => undefined;
                        createPanner: () => undefined;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                        createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                        createGain: () => undefined;
                        method_1291: () => undefined;
                        method_1285: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: number,
                            arg7: { method_1079: () => unknown },
                            arg8: unknown,
                            arg9: unknown,
                            arg10: number
                        ) => null | undefined;
                        method_1284: (
                            arg0: {
                                // 789 obf: bootstrap.numberOfChannels
                                numberOfChannels: number;
                            },
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: number,
                            arg7: { method_1079: () => unknown },
                            arg8: unknown,
                            arg9: {
                                // 789 obf: bootstrap._khi
                                field_1317: unknown;
                                // 789 obf: bootstrap._jrf
                                field_1320: number;
                            },
                            arg10: number,
                            arg11: unknown,
                            arg12?: unknown,
                            arg13?: unknown,
                            arg14?: unknown
                        ) => undefined;
                        method_1286: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: {
                                // 789 obf: bootstrap._fsp
                                method_1266: () => unknown;
                            },
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;
                        method_1292: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                        method_1267: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number) => undefined;
                        method_1265: (arg0?: AudioNodeList) => boolean;
                        method_1268: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1269: (arg0?: { method_1130: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1087: (arg0?: AudioBuss) => unknown[] | undefined;
                        method_1074: (arg0: { method_1072: unknown }[], arg1: number) => undefined;
                        method_1071: (arg0?: { method_1266: unknown }[], arg1?: AudioBuss) => undefined;
                        method_1073: (
                            arg0: {
                                // 789 obf: bootstrap._fsp
                                method_1266: () => unknown;
                            },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => void;
                        method_1277: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                        method_1293: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                        method_1273: (
                            arg0: { method_1131: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1274: (
                            arg0: { method_1130: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1280: (arg0: { method_1130: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                        method_1281: (arg0?: { method_1130: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                        method_1294: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                        method_1282: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                        method_1295: (arg0?: { method_1130: (arg0: unknown) => unknown }) => undefined;
                        method_1283: (
                            arg0: { method_1130: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1272: (
                            arg0: { method_1131: (arg0: unknown) => unknown },
                            arg1: number[],
                            arg2: unknown,
                            arg3: number
                        ) => undefined;
                        method_1278: (arg0: { method_1131: (arg0: unknown) => unknown }) => number;
                        method_1296: () => undefined;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                        method_1279: (arg0: unknown) => boolean;
                        method_1297: () => number;
                        method_1070: () => number;
                        method_1287: (arg0: unknown) => unknown;
                        method_1298: (arg0: unknown[], arg1: unknown[]) => void;
                        field_1321: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }>(arg0.field_1219[var5_2]);
        }
        for (let var6 = 0; var6 < var4; var6++) {
            const var7_2 = var7[var6];
            for (let var8_2 = 0; var8_2 < var7_2.length; var8_2++) {
                let var9 = var6;
                if (var9 >= AudioChannelConstants.field_1157) {
                    var9 = AudioChannelConstants.field_1158;
                }
                (var7_2[var8_2] as NonNullable<typeof var7_2>[number] | VoiceInstance) = VoiceInstance();
                (var7_2[var8_2].method_27 as (arg0: number, arg1: number, arg2: typeof var5, arg3: boolean) => void)(3, var9, var5, false);
            }
        }
        var1 = true;
    };
    if (arg0.field_1319 !== undefined) {
        method_7657(arg0.field_1319);
    }
    return var5;
};
