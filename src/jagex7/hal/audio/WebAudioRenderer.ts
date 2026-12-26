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

// 831 obf: bootstrap.bzn
export interface WebAudioRenderer {
    // 831 obf: bootstrap.bzn._kbd
    method_1318: () => boolean;

    // 831 obf: bootstrap.bzn._gkw
    releaseResources: () => void;

    // 831 obf: bootstrap._ekk
    closeAudio: () => void;

    // 831 obf: bootstrap.bzn._kbf
    method_1243: () =>
        | {
              // 831 obf: bootstrap._bvb
              method_1177: () => void;

              // 831 obf: bootstrap._bg
              method_21: (arg0: {
                  method_1318: () => boolean;
                  releaseResources: () => void;
                  closeAudio: () => void;
                  method_1243: () => undefined;
                  method_1242: (arg0: unknown, arg1?: unknown) => undefined;
                  toRotationMat4: (arg0?: unknown) => undefined;
                  createPanner: () => undefined;
                  createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                  createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                  createGain: () => undefined;
                  method_1319: () => undefined;
                  method_1312: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: boolean,
                      arg5: number,
                      arg6: number,
                      arg7: { method_1170: () => unknown },
                      arg8: unknown,
                      arg9: unknown,
                      arg10: number
                  ) => null | undefined;
                  method_1311: (
                      arg0: {
                          // 831 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;
                      },
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: boolean,
                      arg5: number,
                      arg6: number,
                      arg7: { method_1170: () => unknown },
                      arg8: unknown,
                      arg9: {
                          // 831 obf: bootstrap._krk
                          field_1746: unknown;
                          // 831 obf: bootstrap._kbl
                          field_1754: number;
                      },
                      arg10: number,
                      arg11: unknown,
                      arg12?: unknown,
                      arg13?: unknown,
                      arg14?: unknown
                  ) => undefined;
                  method_1313: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: {
                          // 831 obf: bootstrap._fwu
                          method_1290: () => unknown;
                      },
                      arg4: unknown,
                      arg5: unknown
                  ) => undefined;
                  method_1320: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                  method_1294: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number) => undefined;
                  method_1293: (arg0?: AudioNodeList) => boolean;
                  method_1295: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1296: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1178: (arg0?: AudioBuss) => unknown[] | undefined;
                  method_1165: (arg0: { method_1163: unknown }[], arg1: number) => undefined;
                  method_1162: (arg0?: { method_1290: unknown }[], arg1?: AudioBuss) => undefined;
                  method_1164: (
                      arg0: {
                          // 831 obf: bootstrap._fwu
                          method_1290: () => unknown;
                      },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => void;
                  method_1304: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                  method_1321: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                  method_1300: (
                      arg0: { method_1289: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1301: (
                      arg0: { method_1288: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1307: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                  method_1308: (arg0?: { method_1288: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                  method_1322: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                  method_1309: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                  method_1323: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                  method_1310: (
                      arg0: { method_1288: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1299: (
                      arg0: { method_1289: (arg0: unknown) => unknown },
                      arg1: number[],
                      arg2: unknown,
                      arg3: number
                  ) => undefined;
                  method_1305: (arg0: { method_1289: (arg0: unknown) => unknown }) => number;
                  method_1324: () => undefined;
                  decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                  method_1306: (arg0: unknown) => boolean;
                  method_1325: () => number;
                  method_1161: () => number;
                  method_1314: (arg0: unknown) => unknown;
                  method_1326: (arg0: unknown[], arg1: unknown[]) => void;
                  field_1755: AudioContext | undefined;
              }) => boolean;
          }
        | undefined;

    // 831 obf: bootstrap.bzn._kbg
    method_1242: (arg0: unknown, arg1?: unknown) => unknown;

    // 831 obf: bootstrap.bzn._eku
    toRotationMat4: (arg0?: unknown) => unknown;

    // 831 obf: bootstrap.bzn.createPanner
    createPanner: () => PannerNode | undefined;

    // 831 obf: bootstrap.bzn.createChannelSplitter
    createChannelSplitter: (arg0: number, arg1?: unknown) => ChannelSplitterNode | undefined;

    // 831 obf: bootstrap.bzn.createChannelMerger
    createChannelMerger: (arg0: number, arg1?: unknown) => ChannelMergerNode | undefined;

    // 831 obf: bootstrap.bzn.createGain
    createGain: () => unknown;

    // 831 obf: bootstrap.bzn._kbh
    method_1319: () =>
        | {
              // 831 obf: bootstrap.type
              type: string;
              // 831 obf: bootstrap.frequency
              frequency: { value: number };
          }
        | undefined;

    // 831 obf: bootstrap.bzn._kbk
    method_1312: (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 831 obf: bootstrap._ogx
            method_1170: () => { method_1290: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => null | undefined;

    // 831 obf: bootstrap.bzn._kbm
    method_1311: (
        arg0: {
            // 831 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 831 obf: bootstrap._ogx
            method_1170: () => { method_1290: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 831 obf: bootstrap._krk
            field_1746: unknown;
            // 831 obf: bootstrap._kbl
            field_1754: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;

    // 831 obf: bootstrap.bzn._kbo
    method_1313: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._fwu
            method_1290: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 831 obf: bootstrap.bzn._kbq
    method_1320: (
        arg0: {
            // 831 obf: bootstrap._nab
            method_1288: (arg0: number) => { method_1290: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => void;

    // 831 obf: bootstrap.bzn._kbr
    method_1294: (
        arg0: {
            // 831 obf: bootstrap._nab
            method_1288: (
                arg0: number
            ) =>
                | { method_1290: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1290: () => { gain: unknown } };
        },
        arg1: number
    ) => void;

    // 831 obf: bootstrap.bzn._kbt
    method_1293: (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1290: () => { field_1747: number } } | { method_1290: () => { gain: { value: unknown } } };

        // 831 obf: bootstrap._nad
        method_1289: (arg0: number) => { method_1290: () => { gain: unknown } }[];
    }) => boolean;

    // 831 obf: bootstrap.bzn._kbu
    method_1295: (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1290: () => { field_1747: number } };
    }) => boolean | undefined;

    // 831 obf: bootstrap.bzn._kbw
    method_1296: (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1290: () => { field_1747: number } };
    }) => boolean | undefined;

    // 831 obf: bootstrap.bzn._kby
    method_1178: (arg0?: AudioBuss) => unknown[] | undefined;

    // 831 obf: bootstrap.bzn._kbz
    method_1165: (arg0: { method_1163: () => number }[], arg1: number) => void;

    // 831 obf: bootstrap.bzn._kcb
    method_1162: (
        arg0?: { method_1290: () => unknown }[],
        arg1?: {
            // 831 obf: bootstrap._ogw
            method_1169: () => { method_1290: () => unknown };
        }
    ) => undefined;

    // 831 obf: bootstrap.bzn._kcd
    method_1164: (
        arg0: {
            // 831 obf: bootstrap._fwu
            method_1290: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 831 obf: bootstrap.bzn._kce
    method_1304: (
        arg0: {
            // 831 obf: bootstrap._nab
            method_1288: (arg0: number) => {
                method_1291: () => number;
                method_1290: () => { gain: unknown };
                method_1292: (arg0: number) => void;
            };
        },
        arg1: number,
        arg2: number
    ) => void;

    // 831 obf: bootstrap.bzn._kcg
    method_1321: (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1291: () => unknown };
    }) => unknown;

    // 831 obf: bootstrap.bzn._kch
    method_1300: (
        arg0: {
            // 831 obf: bootstrap._nad
            method_1289: (arg0: number) => { method_1290: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 831 obf: bootstrap.bzn._kci
    method_1301: (
        arg0: {
            // 831 obf: bootstrap._nab
            method_1288: (arg0: number) => {
                method_1290: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 831 obf: bootstrap.bzn._kcj
    method_1307: (
        arg0: {
            // 831 obf: bootstrap._nab
            method_1288: (arg0: number) => {
                method_1291: () => unknown;
                method_1290: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1292: (arg0: unknown[]) => void;
            };
        },
        arg1: unknown[]
    ) => void;

    // 831 obf: bootstrap.bzn._kcl
    method_1308: (
        arg0?: {
            // 831 obf: bootstrap._nab
            method_1288: (arg0: number) => {
                method_1291: () => unknown;
                method_1290: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1292: (arg0: unknown[]) => void;
            };
        },
        arg1?: unknown[]
    ) => void;

    // 831 obf: bootstrap.bzn._kcm
    method_1322: (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1290: () => { distanceModel: string } };
    }) => void;

    // 831 obf: bootstrap.bzn._kco
    method_1309: (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1290: () => { distanceModel: string } };
    }) => void;

    // 831 obf: bootstrap.bzn._kcq
    method_1323: (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1290: () => { distanceModel: string } };
    }) => void;

    // 831 obf: bootstrap.bzn._kcr
    method_1310: (
        arg0: {
            // 831 obf: bootstrap._nab
            method_1288: (arg0: number) => {
                method_1290: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 831 obf: bootstrap.bzn._kct
    method_1299: (
        arg0: {
            // 831 obf: bootstrap._nad
            method_1289: (
                arg0: number
            ) => { method_1291: () => number; method_1290: () => { gain: unknown }; method_1292: (arg0: number) => void }[];
        },
        arg1: number[],
        arg2: unknown,
        arg3: number
    ) => void;

    // 831 obf: bootstrap.bzn._kcv
    method_1305: (arg0: {
        // 831 obf: bootstrap._nad
        method_1289: (arg0: number) => { method_1290: () => { gain: unknown } }[];
    }) => number;

    // 831 obf: bootstrap.bzn._ekg
    method_1324: () => void;

    // 831 obf: bootstrap.bzn.decodeAudioData
    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 831 obf: bootstrap.bzn._kcx
    method_1306: (arg0: unknown) => boolean;

    // 831 obf: bootstrap.bzn._kcz
    method_1325: () => number;

    // 831 obf: bootstrap.bzn._kdb
    method_1161: () => number;

    // 831 obf: bootstrap.bzn._kdd
    method_1314: (arg0: unknown) => unknown;

    // 831 obf: bootstrap.bzn._eki
    method_1326: (arg0: unknown[], arg1: unknown[]) => void;
    // 831 obf: bootstrap.bzn._kdf
    field_1755: AudioContext | undefined;
}

// 831 obf: bootstrap.bzn.a
// 831 obf: bootstrap.bzn
export const WebAudioRenderer = (arg0: {
    // 831 obf: bootstrap._ekf
    field_1749: { field_1750: number; field_1751: number[]; field_1752: number; field_1753: number[] };
}) => {
    let var1: boolean;
    let var2: AudioContext | undefined;
    let method_7760: () => number;
    let method_7763: (
        arg0: {
            // 831 obf: bootstrap._drr
            method_1227: () => number;
        },
        arg1: {
            // 831 obf: bootstrap._drr
            method_1227: () => number;
        }
    ) => number;

    var1 = false;
    var2 = undefined;
    const var6: {
        method_1283: () => unknown;
        method_1285: () => unknown;
        method_1286: () => (arg0: unknown) => void;
        method_1287: () => (arg0: unknown) => void;
    }[] = [];
    const active = new Map<unknown, AudioDecodeRequest>();
    const listeners = new AbortController();
    let decodeLimit = 1;
    let var7: {
        method_1177: () => void;
        method_1298: () => number;
        method_1227: () => number;
        method_1302: () => number;
        method_1229: () => void;
        method_23: () => void;
        method_1303: () => number;
        method_1228: (arg0: unknown) => void;
        method_21: (
            arg0: number,
            arg1: number,
            arg2: {
                method_1318: () => boolean;
                releaseResources: () => unknown;
                closeAudio: () => unknown;
                method_1243: () => unknown;
                method_1242: (arg0: unknown, arg1?: unknown) => unknown;
                toRotationMat4: (arg0?: unknown) => unknown;
                createPanner: () => unknown;
                createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                createGain: () => unknown;
                method_1319: () => unknown;
                method_1312: (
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
                method_1311: (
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
                method_1313: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                method_1320: (arg0: unknown, arg1: unknown) => unknown;
                method_1294: (arg0: unknown, arg1: number) => unknown;
                method_1293: (arg0?: unknown) => boolean;
                method_1295: (arg0?: unknown) => boolean | undefined;
                method_1296: (arg0?: unknown) => boolean | undefined;
                method_1178: (arg0?: AudioBuss) => unknown;
                method_1165: (arg0: unknown, arg1: number) => unknown;
                method_1162: (arg0?: unknown, arg1?: unknown) => unknown;
                method_1164: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1304: (arg0: unknown, arg1: number, arg2: number) => unknown;
                method_1321: (arg0?: unknown) => unknown;
                method_1300: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1301: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1307: (arg0: unknown, arg1: unknown) => unknown;
                method_1308: (arg0?: unknown, arg1?: unknown) => unknown;
                method_1322: (arg0?: unknown) => unknown;
                method_1309: (arg0?: unknown) => unknown;
                method_1323: (arg0?: unknown) => unknown;
                method_1310: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1299: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                method_1305: (arg0: unknown) => number;
                method_1324: () => unknown;
                decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                method_1306: (arg0: unknown) => boolean;
                method_1325: () => number;
                method_1161: () => number;
                method_1314: (arg0: unknown) => unknown;
                method_1326: (arg0: unknown, arg1: unknown) => unknown;
                field_1755: AudioContext | undefined;
            },
            arg3: boolean
        ) => void;
    }[][];
    let var8: AudioMixer;

    const method_7729 = (): void => {
        listeners.abort();
        var1 = false;
        var6.length = 0;
        active.clear();
        if (var2 && var2.state !== 'closed') {
            void var2.close().catch(() => {});
        }
    };

    function resumeAudio(event: {
        // 831 obf: bootstrap.type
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

    const method_7730 = () => {
        if (!var1) {
            return undefined;
        }
        const var1_2 = var2!.createPanner();
        var1_2.panningModel = 'equalpower';
        return var1_2;
    };

    const method_7731 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelSplitter(arg0);
    };

    const method_7732 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelMerger(arg0);
    };

    const method_7733 = () => {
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

    const method_7734 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 831 obf: bootstrap.type
            type: string;
            // 831 obf: bootstrap.frequency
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
        // 831 obf: bootstrap.bzn._kbd
        method_1318(): boolean {
            return var1;
        },
        releaseResources: method_7729,
        closeAudio: method_7729,

        // 831 obf: bootstrap.bzn._kbf
        method_1243() {
            if (!var1) {
                return undefined;
            }
            return var8;
        },

        // 831 obf: bootstrap.bzn._kbg
        method_1242(arg0: unknown, arg1?: unknown) {
            if (!var1) {
                return undefined;
            }
            if (arg1 === undefined || arg1 === null) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var7.length; var1_2++) {
                if (var7[var1_2].length > 0) {
                    const var2 = var7[var1_2][0];
                    if (var2.method_1303() !== arg0) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1302();
                        if (var5 === VoiceState.field_1627) {
                            var4.method_1228(arg1);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },

        // 831 obf: bootstrap.bzn._eku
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
                    if (var2.method_1303() !== AudioChannelConstants.field_1708) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1302();
                        if (var5 === VoiceState.field_1627) {
                            var4.method_1228(arg0);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },
        createPanner: method_7730,
        createChannelSplitter: method_7731,
        createChannelMerger: method_7732,
        createGain: method_7733,
        method_1319: method_7734
    } as WebAudioRenderer;

    const method_7735 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 831 obf: bootstrap.type
            type: string;
            // 831 obf: bootstrap.frequency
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
    var5.method_1319 = method_7734;
    const method_7736 = (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 831 obf: bootstrap._ogx
            method_1170: () => { method_1290: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => {
        let var1_2:
            | {
                  // 831 obf: bootstrap.connect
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
        const var2_2 = method_7733();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg7.method_1170().method_1290());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7760());
        if (arg9) {
            (var1_2 as
                | {
                      // 831 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7730();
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
        (var3_2 as typeof var3_2 & { field_1748: unknown }).field_1748 = arg1;
        (var3_2 as typeof var3_2 & { endTime: number }).endTime = arg2;
        if (arg2 >= 0 && arg4) {
            if (var3_2.stop !== undefined) {
                var3_2.stop(arg2);
            } else {
                (var3_2 as typeof var3_2 & { noteOff: (arg0: number) => void }).noteOff(arg2);
            }
        }
        const var4: unknown[] = [];
        const var5 = new AudioNodeHandle(AudioNodeType.field_1559, var2_2);
        const var6 = new AudioNodeHandle(AudioNodeType.field_1557, var3_2);
        var5.method_1292(arg8);
        var4.push(var5);
        if (arg9) {
            const var7 = new AudioNodeHandle(AudioNodeType.field_1558, var1_2);
            var4.push(var7);
        }
        var4.push(var6);
        return new AudioNodeList(var4 as { method_1163: () => unknown }[]);
    };
    var5.method_1312 = method_7736 as (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 831 obf: bootstrap._ogx
            method_1170: () => { method_1290: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: unknown
    ) => null | undefined;
    const method_7737 = (
        arg0: {
            // 831 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 831 obf: bootstrap._ogx
            method_1170: () => { method_1290: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 831 obf: bootstrap._krk
            field_1746: unknown;
            // 831 obf: bootstrap._kbl
            field_1754: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => {
        let var1_2:
            | {
                  // 831 obf: bootstrap.connect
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
        const var3_2 = method_7733();
        const var4 = method_7734();
        if (arg11) {
            (var1_2 as
                | {
                      // 831 obf: bootstrap.connect
                      connect: (arg0: unknown) => void;
                  }
                | {
                      // 831 obf: bootstrap.type
                      type: string;
                      // 831 obf: bootstrap.frequency
                      frequency: { value: number };
                  }
                | undefined) = method_7735();
            var1_2!.connect(arg7.method_1170().method_1290());
            (
                var4 as typeof var4 & {
                    connect: (
                        arg0:
                            | {
                                  // 831 obf: bootstrap.connect
                                  connect: (arg0: unknown) => void;
                              }
                            | undefined
                    ) => void;
                }
            ).connect(var1_2);
        } else {
            (var4 as typeof var4 & { connect: (arg0: unknown) => void }).connect(arg7.method_1170().method_1290());
        }
        (
            var3_2 as {
                connect: (
                    arg0:
                        | {
                              // 831 obf: bootstrap.type
                              type: string;
                              // 831 obf: bootstrap.frequency
                              frequency: { value: number };
                          }
                        | undefined
                ) => void;
            }
        ).connect(var4);
        (var3_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7760());
        const var5 = arg9.field_1746 ? 2 : arg0.numberOfChannels;
        const var6 = 2;
        arg9.field_1754 = var6;
        const var7 = method_7731(var6);
        const var8 = method_7732(var6);
        const var9: unknown[] = [];
        let var10_2 = 0;
        for (let var11_2 = 0; var11_2 < var6; var11_2++) {
            const var12_2 = method_7733();
            (
                var7!.connect as ((arg0: AudioNode | AudioParam, arg1: number, arg2: number) => AudioNode & void) &
                    typeof ChannelSplitterNode.prototype.connect
            )(var12_2 as AudioNode | AudioParam, var10_2, 0);
            (var12_2 as { connect: (arg0: ChannelMergerNode | undefined, arg1: number, arg2: number) => void }).connect(var8, 0, var11_2);
            (var12_2 as { gain: { setValueAtTime: (arg0: number, arg1: number) => void } }).gain.setValueAtTime(0, method_7760());
            var9.push(var12_2);
            ++var10_2;
            if (var10_2 >= var5) {
                var10_2 = var5 - 1;
            }
        }
        let var13_2:
            | {
                  // 831 obf: bootstrap.connect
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
        if (arg9.field_1746) {
            (var13_2 as
                | {
                      // 831 obf: bootstrap.connect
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
                | undefined) = method_7730();
            (var13_2!.connect as (arg0: typeof var7) => void)(var7);
        }
        (var8!.connect as (arg0: AudioNode | AudioParam) => AudioNode & void)(var3_2 as AudioNode | AudioParam);
        const var14_2 = var2.createBufferSource();
        (var14_2.buffer as
            | AudioBuffer
            | {
                  // 831 obf: bootstrap.numberOfChannels
                  numberOfChannels: number;
              }
            | null) = arg0;
        (
            var14_2.connect as ((
                arg0:
                    | ChannelSplitterNode
                    | {
                          // 831 obf: bootstrap.connect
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
        const var16 = new AudioNodeHandle(AudioNodeType.field_1563, var4);
        if (arg11) {
            var2_2 = new AudioNodeHandle(AudioNodeType.field_1564, var1_2);
        }
        const var17 = new AudioNodeHandle(AudioNodeType.field_1559, var3_2);
        const var18 = new AudioNodeHandle(AudioNodeType.field_1557, var14_2);
        const var19 = new AudioNodeHandle(AudioNodeType.field_1565, var7);
        const var20 = new AudioNodeHandle(AudioNodeType.field_1566, var8);
        if (var13_2 !== undefined) {
            const var21 = new AudioNodeHandle(AudioNodeType.field_1558, var13_2);
            var15_2.push(var21);
        }
        for (let var22 = 0; var22 < var6; var22++) {
            const var23 = new AudioNodeHandle(AudioNodeType.field_1567, var9[var22]);
            var23.method_1292(0);
            var15_2.push(var23);
        }
        var15_2.push(var16);
        if (arg11) {
            var15_2.push(var2_2);
        }
        var17.method_1292(arg8);
        var15_2.push(var17);
        var15_2.push(var19);
        var15_2.push(var20);
        var15_2.push(var18);
        return new AudioNodeList(var15_2 as { method_1163: () => unknown }[]);
    };
    var5.method_1311 = method_7737 as (
        arg0: {
            // 831 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 831 obf: bootstrap._ogx
            method_1170: () => { method_1290: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 831 obf: bootstrap._krk
            field_1746: unknown;
            // 831 obf: bootstrap._kbl
            field_1754: number;
        },
        arg10: unknown,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;
    const method_7738 = (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._fwu
            method_1290: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => {
        let var1_2:
            | {
                  // 831 obf: bootstrap.connect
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
        const var2_2 = method_7733();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg3.method_1290());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg4, method_7760());
        if (arg5) {
            (var1_2 as
                | {
                      // 831 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7730();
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
        const var5 = new AudioNodeHandle(AudioNodeType.field_1559, var2_2);
        let var6: AudioNodeHandle = new AudioNodeHandle(AudioNodeType.field_1558, var1_2);
        const var7 = new AudioNodeHandle(AudioNodeType.field_1557, var3_2);
        var4.push(var5);
        if (arg5) {
            var6 = new AudioNodeHandle(AudioNodeType.field_1558, var1_2);
            var4.push(var6);
        }
        var4.push(var7);
        return new AudioNodeList(var4 as { method_1163: () => unknown }[]);
    };
    var5.method_1313 = method_7738 as (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._fwu
            method_1290: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;
    const method_7739 = (
        arg0: {
            // 831 obf: bootstrap._nab
            method_1288: (arg0: number) => { method_1290: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1288(AudioNodeType.field_1557).method_1290();
        if (var1_2 !== undefined) {
            if (var1_2.start !== undefined) {
                var1_2.start(arg1);
            } else {
                var1_2.noteOn(arg1);
            }
        }
    };
    var5.method_1320 = method_7739;
    const method_7740 = (
        arg0: {
            // 831 obf: bootstrap._nab
            method_1288: (
                arg0: number
            ) =>
                | { method_1290: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1290: () => { gain: unknown } };
        },
        arg1: number
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1288(AudioNodeType.field_1557).method_1290();
        if (var1_2 !== undefined) {
            const gain = arg0.method_1288(AudioNodeType.field_1559);
            const time = method_7760();
            if (gain && arg1 <= time && (((var1_2 as typeof var1_2 & { scheduledStart: unknown }).scheduledStart ?? 0) as number) <= time) {
                rampGain(
                    (
                        gain.method_1290() as (
                            | { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown }
                            | { gain: unknown }
                        ) & {
                            gain: {
                                // 831 obf: bootstrap.value
                                value: unknown;

                                // 831 mapped synthetic member
                                cancelScheduledValues: (arg0: number) => void;

                                // 831 obf: bootstrap.setValueAtTime
                                setValueAtTime: (arg0: unknown, arg1: number) => void;

                                // 831 obf: bootstrap.linearRampToValueAtTime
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
    var5.method_1294 = method_7740;
    const method_7741 = (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1290: () => { field_1747: number } } | { method_1290: () => { gain: { value: unknown } } };

        // 831 obf: bootstrap._nad
        method_1289: (arg0: number) => { method_1290: () => { gain: unknown } }[];
    }): boolean => {
        if (!var1) {
            return false;
        }
        if (arg0 === undefined) {
            return false;
        }
        const var1_2 = arg0.method_1288(AudioNodeType.field_1557);
        if (var1_2 === undefined) {
            return false;
        }
        const var2 = arg0.method_1288(AudioNodeType.field_1559);
        const var3 = arg0.method_1289(AudioNodeType.field_1567);
        const var4 =
            (var1_2.method_1290() as ({ field_1747: number } | { gain: { value: unknown } }) & { field_1747: number }).field_1747 ===
            PlaybackState.field_1740;
        if (var2 === undefined && (var3 === undefined || var3.length <= 0)) {
            return var4;
        }
        let var5 = (var2.method_1290() as ({ field_1747: number } | { gain: { value: unknown } }) & { gain: { value: unknown } }).gain
            .value;
        let var6 = false;
        for (let var7 = 0; var7 < var3.length; var7++) {
            const var8 =
                (var2.method_1290() as ({ field_1747: number } | { gain: { value: unknown } }) & { gain: { value: number } }).gain.value *
                (var3[var7].method_1290().gain as { value: number }).value;
            if (var8 > (var5 as number) || var6 === false) {
                var5 = var8;
                var6 = true;
            }
        }
        return var4 && (var5 as number) > 0.01;
    };
    var5.method_1293 = method_7741;
    const method_7742 = (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1290: () => { field_1747: number } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1288(AudioNodeType.field_1557);
        if (var1_2 === undefined) {
            return true;
        } else {
            return var1_2.method_1290().field_1747 === PlaybackState.FINISHED_STATE;
        }
    };
    var5.method_1295 = method_7742;
    const method_7743 = (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1290: () => { field_1747: number } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1288(AudioNodeType.field_1557);
        if (var1_2 === undefined) {
            return false;
        } else {
            return var1_2.method_1290().field_1747 === PlaybackState.field_1740;
        }
    };
    var5.method_1296 = method_7743;
    const method_7744 = (arg0?: AudioBuss) => {
        if (!var1) {
            return;
        }
        if (var2 == undefined) {
            return undefined;
        }
        const var1_2: unknown[] = [];
        const var2_2 = method_7733();
        let var3:
            | {
                  // 831 obf: bootstrap._fwu
                  method_1290: () => unknown;
              }
            | undefined = undefined;
        if (arg0 !== undefined) {
            var3 = arg0.method_1169() as
                | {
                      // 831 obf: bootstrap._fwu
                      method_1290: () => unknown;
                  }
                | undefined;
        }
        (var2_2 as { connect: (arg0: unknown) => void }).connect(var3 !== undefined ? var3.method_1290() : var2.destination);
        const var4 = new AudioNodeHandle(AudioNodeType.field_1559, var2_2);
        var1_2.push(var4);
        return var1_2;
    };
    var5.method_1178 = method_7744;

    // 831 obf: bootstrap.bzn._kbz
    var5.method_1165 = (arg0: { method_1163: () => number }[], arg1: number) => {
        if (!var1) {
            return;
        }
        if (arg0 !== undefined) {
            let var1_2:
                | {
                      // 831 obf: bootstrap._fwu
                      method_1290: () => { gain: unknown };
                  }
                | undefined = undefined;
            for (let var2 = 0; var2 < arg0.length; var2++) {
                if (arg0[var2].method_1163() === AudioNodeType.field_1559) {
                    (var1_2 as
                        | {
                              // 831 obf: bootstrap._fwu
                              method_1290: () => { gain: unknown };
                          }
                        | { method_1163: () => number }
                        | undefined) = arg0[var2];
                    break;
                }
            }
            if (var1_2 !== undefined) {
                rampGain(
                    (
                        var1_2 as {
                            method_1290: () => {
                                gain: {
                                    // 831 obf: bootstrap.value
                                    value: unknown;

                                    // 831 mapped synthetic member
                                    cancelScheduledValues: (arg0: number) => void;

                                    // 831 obf: bootstrap.setValueAtTime
                                    setValueAtTime: (arg0: unknown, arg1: number) => void;

                                    // 831 obf: bootstrap.linearRampToValueAtTime
                                    linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                                };
                            };
                        }
                    ).method_1290().gain,
                    arg1
                );
            }
        }
    };

    // 831 obf: bootstrap.bzn._kcb
    Object.defineProperty(var5, 'method_1162', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0?: { method_1290: () => unknown }[],
            arg1?: {
                // 831 obf: bootstrap._ogw
                method_1169: () => { method_1290: () => unknown };
            }
        ) => {
            if (!var1) {
                return;
            }
            if (arg0 !== undefined) {
                let var1_2:
                    | {
                          // 831 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined = undefined;
                var1_2 = arg0[arg0.length - 1].method_1290() as
                    | {
                          // 831 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined;
                const var2_2 = method_7734();
                (var1_2!.connect as (arg0: typeof var2_2) => void)(var2_2);
                if (arg1 !== undefined) {
                    const var3 = arg1.method_1169();
                    (var2_2 as typeof var2_2 & { connect: (arg0: unknown) => void }).connect(var3.method_1290());
                } else {
                    (var2_2 as typeof var2_2 & { connect: (arg0: AudioDestinationNode) => void }).connect(var2!.destination);
                }
                const var4 = new AudioNodeHandle(AudioNodeType.field_1563, var2_2);
                arg0.push(var4);
            }
        }
    });
    const method_7745 = (
        arg0: {
            // 831 obf: bootstrap._fwu
            method_1290: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            arg0.method_1290() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                Q: { value: unknown };
            }
        ).Q.value = arg2;
        (
            arg0.method_1290() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                frequency: { value: unknown };
            }
        ).frequency.value = arg1;
        (
            arg0.method_1290() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                gain: { value: unknown };
            }
        ).gain.value = arg3;
    };
    var5.method_1164 = method_7745;
    const method_7746 = (
        arg0: {
            // 831 obf: bootstrap._nab
            method_1288: (arg0: number) => {
                method_1291: () => number;
                method_1290: () => { gain: unknown };
                method_1292: (arg0: number) => void;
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
        const var1_2 = arg0.method_1288(AudioNodeType.field_1559);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1291();
            if (var2 !== arg1) {
                rampGain(
                    var1_2.method_1290().gain as {
                        // 831 obf: bootstrap.value
                        value: unknown;

                        // 831 mapped synthetic member
                        cancelScheduledValues: (arg0: number) => void;

                        // 831 obf: bootstrap.setValueAtTime
                        setValueAtTime: (arg0: unknown, arg1: number) => void;

                        // 831 obf: bootstrap.linearRampToValueAtTime
                        linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                    },
                    arg1,
                    arg2
                );
                var1_2.method_1292(arg1);
            }
        }
    };
    var5.method_1304 = method_7746;
    const method_7747 = (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1291: () => unknown };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1288(AudioNodeType.field_1559);
        if (var1_2 !== undefined) {
            return var1_2.method_1291();
        }
    };
    var5.method_1321 = method_7747;
    const method_7748 = (
        arg0: {
            // 831 obf: bootstrap._nad
            method_1289: (arg0: number) => { method_1290: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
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
        const var1_2 = arg0.method_1289(AudioNodeType.field_1563);
        if (var1_2 !== null && var1_2 != undefined) {
            for (let var2 = 0; var2 < var1_2.length; var2++) {
                (
                    var1_2[var2].method_1290() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        frequency: { value: unknown };
                    }
                ).frequency.value = arg1;
                (
                    var1_2[var2].method_1290() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & { Q: { value: unknown } }
                ).Q.value = arg2;
                (
                    var1_2[var2].method_1290() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        gain: { value: unknown };
                    }
                ).gain.value = arg3;
            }
        }
    };
    var5.method_1300 = method_7748;
    const method_7749 = (
        arg0: {
            // 831 obf: bootstrap._nab
            method_1288: (arg0: number) => {
                method_1290: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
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
        const var1_2 = arg0.method_1288(AudioNodeType.field_1564);
        if (var1_2 !== null && var1_2 != undefined) {
            (
                var1_2.method_1290() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    frequency: { value: unknown };
                }
            ).frequency.value = arg1;
            (
                var1_2.method_1290() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    Q: { value: unknown };
                }
            ).Q.value = arg2;
            (
                var1_2.method_1290() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    gain: { value: unknown };
                }
            ).gain.value = arg3;
        }
    };
    var5.method_1301 = method_7749;
    const method_7750 = (
        arg0: {
            // 831 obf: bootstrap._nab
            method_1288: (arg0: number) => {
                method_1291: () => unknown;
                method_1290: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1292: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_1288(AudioNodeType.field_1558);
        if (var1_2 !== null && var1_2 != undefined) {
            const var2 = var1_2.method_1291();
            if (var2 != arg1) {
                var1_2.method_1290().setPosition(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1292(arg1);
            }
        }
    };
    var5.method_1307 = method_7750;
    const method_7751 = (
        arg0?: {
            // 831 obf: bootstrap._nab
            method_1288: (arg0: number) => {
                method_1291: () => unknown;
                method_1290: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1292: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_1288(AudioNodeType.field_1558);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1291();
            if (var2 !== arg1) {
                var1_2.method_1290().setVelocity?.(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1292(arg1);
            }
        }
    };
    var5.method_1308 = method_7751;
    const method_7752 = (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1290: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1288(AudioNodeType.field_1558);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1290().distanceModel = 'exponential';
        }
    };
    var5.method_1322 = method_7752;
    const method_7753 = (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1290: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1288(AudioNodeType.field_1558);
        if (var1_2 !== null && var1_2 !== undefined) {
            var1_2.method_1290().distanceModel = 'linear';
        }
    };
    var5.method_1309 = method_7753;
    const method_7754 = (arg0?: {
        // 831 obf: bootstrap._nab
        method_1288: (arg0: number) => { method_1290: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1288(AudioNodeType.field_1558);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1290().distanceModel = 'inverse';
        }
    };
    var5.method_1323 = method_7754;
    const method_7755 = (
        arg0: {
            // 831 obf: bootstrap._nab
            method_1288: (arg0: number) => {
                method_1290: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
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
        const var1_2 = arg0.method_1288(AudioNodeType.field_1558);
        if (var1_2 !== undefined) {
            (
                var1_2.method_1290() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    refDistance: {} | null;
                }
            ).refDistance = arg1;
            (
                var1_2.method_1290() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    maxDistance: {} | null;
                }
            ).maxDistance = arg2;
            (
                var1_2.method_1290() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    rolloffFactor: unknown;
                }
            ).rolloffFactor = arg3;
        }
    };
    var5.method_1310 = method_7755;

    // 831 obf: bootstrap.bzn._kct
    var5.method_1299 = (
        arg0: {
            // 831 obf: bootstrap._nad
            method_1289: (
                arg0: number
            ) => { method_1291: () => number; method_1290: () => { gain: unknown }; method_1292: (arg0: number) => void }[];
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
        const var1_2 = arg0.method_1289(AudioNodeType.field_1567);
        if (var1_2.length > 0) {
            for (let var2 = 0; var2 < arg1.length; var2++) {
                const var3 = var1_2[var2].method_1291();
                if (var3 !== arg1[var2]) {
                    rampGain(
                        var1_2[var2].method_1290().gain as {
                            // 831 obf: bootstrap.value
                            value: unknown;

                            // 831 mapped synthetic member
                            cancelScheduledValues: (arg0: number) => void;

                            // 831 obf: bootstrap.setValueAtTime
                            setValueAtTime: (arg0: unknown, arg1: number) => void;

                            // 831 obf: bootstrap.linearRampToValueAtTime
                            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                        },
                        arg1[var2],
                        arg3
                    );
                    var1_2[var2].method_1292(arg1[var2]);
                }
            }
        }
    };

    // 831 obf: bootstrap.bzn._kcv
    var5.method_1305 = (arg0: {
        // 831 obf: bootstrap._nad
        method_1289: (arg0: number) => { method_1290: () => { gain: unknown } }[];
    }): number => {
        const var1 = arg0.method_1289(AudioNodeType.field_1559);
        const var2 = arg0.method_1289(AudioNodeType.field_1567);
        let var3 = 1;
        if (var1 !== undefined) {
            for (let var4 = 0; var4 < var1.length; var4++) {
                var3 *= (var1[var4].method_1290().gain as { value: number }).value;
            }
        }
        if (var2 !== undefined) {
            let var5 = 0;
            for (let var6 = 0; var6 < var2.length; var6++) {
                var5 += (var2[var6].method_1290().gain as { value: number }).value;
            }
            var5 /= var2.length;
            var3 *= var5;
        }
        return var3;
    };
    const method_7756 = () => {
        let var1_2: number;

        if (!var1) {
            return;
        }
        if (var8 != undefined) {
            var8.method_1177();
        }
        for (let var2_2 = 0; var2_2 < var7.length; var2_2++) {
            if (var7[var2_2].length > 0) {
                let var3: boolean | number = false;
                for (var1_2 = 0; var1_2 < var7[var2_2].length; var1_2++) {
                    var7[var2_2][var1_2].method_1177();
                    var3 = +var3 | +var7[var2_2][var1_2].method_1298();
                }
                if (var3) {
                    var7[var2_2].sort(method_7763);
                }
                const var4_2 = 3;
                let var5 = false;
                var1_2 = var7[var2_2].length - 1;
                while (var5 == false) {
                    const var6_2 = var7[var2_2][var1_2].method_1227();
                    const var7_2 = var7[var2_2][var1_2].method_1302();
                    if (var6_2 < 0) {
                        if (var7_2 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1229();
                            var7[var2_2][var1_2].method_23();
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
                        const var8_2 = var7[var2_2][var1_2].method_1227();
                        const var9 = var7[var2_2][var1_2].method_1302();
                        if (var9 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1229();
                            var7[var2_2][var1_2].method_23();
                        }
                        var1_2--;
                    }
                }
            }
        }
        for (let index = 0; index < var6.length && active.size < decodeLimit; index++) {
            const request = var6[index];
            const voice = request.method_1283();
            if (active.has(voice)) {
                continue;
            }
            var6.splice(index--, 1);
            (active.set as ((arg0: typeof voice, arg1: typeof request) => ReturnType<typeof active.set>) & typeof active.set)(
                voice,
                request
            );
            void var2!
                .decodeAudioData(request.method_1285() as ArrayBuffer)
                .then(
                    (buffer: unknown) => {
                        if (var1) {
                            request.method_1286()(buffer);
                        }
                    },
                    (error: unknown) => {
                        if (var1) {
                            request.method_1287()?.(error);
                        }
                    }
                )
                .finally(() => active.delete(voice));
        }
    };
    var5.method_1324 = method_7756;
    const method_7757 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        const var1 = new AudioDecodeRequest();
        var1.method_21(arg0, arg1, arg2, arg3, arg4);
        (var6.push as ((arg0: typeof var1) => number) & typeof var6.push)(var1);
    };
    var5.decodeAudioData = method_7757;
    const method_7758 = (arg0: unknown): boolean => {
        for (let index = var6.length - 1; index >= 0; index--) {
            if (var6[index].method_1283() === arg0) {
                var6.splice(index, 1);
            }
        }
        return !active.has(arg0);
    };
    var5.method_1306 = method_7758;
    const method_7759 = (): number => {
        return active.size;
    };
    var5.method_1325 = method_7759;
    const gainRampSeconds = 0.005;
    function rampGain(
        gain: {
            // 831 obf: bootstrap.value
            value: unknown;

            // 831 mapped synthetic member
            cancelScheduledValues: (arg0: number) => void;

            // 831 obf: bootstrap.setValueAtTime
            setValueAtTime: (arg0: unknown, arg1: number) => void;

            // 831 obf: bootstrap.linearRampToValueAtTime
            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
        },
        target: number,
        seconds = gainRampSeconds
    ): void {
        const time = method_7760();
        const current = gain.value;
        gain.cancelScheduledValues(time);
        gain.setValueAtTime(current, time);
        gain.linearRampToValueAtTime(target, time + Math.max(gainRampSeconds, seconds));
    }

    method_7760 = (): number => var2!.currentTime;
    var5.method_1161 = method_7760;
    const method_7761 = (arg0: unknown) => active.get(arg0)?.method_1284();
    var5.method_1314 = method_7761;
    const method_7762 = (arg0: unknown[], arg1: unknown[]): void => {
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
    var5.method_1326 = method_7762;
    method_7763 = (arg0, arg1): number => {
        const var1 = arg0.method_1227();
        const var2 = arg1.method_1227();
        return var2 - var1;
    };

    const method_7764 = (arg0: {
        // 831 obf: bootstrap._izw
        field_1750: number;
        // 831 obf: bootstrap._izt
        field_1751: number[];
        // 831 obf: bootstrap._izu
        field_1752: number;
        // 831 obf: bootstrap._izv
        field_1753: number[];
    }) => {
        if (var1 === true) {
            return;
        }
        var8 = new AudioMixer();
        if (var8.method_21(var5) === false) {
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
        decodeLimit = Math.max(1, arg0.field_1750 || 1);
        const options = { capture: true, signal: listeners.signal };
        for (const event of ['pointerdown', 'pointerup', 'keydown', 'pageshow', 'focus']) {
            window.addEventListener(event, resumeAudio, options);
        }
        document.addEventListener('visibilitychange', resumeAudio, options);
        var5.field_1755 = var2;
        const var1_2 = arg0.field_1751[AudioChannelConstants.field_1704];
        const var2_2 = arg0.field_1751[AudioChannelConstants.field_1705];
        const var3 = arg0.field_1751[AudioChannelConstants.field_1706];
        const var4 = AudioChannelConstants.field_1707 + arg0.field_1752;
        var7 = new Array<
            {
                method_1177: () => void;
                method_1298: () => number;
                method_1227: () => number;
                method_1302: () => number;
                method_1229: () => void;
                method_23: () => void;
                method_1303: () => number;
                method_1228: (arg0: unknown) => void;
                method_21: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1318: () => boolean;
                        releaseResources: () => unknown;
                        closeAudio: () => unknown;
                        method_1243: () => unknown;
                        method_1242: (arg0: unknown, arg1?: unknown) => unknown;
                        toRotationMat4: (arg0?: unknown) => unknown;
                        createPanner: () => unknown;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                        createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                        createGain: () => unknown;
                        method_1319: () => unknown;
                        method_1312: (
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
                        method_1311: (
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
                        method_1313: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                        method_1320: (arg0: unknown, arg1: unknown) => unknown;
                        method_1294: (arg0: unknown, arg1: number) => unknown;
                        method_1293: (arg0?: unknown) => boolean;
                        method_1295: (arg0?: unknown) => boolean | undefined;
                        method_1296: (arg0?: unknown) => boolean | undefined;
                        method_1178: (arg0?: AudioBuss) => unknown;
                        method_1165: (arg0: unknown, arg1: number) => unknown;
                        method_1162: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_1164: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1304: (arg0: unknown, arg1: number, arg2: number) => unknown;
                        method_1321: (arg0?: unknown) => unknown;
                        method_1300: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1301: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1307: (arg0: unknown, arg1: unknown) => unknown;
                        method_1308: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_1322: (arg0?: unknown) => unknown;
                        method_1309: (arg0?: unknown) => unknown;
                        method_1323: (arg0?: unknown) => unknown;
                        method_1310: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1299: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                        method_1305: (arg0: unknown) => number;
                        method_1324: () => unknown;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1306: (arg0: unknown) => boolean;
                        method_1325: () => number;
                        method_1161: () => number;
                        method_1314: (arg0: unknown) => unknown;
                        method_1326: (arg0: unknown, arg1: unknown) => unknown;
                        field_1755: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }[]
        >(var4);
        (var7[AudioChannelConstants.field_1704] as
            | NonNullable<typeof var7>[number]
            | {
                  // 831 obf: bootstrap._bvb
                  method_1177: () => void;

                  // 831 obf: bootstrap._uru
                  method_1298: () => number;

                  // 831 obf: bootstrap._drr
                  method_1227: () => number;

                  // 831 obf: bootstrap._usk
                  method_1302: () => number;

                  // 831 obf: bootstrap._qgp
                  method_1229: () => void;

                  // 831 obf: bootstrap._cww
                  method_23: () => void;

                  // 831 obf: bootstrap._usm
                  method_1303: () => unknown;

                  // 831 obf: bootstrap._qgn
                  method_1228: (arg0: unknown) => void;

                  // 831 obf: bootstrap._bg
                  method_21: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1318: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1243: () => undefined;
                          method_1242: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1319: () => undefined;
                          method_1312: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1170: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1311: (
                              arg0: {
                                  // 831 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1170: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 831 obf: bootstrap._krk
                                  field_1746: unknown;
                                  // 831 obf: bootstrap._kbl
                                  field_1754: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1313: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 831 obf: bootstrap._fwu
                                  method_1290: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1320: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1294: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1293: (arg0?: {
                              method_1288: (arg0: unknown) => unknown;
                              method_1289: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1295: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1296: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1178: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1165: (arg0: { method_1163: unknown }[], arg1: number) => undefined;
                          method_1162: (arg0?: { method_1290: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1164: (
                              arg0: {
                                  // 831 obf: bootstrap._fwu
                                  method_1290: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1304: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1321: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                          method_1300: (
                              arg0: { method_1289: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1301: (
                              arg0: { method_1288: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1307: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1308: (arg0?: { method_1288: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1322: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                          method_1309: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                          method_1323: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                          method_1310: (
                              arg0: { method_1288: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1299: (
                              arg0: { method_1289: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1305: (arg0: { method_1289: (arg0: unknown) => unknown }) => number;
                          method_1324: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1306: (arg0: unknown) => boolean;
                          method_1325: () => number;
                          method_1161: () => number;
                          method_1314: (arg0: unknown) => unknown;
                          method_1326: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1755: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 831 obf: bootstrap._bvb
            method_1177: () => void;

            // 831 obf: bootstrap._uru
            method_1298: () => number;

            // 831 obf: bootstrap._drr
            method_1227: () => number;

            // 831 obf: bootstrap._usk
            method_1302: () => number;

            // 831 obf: bootstrap._qgp
            method_1229: () => void;

            // 831 obf: bootstrap._cww
            method_23: () => void;

            // 831 obf: bootstrap._usm
            method_1303: () => number;

            // 831 obf: bootstrap._qgn
            method_1228: (arg0: unknown) => void;

            // 831 obf: bootstrap._bg
            method_21: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1318: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1243: () => undefined;
                    method_1242: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1319: () => undefined;
                    method_1312: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1170: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1311: (
                        arg0: {
                            // 831 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1170: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 831 obf: bootstrap._krk
                            field_1746: unknown;
                            // 831 obf: bootstrap._kbl
                            field_1754: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1313: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 831 obf: bootstrap._fwu
                            method_1290: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1320: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1294: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1293: (arg0?: AudioNodeList) => boolean;
                    method_1295: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1296: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1178: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1165: (arg0: { method_1163: unknown }[], arg1: number) => undefined;
                    method_1162: (arg0?: { method_1290: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1164: (
                        arg0: {
                            // 831 obf: bootstrap._fwu
                            method_1290: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1304: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1321: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                    method_1300: (
                        arg0: { method_1289: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1301: (
                        arg0: { method_1288: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1307: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1308: (arg0?: { method_1288: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1322: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                    method_1309: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                    method_1323: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                    method_1310: (
                        arg0: { method_1288: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1299: (
                        arg0: { method_1289: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1305: (arg0: { method_1289: (arg0: unknown) => unknown }) => number;
                    method_1324: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1306: (arg0: unknown) => boolean;
                    method_1325: () => number;
                    method_1161: () => number;
                    method_1314: (arg0: unknown) => unknown;
                    method_1326: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1755: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var1_2);
        (var7[AudioChannelConstants.field_1705] as
            | NonNullable<typeof var7>[number]
            | {
                  // 831 obf: bootstrap._bvb
                  method_1177: () => void;

                  // 831 obf: bootstrap._uru
                  method_1298: () => number;

                  // 831 obf: bootstrap._drr
                  method_1227: () => number;

                  // 831 obf: bootstrap._usk
                  method_1302: () => number;

                  // 831 obf: bootstrap._qgp
                  method_1229: () => void;

                  // 831 obf: bootstrap._cww
                  method_23: () => void;

                  // 831 obf: bootstrap._usm
                  method_1303: () => unknown;

                  // 831 obf: bootstrap._qgn
                  method_1228: (arg0: unknown) => void;

                  // 831 obf: bootstrap._bg
                  method_21: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1318: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1243: () => undefined;
                          method_1242: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1319: () => undefined;
                          method_1312: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1170: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1311: (
                              arg0: {
                                  // 831 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1170: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 831 obf: bootstrap._krk
                                  field_1746: unknown;
                                  // 831 obf: bootstrap._kbl
                                  field_1754: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1313: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 831 obf: bootstrap._fwu
                                  method_1290: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1320: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1294: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1293: (arg0?: {
                              method_1288: (arg0: unknown) => unknown;
                              method_1289: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1295: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1296: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1178: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1165: (arg0: { method_1163: unknown }[], arg1: number) => undefined;
                          method_1162: (arg0?: { method_1290: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1164: (
                              arg0: {
                                  // 831 obf: bootstrap._fwu
                                  method_1290: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1304: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1321: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                          method_1300: (
                              arg0: { method_1289: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1301: (
                              arg0: { method_1288: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1307: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1308: (arg0?: { method_1288: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1322: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                          method_1309: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                          method_1323: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                          method_1310: (
                              arg0: { method_1288: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1299: (
                              arg0: { method_1289: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1305: (arg0: { method_1289: (arg0: unknown) => unknown }) => number;
                          method_1324: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1306: (arg0: unknown) => boolean;
                          method_1325: () => number;
                          method_1161: () => number;
                          method_1314: (arg0: unknown) => unknown;
                          method_1326: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1755: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 831 obf: bootstrap._bvb
            method_1177: () => void;

            // 831 obf: bootstrap._uru
            method_1298: () => number;

            // 831 obf: bootstrap._drr
            method_1227: () => number;

            // 831 obf: bootstrap._usk
            method_1302: () => number;

            // 831 obf: bootstrap._qgp
            method_1229: () => void;

            // 831 obf: bootstrap._cww
            method_23: () => void;

            // 831 obf: bootstrap._usm
            method_1303: () => number;

            // 831 obf: bootstrap._qgn
            method_1228: (arg0: unknown) => void;

            // 831 obf: bootstrap._bg
            method_21: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1318: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1243: () => undefined;
                    method_1242: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1319: () => undefined;
                    method_1312: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1170: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1311: (
                        arg0: {
                            // 831 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1170: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 831 obf: bootstrap._krk
                            field_1746: unknown;
                            // 831 obf: bootstrap._kbl
                            field_1754: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1313: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 831 obf: bootstrap._fwu
                            method_1290: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1320: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1294: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1293: (arg0?: AudioNodeList) => boolean;
                    method_1295: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1296: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1178: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1165: (arg0: { method_1163: unknown }[], arg1: number) => undefined;
                    method_1162: (arg0?: { method_1290: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1164: (
                        arg0: {
                            // 831 obf: bootstrap._fwu
                            method_1290: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1304: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1321: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                    method_1300: (
                        arg0: { method_1289: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1301: (
                        arg0: { method_1288: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1307: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1308: (arg0?: { method_1288: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1322: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                    method_1309: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                    method_1323: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                    method_1310: (
                        arg0: { method_1288: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1299: (
                        arg0: { method_1289: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1305: (arg0: { method_1289: (arg0: unknown) => unknown }) => number;
                    method_1324: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1306: (arg0: unknown) => boolean;
                    method_1325: () => number;
                    method_1161: () => number;
                    method_1314: (arg0: unknown) => unknown;
                    method_1326: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1755: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var2_2);
        (var7[AudioChannelConstants.field_1706] as
            | NonNullable<typeof var7>[number]
            | {
                  // 831 obf: bootstrap._bvb
                  method_1177: () => void;

                  // 831 obf: bootstrap._uru
                  method_1298: () => number;

                  // 831 obf: bootstrap._drr
                  method_1227: () => number;

                  // 831 obf: bootstrap._usk
                  method_1302: () => number;

                  // 831 obf: bootstrap._qgp
                  method_1229: () => void;

                  // 831 obf: bootstrap._cww
                  method_23: () => void;

                  // 831 obf: bootstrap._usm
                  method_1303: () => unknown;

                  // 831 obf: bootstrap._qgn
                  method_1228: (arg0: unknown) => void;

                  // 831 obf: bootstrap._bg
                  method_21: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1318: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1243: () => undefined;
                          method_1242: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1319: () => undefined;
                          method_1312: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1170: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1311: (
                              arg0: {
                                  // 831 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1170: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 831 obf: bootstrap._krk
                                  field_1746: unknown;
                                  // 831 obf: bootstrap._kbl
                                  field_1754: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1313: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 831 obf: bootstrap._fwu
                                  method_1290: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1320: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1294: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1293: (arg0?: {
                              method_1288: (arg0: unknown) => unknown;
                              method_1289: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1295: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1296: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1178: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1165: (arg0: { method_1163: unknown }[], arg1: number) => undefined;
                          method_1162: (arg0?: { method_1290: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1164: (
                              arg0: {
                                  // 831 obf: bootstrap._fwu
                                  method_1290: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1304: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1321: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                          method_1300: (
                              arg0: { method_1289: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1301: (
                              arg0: { method_1288: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1307: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1308: (arg0?: { method_1288: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1322: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                          method_1309: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                          method_1323: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                          method_1310: (
                              arg0: { method_1288: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1299: (
                              arg0: { method_1289: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1305: (arg0: { method_1289: (arg0: unknown) => unknown }) => number;
                          method_1324: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1306: (arg0: unknown) => boolean;
                          method_1325: () => number;
                          method_1161: () => number;
                          method_1314: (arg0: unknown) => unknown;
                          method_1326: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1755: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 831 obf: bootstrap._bvb
            method_1177: () => void;

            // 831 obf: bootstrap._uru
            method_1298: () => number;

            // 831 obf: bootstrap._drr
            method_1227: () => number;

            // 831 obf: bootstrap._usk
            method_1302: () => number;

            // 831 obf: bootstrap._qgp
            method_1229: () => void;

            // 831 obf: bootstrap._cww
            method_23: () => void;

            // 831 obf: bootstrap._usm
            method_1303: () => number;

            // 831 obf: bootstrap._qgn
            method_1228: (arg0: unknown) => void;

            // 831 obf: bootstrap._bg
            method_21: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1318: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1243: () => undefined;
                    method_1242: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1319: () => undefined;
                    method_1312: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1170: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1311: (
                        arg0: {
                            // 831 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1170: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 831 obf: bootstrap._krk
                            field_1746: unknown;
                            // 831 obf: bootstrap._kbl
                            field_1754: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1313: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 831 obf: bootstrap._fwu
                            method_1290: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1320: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1294: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1293: (arg0?: AudioNodeList) => boolean;
                    method_1295: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1296: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1178: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1165: (arg0: { method_1163: unknown }[], arg1: number) => undefined;
                    method_1162: (arg0?: { method_1290: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1164: (
                        arg0: {
                            // 831 obf: bootstrap._fwu
                            method_1290: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1304: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1321: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                    method_1300: (
                        arg0: { method_1289: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1301: (
                        arg0: { method_1288: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1307: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1308: (arg0?: { method_1288: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1322: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                    method_1309: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                    method_1323: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                    method_1310: (
                        arg0: { method_1288: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1299: (
                        arg0: { method_1289: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1305: (arg0: { method_1289: (arg0: unknown) => unknown }) => number;
                    method_1324: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1306: (arg0: unknown) => boolean;
                    method_1325: () => number;
                    method_1161: () => number;
                    method_1314: (arg0: unknown) => unknown;
                    method_1326: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1755: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var3);
        for (let var5_2 = 0; var5_2 < arg0.field_1752; var5_2++) {
            (var7[AudioChannelConstants.field_1707 + var5_2] as
                | NonNullable<typeof var7>[number]
                | {
                      // 831 obf: bootstrap._bvb
                      method_1177: () => void;

                      // 831 obf: bootstrap._uru
                      method_1298: () => number;

                      // 831 obf: bootstrap._drr
                      method_1227: () => number;

                      // 831 obf: bootstrap._usk
                      method_1302: () => number;

                      // 831 obf: bootstrap._qgp
                      method_1229: () => void;

                      // 831 obf: bootstrap._cww
                      method_23: () => void;

                      // 831 obf: bootstrap._usm
                      method_1303: () => unknown;

                      // 831 obf: bootstrap._qgn
                      method_1228: (arg0: unknown) => void;

                      // 831 obf: bootstrap._bg
                      method_21: (
                          arg0: number,
                          arg1: number,
                          arg2: {
                              method_1318: () => boolean;
                              releaseResources: () => void;
                              closeAudio: () => void;
                              method_1243: () => undefined;
                              method_1242: (arg0: unknown, arg1?: unknown) => undefined;
                              toRotationMat4: (arg0?: unknown) => undefined;
                              createPanner: () => undefined;
                              createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                              createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                              createGain: () => undefined;
                              method_1319: () => undefined;
                              method_1312: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: boolean,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_1170: () => unknown },
                                  arg8: unknown,
                                  arg9: unknown,
                                  arg10: unknown
                              ) => null | undefined;
                              method_1311: (
                                  arg0: {
                                      // 831 obf: bootstrap.numberOfChannels
                                      numberOfChannels: number;
                                  },
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: boolean,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_1170: () => unknown },
                                  arg8: unknown,
                                  arg9: {
                                      // 831 obf: bootstrap._krk
                                      field_1746: unknown;
                                      // 831 obf: bootstrap._kbl
                                      field_1754: number;
                                  },
                                  arg10: unknown,
                                  arg11: unknown,
                                  arg12?: unknown,
                                  arg13?: unknown,
                                  arg14?: unknown
                              ) => undefined;
                              method_1313: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: {
                                      // 831 obf: bootstrap._fwu
                                      method_1290: () => unknown;
                                  },
                                  arg4: unknown,
                                  arg5: unknown
                              ) => undefined;
                              method_1320: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                              method_1294: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number) => undefined;
                              method_1293: (arg0?: {
                                  method_1288: (arg0: unknown) => unknown;
                                  method_1289: (arg0: unknown) => unknown;
                              }) => boolean;
                              method_1295: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1296: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1178: (arg0?: AudioBuss) => unknown[] | undefined;
                              method_1165: (arg0: { method_1163: unknown }[], arg1: number) => undefined;
                              method_1162: (arg0?: { method_1290: unknown }[], arg1?: AudioBuss) => undefined;
                              method_1164: (
                                  arg0: {
                                      // 831 obf: bootstrap._fwu
                                      method_1290: () => unknown;
                                  },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => void;
                              method_1304: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                              method_1321: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                              method_1300: (
                                  arg0: { method_1289: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1301: (
                                  arg0: { method_1288: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1307: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                              method_1308: (arg0?: { method_1288: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                              method_1322: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                              method_1309: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                              method_1323: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                              method_1310: (
                                  arg0: { method_1288: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1299: (
                                  arg0: { method_1289: (arg0: unknown) => unknown },
                                  arg1: number[],
                                  arg2: unknown,
                                  arg3: number
                              ) => undefined;
                              method_1305: (arg0: { method_1289: (arg0: unknown) => unknown }) => number;
                              method_1324: () => undefined;
                              decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                              method_1306: (arg0: unknown) => boolean;
                              method_1325: () => number;
                              method_1161: () => number;
                              method_1314: (arg0: unknown) => unknown;
                              method_1326: (arg0: unknown[], arg1: unknown[]) => void;
                              field_1755: AudioContext | undefined;
                          },
                          arg3: boolean
                      ) => void;
                  }[]) = new Array<{
                // 831 obf: bootstrap._bvb
                method_1177: () => void;

                // 831 obf: bootstrap._uru
                method_1298: () => number;

                // 831 obf: bootstrap._drr
                method_1227: () => number;

                // 831 obf: bootstrap._usk
                method_1302: () => number;

                // 831 obf: bootstrap._qgp
                method_1229: () => void;

                // 831 obf: bootstrap._cww
                method_23: () => void;

                // 831 obf: bootstrap._usm
                method_1303: () => number;

                // 831 obf: bootstrap._qgn
                method_1228: (arg0: unknown) => void;

                // 831 obf: bootstrap._bg
                method_21: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1318: () => boolean;
                        releaseResources: () => void;
                        closeAudio: () => void;
                        method_1243: () => undefined;
                        method_1242: (arg0: unknown, arg1?: unknown) => undefined;
                        toRotationMat4: (arg0?: unknown) => undefined;
                        createPanner: () => undefined;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                        createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                        createGain: () => undefined;
                        method_1319: () => undefined;
                        method_1312: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: boolean,
                            arg5: number,
                            arg6: number,
                            arg7: { method_1170: () => unknown },
                            arg8: unknown,
                            arg9: unknown,
                            arg10: number
                        ) => null | undefined;
                        method_1311: (
                            arg0: {
                                // 831 obf: bootstrap.numberOfChannels
                                numberOfChannels: number;
                            },
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: boolean,
                            arg5: number,
                            arg6: number,
                            arg7: { method_1170: () => unknown },
                            arg8: unknown,
                            arg9: {
                                // 831 obf: bootstrap._krk
                                field_1746: unknown;
                                // 831 obf: bootstrap._kbl
                                field_1754: number;
                            },
                            arg10: number,
                            arg11: unknown,
                            arg12?: unknown,
                            arg13?: unknown,
                            arg14?: unknown
                        ) => undefined;
                        method_1313: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: {
                                // 831 obf: bootstrap._fwu
                                method_1290: () => unknown;
                            },
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;
                        method_1320: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                        method_1294: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number) => undefined;
                        method_1293: (arg0?: AudioNodeList) => boolean;
                        method_1295: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1296: (arg0?: { method_1288: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1178: (arg0?: AudioBuss) => unknown[] | undefined;
                        method_1165: (arg0: { method_1163: unknown }[], arg1: number) => undefined;
                        method_1162: (arg0?: { method_1290: unknown }[], arg1?: AudioBuss) => undefined;
                        method_1164: (
                            arg0: {
                                // 831 obf: bootstrap._fwu
                                method_1290: () => unknown;
                            },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => void;
                        method_1304: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                        method_1321: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                        method_1300: (
                            arg0: { method_1289: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1301: (
                            arg0: { method_1288: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1307: (arg0: { method_1288: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                        method_1308: (arg0?: { method_1288: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                        method_1322: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                        method_1309: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                        method_1323: (arg0?: { method_1288: (arg0: unknown) => unknown }) => undefined;
                        method_1310: (
                            arg0: { method_1288: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1299: (
                            arg0: { method_1289: (arg0: unknown) => unknown },
                            arg1: number[],
                            arg2: unknown,
                            arg3: number
                        ) => undefined;
                        method_1305: (arg0: { method_1289: (arg0: unknown) => unknown }) => number;
                        method_1324: () => undefined;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                        method_1306: (arg0: unknown) => boolean;
                        method_1325: () => number;
                        method_1161: () => number;
                        method_1314: (arg0: unknown) => unknown;
                        method_1326: (arg0: unknown[], arg1: unknown[]) => void;
                        field_1755: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }>(arg0.field_1753[var5_2]);
        }
        for (let var6 = 0; var6 < var4; var6++) {
            const var7_2 = var7[var6];
            for (let var8_2 = 0; var8_2 < var7_2.length; var8_2++) {
                let var9 = var6;
                if (var9 >= AudioChannelConstants.field_1707) {
                    var9 = AudioChannelConstants.field_1708;
                }
                (var7_2[var8_2] as NonNullable<typeof var7_2>[number] | VoiceInstance) = VoiceInstance();
                (var7_2[var8_2].method_21 as (arg0: number, arg1: number, arg2: typeof var5, arg3: boolean) => void)(3, var9, var5, false);
            }
        }
        var1 = true;
    };
    if (arg0.field_1749 !== undefined) {
        method_7764(arg0.field_1749);
    }
    return var5;
};
