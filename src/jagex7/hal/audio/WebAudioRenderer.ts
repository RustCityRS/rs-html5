import type { AudioBuss } from './AudioBuss';
import { AudioChannelConstants } from './AudioChannelConstants';
import { AudioDecodeRequest } from './AudioDecodeRequest';
import { AudioMixer } from './AudioMixer';
import { AudioNodeHandle } from './AudioNodeHandle';
import { AudioNodeList } from './AudioNodeList';
import { AudioNodeType } from './AudioNodeType';
import { PlaybackState } from './PlaybackState';
import { VoiceInstance } from './VoiceInstance';
import { VoiceState } from './VoiceState';

// 854 obf: bootstrap.bzu
export interface WebAudioRenderer {
    // 854 obf: bootstrap.bzu._jyp
    method_1396: () => boolean;

    // 854 obf: bootstrap.bzu._giw
    releaseResources: () => void;

    // 854 obf: bootstrap._ehs
    closeAudio: () => void;

    // 854 obf: bootstrap.bzu._jyq
    method_1058: () =>
        | {
              // 854 obf: bootstrap._bur
              method_1047: () => void;

              // 854 obf: bootstrap._bg
              method_1: (arg0: {
                  method_1396: () => boolean;
                  releaseResources: () => void;
                  closeAudio: () => void;
                  method_1058: () => undefined;
                  method_1057: (arg0: unknown, arg1?: unknown) => undefined;
                  toRotationMat4: (arg0?: unknown) => undefined;
                  createPanner: () => undefined;
                  createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                  createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                  createGain: () => undefined;
                  method_1397: () => undefined;
                  method_1100: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: boolean,
                      arg5: number,
                      arg6: number,
                      arg7: { method_1381: () => unknown },
                      arg8: unknown,
                      arg9: unknown,
                      arg10: number
                  ) => null | undefined;
                  method_1099: (
                      arg0: {
                          // 854 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;
                      },
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: boolean,
                      arg5: number,
                      arg6: number,
                      arg7: { method_1381: () => unknown },
                      arg8: unknown,
                      arg9: {
                          // 854 obf: bootstrap._kpd
                          field_1127: unknown;
                          // 854 obf: bootstrap._jyz
                          field_1448: number;
                      },
                      arg10: number,
                      arg11: unknown,
                      arg12?: unknown,
                      arg13?: unknown,
                      arg14?: unknown
                  ) => undefined;
                  method_1101: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: {
                          // 854 obf: bootstrap._fue
                          method_1079: () => unknown;
                      },
                      arg4: unknown,
                      arg5: unknown
                  ) => undefined;
                  method_1398: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                  method_1081: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number) => undefined;
                  method_1078: (arg0?: AudioNodeList) => boolean;
                  method_1082: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1083: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1394: (arg0?: AudioBuss) => unknown[] | undefined;
                  method_1376: (arg0: { method_353: unknown }[], arg1: number) => undefined;
                  method_1374: (arg0?: { method_1079: unknown }[], arg1?: AudioBuss) => undefined;
                  method_1375: (
                      arg0: {
                          // 854 obf: bootstrap._fue
                          method_1079: () => unknown;
                      },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => void;
                  method_1092: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                  method_1399: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                  method_1088: (arg0: { method_354: (arg0: unknown) => unknown }, arg1: unknown, arg2: unknown, arg3: unknown) => undefined;
                  method_1089: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown, arg2: unknown, arg3: unknown) => undefined;
                  method_1095: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                  method_1096: (arg0?: { method_352: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                  method_1400: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                  method_1097: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                  method_1401: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                  method_1098: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown, arg2: unknown, arg3: unknown) => undefined;
                  method_1087: (arg0: { method_354: (arg0: unknown) => unknown }, arg1: number[], arg2: unknown, arg3: number) => undefined;
                  method_1093: (arg0: { method_354: (arg0: unknown) => unknown }) => number;
                  method_1402: () => undefined;
                  decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                  method_1094: (arg0: unknown) => boolean;
                  method_1403: () => number;
                  method_1080: () => number;
                  method_1102: (arg0: unknown) => unknown;
                  method_1404: (arg0: unknown[], arg1: unknown[]) => void;
                  field_1449: AudioContext | undefined;
              }) => boolean;
          }
        | undefined;

    // 854 obf: bootstrap.bzu._jyr
    method_1057: (arg0: unknown, arg1?: unknown) => unknown;

    // 854 obf: bootstrap.bzu._eid
    toRotationMat4: (arg0?: unknown) => unknown;

    // 854 obf: bootstrap.bzu.createPanner
    createPanner: () => PannerNode | undefined;

    // 854 obf: bootstrap.bzu.createChannelSplitter
    createChannelSplitter: (arg0: number, arg1?: unknown) => ChannelSplitterNode | undefined;

    // 854 obf: bootstrap.bzu.createChannelMerger
    createChannelMerger: (arg0: number, arg1?: unknown) => ChannelMergerNode | undefined;

    // 854 obf: bootstrap.bzu.createGain
    createGain: () => unknown;

    // 854 obf: bootstrap.bzu._jyt
    method_1397: () =>
        | {
              // 854 obf: bootstrap.type
              type: string;
              // 854 obf: bootstrap.frequency
              frequency: { value: number };
          }
        | undefined;

    // 854 obf: bootstrap.bzu._jyx
    method_1100: (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 854 obf: bootstrap._ogj
            method_1381: () => { method_1079: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => null | undefined;

    // 854 obf: bootstrap.bzu._jzb
    method_1099: (
        arg0: {
            // 854 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 854 obf: bootstrap._ogj
            method_1381: () => { method_1079: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 854 obf: bootstrap._kpd
            field_1127: unknown;
            // 854 obf: bootstrap._jyz
            field_1448: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;

    // 854 obf: bootstrap.bzu._jzc
    method_1101: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._fue
            method_1079: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 854 obf: bootstrap.bzu._jzd
    method_1398: (
        arg0: {
            // 854 obf: bootstrap._myo
            method_352: (arg0: number) => { method_1079: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => void;

    // 854 obf: bootstrap.bzu._jze
    method_1081: (
        arg0: {
            // 854 obf: bootstrap._myo
            method_352: (
                arg0: number
            ) =>
                | { method_1079: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1079: () => { gain: unknown } };
        },
        arg1: number
    ) => void;

    // 854 obf: bootstrap.bzu._jzf
    method_1078: (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1079: () => { field_1128: number } } | { method_1079: () => { gain: { value: unknown } } };

        // 854 obf: bootstrap._myq
        method_354: (arg0: number) => { method_1079: () => { gain: unknown } }[];
    }) => boolean;

    // 854 obf: bootstrap.bzu._jzg
    method_1082: (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1079: () => { field_1128: number } };
    }) => boolean | undefined;

    // 854 obf: bootstrap.bzu._jzi
    method_1083: (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1079: () => { field_1128: number } };
    }) => boolean | undefined;

    // 854 obf: bootstrap.bzu._jzk
    method_1394: (arg0?: AudioBuss) => unknown[] | undefined;

    // 854 obf: bootstrap.bzu._jzm
    method_1376: (arg0: { method_353: () => number }[], arg1: number) => void;

    // 854 obf: bootstrap.bzu._jzo
    method_1374: (
        arg0?: { method_1079: () => unknown }[],
        arg1?: {
            // 854 obf: bootstrap._ogi
            method_1380: () => { method_1079: () => unknown };
        }
    ) => undefined;

    // 854 obf: bootstrap.bzu._jzp
    method_1375: (
        arg0: {
            // 854 obf: bootstrap._fue
            method_1079: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 854 obf: bootstrap.bzu._jzq
    method_1092: (
        arg0: {
            // 854 obf: bootstrap._myo
            method_352: (arg0: number) => {
                method_1370: () => number;
                method_1079: () => { gain: unknown };
                method_1371: (arg0: number) => void;
            };
        },
        arg1: number,
        arg2: number
    ) => void;

    // 854 obf: bootstrap.bzu._jzs
    method_1399: (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1370: () => unknown };
    }) => unknown;

    // 854 obf: bootstrap.bzu._jzt
    method_1088: (
        arg0: {
            // 854 obf: bootstrap._myq
            method_354: (arg0: number) => { method_1079: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 854 obf: bootstrap.bzu._jzu
    method_1089: (
        arg0: {
            // 854 obf: bootstrap._myo
            method_352: (arg0: number) => {
                method_1079: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 854 obf: bootstrap.bzu._jzw
    method_1095: (
        arg0: {
            // 854 obf: bootstrap._myo
            method_352: (arg0: number) => {
                method_1370: () => unknown;
                method_1079: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1371: (arg0: unknown[]) => void;
            };
        },
        arg1: unknown[]
    ) => void;

    // 854 obf: bootstrap.bzu._jzy
    method_1096: (
        arg0?: {
            // 854 obf: bootstrap._myo
            method_352: (arg0: number) => {
                method_1370: () => unknown;
                method_1079: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1371: (arg0: unknown[]) => void;
            };
        },
        arg1?: unknown[]
    ) => void;

    // 854 obf: bootstrap.bzu._kaa
    method_1400: (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1079: () => { distanceModel: string } };
    }) => void;

    // 854 obf: bootstrap.bzu._kab
    method_1097: (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1079: () => { distanceModel: string } };
    }) => void;

    // 854 obf: bootstrap.bzu._kac
    method_1401: (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1079: () => { distanceModel: string } };
    }) => void;

    // 854 obf: bootstrap.bzu._kae
    method_1098: (
        arg0: {
            // 854 obf: bootstrap._myo
            method_352: (arg0: number) => {
                method_1079: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 854 obf: bootstrap.bzu._kag
    method_1087: (
        arg0: {
            // 854 obf: bootstrap._myq
            method_354: (
                arg0: number
            ) => { method_1370: () => number; method_1079: () => { gain: unknown }; method_1371: (arg0: number) => void }[];
        },
        arg1: number[],
        arg2: unknown,
        arg3: number
    ) => void;

    // 854 obf: bootstrap.bzu._kah
    method_1093: (arg0: {
        // 854 obf: bootstrap._myq
        method_354: (arg0: number) => { method_1079: () => { gain: unknown } }[];
    }) => number;

    // 854 obf: bootstrap.bzu._eho
    method_1402: () => void;

    // 854 obf: bootstrap.bzu.decodeAudioData
    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 854 obf: bootstrap.bzu._kaj
    method_1094: (arg0: unknown) => boolean;

    // 854 obf: bootstrap.bzu._kak
    method_1403: () => number;

    // 854 obf: bootstrap.bzu._kam
    method_1080: () => number;

    // 854 obf: bootstrap.bzu._kao
    method_1102: (arg0: unknown) => unknown;

    // 854 obf: bootstrap.bzu._ehq
    method_1404: (arg0: unknown[], arg1: unknown[]) => void;
    // 854 obf: bootstrap.bzu._kas
    field_1449: AudioContext | undefined;
}

// 854 obf: bootstrap.bzu.a
// 854 obf: bootstrap.bzu
export const WebAudioRenderer = (arg0: {
    // 854 obf: bootstrap._ehn
    field_1447: { field_1439: number; field_1436: number[]; field_1437: number; field_1438: number[] };
}) => {
    let var1: boolean;
    let var2: AudioContext | undefined;
    let method_7819: () => number;
    let method_7822: (
        arg0: {
            // 854 obf: bootstrap._dpn
            method_976: () => number;
        },
        arg1: {
            // 854 obf: bootstrap._dpn
            method_976: () => number;
        }
    ) => number;

    var1 = false;
    var2 = undefined;
    const var6: {
        method_1389: () => unknown;
        method_1391: () => unknown;
        method_1392: () => (arg0: unknown) => void;
        method_1393: () => (arg0: unknown) => void;
    }[] = [];
    const active = new Map<unknown, AudioDecodeRequest>();
    const listeners = new AbortController();
    let decodeLimit = 1;
    let var7: {
        method_1047: () => void;
        method_1086: () => number;
        method_976: () => number;
        method_1090: () => number;
        method_1043: () => void;
        method_3: () => void;
        method_1091: () => number;
        method_1042: (arg0: unknown) => void;
        method_1: (
            arg0: number,
            arg1: number,
            arg2: {
                method_1396: () => boolean;
                releaseResources: () => unknown;
                closeAudio: () => unknown;
                method_1058: () => unknown;
                method_1057: (arg0: unknown, arg1?: unknown) => unknown;
                toRotationMat4: (arg0?: unknown) => unknown;
                createPanner: () => unknown;
                createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                createGain: () => unknown;
                method_1397: () => unknown;
                method_1100: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
                    arg5: number,
                    arg6: number,
                    arg7: unknown,
                    arg8: unknown,
                    arg9: unknown,
                    arg10: number
                ) => unknown;
                method_1099: (
                    arg0: unknown,
                    arg1: unknown,
                    arg2: number,
                    arg3: unknown,
                    arg4: boolean,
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
                method_1101: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                method_1398: (arg0: unknown, arg1: unknown) => unknown;
                method_1081: (arg0: unknown, arg1: number) => unknown;
                method_1078: (arg0?: unknown) => boolean;
                method_1082: (arg0?: unknown) => boolean | undefined;
                method_1083: (arg0?: unknown) => boolean | undefined;
                method_1394: (arg0?: AudioBuss) => unknown;
                method_1376: (arg0: unknown, arg1: number) => unknown;
                method_1374: (arg0?: unknown, arg1?: unknown) => unknown;
                method_1375: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1092: (arg0: unknown, arg1: number, arg2: number) => unknown;
                method_1399: (arg0?: unknown) => unknown;
                method_1088: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1089: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1095: (arg0: unknown, arg1: unknown) => unknown;
                method_1096: (arg0?: unknown, arg1?: unknown) => unknown;
                method_1400: (arg0?: unknown) => unknown;
                method_1097: (arg0?: unknown) => unknown;
                method_1401: (arg0?: unknown) => unknown;
                method_1098: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1087: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                method_1093: (arg0: unknown) => number;
                method_1402: () => unknown;
                decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                method_1094: (arg0: unknown) => boolean;
                method_1403: () => number;
                method_1080: () => number;
                method_1102: (arg0: unknown) => unknown;
                method_1404: (arg0: unknown, arg1: unknown) => unknown;
                field_1449: AudioContext | undefined;
            },
            arg3: boolean
        ) => void;
    }[][];
    let var8: AudioMixer;

    const method_7788 = (): void => {
        listeners.abort();
        var1 = false;
        var6.length = 0;
        active.clear();
        if (var2 && var2.state !== 'closed') {
            void var2.close().catch(() => {});
        }
    };

    function resumeAudio(event: {
        // 854 obf: bootstrap.type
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

    const method_7789 = () => {
        if (!var1) {
            return undefined;
        }
        const var1_2 = var2!.createPanner();
        var1_2.panningModel = 'equalpower';
        return var1_2;
    };

    const method_7790 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelSplitter(arg0);
    };

    const method_7791 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelMerger(arg0);
    };

    const method_7792 = () => {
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

    const method_7793 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 854 obf: bootstrap.type
            type: string;
            // 854 obf: bootstrap.frequency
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
        // 854 obf: bootstrap.bzu._jyp
        method_1396(): boolean {
            return var1;
        },
        releaseResources: method_7788,
        closeAudio: method_7788,

        // 854 obf: bootstrap.bzu._jyq
        method_1058() {
            if (!var1) {
                return undefined;
            }
            return var8;
        },

        // 854 obf: bootstrap.bzu._jyr
        method_1057(arg0: unknown, arg1?: unknown) {
            if (!var1) {
                return undefined;
            }
            if (arg1 === undefined || arg1 === null) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var7.length; var1_2++) {
                if (var7[var1_2].length > 0) {
                    const var2 = var7[var1_2][0];
                    if (var2.method_1091() !== arg0) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1090();
                        if (var5 === VoiceState.field_937) {
                            var4.method_1042(arg1);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },

        // 854 obf: bootstrap.bzu._eid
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
                    if (var2.method_1091() !== AudioChannelConstants.field_1110) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1090();
                        if (var5 === VoiceState.field_937) {
                            var4.method_1042(arg0);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },
        createPanner: method_7789,
        createChannelSplitter: method_7790,
        createChannelMerger: method_7791,
        createGain: method_7792,
        method_1397: method_7793
    } as WebAudioRenderer;

    const method_7794 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 854 obf: bootstrap.type
            type: string;
            // 854 obf: bootstrap.frequency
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
    var5.method_1397 = method_7793;
    const method_7795 = (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 854 obf: bootstrap._ogj
            method_1381: () => { method_1079: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => {
        let var1_2:
            | {
                  // 854 obf: bootstrap.connect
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
        const var2_2 = method_7792();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg7.method_1381().method_1079());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7819());
        if (arg9) {
            (var1_2 as
                | {
                      // 854 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7789();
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
        (var3_2 as typeof var3_2 & { field_1129: unknown }).field_1129 = arg1;
        (var3_2 as typeof var3_2 & { endTime: number }).endTime = arg2;
        if (arg2 >= 0 && arg4) {
            if (var3_2.stop !== undefined) {
                var3_2.stop(arg2);
            } else {
                (var3_2 as typeof var3_2 & { noteOff: (arg0: number) => void }).noteOff(arg2);
            }
        }
        const var4: unknown[] = [];
        const var5 = new AudioNodeHandle(AudioNodeType.field_447, var2_2);
        const var6 = new AudioNodeHandle(AudioNodeType.field_445, var3_2);
        var5.method_1371(arg8);
        var4.push(var5);
        if (arg9) {
            const var7 = new AudioNodeHandle(AudioNodeType.field_446, var1_2);
            var4.push(var7);
        }
        var4.push(var6);
        return new AudioNodeList(var4 as { method_353: () => unknown }[]);
    };
    var5.method_1100 = method_7795 as (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 854 obf: bootstrap._ogj
            method_1381: () => { method_1079: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: unknown
    ) => null | undefined;
    const method_7796 = (
        arg0: {
            // 854 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 854 obf: bootstrap._ogj
            method_1381: () => { method_1079: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 854 obf: bootstrap._kpd
            field_1127: unknown;
            // 854 obf: bootstrap._jyz
            field_1448: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => {
        let var1_2:
            | {
                  // 854 obf: bootstrap.connect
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
        const var3_2 = method_7792();
        const var4 = method_7793();
        if (arg11) {
            (var1_2 as
                | {
                      // 854 obf: bootstrap.connect
                      connect: (arg0: unknown) => void;
                  }
                | {
                      // 854 obf: bootstrap.type
                      type: string;
                      // 854 obf: bootstrap.frequency
                      frequency: { value: number };
                  }
                | undefined) = method_7794();
            var1_2!.connect(arg7.method_1381().method_1079());
            (
                var4 as typeof var4 & {
                    connect: (
                        arg0:
                            | {
                                  // 854 obf: bootstrap.connect
                                  connect: (arg0: unknown) => void;
                              }
                            | undefined
                    ) => void;
                }
            ).connect(var1_2);
        } else {
            (var4 as typeof var4 & { connect: (arg0: unknown) => void }).connect(arg7.method_1381().method_1079());
        }
        (
            var3_2 as {
                connect: (
                    arg0:
                        | {
                              // 854 obf: bootstrap.type
                              type: string;
                              // 854 obf: bootstrap.frequency
                              frequency: { value: number };
                          }
                        | undefined
                ) => void;
            }
        ).connect(var4);
        (var3_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7819());
        const var5 = arg9.field_1127 ? 2 : arg0.numberOfChannels;
        const var6 = 2;
        arg9.field_1448 = var6;
        const var7 = method_7790(var6);
        const var8 = method_7791(var6);
        const var9: unknown[] = [];
        let var10_2 = 0;
        for (let var11_2 = 0; var11_2 < var6; var11_2++) {
            const var12_2 = method_7792();
            (
                var7!.connect as ((arg0: AudioNode | AudioParam, arg1: number, arg2: number) => AudioNode & void) &
                    typeof ChannelSplitterNode.prototype.connect
            )(var12_2 as AudioNode | AudioParam, var10_2, 0);
            (var12_2 as { connect: (arg0: ChannelMergerNode | undefined, arg1: number, arg2: number) => void }).connect(var8, 0, var11_2);
            (var12_2 as { gain: { setValueAtTime: (arg0: number, arg1: number) => void } }).gain.setValueAtTime(0, method_7819());
            var9.push(var12_2);
            ++var10_2;
            if (var10_2 >= var5) {
                var10_2 = var5 - 1;
            }
        }
        let var13_2:
            | {
                  // 854 obf: bootstrap.connect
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
        if (arg9.field_1127) {
            (var13_2 as
                | {
                      // 854 obf: bootstrap.connect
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
                | undefined) = method_7789();
            (var13_2!.connect as (arg0: typeof var7) => void)(var7);
        }
        (var8!.connect as (arg0: AudioNode | AudioParam) => AudioNode & void)(var3_2 as AudioNode | AudioParam);
        const var14_2 = var2.createBufferSource();
        (var14_2.buffer as
            | AudioBuffer
            | {
                  // 854 obf: bootstrap.numberOfChannels
                  numberOfChannels: number;
              }
            | null) = arg0;
        (
            var14_2.connect as ((
                arg0:
                    | ChannelSplitterNode
                    | {
                          // 854 obf: bootstrap.connect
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
        if (arg2 >= 0 && arg4) {
            if (var14_2.stop !== undefined) {
                var14_2.stop(arg2);
            } else {
                (var14_2 as typeof var14_2 & { noteOff: (arg0: number) => void }).noteOff(arg2);
            }
        }
        const var15_2: unknown[] = [];
        const var16 = new AudioNodeHandle(AudioNodeType.field_451, var4);
        if (arg11) {
            var2_2 = new AudioNodeHandle(AudioNodeType.field_452, var1_2);
        }
        const var17 = new AudioNodeHandle(AudioNodeType.field_447, var3_2);
        const var18 = new AudioNodeHandle(AudioNodeType.field_445, var14_2);
        const var19 = new AudioNodeHandle(AudioNodeType.field_453, var7);
        const var20 = new AudioNodeHandle(AudioNodeType.field_454, var8);
        if (var13_2 !== undefined) {
            const var21 = new AudioNodeHandle(AudioNodeType.field_446, var13_2);
            var15_2.push(var21);
        }
        for (let var22 = 0; var22 < var6; var22++) {
            const var23 = new AudioNodeHandle(AudioNodeType.field_455, var9[var22]);
            var23.method_1371(0);
            var15_2.push(var23);
        }
        var15_2.push(var16);
        if (arg11) {
            var15_2.push(var2_2);
        }
        var17.method_1371(arg8);
        var15_2.push(var17);
        var15_2.push(var19);
        var15_2.push(var20);
        var15_2.push(var18);
        return new AudioNodeList(var15_2 as { method_353: () => unknown }[]);
    };
    var5.method_1099 = method_7796 as (
        arg0: {
            // 854 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 854 obf: bootstrap._ogj
            method_1381: () => { method_1079: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 854 obf: bootstrap._kpd
            field_1127: unknown;
            // 854 obf: bootstrap._jyz
            field_1448: number;
        },
        arg10: unknown,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;
    const method_7797 = (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._fue
            method_1079: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => {
        let var1_2:
            | {
                  // 854 obf: bootstrap.connect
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
        const var2_2 = method_7792();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg3.method_1079());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg4, method_7819());
        if (arg5) {
            (var1_2 as
                | {
                      // 854 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7789();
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
        const var5 = new AudioNodeHandle(AudioNodeType.field_447, var2_2);
        let var6: AudioNodeHandle = new AudioNodeHandle(AudioNodeType.field_446, var1_2);
        const var7 = new AudioNodeHandle(AudioNodeType.field_445, var3_2);
        var4.push(var5);
        if (arg5) {
            var6 = new AudioNodeHandle(AudioNodeType.field_446, var1_2);
            var4.push(var6);
        }
        var4.push(var7);
        return new AudioNodeList(var4 as { method_353: () => unknown }[]);
    };
    var5.method_1101 = method_7797 as (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._fue
            method_1079: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;
    const method_7798 = (
        arg0: {
            // 854 obf: bootstrap._myo
            method_352: (arg0: number) => { method_1079: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_352(AudioNodeType.field_445).method_1079();
        if (var1_2 !== undefined) {
            if (var1_2.start !== undefined) {
                var1_2.start(arg1);
            } else {
                var1_2.noteOn(arg1);
            }
        }
    };
    var5.method_1398 = method_7798;
    const method_7799 = (
        arg0: {
            // 854 obf: bootstrap._myo
            method_352: (
                arg0: number
            ) =>
                | { method_1079: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1079: () => { gain: unknown } };
        },
        arg1: number
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_352(AudioNodeType.field_445).method_1079();
        if (var1_2 !== undefined) {
            const gain = arg0.method_352(AudioNodeType.field_447);
            const time = method_7819();
            if (gain && arg1 <= time && (((var1_2 as typeof var1_2 & { scheduledStart: unknown }).scheduledStart ?? 0) as number) <= time) {
                rampGain(
                    (
                        gain.method_1079() as (
                            | { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown }
                            | { gain: unknown }
                        ) & {
                            gain: {
                                // 854 obf: bootstrap.value
                                value: unknown;

                                // 854 mapped synthetic member
                                cancelScheduledValues: (arg0: number) => void;

                                // 854 obf: bootstrap.setValueAtTime
                                setValueAtTime: (arg0: unknown, arg1: number) => void;

                                // 854 obf: bootstrap.linearRampToValueAtTime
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
    var5.method_1081 = method_7799;
    const method_7800 = (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1079: () => { field_1128: number } } | { method_1079: () => { gain: { value: unknown } } };

        // 854 obf: bootstrap._myq
        method_354: (arg0: number) => { method_1079: () => { gain: unknown } }[];
    }): boolean => {
        if (!var1) {
            return false;
        }
        if (arg0 === undefined) {
            return false;
        }
        const var1_2 = arg0.method_352(AudioNodeType.field_445);
        if (var1_2 === undefined) {
            return false;
        }
        const var2 = arg0.method_352(AudioNodeType.field_447);
        const var3 = arg0.method_354(AudioNodeType.field_455);
        const var4 =
            (var1_2.method_1079() as ({ field_1128: number } | { gain: { value: unknown } }) & { field_1128: number }).field_1128 ===
            PlaybackState.field_1121;
        if (var2 === undefined && (var3 === undefined || var3.length <= 0)) {
            return var4;
        }
        let var5 = (var2.method_1079() as ({ field_1128: number } | { gain: { value: unknown } }) & { gain: { value: unknown } }).gain
            .value;
        let var6 = false;
        for (let var7 = 0; var7 < var3.length; var7++) {
            const var8 =
                (var2.method_1079() as ({ field_1128: number } | { gain: { value: unknown } }) & { gain: { value: number } }).gain.value *
                (var3[var7].method_1079().gain as { value: number }).value;
            if (var8 > (var5 as number) || var6 === false) {
                var5 = var8;
                var6 = true;
            }
        }
        return var4 && (var5 as number) > 0.01;
    };
    var5.method_1078 = method_7800;
    const method_7801 = (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1079: () => { field_1128: number } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_352(AudioNodeType.field_445);
        if (var1_2 === undefined) {
            return true;
        } else {
            return var1_2.method_1079().field_1128 === PlaybackState.FINISHED_STATE;
        }
    };
    var5.method_1082 = method_7801;
    const method_7802 = (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1079: () => { field_1128: number } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_352(AudioNodeType.field_445);
        if (var1_2 === undefined) {
            return false;
        } else {
            return var1_2.method_1079().field_1128 === PlaybackState.field_1121;
        }
    };
    var5.method_1083 = method_7802;
    const method_7803 = (arg0?: AudioBuss) => {
        if (!var1) {
            return;
        }
        if (var2 == undefined) {
            return undefined;
        }
        const var1_2: unknown[] = [];
        const var2_2 = method_7792();
        let var3:
            | {
                  // 854 obf: bootstrap._fue
                  method_1079: () => unknown;
              }
            | undefined = undefined;
        if (arg0 !== undefined) {
            var3 = arg0.method_1380() as
                | {
                      // 854 obf: bootstrap._fue
                      method_1079: () => unknown;
                  }
                | undefined;
        }
        (var2_2 as { connect: (arg0: unknown) => void }).connect(var3 !== undefined ? var3.method_1079() : var2.destination);
        const var4 = new AudioNodeHandle(AudioNodeType.field_447, var2_2);
        var1_2.push(var4);
        return var1_2;
    };
    var5.method_1394 = method_7803;

    // 854 obf: bootstrap.bzu._jzm
    var5.method_1376 = (arg0: { method_353: () => number }[], arg1: number) => {
        if (!var1) {
            return;
        }
        if (arg0 !== undefined) {
            let var1_2:
                | {
                      // 854 obf: bootstrap._fue
                      method_1079: () => { gain: unknown };
                  }
                | undefined = undefined;
            for (let var2 = 0; var2 < arg0.length; var2++) {
                if (arg0[var2].method_353() === AudioNodeType.field_447) {
                    (var1_2 as
                        | {
                              // 854 obf: bootstrap._fue
                              method_1079: () => { gain: unknown };
                          }
                        | { method_353: () => number }
                        | undefined) = arg0[var2];
                    break;
                }
            }
            if (var1_2 !== undefined) {
                rampGain(
                    (
                        var1_2 as {
                            method_1079: () => {
                                gain: {
                                    // 854 obf: bootstrap.value
                                    value: unknown;

                                    // 854 mapped synthetic member
                                    cancelScheduledValues: (arg0: number) => void;

                                    // 854 obf: bootstrap.setValueAtTime
                                    setValueAtTime: (arg0: unknown, arg1: number) => void;

                                    // 854 obf: bootstrap.linearRampToValueAtTime
                                    linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                                };
                            };
                        }
                    ).method_1079().gain,
                    arg1
                );
            }
        }
    };

    // 854 obf: bootstrap.bzu._jzo
    Object.defineProperty(var5, 'method_1374', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0?: { method_1079: () => unknown }[],
            arg1?: {
                // 854 obf: bootstrap._ogi
                method_1380: () => { method_1079: () => unknown };
            }
        ) => {
            if (!var1) {
                return;
            }
            if (arg0 !== undefined) {
                let var1_2:
                    | {
                          // 854 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined = undefined;
                var1_2 = arg0[arg0.length - 1].method_1079() as
                    | {
                          // 854 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined;
                const var2_2 = method_7793();
                (var1_2!.connect as (arg0: typeof var2_2) => void)(var2_2);
                if (arg1 !== undefined) {
                    const var3 = arg1.method_1380();
                    (var2_2 as typeof var2_2 & { connect: (arg0: unknown) => void }).connect(var3.method_1079());
                } else {
                    (var2_2 as typeof var2_2 & { connect: (arg0: AudioDestinationNode) => void }).connect(var2!.destination);
                }
                const var4 = new AudioNodeHandle(AudioNodeType.field_451, var2_2);
                arg0.push(var4);
            }
        }
    });
    const method_7804 = (
        arg0: {
            // 854 obf: bootstrap._fue
            method_1079: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            arg0.method_1079() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                Q: { value: unknown };
            }
        ).Q.value = arg2;
        (
            arg0.method_1079() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                frequency: { value: unknown };
            }
        ).frequency.value = arg1;
        (
            arg0.method_1079() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                gain: { value: unknown };
            }
        ).gain.value = arg3;
    };
    var5.method_1375 = method_7804;
    const method_7805 = (
        arg0: {
            // 854 obf: bootstrap._myo
            method_352: (arg0: number) => {
                method_1370: () => number;
                method_1079: () => { gain: unknown };
                method_1371: (arg0: number) => void;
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
        const var1_2 = arg0.method_352(AudioNodeType.field_447);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1370();
            if (var2 !== arg1) {
                rampGain(
                    var1_2.method_1079().gain as {
                        // 854 obf: bootstrap.value
                        value: unknown;

                        // 854 mapped synthetic member
                        cancelScheduledValues: (arg0: number) => void;

                        // 854 obf: bootstrap.setValueAtTime
                        setValueAtTime: (arg0: unknown, arg1: number) => void;

                        // 854 obf: bootstrap.linearRampToValueAtTime
                        linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                    },
                    arg1,
                    arg2
                );
                var1_2.method_1371(arg1);
            }
        }
    };
    var5.method_1092 = method_7805;
    const method_7806 = (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1370: () => unknown };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_352(AudioNodeType.field_447);
        if (var1_2 !== undefined) {
            return var1_2.method_1370();
        }
    };
    var5.method_1399 = method_7806;
    const method_7807 = (
        arg0: {
            // 854 obf: bootstrap._myq
            method_354: (arg0: number) => { method_1079: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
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
        const var1_2 = arg0.method_354(AudioNodeType.field_451);
        if (var1_2 !== null && var1_2 != undefined) {
            for (let var2 = 0; var2 < var1_2.length; var2++) {
                (
                    var1_2[var2].method_1079() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        frequency: { value: unknown };
                    }
                ).frequency.value = arg1;
                (
                    var1_2[var2].method_1079() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & { Q: { value: unknown } }
                ).Q.value = arg2;
                (
                    var1_2[var2].method_1079() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        gain: { value: unknown };
                    }
                ).gain.value = arg3;
            }
        }
    };
    var5.method_1088 = method_7807;
    const method_7808 = (
        arg0: {
            // 854 obf: bootstrap._myo
            method_352: (arg0: number) => {
                method_1079: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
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
        const var1_2 = arg0.method_352(AudioNodeType.field_452);
        if (var1_2 !== null && var1_2 != undefined) {
            (
                var1_2.method_1079() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    frequency: { value: unknown };
                }
            ).frequency.value = arg1;
            (
                var1_2.method_1079() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    Q: { value: unknown };
                }
            ).Q.value = arg2;
            (
                var1_2.method_1079() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    gain: { value: unknown };
                }
            ).gain.value = arg3;
        }
    };
    var5.method_1089 = method_7808;
    const method_7809 = (
        arg0: {
            // 854 obf: bootstrap._myo
            method_352: (arg0: number) => {
                method_1370: () => unknown;
                method_1079: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1371: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_352(AudioNodeType.field_446);
        if (var1_2 !== null && var1_2 != undefined) {
            const var2 = var1_2.method_1370();
            if (var2 != arg1) {
                var1_2.method_1079().setPosition(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1371(arg1);
            }
        }
    };
    var5.method_1095 = method_7809;
    const method_7810 = (
        arg0?: {
            // 854 obf: bootstrap._myo
            method_352: (arg0: number) => {
                method_1370: () => unknown;
                method_1079: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1371: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_352(AudioNodeType.field_446);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1370();
            if (var2 !== arg1) {
                var1_2.method_1079().setVelocity?.(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1371(arg1);
            }
        }
    };
    var5.method_1096 = method_7810;
    const method_7811 = (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1079: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_352(AudioNodeType.field_446);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1079().distanceModel = 'exponential';
        }
    };
    var5.method_1400 = method_7811;
    const method_7812 = (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1079: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_352(AudioNodeType.field_446);
        if (var1_2 !== null && var1_2 !== undefined) {
            var1_2.method_1079().distanceModel = 'linear';
        }
    };
    var5.method_1097 = method_7812;
    const method_7813 = (arg0?: {
        // 854 obf: bootstrap._myo
        method_352: (arg0: number) => { method_1079: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_352(AudioNodeType.field_446);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1079().distanceModel = 'inverse';
        }
    };
    var5.method_1401 = method_7813;
    const method_7814 = (
        arg0: {
            // 854 obf: bootstrap._myo
            method_352: (arg0: number) => {
                method_1079: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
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
        const var1_2 = arg0.method_352(AudioNodeType.field_446);
        if (var1_2 !== undefined) {
            (
                var1_2.method_1079() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    refDistance: {} | null;
                }
            ).refDistance = arg1;
            (
                var1_2.method_1079() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    maxDistance: {} | null;
                }
            ).maxDistance = arg2;
            (
                var1_2.method_1079() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    rolloffFactor: unknown;
                }
            ).rolloffFactor = arg3;
        }
    };
    var5.method_1098 = method_7814;

    // 854 obf: bootstrap.bzu._kag
    var5.method_1087 = (
        arg0: {
            // 854 obf: bootstrap._myq
            method_354: (
                arg0: number
            ) => { method_1370: () => number; method_1079: () => { gain: unknown }; method_1371: (arg0: number) => void }[];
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
        const var1_2 = arg0.method_354(AudioNodeType.field_455);
        if (var1_2.length > 0) {
            for (let var2 = 0; var2 < arg1.length; var2++) {
                const var3 = var1_2[var2].method_1370();
                if (var3 !== arg1[var2]) {
                    rampGain(
                        var1_2[var2].method_1079().gain as {
                            // 854 obf: bootstrap.value
                            value: unknown;

                            // 854 mapped synthetic member
                            cancelScheduledValues: (arg0: number) => void;

                            // 854 obf: bootstrap.setValueAtTime
                            setValueAtTime: (arg0: unknown, arg1: number) => void;

                            // 854 obf: bootstrap.linearRampToValueAtTime
                            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                        },
                        arg1[var2],
                        arg3
                    );
                    var1_2[var2].method_1371(arg1[var2]);
                }
            }
        }
    };

    // 854 obf: bootstrap.bzu._kah
    var5.method_1093 = (arg0: {
        // 854 obf: bootstrap._myq
        method_354: (arg0: number) => { method_1079: () => { gain: unknown } }[];
    }): number => {
        const var1 = arg0.method_354(AudioNodeType.field_447);
        const var2 = arg0.method_354(AudioNodeType.field_455);
        let var3 = 1;
        if (var1 !== undefined) {
            for (let var4 = 0; var4 < var1.length; var4++) {
                var3 *= (var1[var4].method_1079().gain as { value: number }).value;
            }
        }
        if (var2 !== undefined) {
            let var5 = 0;
            for (let var6 = 0; var6 < var2.length; var6++) {
                var5 += (var2[var6].method_1079().gain as { value: number }).value;
            }
            var5 /= var2.length;
            var3 *= var5;
        }
        return var3;
    };
    const method_7815 = () => {
        let var1_2: number;

        if (!var1) {
            return;
        }
        if (var8 != undefined) {
            var8.method_1047();
        }
        for (let var2_2 = 0; var2_2 < var7.length; var2_2++) {
            if (var7[var2_2].length > 0) {
                let var3: boolean | number = false;
                for (var1_2 = 0; var1_2 < var7[var2_2].length; var1_2++) {
                    var7[var2_2][var1_2].method_1047();
                    var3 = +var3 | +var7[var2_2][var1_2].method_1086();
                }
                if (var3) {
                    var7[var2_2].sort(method_7822);
                }
                const var4_2 = 3;
                let var5 = false;
                var1_2 = var7[var2_2].length - 1;
                while (var5 == false) {
                    const var6_2 = var7[var2_2][var1_2].method_976();
                    const var7_2 = var7[var2_2][var1_2].method_1090();
                    if (var6_2 < 0) {
                        if (var7_2 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1043();
                            var7[var2_2][var1_2].method_3();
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
                        const var8_2 = var7[var2_2][var1_2].method_976();
                        const var9 = var7[var2_2][var1_2].method_1090();
                        if (var9 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1043();
                            var7[var2_2][var1_2].method_3();
                        }
                        var1_2--;
                    }
                }
            }
        }
        for (let index = 0; index < var6.length && active.size < decodeLimit; index++) {
            const request = var6[index];
            const voice = request.method_1389();
            if (active.has(voice)) {
                continue;
            }
            var6.splice(index--, 1);
            (active.set as ((arg0: typeof voice, arg1: typeof request) => ReturnType<typeof active.set>) & typeof active.set)(
                voice,
                request
            );
            void var2!
                .decodeAudioData(request.method_1391() as ArrayBuffer)
                .then(
                    (buffer: unknown) => {
                        if (var1) {
                            request.method_1392()(buffer);
                        }
                    },
                    (error: unknown) => {
                        if (var1) {
                            request.method_1393()?.(error);
                        }
                    }
                )
                .finally(() => active.delete(voice));
        }
    };
    var5.method_1402 = method_7815;
    const method_7816 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        const var1 = new AudioDecodeRequest();
        var1.method_1(arg0, arg1, arg2, arg3, arg4);
        (var6.push as ((arg0: typeof var1) => number) & typeof var6.push)(var1);
    };
    var5.decodeAudioData = method_7816;
    const method_7817 = (arg0: unknown): boolean => {
        for (let index = var6.length - 1; index >= 0; index--) {
            if (var6[index].method_1389() === arg0) {
                var6.splice(index, 1);
            }
        }
        return !active.has(arg0);
    };
    var5.method_1094 = method_7817;
    const method_7818 = (): number => {
        return active.size;
    };
    var5.method_1403 = method_7818;
    const gainRampSeconds = 0.005;
    function rampGain(
        gain: {
            // 854 obf: bootstrap.value
            value: unknown;

            // 854 mapped synthetic member
            cancelScheduledValues: (arg0: number) => void;

            // 854 obf: bootstrap.setValueAtTime
            setValueAtTime: (arg0: unknown, arg1: number) => void;

            // 854 obf: bootstrap.linearRampToValueAtTime
            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
        },
        target: number,
        seconds = gainRampSeconds
    ): void {
        const time = method_7819();
        const current = gain.value;
        gain.cancelScheduledValues(time);
        gain.setValueAtTime(current, time);
        gain.linearRampToValueAtTime(target, time + Math.max(gainRampSeconds, seconds));
    }

    method_7819 = (): number => var2!.currentTime;
    var5.method_1080 = method_7819;
    const method_7820 = (arg0: unknown) => active.get(arg0)?.method_1390();
    var5.method_1102 = method_7820;
    const method_7821 = (arg0: unknown[], arg1: unknown[]): void => {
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
    var5.method_1404 = method_7821;
    method_7822 = (arg0, arg1): number => {
        const var1 = arg0.method_976();
        const var2 = arg1.method_976();
        return var2 - var1;
    };

    const method_7823 = (arg0: {
        // 854 obf: bootstrap._ixu
        field_1439: number;
        // 854 obf: bootstrap._ixp
        field_1436: number[];
        // 854 obf: bootstrap._ixq
        field_1437: number;
        // 854 obf: bootstrap._ixs
        field_1438: number[];
    }) => {
        if (var1 === true) {
            return;
        }
        var8 = new AudioMixer();
        if (var8.method_1(var5) === false) {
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
        decodeLimit = Math.max(1, arg0.field_1439 || 1);
        const options = { capture: true, signal: listeners.signal };
        for (const event of ['pointerdown', 'pointerup', 'keydown', 'pageshow', 'focus']) {
            window.addEventListener(event, resumeAudio, options);
        }
        document.addEventListener('visibilitychange', resumeAudio, options);
        var5.field_1449 = var2;
        const var1_2 = arg0.field_1436[AudioChannelConstants.field_1106];
        const var2_2 = arg0.field_1436[AudioChannelConstants.field_1107];
        const var3 = arg0.field_1436[AudioChannelConstants.field_1108];
        const var4 = AudioChannelConstants.field_1109 + arg0.field_1437;
        var7 = new Array<
            {
                method_1047: () => void;
                method_1086: () => number;
                method_976: () => number;
                method_1090: () => number;
                method_1043: () => void;
                method_3: () => void;
                method_1091: () => number;
                method_1042: (arg0: unknown) => void;
                method_1: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1396: () => boolean;
                        releaseResources: () => unknown;
                        closeAudio: () => unknown;
                        method_1058: () => unknown;
                        method_1057: (arg0: unknown, arg1?: unknown) => unknown;
                        toRotationMat4: (arg0?: unknown) => unknown;
                        createPanner: () => unknown;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                        createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                        createGain: () => unknown;
                        method_1397: () => unknown;
                        method_1100: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: boolean,
                            arg5: number,
                            arg6: number,
                            arg7: unknown,
                            arg8: unknown,
                            arg9: unknown,
                            arg10: number
                        ) => unknown;
                        method_1099: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: boolean,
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
                        method_1101: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                        method_1398: (arg0: unknown, arg1: unknown) => unknown;
                        method_1081: (arg0: unknown, arg1: number) => unknown;
                        method_1078: (arg0?: unknown) => boolean;
                        method_1082: (arg0?: unknown) => boolean | undefined;
                        method_1083: (arg0?: unknown) => boolean | undefined;
                        method_1394: (arg0?: AudioBuss) => unknown;
                        method_1376: (arg0: unknown, arg1: number) => unknown;
                        method_1374: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_1375: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1092: (arg0: unknown, arg1: number, arg2: number) => unknown;
                        method_1399: (arg0?: unknown) => unknown;
                        method_1088: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1089: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1095: (arg0: unknown, arg1: unknown) => unknown;
                        method_1096: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_1400: (arg0?: unknown) => unknown;
                        method_1097: (arg0?: unknown) => unknown;
                        method_1401: (arg0?: unknown) => unknown;
                        method_1098: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1087: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                        method_1093: (arg0: unknown) => number;
                        method_1402: () => unknown;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1094: (arg0: unknown) => boolean;
                        method_1403: () => number;
                        method_1080: () => number;
                        method_1102: (arg0: unknown) => unknown;
                        method_1404: (arg0: unknown, arg1: unknown) => unknown;
                        field_1449: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }[]
        >(var4);
        (var7[AudioChannelConstants.field_1106] as
            | NonNullable<typeof var7>[number]
            | {
                  // 854 obf: bootstrap._bur
                  method_1047: () => void;

                  // 854 obf: bootstrap._uut
                  method_1086: () => number;

                  // 854 obf: bootstrap._dpn
                  method_976: () => number;

                  // 854 obf: bootstrap._uvg
                  method_1090: () => number;

                  // 854 obf: bootstrap._qih
                  method_1043: () => void;

                  // 854 obf: bootstrap._cws
                  method_3: () => void;

                  // 854 obf: bootstrap._uvh
                  method_1091: () => unknown;

                  // 854 obf: bootstrap._qif
                  method_1042: (arg0: unknown) => void;

                  // 854 obf: bootstrap._bg
                  method_1: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1396: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1058: () => undefined;
                          method_1057: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1397: () => undefined;
                          method_1100: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1381: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1099: (
                              arg0: {
                                  // 854 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1381: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 854 obf: bootstrap._kpd
                                  field_1127: unknown;
                                  // 854 obf: bootstrap._jyz
                                  field_1448: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1101: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 854 obf: bootstrap._fue
                                  method_1079: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1398: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1081: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1078: (arg0?: {
                              method_352: (arg0: unknown) => unknown;
                              method_354: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1082: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1083: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1394: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1376: (arg0: { method_353: unknown }[], arg1: number) => undefined;
                          method_1374: (arg0?: { method_1079: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1375: (
                              arg0: {
                                  // 854 obf: bootstrap._fue
                                  method_1079: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1092: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1399: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                          method_1088: (
                              arg0: { method_354: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1089: (
                              arg0: { method_352: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1095: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1096: (arg0?: { method_352: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1400: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                          method_1097: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                          method_1401: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                          method_1098: (
                              arg0: { method_352: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1087: (
                              arg0: { method_354: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1093: (arg0: { method_354: (arg0: unknown) => unknown }) => number;
                          method_1402: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1094: (arg0: unknown) => boolean;
                          method_1403: () => number;
                          method_1080: () => number;
                          method_1102: (arg0: unknown) => unknown;
                          method_1404: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1449: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 854 obf: bootstrap._bur
            method_1047: () => void;

            // 854 obf: bootstrap._uut
            method_1086: () => number;

            // 854 obf: bootstrap._dpn
            method_976: () => number;

            // 854 obf: bootstrap._uvg
            method_1090: () => number;

            // 854 obf: bootstrap._qih
            method_1043: () => void;

            // 854 obf: bootstrap._cws
            method_3: () => void;

            // 854 obf: bootstrap._uvh
            method_1091: () => number;

            // 854 obf: bootstrap._qif
            method_1042: (arg0: unknown) => void;

            // 854 obf: bootstrap._bg
            method_1: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1396: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1058: () => undefined;
                    method_1057: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1397: () => undefined;
                    method_1100: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1381: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1099: (
                        arg0: {
                            // 854 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1381: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 854 obf: bootstrap._kpd
                            field_1127: unknown;
                            // 854 obf: bootstrap._jyz
                            field_1448: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1101: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 854 obf: bootstrap._fue
                            method_1079: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1398: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1081: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1078: (arg0?: AudioNodeList) => boolean;
                    method_1082: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1083: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1394: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1376: (arg0: { method_353: unknown }[], arg1: number) => undefined;
                    method_1374: (arg0?: { method_1079: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1375: (
                        arg0: {
                            // 854 obf: bootstrap._fue
                            method_1079: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1092: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1399: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                    method_1088: (
                        arg0: { method_354: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1089: (
                        arg0: { method_352: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1095: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1096: (arg0?: { method_352: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1400: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                    method_1097: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                    method_1401: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                    method_1098: (
                        arg0: { method_352: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1087: (
                        arg0: { method_354: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1093: (arg0: { method_354: (arg0: unknown) => unknown }) => number;
                    method_1402: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1094: (arg0: unknown) => boolean;
                    method_1403: () => number;
                    method_1080: () => number;
                    method_1102: (arg0: unknown) => unknown;
                    method_1404: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1449: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var1_2);
        (var7[AudioChannelConstants.field_1107] as
            | NonNullable<typeof var7>[number]
            | {
                  // 854 obf: bootstrap._bur
                  method_1047: () => void;

                  // 854 obf: bootstrap._uut
                  method_1086: () => number;

                  // 854 obf: bootstrap._dpn
                  method_976: () => number;

                  // 854 obf: bootstrap._uvg
                  method_1090: () => number;

                  // 854 obf: bootstrap._qih
                  method_1043: () => void;

                  // 854 obf: bootstrap._cws
                  method_3: () => void;

                  // 854 obf: bootstrap._uvh
                  method_1091: () => unknown;

                  // 854 obf: bootstrap._qif
                  method_1042: (arg0: unknown) => void;

                  // 854 obf: bootstrap._bg
                  method_1: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1396: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1058: () => undefined;
                          method_1057: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1397: () => undefined;
                          method_1100: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1381: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1099: (
                              arg0: {
                                  // 854 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1381: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 854 obf: bootstrap._kpd
                                  field_1127: unknown;
                                  // 854 obf: bootstrap._jyz
                                  field_1448: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1101: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 854 obf: bootstrap._fue
                                  method_1079: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1398: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1081: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1078: (arg0?: {
                              method_352: (arg0: unknown) => unknown;
                              method_354: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1082: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1083: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1394: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1376: (arg0: { method_353: unknown }[], arg1: number) => undefined;
                          method_1374: (arg0?: { method_1079: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1375: (
                              arg0: {
                                  // 854 obf: bootstrap._fue
                                  method_1079: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1092: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1399: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                          method_1088: (
                              arg0: { method_354: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1089: (
                              arg0: { method_352: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1095: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1096: (arg0?: { method_352: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1400: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                          method_1097: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                          method_1401: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                          method_1098: (
                              arg0: { method_352: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1087: (
                              arg0: { method_354: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1093: (arg0: { method_354: (arg0: unknown) => unknown }) => number;
                          method_1402: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1094: (arg0: unknown) => boolean;
                          method_1403: () => number;
                          method_1080: () => number;
                          method_1102: (arg0: unknown) => unknown;
                          method_1404: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1449: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 854 obf: bootstrap._bur
            method_1047: () => void;

            // 854 obf: bootstrap._uut
            method_1086: () => number;

            // 854 obf: bootstrap._dpn
            method_976: () => number;

            // 854 obf: bootstrap._uvg
            method_1090: () => number;

            // 854 obf: bootstrap._qih
            method_1043: () => void;

            // 854 obf: bootstrap._cws
            method_3: () => void;

            // 854 obf: bootstrap._uvh
            method_1091: () => number;

            // 854 obf: bootstrap._qif
            method_1042: (arg0: unknown) => void;

            // 854 obf: bootstrap._bg
            method_1: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1396: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1058: () => undefined;
                    method_1057: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1397: () => undefined;
                    method_1100: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1381: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1099: (
                        arg0: {
                            // 854 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1381: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 854 obf: bootstrap._kpd
                            field_1127: unknown;
                            // 854 obf: bootstrap._jyz
                            field_1448: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1101: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 854 obf: bootstrap._fue
                            method_1079: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1398: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1081: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1078: (arg0?: AudioNodeList) => boolean;
                    method_1082: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1083: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1394: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1376: (arg0: { method_353: unknown }[], arg1: number) => undefined;
                    method_1374: (arg0?: { method_1079: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1375: (
                        arg0: {
                            // 854 obf: bootstrap._fue
                            method_1079: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1092: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1399: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                    method_1088: (
                        arg0: { method_354: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1089: (
                        arg0: { method_352: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1095: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1096: (arg0?: { method_352: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1400: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                    method_1097: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                    method_1401: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                    method_1098: (
                        arg0: { method_352: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1087: (
                        arg0: { method_354: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1093: (arg0: { method_354: (arg0: unknown) => unknown }) => number;
                    method_1402: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1094: (arg0: unknown) => boolean;
                    method_1403: () => number;
                    method_1080: () => number;
                    method_1102: (arg0: unknown) => unknown;
                    method_1404: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1449: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var2_2);
        (var7[AudioChannelConstants.field_1108] as
            | NonNullable<typeof var7>[number]
            | {
                  // 854 obf: bootstrap._bur
                  method_1047: () => void;

                  // 854 obf: bootstrap._uut
                  method_1086: () => number;

                  // 854 obf: bootstrap._dpn
                  method_976: () => number;

                  // 854 obf: bootstrap._uvg
                  method_1090: () => number;

                  // 854 obf: bootstrap._qih
                  method_1043: () => void;

                  // 854 obf: bootstrap._cws
                  method_3: () => void;

                  // 854 obf: bootstrap._uvh
                  method_1091: () => unknown;

                  // 854 obf: bootstrap._qif
                  method_1042: (arg0: unknown) => void;

                  // 854 obf: bootstrap._bg
                  method_1: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1396: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1058: () => undefined;
                          method_1057: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1397: () => undefined;
                          method_1100: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1381: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1099: (
                              arg0: {
                                  // 854 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1381: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 854 obf: bootstrap._kpd
                                  field_1127: unknown;
                                  // 854 obf: bootstrap._jyz
                                  field_1448: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1101: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 854 obf: bootstrap._fue
                                  method_1079: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1398: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1081: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1078: (arg0?: {
                              method_352: (arg0: unknown) => unknown;
                              method_354: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1082: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1083: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1394: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1376: (arg0: { method_353: unknown }[], arg1: number) => undefined;
                          method_1374: (arg0?: { method_1079: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1375: (
                              arg0: {
                                  // 854 obf: bootstrap._fue
                                  method_1079: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1092: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1399: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                          method_1088: (
                              arg0: { method_354: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1089: (
                              arg0: { method_352: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1095: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1096: (arg0?: { method_352: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1400: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                          method_1097: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                          method_1401: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                          method_1098: (
                              arg0: { method_352: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1087: (
                              arg0: { method_354: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1093: (arg0: { method_354: (arg0: unknown) => unknown }) => number;
                          method_1402: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1094: (arg0: unknown) => boolean;
                          method_1403: () => number;
                          method_1080: () => number;
                          method_1102: (arg0: unknown) => unknown;
                          method_1404: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1449: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 854 obf: bootstrap._bur
            method_1047: () => void;

            // 854 obf: bootstrap._uut
            method_1086: () => number;

            // 854 obf: bootstrap._dpn
            method_976: () => number;

            // 854 obf: bootstrap._uvg
            method_1090: () => number;

            // 854 obf: bootstrap._qih
            method_1043: () => void;

            // 854 obf: bootstrap._cws
            method_3: () => void;

            // 854 obf: bootstrap._uvh
            method_1091: () => number;

            // 854 obf: bootstrap._qif
            method_1042: (arg0: unknown) => void;

            // 854 obf: bootstrap._bg
            method_1: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1396: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1058: () => undefined;
                    method_1057: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1397: () => undefined;
                    method_1100: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1381: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1099: (
                        arg0: {
                            // 854 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1381: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 854 obf: bootstrap._kpd
                            field_1127: unknown;
                            // 854 obf: bootstrap._jyz
                            field_1448: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1101: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 854 obf: bootstrap._fue
                            method_1079: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1398: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1081: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1078: (arg0?: AudioNodeList) => boolean;
                    method_1082: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1083: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1394: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1376: (arg0: { method_353: unknown }[], arg1: number) => undefined;
                    method_1374: (arg0?: { method_1079: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1375: (
                        arg0: {
                            // 854 obf: bootstrap._fue
                            method_1079: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1092: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1399: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                    method_1088: (
                        arg0: { method_354: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1089: (
                        arg0: { method_352: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1095: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1096: (arg0?: { method_352: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1400: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                    method_1097: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                    method_1401: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                    method_1098: (
                        arg0: { method_352: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1087: (
                        arg0: { method_354: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1093: (arg0: { method_354: (arg0: unknown) => unknown }) => number;
                    method_1402: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1094: (arg0: unknown) => boolean;
                    method_1403: () => number;
                    method_1080: () => number;
                    method_1102: (arg0: unknown) => unknown;
                    method_1404: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1449: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var3);
        for (let var5_2 = 0; var5_2 < arg0.field_1437; var5_2++) {
            (var7[AudioChannelConstants.field_1109 + var5_2] as
                | NonNullable<typeof var7>[number]
                | {
                      // 854 obf: bootstrap._bur
                      method_1047: () => void;

                      // 854 obf: bootstrap._uut
                      method_1086: () => number;

                      // 854 obf: bootstrap._dpn
                      method_976: () => number;

                      // 854 obf: bootstrap._uvg
                      method_1090: () => number;

                      // 854 obf: bootstrap._qih
                      method_1043: () => void;

                      // 854 obf: bootstrap._cws
                      method_3: () => void;

                      // 854 obf: bootstrap._uvh
                      method_1091: () => unknown;

                      // 854 obf: bootstrap._qif
                      method_1042: (arg0: unknown) => void;

                      // 854 obf: bootstrap._bg
                      method_1: (
                          arg0: number,
                          arg1: number,
                          arg2: {
                              method_1396: () => boolean;
                              releaseResources: () => void;
                              closeAudio: () => void;
                              method_1058: () => undefined;
                              method_1057: (arg0: unknown, arg1?: unknown) => undefined;
                              toRotationMat4: (arg0?: unknown) => undefined;
                              createPanner: () => undefined;
                              createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                              createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                              createGain: () => undefined;
                              method_1397: () => undefined;
                              method_1100: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: boolean,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_1381: () => unknown },
                                  arg8: unknown,
                                  arg9: unknown,
                                  arg10: unknown
                              ) => null | undefined;
                              method_1099: (
                                  arg0: {
                                      // 854 obf: bootstrap.numberOfChannels
                                      numberOfChannels: number;
                                  },
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: boolean,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_1381: () => unknown },
                                  arg8: unknown,
                                  arg9: {
                                      // 854 obf: bootstrap._kpd
                                      field_1127: unknown;
                                      // 854 obf: bootstrap._jyz
                                      field_1448: number;
                                  },
                                  arg10: unknown,
                                  arg11: unknown,
                                  arg12?: unknown,
                                  arg13?: unknown,
                                  arg14?: unknown
                              ) => undefined;
                              method_1101: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: {
                                      // 854 obf: bootstrap._fue
                                      method_1079: () => unknown;
                                  },
                                  arg4: unknown,
                                  arg5: unknown
                              ) => undefined;
                              method_1398: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                              method_1081: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number) => undefined;
                              method_1078: (arg0?: {
                                  method_352: (arg0: unknown) => unknown;
                                  method_354: (arg0: unknown) => unknown;
                              }) => boolean;
                              method_1082: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1083: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1394: (arg0?: AudioBuss) => unknown[] | undefined;
                              method_1376: (arg0: { method_353: unknown }[], arg1: number) => undefined;
                              method_1374: (arg0?: { method_1079: unknown }[], arg1?: AudioBuss) => undefined;
                              method_1375: (
                                  arg0: {
                                      // 854 obf: bootstrap._fue
                                      method_1079: () => unknown;
                                  },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => void;
                              method_1092: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                              method_1399: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                              method_1088: (
                                  arg0: { method_354: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1089: (
                                  arg0: { method_352: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1095: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                              method_1096: (arg0?: { method_352: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                              method_1400: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                              method_1097: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                              method_1401: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                              method_1098: (
                                  arg0: { method_352: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1087: (
                                  arg0: { method_354: (arg0: unknown) => unknown },
                                  arg1: number[],
                                  arg2: unknown,
                                  arg3: number
                              ) => undefined;
                              method_1093: (arg0: { method_354: (arg0: unknown) => unknown }) => number;
                              method_1402: () => undefined;
                              decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                              method_1094: (arg0: unknown) => boolean;
                              method_1403: () => number;
                              method_1080: () => number;
                              method_1102: (arg0: unknown) => unknown;
                              method_1404: (arg0: unknown[], arg1: unknown[]) => void;
                              field_1449: AudioContext | undefined;
                          },
                          arg3: boolean
                      ) => void;
                  }[]) = new Array<{
                // 854 obf: bootstrap._bur
                method_1047: () => void;

                // 854 obf: bootstrap._uut
                method_1086: () => number;

                // 854 obf: bootstrap._dpn
                method_976: () => number;

                // 854 obf: bootstrap._uvg
                method_1090: () => number;

                // 854 obf: bootstrap._qih
                method_1043: () => void;

                // 854 obf: bootstrap._cws
                method_3: () => void;

                // 854 obf: bootstrap._uvh
                method_1091: () => number;

                // 854 obf: bootstrap._qif
                method_1042: (arg0: unknown) => void;

                // 854 obf: bootstrap._bg
                method_1: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1396: () => boolean;
                        releaseResources: () => void;
                        closeAudio: () => void;
                        method_1058: () => undefined;
                        method_1057: (arg0: unknown, arg1?: unknown) => undefined;
                        toRotationMat4: (arg0?: unknown) => undefined;
                        createPanner: () => undefined;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                        createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                        createGain: () => undefined;
                        method_1397: () => undefined;
                        method_1100: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: boolean,
                            arg5: number,
                            arg6: number,
                            arg7: { method_1381: () => unknown },
                            arg8: unknown,
                            arg9: unknown,
                            arg10: number
                        ) => null | undefined;
                        method_1099: (
                            arg0: {
                                // 854 obf: bootstrap.numberOfChannels
                                numberOfChannels: number;
                            },
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: boolean,
                            arg5: number,
                            arg6: number,
                            arg7: { method_1381: () => unknown },
                            arg8: unknown,
                            arg9: {
                                // 854 obf: bootstrap._kpd
                                field_1127: unknown;
                                // 854 obf: bootstrap._jyz
                                field_1448: number;
                            },
                            arg10: number,
                            arg11: unknown,
                            arg12?: unknown,
                            arg13?: unknown,
                            arg14?: unknown
                        ) => undefined;
                        method_1101: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: {
                                // 854 obf: bootstrap._fue
                                method_1079: () => unknown;
                            },
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;
                        method_1398: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                        method_1081: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number) => undefined;
                        method_1078: (arg0?: AudioNodeList) => boolean;
                        method_1082: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1083: (arg0?: { method_352: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1394: (arg0?: AudioBuss) => unknown[] | undefined;
                        method_1376: (arg0: { method_353: unknown }[], arg1: number) => undefined;
                        method_1374: (arg0?: { method_1079: unknown }[], arg1?: AudioBuss) => undefined;
                        method_1375: (
                            arg0: {
                                // 854 obf: bootstrap._fue
                                method_1079: () => unknown;
                            },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => void;
                        method_1092: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                        method_1399: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                        method_1088: (
                            arg0: { method_354: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1089: (
                            arg0: { method_352: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1095: (arg0: { method_352: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                        method_1096: (arg0?: { method_352: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                        method_1400: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                        method_1097: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                        method_1401: (arg0?: { method_352: (arg0: unknown) => unknown }) => undefined;
                        method_1098: (
                            arg0: { method_352: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1087: (
                            arg0: { method_354: (arg0: unknown) => unknown },
                            arg1: number[],
                            arg2: unknown,
                            arg3: number
                        ) => undefined;
                        method_1093: (arg0: { method_354: (arg0: unknown) => unknown }) => number;
                        method_1402: () => undefined;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                        method_1094: (arg0: unknown) => boolean;
                        method_1403: () => number;
                        method_1080: () => number;
                        method_1102: (arg0: unknown) => unknown;
                        method_1404: (arg0: unknown[], arg1: unknown[]) => void;
                        field_1449: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }>(arg0.field_1438[var5_2]);
        }
        for (let var6 = 0; var6 < var4; var6++) {
            const var7_2 = var7[var6];
            for (let var8_2 = 0; var8_2 < var7_2.length; var8_2++) {
                let var9 = var6;
                if (var9 >= AudioChannelConstants.field_1109) {
                    var9 = AudioChannelConstants.field_1110;
                }
                (var7_2[var8_2] as NonNullable<typeof var7_2>[number] | VoiceInstance) = VoiceInstance();
                (var7_2[var8_2].method_1 as (arg0: number, arg1: number, arg2: typeof var5, arg3: boolean) => void)(3, var9, var5, false);
            }
        }
        var1 = true;
    };
    if (arg0.field_1447 !== undefined) {
        method_7823(arg0.field_1447);
    }
    return var5;
};
