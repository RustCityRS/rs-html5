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

// 855 obf: bootstrap.gk
export interface WebAudioRenderer {
    // 855 obf: bootstrap.gk._jzb
    method_1460: () => boolean;

    // 855 obf: bootstrap.gk._gis
    releaseResources: () => void;

    // 855 obf: bootstrap._egz
    closeAudio: () => void;

    // 855 obf: bootstrap.gk._jzc
    method_1461: () =>
        | {
              // 855 obf: bootstrap._bub
              method_1407: () => void;

              // 855 obf: bootstrap._bg
              method_1: (arg0: {
                  method_1460: () => boolean;
                  releaseResources: () => void;
                  closeAudio: () => void;
                  method_1461: () => undefined;
                  method_1462: (arg0: unknown, arg1?: unknown) => undefined;
                  toRotationMat4: (arg0?: unknown) => undefined;
                  createPanner: () => undefined;
                  createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                  createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                  createGain: () => undefined;
                  method_1463: () => undefined;
                  method_1444: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: boolean,
                      arg5: number,
                      arg6: number,
                      arg7: { method_1400: () => unknown },
                      arg8: unknown,
                      arg9: unknown,
                      arg10: number
                  ) => null | undefined;
                  method_1443: (
                      arg0: {
                          // 855 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;
                      },
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: boolean,
                      arg5: number,
                      arg6: number,
                      arg7: { method_1400: () => unknown },
                      arg8: unknown,
                      arg9: {
                          // 855 obf: bootstrap._kpw
                          field_1661: unknown;
                          // 855 obf: bootstrap._jzk
                          field_1669: number;
                      },
                      arg10: number,
                      arg11: unknown,
                      arg12?: unknown,
                      arg13?: unknown,
                      arg14?: unknown
                  ) => undefined;
                  method_1445: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: {
                          // 855 obf: bootstrap._fue
                          method_1336: () => unknown;
                      },
                      arg4: unknown,
                      arg5: unknown
                  ) => undefined;
                  method_1464: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                  method_1413: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number) => undefined;
                  method_1411: (arg0?: AudioNodeList) => boolean;
                  method_1414: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1415: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1408: (arg0?: AudioBuss) => unknown[] | undefined;
                  method_1395: (arg0: { method_1145: unknown }[], arg1: number) => undefined;
                  method_1393: (arg0?: { method_1336: unknown }[], arg1?: AudioBuss) => undefined;
                  method_1394: (
                      arg0: {
                          // 855 obf: bootstrap._fue
                          method_1336: () => unknown;
                      },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => void;
                  method_1436: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                  method_1465: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                  method_1431: (
                      arg0: { method_1452: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1432: (
                      arg0: { method_1412: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1439: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                  method_1440: (arg0?: { method_1412: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                  method_1466: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                  method_1441: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                  method_1467: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                  method_1442: (
                      arg0: { method_1412: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1430: (
                      arg0: { method_1452: (arg0: unknown) => unknown },
                      arg1: number[],
                      arg2: unknown,
                      arg3: number
                  ) => undefined;
                  method_1437: (arg0: { method_1452: (arg0: unknown) => unknown }) => number;
                  method_1468: () => undefined;
                  decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                  method_1438: (arg0: unknown) => boolean;
                  method_1469: () => number;
                  method_1392: () => number;
                  method_1446: (arg0: unknown) => unknown;
                  method_1470: (arg0: unknown[], arg1: unknown[]) => void;
                  field_1670: AudioContext | undefined;
              }) => boolean;
          }
        | undefined;

    // 855 obf: bootstrap.gk._jze
    method_1462: (arg0: unknown, arg1?: unknown) => unknown;

    // 855 obf: bootstrap.gk._ehh
    toRotationMat4: (arg0?: unknown) => unknown;

    // 855 obf: bootstrap.gk.createPanner
    createPanner: () => PannerNode | undefined;

    // 855 obf: bootstrap.gk.createChannelSplitter
    createChannelSplitter: (arg0: number, arg1?: unknown) => ChannelSplitterNode | undefined;

    // 855 obf: bootstrap.gk.createChannelMerger
    createChannelMerger: (arg0: number, arg1?: unknown) => ChannelMergerNode | undefined;

    // 855 obf: bootstrap.gk.createGain
    createGain: () => unknown;

    // 855 obf: bootstrap.gk._jzg
    method_1463: () =>
        | {
              // 855 obf: bootstrap.type
              type: string;
              // 855 obf: bootstrap.frequency
              frequency: { value: number };
          }
        | undefined;

    // 855 obf: bootstrap.gk._jzj
    method_1444: (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 855 obf: bootstrap._ohc
            method_1400: () => { method_1336: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => null | undefined;

    // 855 obf: bootstrap.gk._jzm
    method_1443: (
        arg0: {
            // 855 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 855 obf: bootstrap._ohc
            method_1400: () => { method_1336: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 855 obf: bootstrap._kpw
            field_1661: unknown;
            // 855 obf: bootstrap._jzk
            field_1669: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;

    // 855 obf: bootstrap.gk._jzo
    method_1445: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._fue
            method_1336: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 855 obf: bootstrap.gk._jzp
    method_1464: (
        arg0: {
            // 855 obf: bootstrap._myo
            method_1412: (arg0: number) => { method_1336: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => void;

    // 855 obf: bootstrap.gk._jzr
    method_1413: (
        arg0: {
            // 855 obf: bootstrap._myo
            method_1412: (
                arg0: number
            ) =>
                | { method_1336: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1336: () => { gain: unknown } };
        },
        arg1: number
    ) => void;

    // 855 obf: bootstrap.gk._jzt
    method_1411: (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1336: () => { field_1662: number } } | { method_1336: () => { gain: { value: unknown } } };

        // 855 obf: bootstrap._myq
        method_1452: (arg0: number) => { method_1336: () => { gain: unknown } }[];
    }) => boolean;

    // 855 obf: bootstrap.gk._jzu
    method_1414: (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1336: () => { field_1662: number } };
    }) => boolean | undefined;

    // 855 obf: bootstrap.gk._jzv
    method_1415: (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1336: () => { field_1662: number } };
    }) => boolean | undefined;

    // 855 obf: bootstrap.gk._jzx
    method_1408: (arg0?: AudioBuss) => unknown[] | undefined;

    // 855 obf: bootstrap.gk._jzy
    method_1395: (arg0: { method_1145: () => number }[], arg1: number) => void;

    // 855 obf: bootstrap.gk._jzz
    method_1393: (
        arg0?: { method_1336: () => unknown }[],
        arg1?: {
            // 855 obf: bootstrap._ohb
            method_1399: () => { method_1336: () => unknown };
        }
    ) => undefined;

    // 855 obf: bootstrap.gk._kaa
    method_1394: (
        arg0: {
            // 855 obf: bootstrap._fue
            method_1336: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 855 obf: bootstrap.gk._kac
    method_1436: (
        arg0: {
            // 855 obf: bootstrap._myo
            method_1412: (arg0: number) => {
                method_1450: () => number;
                method_1336: () => { gain: unknown };
                method_1451: (arg0: number) => void;
            };
        },
        arg1: number,
        arg2: number
    ) => void;

    // 855 obf: bootstrap.gk._kae
    method_1465: (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1450: () => unknown };
    }) => unknown;

    // 855 obf: bootstrap.gk._kaf
    method_1431: (
        arg0: {
            // 855 obf: bootstrap._myq
            method_1452: (arg0: number) => { method_1336: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 855 obf: bootstrap.gk._kah
    method_1432: (
        arg0: {
            // 855 obf: bootstrap._myo
            method_1412: (arg0: number) => {
                method_1336: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 855 obf: bootstrap.gk._kai
    method_1439: (
        arg0: {
            // 855 obf: bootstrap._myo
            method_1412: (arg0: number) => {
                method_1450: () => unknown;
                method_1336: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1451: (arg0: unknown[]) => void;
            };
        },
        arg1: unknown[]
    ) => void;

    // 855 obf: bootstrap.gk._kak
    method_1440: (
        arg0?: {
            // 855 obf: bootstrap._myo
            method_1412: (arg0: number) => {
                method_1450: () => unknown;
                method_1336: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1451: (arg0: unknown[]) => void;
            };
        },
        arg1?: unknown[]
    ) => void;

    // 855 obf: bootstrap.gk._kam
    method_1466: (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1336: () => { distanceModel: string } };
    }) => void;

    // 855 obf: bootstrap.gk._kao
    method_1441: (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1336: () => { distanceModel: string } };
    }) => void;

    // 855 obf: bootstrap.gk._kaq
    method_1467: (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1336: () => { distanceModel: string } };
    }) => void;

    // 855 obf: bootstrap.gk._kas
    method_1442: (
        arg0: {
            // 855 obf: bootstrap._myo
            method_1412: (arg0: number) => {
                method_1336: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 855 obf: bootstrap.gk._kat
    method_1430: (
        arg0: {
            // 855 obf: bootstrap._myq
            method_1452: (
                arg0: number
            ) => { method_1450: () => number; method_1336: () => { gain: unknown }; method_1451: (arg0: number) => void }[];
        },
        arg1: number[],
        arg2: unknown,
        arg3: number
    ) => void;

    // 855 obf: bootstrap.gk._kau
    method_1437: (arg0: {
        // 855 obf: bootstrap._myq
        method_1452: (arg0: number) => { method_1336: () => { gain: unknown } }[];
    }) => number;

    // 855 obf: bootstrap.gk._egx
    method_1468: () => void;

    // 855 obf: bootstrap.gk.decodeAudioData
    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 855 obf: bootstrap.gk._kav
    method_1438: (arg0: unknown) => boolean;

    // 855 obf: bootstrap.gk._kaw
    method_1469: () => number;

    // 855 obf: bootstrap.gk._kay
    method_1392: () => number;

    // 855 obf: bootstrap.gk._kba
    method_1446: (arg0: unknown) => unknown;

    // 855 obf: bootstrap.gk._egy
    method_1470: (arg0: unknown[], arg1: unknown[]) => void;
    // 855 obf: bootstrap.gk._kbd
    field_1670: AudioContext | undefined;
}

// 855 obf: bootstrap.gk.a
// 855 obf: bootstrap.gk
export const WebAudioRenderer = (arg0: {
    // 855 obf: bootstrap._egw
    field_1664: { field_1665: number; field_1666: number[]; field_1667: number; field_1668: number[] };
}) => {
    let var1: boolean;
    let var2: AudioContext | undefined;
    let method_7707: () => number;
    let method_7710: (
        arg0: {
            // 855 obf: bootstrap._dos
            method_235: () => number;
        },
        arg1: {
            // 855 obf: bootstrap._dos
            method_235: () => number;
        }
    ) => number;

    var1 = false;
    var2 = undefined;
    const var6: {
        method_1455: () => unknown;
        method_1457: () => unknown;
        method_1458: () => (arg0: unknown) => void;
        method_1459: () => (arg0: unknown) => void;
    }[] = [];
    const active = new Map<unknown, AudioDecodeRequest>();
    const listeners = new AbortController();
    let decodeLimit = 1;
    let var7: {
        method_1407: () => void;
        method_1427: () => number;
        method_235: () => number;
        method_1433: () => number;
        method_1422: () => void;
        method_3: () => void;
        method_1434: () => number;
        method_1423: (arg0: unknown) => void;
        method_1: (
            arg0: number,
            arg1: number,
            arg2: {
                method_1460: () => boolean;
                releaseResources: () => unknown;
                closeAudio: () => unknown;
                method_1461: () => unknown;
                method_1462: (arg0: unknown, arg1?: unknown) => unknown;
                toRotationMat4: (arg0?: unknown) => unknown;
                createPanner: () => unknown;
                createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                createGain: () => unknown;
                method_1463: () => unknown;
                method_1444: (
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
                method_1443: (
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
                method_1445: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                method_1464: (arg0: unknown, arg1: unknown) => unknown;
                method_1413: (arg0: unknown, arg1: number) => unknown;
                method_1411: (arg0?: unknown) => boolean;
                method_1414: (arg0?: unknown) => boolean | undefined;
                method_1415: (arg0?: unknown) => boolean | undefined;
                method_1408: (arg0?: AudioBuss) => unknown;
                method_1395: (arg0: unknown, arg1: number) => unknown;
                method_1393: (arg0?: unknown, arg1?: unknown) => unknown;
                method_1394: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1436: (arg0: unknown, arg1: number, arg2: number) => unknown;
                method_1465: (arg0?: unknown) => unknown;
                method_1431: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1432: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1439: (arg0: unknown, arg1: unknown) => unknown;
                method_1440: (arg0?: unknown, arg1?: unknown) => unknown;
                method_1466: (arg0?: unknown) => unknown;
                method_1441: (arg0?: unknown) => unknown;
                method_1467: (arg0?: unknown) => unknown;
                method_1442: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1430: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                method_1437: (arg0: unknown) => number;
                method_1468: () => unknown;
                decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                method_1438: (arg0: unknown) => boolean;
                method_1469: () => number;
                method_1392: () => number;
                method_1446: (arg0: unknown) => unknown;
                method_1470: (arg0: unknown, arg1: unknown) => unknown;
                field_1670: AudioContext | undefined;
            },
            arg3: boolean
        ) => void;
    }[][];
    let var8: AudioMixer;

    const method_7676 = (): void => {
        listeners.abort();
        var1 = false;
        var6.length = 0;
        active.clear();
        if (var2 && var2.state !== 'closed') {
            void var2.close().catch(() => {});
        }
    };

    function resumeAudio(event: {
        // 855 obf: bootstrap.type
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

    const method_7677 = () => {
        if (!var1) {
            return undefined;
        }
        const var1_2 = var2!.createPanner();
        var1_2.panningModel = 'equalpower';
        return var1_2;
    };

    const method_7678 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelSplitter(arg0);
    };

    const method_7679 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelMerger(arg0);
    };

    const method_7680 = () => {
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

    const method_7681 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 855 obf: bootstrap.type
            type: string;
            // 855 obf: bootstrap.frequency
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
        // 855 obf: bootstrap.gk._jzb
        method_1460(): boolean {
            return var1;
        },
        releaseResources: method_7676,
        closeAudio: method_7676,

        // 855 obf: bootstrap.gk._jzc
        method_1461() {
            if (!var1) {
                return undefined;
            }
            return var8;
        },

        // 855 obf: bootstrap.gk._jze
        method_1462(arg0: unknown, arg1?: unknown) {
            if (!var1) {
                return undefined;
            }
            if (arg1 === undefined || arg1 === null) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var7.length; var1_2++) {
                if (var7[var1_2].length > 0) {
                    const var2 = var7[var1_2][0];
                    if (var2.method_1434() !== arg0) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1433();
                        if (var5 === VoiceState.field_1651) {
                            var4.method_1423(arg1);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },

        // 855 obf: bootstrap.gk._ehh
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
                    if (var2.method_1434() !== AudioChannelConstants.field_1649) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1433();
                        if (var5 === VoiceState.field_1651) {
                            var4.method_1423(arg0);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },
        createPanner: method_7677,
        createChannelSplitter: method_7678,
        createChannelMerger: method_7679,
        createGain: method_7680,
        method_1463: method_7681
    } as WebAudioRenderer;

    const method_7682 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 855 obf: bootstrap.type
            type: string;
            // 855 obf: bootstrap.frequency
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
    var5.method_1463 = method_7681;
    const method_7683 = (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 855 obf: bootstrap._ohc
            method_1400: () => { method_1336: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => {
        let var1_2:
            | {
                  // 855 obf: bootstrap.connect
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
        const var2_2 = method_7680();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg7.method_1400().method_1336());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7707());
        if (arg9) {
            (var1_2 as
                | {
                      // 855 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7677();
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
        (var3_2 as typeof var3_2 & { field_1663: unknown }).field_1663 = arg1;
        (var3_2 as typeof var3_2 & { endTime: number }).endTime = arg2;
        if (arg2 >= 0 && arg4) {
            if (var3_2.stop !== undefined) {
                var3_2.stop(arg2);
            } else {
                (var3_2 as typeof var3_2 & { noteOff: (arg0: number) => void }).noteOff(arg2);
            }
        }
        const var4: unknown[] = [];
        const var5 = new AudioNodeHandle(AudioNodeType.field_605, var2_2);
        const var6 = new AudioNodeHandle(AudioNodeType.field_603, var3_2);
        var5.method_1451(arg8);
        var4.push(var5);
        if (arg9) {
            const var7 = new AudioNodeHandle(AudioNodeType.field_604, var1_2);
            var4.push(var7);
        }
        var4.push(var6);
        return new AudioNodeList(var4 as { method_1145: () => unknown }[]);
    };
    var5.method_1444 = method_7683 as (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 855 obf: bootstrap._ohc
            method_1400: () => { method_1336: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: unknown
    ) => null | undefined;
    const method_7684 = (
        arg0: {
            // 855 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 855 obf: bootstrap._ohc
            method_1400: () => { method_1336: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 855 obf: bootstrap._kpw
            field_1661: unknown;
            // 855 obf: bootstrap._jzk
            field_1669: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => {
        let var1_2:
            | {
                  // 855 obf: bootstrap.connect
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
        const var3_2 = method_7680();
        const var4 = method_7681();
        if (arg11) {
            (var1_2 as
                | {
                      // 855 obf: bootstrap.connect
                      connect: (arg0: unknown) => void;
                  }
                | {
                      // 855 obf: bootstrap.type
                      type: string;
                      // 855 obf: bootstrap.frequency
                      frequency: { value: number };
                  }
                | undefined) = method_7682();
            var1_2!.connect(arg7.method_1400().method_1336());
            (
                var4 as typeof var4 & {
                    connect: (
                        arg0:
                            | {
                                  // 855 obf: bootstrap.connect
                                  connect: (arg0: unknown) => void;
                              }
                            | undefined
                    ) => void;
                }
            ).connect(var1_2);
        } else {
            (var4 as typeof var4 & { connect: (arg0: unknown) => void }).connect(arg7.method_1400().method_1336());
        }
        (
            var3_2 as {
                connect: (
                    arg0:
                        | {
                              // 855 obf: bootstrap.type
                              type: string;
                              // 855 obf: bootstrap.frequency
                              frequency: { value: number };
                          }
                        | undefined
                ) => void;
            }
        ).connect(var4);
        (var3_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7707());
        const var5 = arg9.field_1661 ? 2 : arg0.numberOfChannels;
        const var6 = 2;
        arg9.field_1669 = var6;
        const var7 = method_7678(var6);
        const var8 = method_7679(var6);
        const var9: unknown[] = [];
        let var10_2 = 0;
        for (let var11_2 = 0; var11_2 < var6; var11_2++) {
            const var12_2 = method_7680();
            (
                var7!.connect as ((arg0: AudioNode | AudioParam, arg1: number, arg2: number) => AudioNode & void) &
                    typeof ChannelSplitterNode.prototype.connect
            )(var12_2 as AudioNode | AudioParam, var10_2, 0);
            (var12_2 as { connect: (arg0: ChannelMergerNode | undefined, arg1: number, arg2: number) => void }).connect(var8, 0, var11_2);
            (var12_2 as { gain: { setValueAtTime: (arg0: number, arg1: number) => void } }).gain.setValueAtTime(0, method_7707());
            var9.push(var12_2);
            ++var10_2;
            if (var10_2 >= var5) {
                var10_2 = var5 - 1;
            }
        }
        let var13_2:
            | {
                  // 855 obf: bootstrap.connect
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
        if (arg9.field_1661) {
            (var13_2 as
                | {
                      // 855 obf: bootstrap.connect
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
                | undefined) = method_7677();
            (var13_2!.connect as (arg0: typeof var7) => void)(var7);
        }
        (var8!.connect as (arg0: AudioNode | AudioParam) => AudioNode & void)(var3_2 as AudioNode | AudioParam);
        const var14_2 = var2.createBufferSource();
        (var14_2.buffer as
            | AudioBuffer
            | {
                  // 855 obf: bootstrap.numberOfChannels
                  numberOfChannels: number;
              }
            | null) = arg0;
        (
            var14_2.connect as ((
                arg0:
                    | ChannelSplitterNode
                    | {
                          // 855 obf: bootstrap.connect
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
        const var16 = new AudioNodeHandle(AudioNodeType.field_609, var4);
        if (arg11) {
            var2_2 = new AudioNodeHandle(AudioNodeType.field_610, var1_2);
        }
        const var17 = new AudioNodeHandle(AudioNodeType.field_605, var3_2);
        const var18 = new AudioNodeHandle(AudioNodeType.field_603, var14_2);
        const var19 = new AudioNodeHandle(AudioNodeType.field_611, var7);
        const var20 = new AudioNodeHandle(AudioNodeType.field_612, var8);
        if (var13_2 !== undefined) {
            const var21 = new AudioNodeHandle(AudioNodeType.field_604, var13_2);
            var15_2.push(var21);
        }
        for (let var22 = 0; var22 < var6; var22++) {
            const var23 = new AudioNodeHandle(AudioNodeType.field_613, var9[var22]);
            var23.method_1451(0);
            var15_2.push(var23);
        }
        var15_2.push(var16);
        if (arg11) {
            var15_2.push(var2_2);
        }
        var17.method_1451(arg8);
        var15_2.push(var17);
        var15_2.push(var19);
        var15_2.push(var20);
        var15_2.push(var18);
        return new AudioNodeList(var15_2 as { method_1145: () => unknown }[]);
    };
    var5.method_1443 = method_7684 as (
        arg0: {
            // 855 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 855 obf: bootstrap._ohc
            method_1400: () => { method_1336: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 855 obf: bootstrap._kpw
            field_1661: unknown;
            // 855 obf: bootstrap._jzk
            field_1669: number;
        },
        arg10: unknown,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;
    const method_7685 = (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._fue
            method_1336: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => {
        let var1_2:
            | {
                  // 855 obf: bootstrap.connect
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
        const var2_2 = method_7680();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg3.method_1336());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg4, method_7707());
        if (arg5) {
            (var1_2 as
                | {
                      // 855 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7677();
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
        const var5 = new AudioNodeHandle(AudioNodeType.field_605, var2_2);
        let var6: AudioNodeHandle = new AudioNodeHandle(AudioNodeType.field_604, var1_2);
        const var7 = new AudioNodeHandle(AudioNodeType.field_603, var3_2);
        var4.push(var5);
        if (arg5) {
            var6 = new AudioNodeHandle(AudioNodeType.field_604, var1_2);
            var4.push(var6);
        }
        var4.push(var7);
        return new AudioNodeList(var4 as { method_1145: () => unknown }[]);
    };
    var5.method_1445 = method_7685 as (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._fue
            method_1336: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;
    const method_7686 = (
        arg0: {
            // 855 obf: bootstrap._myo
            method_1412: (arg0: number) => { method_1336: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1412(AudioNodeType.field_603).method_1336();
        if (var1_2 !== undefined) {
            if (var1_2.start !== undefined) {
                var1_2.start(arg1);
            } else {
                var1_2.noteOn(arg1);
            }
        }
    };
    var5.method_1464 = method_7686;
    const method_7687 = (
        arg0: {
            // 855 obf: bootstrap._myo
            method_1412: (
                arg0: number
            ) =>
                | { method_1336: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1336: () => { gain: unknown } };
        },
        arg1: number
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1412(AudioNodeType.field_603).method_1336();
        if (var1_2 !== undefined) {
            const gain = arg0.method_1412(AudioNodeType.field_605);
            const time = method_7707();
            if (gain && arg1 <= time && (((var1_2 as typeof var1_2 & { scheduledStart: unknown }).scheduledStart ?? 0) as number) <= time) {
                rampGain(
                    (
                        gain.method_1336() as (
                            | { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown }
                            | { gain: unknown }
                        ) & {
                            gain: {
                                // 855 obf: bootstrap.value
                                value: unknown;

                                // 855 mapped synthetic member
                                cancelScheduledValues: (arg0: number) => void;

                                // 855 obf: bootstrap.setValueAtTime
                                setValueAtTime: (arg0: unknown, arg1: number) => void;

                                // 855 obf: bootstrap.linearRampToValueAtTime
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
    var5.method_1413 = method_7687;
    const method_7688 = (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1336: () => { field_1662: number } } | { method_1336: () => { gain: { value: unknown } } };

        // 855 obf: bootstrap._myq
        method_1452: (arg0: number) => { method_1336: () => { gain: unknown } }[];
    }): boolean => {
        if (!var1) {
            return false;
        }
        if (arg0 === undefined) {
            return false;
        }
        const var1_2 = arg0.method_1412(AudioNodeType.field_603);
        if (var1_2 === undefined) {
            return false;
        }
        const var2 = arg0.method_1412(AudioNodeType.field_605);
        const var3 = arg0.method_1452(AudioNodeType.field_613);
        const var4 =
            (var1_2.method_1336() as ({ field_1662: number } | { gain: { value: unknown } }) & { field_1662: number }).field_1662 ===
            PlaybackState.field_1655;
        if (var2 === undefined && (var3 === undefined || var3.length <= 0)) {
            return var4;
        }
        let var5 = (var2.method_1336() as ({ field_1662: number } | { gain: { value: unknown } }) & { gain: { value: unknown } }).gain
            .value;
        let var6 = false;
        for (let var7 = 0; var7 < var3.length; var7++) {
            const var8 =
                (var2.method_1336() as ({ field_1662: number } | { gain: { value: unknown } }) & { gain: { value: number } }).gain.value *
                (var3[var7].method_1336().gain as { value: number }).value;
            if (var8 > (var5 as number) || var6 === false) {
                var5 = var8;
                var6 = true;
            }
        }
        return var4 && (var5 as number) > 0.01;
    };
    var5.method_1411 = method_7688;
    const method_7689 = (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1336: () => { field_1662: number } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1412(AudioNodeType.field_603);
        if (var1_2 === undefined) {
            return true;
        } else {
            return var1_2.method_1336().field_1662 === PlaybackState.FINISHED_STATE;
        }
    };
    var5.method_1414 = method_7689;
    const method_7690 = (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1336: () => { field_1662: number } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1412(AudioNodeType.field_603);
        if (var1_2 === undefined) {
            return false;
        } else {
            return var1_2.method_1336().field_1662 === PlaybackState.field_1655;
        }
    };
    var5.method_1415 = method_7690;
    const method_7691 = (arg0?: AudioBuss) => {
        if (!var1) {
            return;
        }
        if (var2 == undefined) {
            return undefined;
        }
        const var1_2: unknown[] = [];
        const var2_2 = method_7680();
        let var3:
            | {
                  // 855 obf: bootstrap._fue
                  method_1336: () => unknown;
              }
            | undefined = undefined;
        if (arg0 !== undefined) {
            var3 = arg0.method_1399() as
                | {
                      // 855 obf: bootstrap._fue
                      method_1336: () => unknown;
                  }
                | undefined;
        }
        (var2_2 as { connect: (arg0: unknown) => void }).connect(var3 !== undefined ? var3.method_1336() : var2.destination);
        const var4 = new AudioNodeHandle(AudioNodeType.field_605, var2_2);
        var1_2.push(var4);
        return var1_2;
    };
    var5.method_1408 = method_7691;

    // 855 obf: bootstrap.gk._jzy
    var5.method_1395 = (arg0: { method_1145: () => number }[], arg1: number) => {
        if (!var1) {
            return;
        }
        if (arg0 !== undefined) {
            let var1_2:
                | {
                      // 855 obf: bootstrap._fue
                      method_1336: () => { gain: unknown };
                  }
                | undefined = undefined;
            for (let var2 = 0; var2 < arg0.length; var2++) {
                if (arg0[var2].method_1145() === AudioNodeType.field_605) {
                    (var1_2 as
                        | {
                              // 855 obf: bootstrap._fue
                              method_1336: () => { gain: unknown };
                          }
                        | { method_1145: () => number }
                        | undefined) = arg0[var2];
                    break;
                }
            }
            if (var1_2 !== undefined) {
                rampGain(
                    (
                        var1_2 as {
                            method_1336: () => {
                                gain: {
                                    // 855 obf: bootstrap.value
                                    value: unknown;

                                    // 855 mapped synthetic member
                                    cancelScheduledValues: (arg0: number) => void;

                                    // 855 obf: bootstrap.setValueAtTime
                                    setValueAtTime: (arg0: unknown, arg1: number) => void;

                                    // 855 obf: bootstrap.linearRampToValueAtTime
                                    linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                                };
                            };
                        }
                    ).method_1336().gain,
                    arg1
                );
            }
        }
    };

    // 855 obf: bootstrap.gk._jzz
    Object.defineProperty(var5, 'method_1393', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0?: { method_1336: () => unknown }[],
            arg1?: {
                // 855 obf: bootstrap._ohb
                method_1399: () => { method_1336: () => unknown };
            }
        ) => {
            if (!var1) {
                return;
            }
            if (arg0 !== undefined) {
                let var1_2:
                    | {
                          // 855 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined = undefined;
                var1_2 = arg0[arg0.length - 1].method_1336() as
                    | {
                          // 855 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined;
                const var2_2 = method_7681();
                (var1_2!.connect as (arg0: typeof var2_2) => void)(var2_2);
                if (arg1 !== undefined) {
                    const var3 = arg1.method_1399();
                    (var2_2 as typeof var2_2 & { connect: (arg0: unknown) => void }).connect(var3.method_1336());
                } else {
                    (var2_2 as typeof var2_2 & { connect: (arg0: AudioDestinationNode) => void }).connect(var2!.destination);
                }
                const var4 = new AudioNodeHandle(AudioNodeType.field_609, var2_2);
                arg0.push(var4);
            }
        }
    });
    const method_7692 = (
        arg0: {
            // 855 obf: bootstrap._fue
            method_1336: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            arg0.method_1336() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                Q: { value: unknown };
            }
        ).Q.value = arg2;
        (
            arg0.method_1336() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                frequency: { value: unknown };
            }
        ).frequency.value = arg1;
        (
            arg0.method_1336() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                gain: { value: unknown };
            }
        ).gain.value = arg3;
    };
    var5.method_1394 = method_7692;
    const method_7693 = (
        arg0: {
            // 855 obf: bootstrap._myo
            method_1412: (arg0: number) => {
                method_1450: () => number;
                method_1336: () => { gain: unknown };
                method_1451: (arg0: number) => void;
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
        const var1_2 = arg0.method_1412(AudioNodeType.field_605);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1450();
            if (var2 !== arg1) {
                rampGain(
                    var1_2.method_1336().gain as {
                        // 855 obf: bootstrap.value
                        value: unknown;

                        // 855 mapped synthetic member
                        cancelScheduledValues: (arg0: number) => void;

                        // 855 obf: bootstrap.setValueAtTime
                        setValueAtTime: (arg0: unknown, arg1: number) => void;

                        // 855 obf: bootstrap.linearRampToValueAtTime
                        linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                    },
                    arg1,
                    arg2
                );
                var1_2.method_1451(arg1);
            }
        }
    };
    var5.method_1436 = method_7693;
    const method_7694 = (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1450: () => unknown };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1412(AudioNodeType.field_605);
        if (var1_2 !== undefined) {
            return var1_2.method_1450();
        }
    };
    var5.method_1465 = method_7694;
    const method_7695 = (
        arg0: {
            // 855 obf: bootstrap._myq
            method_1452: (arg0: number) => { method_1336: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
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
        const var1_2 = arg0.method_1452(AudioNodeType.field_609);
        if (var1_2 !== null && var1_2 != undefined) {
            for (let var2 = 0; var2 < var1_2.length; var2++) {
                (
                    var1_2[var2].method_1336() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        frequency: { value: unknown };
                    }
                ).frequency.value = arg1;
                (
                    var1_2[var2].method_1336() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & { Q: { value: unknown } }
                ).Q.value = arg2;
                (
                    var1_2[var2].method_1336() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        gain: { value: unknown };
                    }
                ).gain.value = arg3;
            }
        }
    };
    var5.method_1431 = method_7695;
    const method_7696 = (
        arg0: {
            // 855 obf: bootstrap._myo
            method_1412: (arg0: number) => {
                method_1336: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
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
        const var1_2 = arg0.method_1412(AudioNodeType.field_610);
        if (var1_2 !== null && var1_2 != undefined) {
            (
                var1_2.method_1336() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    frequency: { value: unknown };
                }
            ).frequency.value = arg1;
            (
                var1_2.method_1336() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    Q: { value: unknown };
                }
            ).Q.value = arg2;
            (
                var1_2.method_1336() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    gain: { value: unknown };
                }
            ).gain.value = arg3;
        }
    };
    var5.method_1432 = method_7696;
    const method_7697 = (
        arg0: {
            // 855 obf: bootstrap._myo
            method_1412: (arg0: number) => {
                method_1450: () => unknown;
                method_1336: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1451: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_1412(AudioNodeType.field_604);
        if (var1_2 !== null && var1_2 != undefined) {
            const var2 = var1_2.method_1450();
            if (var2 != arg1) {
                var1_2.method_1336().setPosition(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1451(arg1);
            }
        }
    };
    var5.method_1439 = method_7697;
    const method_7698 = (
        arg0?: {
            // 855 obf: bootstrap._myo
            method_1412: (arg0: number) => {
                method_1450: () => unknown;
                method_1336: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1451: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_1412(AudioNodeType.field_604);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1450();
            if (var2 !== arg1) {
                var1_2.method_1336().setVelocity?.(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1451(arg1);
            }
        }
    };
    var5.method_1440 = method_7698;
    const method_7699 = (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1336: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1412(AudioNodeType.field_604);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1336().distanceModel = 'exponential';
        }
    };
    var5.method_1466 = method_7699;
    const method_7700 = (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1336: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1412(AudioNodeType.field_604);
        if (var1_2 !== null && var1_2 !== undefined) {
            var1_2.method_1336().distanceModel = 'linear';
        }
    };
    var5.method_1441 = method_7700;
    const method_7701 = (arg0?: {
        // 855 obf: bootstrap._myo
        method_1412: (arg0: number) => { method_1336: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1412(AudioNodeType.field_604);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1336().distanceModel = 'inverse';
        }
    };
    var5.method_1467 = method_7701;
    const method_7702 = (
        arg0: {
            // 855 obf: bootstrap._myo
            method_1412: (arg0: number) => {
                method_1336: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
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
        const var1_2 = arg0.method_1412(AudioNodeType.field_604);
        if (var1_2 !== undefined) {
            (
                var1_2.method_1336() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    refDistance: {} | null;
                }
            ).refDistance = arg1;
            (
                var1_2.method_1336() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    maxDistance: {} | null;
                }
            ).maxDistance = arg2;
            (
                var1_2.method_1336() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    rolloffFactor: unknown;
                }
            ).rolloffFactor = arg3;
        }
    };
    var5.method_1442 = method_7702;

    // 855 obf: bootstrap.gk._kat
    var5.method_1430 = (
        arg0: {
            // 855 obf: bootstrap._myq
            method_1452: (
                arg0: number
            ) => { method_1450: () => number; method_1336: () => { gain: unknown }; method_1451: (arg0: number) => void }[];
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
        const var1_2 = arg0.method_1452(AudioNodeType.field_613);
        if (var1_2.length > 0) {
            for (let var2 = 0; var2 < arg1.length; var2++) {
                const var3 = var1_2[var2].method_1450();
                if (var3 !== arg1[var2]) {
                    rampGain(
                        var1_2[var2].method_1336().gain as {
                            // 855 obf: bootstrap.value
                            value: unknown;

                            // 855 mapped synthetic member
                            cancelScheduledValues: (arg0: number) => void;

                            // 855 obf: bootstrap.setValueAtTime
                            setValueAtTime: (arg0: unknown, arg1: number) => void;

                            // 855 obf: bootstrap.linearRampToValueAtTime
                            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                        },
                        arg1[var2],
                        arg3
                    );
                    var1_2[var2].method_1451(arg1[var2]);
                }
            }
        }
    };

    // 855 obf: bootstrap.gk._kau
    var5.method_1437 = (arg0: {
        // 855 obf: bootstrap._myq
        method_1452: (arg0: number) => { method_1336: () => { gain: unknown } }[];
    }): number => {
        const var1 = arg0.method_1452(AudioNodeType.field_605);
        const var2 = arg0.method_1452(AudioNodeType.field_613);
        let var3 = 1;
        if (var1 !== undefined) {
            for (let var4 = 0; var4 < var1.length; var4++) {
                var3 *= (var1[var4].method_1336().gain as { value: number }).value;
            }
        }
        if (var2 !== undefined) {
            let var5 = 0;
            for (let var6 = 0; var6 < var2.length; var6++) {
                var5 += (var2[var6].method_1336().gain as { value: number }).value;
            }
            var5 /= var2.length;
            var3 *= var5;
        }
        return var3;
    };
    const method_7703 = () => {
        let var1_2: number;

        if (!var1) {
            return;
        }
        if (var8 != undefined) {
            var8.method_1407();
        }
        for (let var2_2 = 0; var2_2 < var7.length; var2_2++) {
            if (var7[var2_2].length > 0) {
                let var3: boolean | number = false;
                for (var1_2 = 0; var1_2 < var7[var2_2].length; var1_2++) {
                    var7[var2_2][var1_2].method_1407();
                    var3 = +var3 | +var7[var2_2][var1_2].method_1427();
                }
                if (var3) {
                    var7[var2_2].sort(method_7710);
                }
                const var4_2 = 3;
                let var5 = false;
                var1_2 = var7[var2_2].length - 1;
                while (var5 == false) {
                    const var6_2 = var7[var2_2][var1_2].method_235();
                    const var7_2 = var7[var2_2][var1_2].method_1433();
                    if (var6_2 < 0) {
                        if (var7_2 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1422();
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
                        const var8_2 = var7[var2_2][var1_2].method_235();
                        const var9 = var7[var2_2][var1_2].method_1433();
                        if (var9 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1422();
                            var7[var2_2][var1_2].method_3();
                        }
                        var1_2--;
                    }
                }
            }
        }
        for (let index = 0; index < var6.length && active.size < decodeLimit; index++) {
            const request = var6[index];
            const voice = request.method_1455();
            if (active.has(voice)) {
                continue;
            }
            var6.splice(index--, 1);
            (active.set as ((arg0: typeof voice, arg1: typeof request) => ReturnType<typeof active.set>) & typeof active.set)(
                voice,
                request
            );
            void var2!
                .decodeAudioData(request.method_1457() as ArrayBuffer)
                .then(
                    (buffer: unknown) => {
                        if (var1) {
                            request.method_1458()(buffer);
                        }
                    },
                    (error: unknown) => {
                        if (var1) {
                            request.method_1459()?.(error);
                        }
                    }
                )
                .finally(() => active.delete(voice));
        }
    };
    var5.method_1468 = method_7703;
    const method_7704 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        const var1 = new AudioDecodeRequest();
        var1.method_1(arg0, arg1, arg2, arg3, arg4);
        (var6.push as ((arg0: typeof var1) => number) & typeof var6.push)(var1);
    };
    var5.decodeAudioData = method_7704;
    const method_7705 = (arg0: unknown): boolean => {
        for (let index = var6.length - 1; index >= 0; index--) {
            if (var6[index].method_1455() === arg0) {
                var6.splice(index, 1);
            }
        }
        return !active.has(arg0);
    };
    var5.method_1438 = method_7705;
    const method_7706 = (): number => {
        return active.size;
    };
    var5.method_1469 = method_7706;
    const gainRampSeconds = 0.005;
    function rampGain(
        gain: {
            // 855 obf: bootstrap.value
            value: unknown;

            // 855 mapped synthetic member
            cancelScheduledValues: (arg0: number) => void;

            // 855 obf: bootstrap.setValueAtTime
            setValueAtTime: (arg0: unknown, arg1: number) => void;

            // 855 obf: bootstrap.linearRampToValueAtTime
            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
        },
        target: number,
        seconds = gainRampSeconds
    ): void {
        const time = method_7707();
        const current = gain.value;
        gain.cancelScheduledValues(time);
        gain.setValueAtTime(current, time);
        gain.linearRampToValueAtTime(target, time + Math.max(gainRampSeconds, seconds));
    }

    method_7707 = (): number => var2!.currentTime;
    var5.method_1392 = method_7707;
    const method_7708 = (arg0: unknown) => active.get(arg0)?.method_1456();
    var5.method_1446 = method_7708;
    const method_7709 = (arg0: unknown[], arg1: unknown[]): void => {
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
    var5.method_1470 = method_7709;
    method_7710 = (arg0, arg1): number => {
        const var1 = arg0.method_235();
        const var2 = arg1.method_235();
        return var2 - var1;
    };

    const method_7711 = (arg0: {
        // 855 obf: bootstrap._ixu
        field_1665: number;
        // 855 obf: bootstrap._ixr
        field_1666: number[];
        // 855 obf: bootstrap._ixs
        field_1667: number;
        // 855 obf: bootstrap._ixt
        field_1668: number[];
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
        decodeLimit = Math.max(1, arg0.field_1665 || 1);
        const options = { capture: true, signal: listeners.signal };
        for (const event of ['pointerdown', 'pointerup', 'keydown', 'pageshow', 'focus']) {
            window.addEventListener(event, resumeAudio, options);
        }
        document.addEventListener('visibilitychange', resumeAudio, options);
        var5.field_1670 = var2;
        const var1_2 = arg0.field_1666[AudioChannelConstants.field_1645];
        const var2_2 = arg0.field_1666[AudioChannelConstants.field_1646];
        const var3 = arg0.field_1666[AudioChannelConstants.field_1647];
        const var4 = AudioChannelConstants.field_1648 + arg0.field_1667;
        var7 = new Array<
            {
                method_1407: () => void;
                method_1427: () => number;
                method_235: () => number;
                method_1433: () => number;
                method_1422: () => void;
                method_3: () => void;
                method_1434: () => number;
                method_1423: (arg0: unknown) => void;
                method_1: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1460: () => boolean;
                        releaseResources: () => unknown;
                        closeAudio: () => unknown;
                        method_1461: () => unknown;
                        method_1462: (arg0: unknown, arg1?: unknown) => unknown;
                        toRotationMat4: (arg0?: unknown) => unknown;
                        createPanner: () => unknown;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                        createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                        createGain: () => unknown;
                        method_1463: () => unknown;
                        method_1444: (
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
                        method_1443: (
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
                        method_1445: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                        method_1464: (arg0: unknown, arg1: unknown) => unknown;
                        method_1413: (arg0: unknown, arg1: number) => unknown;
                        method_1411: (arg0?: unknown) => boolean;
                        method_1414: (arg0?: unknown) => boolean | undefined;
                        method_1415: (arg0?: unknown) => boolean | undefined;
                        method_1408: (arg0?: AudioBuss) => unknown;
                        method_1395: (arg0: unknown, arg1: number) => unknown;
                        method_1393: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_1394: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1436: (arg0: unknown, arg1: number, arg2: number) => unknown;
                        method_1465: (arg0?: unknown) => unknown;
                        method_1431: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1432: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1439: (arg0: unknown, arg1: unknown) => unknown;
                        method_1440: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_1466: (arg0?: unknown) => unknown;
                        method_1441: (arg0?: unknown) => unknown;
                        method_1467: (arg0?: unknown) => unknown;
                        method_1442: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1430: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                        method_1437: (arg0: unknown) => number;
                        method_1468: () => unknown;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1438: (arg0: unknown) => boolean;
                        method_1469: () => number;
                        method_1392: () => number;
                        method_1446: (arg0: unknown) => unknown;
                        method_1470: (arg0: unknown, arg1: unknown) => unknown;
                        field_1670: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }[]
        >(var4);
        (var7[AudioChannelConstants.field_1645] as
            | NonNullable<typeof var7>[number]
            | {
                  // 855 obf: bootstrap._bub
                  method_1407: () => void;

                  // 855 obf: bootstrap._uuq
                  method_1427: () => number;

                  // 855 obf: bootstrap._dos
                  method_235: () => number;

                  // 855 obf: bootstrap._uvc
                  method_1433: () => number;

                  // 855 obf: bootstrap._qir
                  method_1422: () => void;

                  // 855 obf: bootstrap._cwi
                  method_3: () => void;

                  // 855 obf: bootstrap._uvd
                  method_1434: () => unknown;

                  // 855 obf: bootstrap._qip
                  method_1423: (arg0: unknown) => void;

                  // 855 obf: bootstrap._bg
                  method_1: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1460: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1461: () => undefined;
                          method_1462: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1463: () => undefined;
                          method_1444: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1400: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1443: (
                              arg0: {
                                  // 855 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1400: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 855 obf: bootstrap._kpw
                                  field_1661: unknown;
                                  // 855 obf: bootstrap._jzk
                                  field_1669: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1445: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 855 obf: bootstrap._fue
                                  method_1336: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1464: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1413: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1411: (arg0?: {
                              method_1412: (arg0: unknown) => unknown;
                              method_1452: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1414: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1415: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1408: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1395: (arg0: { method_1145: unknown }[], arg1: number) => undefined;
                          method_1393: (arg0?: { method_1336: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1394: (
                              arg0: {
                                  // 855 obf: bootstrap._fue
                                  method_1336: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1436: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1465: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                          method_1431: (
                              arg0: { method_1452: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1432: (
                              arg0: { method_1412: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1439: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1440: (arg0?: { method_1412: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1466: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                          method_1441: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                          method_1467: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                          method_1442: (
                              arg0: { method_1412: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1430: (
                              arg0: { method_1452: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1437: (arg0: { method_1452: (arg0: unknown) => unknown }) => number;
                          method_1468: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1438: (arg0: unknown) => boolean;
                          method_1469: () => number;
                          method_1392: () => number;
                          method_1446: (arg0: unknown) => unknown;
                          method_1470: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1670: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 855 obf: bootstrap._bub
            method_1407: () => void;

            // 855 obf: bootstrap._uuq
            method_1427: () => number;

            // 855 obf: bootstrap._dos
            method_235: () => number;

            // 855 obf: bootstrap._uvc
            method_1433: () => number;

            // 855 obf: bootstrap._qir
            method_1422: () => void;

            // 855 obf: bootstrap._cwi
            method_3: () => void;

            // 855 obf: bootstrap._uvd
            method_1434: () => number;

            // 855 obf: bootstrap._qip
            method_1423: (arg0: unknown) => void;

            // 855 obf: bootstrap._bg
            method_1: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1460: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1461: () => undefined;
                    method_1462: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1463: () => undefined;
                    method_1444: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1400: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1443: (
                        arg0: {
                            // 855 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1400: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 855 obf: bootstrap._kpw
                            field_1661: unknown;
                            // 855 obf: bootstrap._jzk
                            field_1669: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1445: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 855 obf: bootstrap._fue
                            method_1336: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1464: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1413: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1411: (arg0?: AudioNodeList) => boolean;
                    method_1414: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1415: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1408: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1395: (arg0: { method_1145: unknown }[], arg1: number) => undefined;
                    method_1393: (arg0?: { method_1336: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1394: (
                        arg0: {
                            // 855 obf: bootstrap._fue
                            method_1336: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1436: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1465: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                    method_1431: (
                        arg0: { method_1452: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1432: (
                        arg0: { method_1412: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1439: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1440: (arg0?: { method_1412: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1466: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                    method_1441: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                    method_1467: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                    method_1442: (
                        arg0: { method_1412: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1430: (
                        arg0: { method_1452: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1437: (arg0: { method_1452: (arg0: unknown) => unknown }) => number;
                    method_1468: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1438: (arg0: unknown) => boolean;
                    method_1469: () => number;
                    method_1392: () => number;
                    method_1446: (arg0: unknown) => unknown;
                    method_1470: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1670: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var1_2);
        (var7[AudioChannelConstants.field_1646] as
            | NonNullable<typeof var7>[number]
            | {
                  // 855 obf: bootstrap._bub
                  method_1407: () => void;

                  // 855 obf: bootstrap._uuq
                  method_1427: () => number;

                  // 855 obf: bootstrap._dos
                  method_235: () => number;

                  // 855 obf: bootstrap._uvc
                  method_1433: () => number;

                  // 855 obf: bootstrap._qir
                  method_1422: () => void;

                  // 855 obf: bootstrap._cwi
                  method_3: () => void;

                  // 855 obf: bootstrap._uvd
                  method_1434: () => unknown;

                  // 855 obf: bootstrap._qip
                  method_1423: (arg0: unknown) => void;

                  // 855 obf: bootstrap._bg
                  method_1: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1460: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1461: () => undefined;
                          method_1462: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1463: () => undefined;
                          method_1444: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1400: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1443: (
                              arg0: {
                                  // 855 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1400: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 855 obf: bootstrap._kpw
                                  field_1661: unknown;
                                  // 855 obf: bootstrap._jzk
                                  field_1669: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1445: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 855 obf: bootstrap._fue
                                  method_1336: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1464: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1413: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1411: (arg0?: {
                              method_1412: (arg0: unknown) => unknown;
                              method_1452: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1414: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1415: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1408: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1395: (arg0: { method_1145: unknown }[], arg1: number) => undefined;
                          method_1393: (arg0?: { method_1336: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1394: (
                              arg0: {
                                  // 855 obf: bootstrap._fue
                                  method_1336: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1436: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1465: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                          method_1431: (
                              arg0: { method_1452: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1432: (
                              arg0: { method_1412: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1439: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1440: (arg0?: { method_1412: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1466: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                          method_1441: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                          method_1467: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                          method_1442: (
                              arg0: { method_1412: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1430: (
                              arg0: { method_1452: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1437: (arg0: { method_1452: (arg0: unknown) => unknown }) => number;
                          method_1468: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1438: (arg0: unknown) => boolean;
                          method_1469: () => number;
                          method_1392: () => number;
                          method_1446: (arg0: unknown) => unknown;
                          method_1470: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1670: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 855 obf: bootstrap._bub
            method_1407: () => void;

            // 855 obf: bootstrap._uuq
            method_1427: () => number;

            // 855 obf: bootstrap._dos
            method_235: () => number;

            // 855 obf: bootstrap._uvc
            method_1433: () => number;

            // 855 obf: bootstrap._qir
            method_1422: () => void;

            // 855 obf: bootstrap._cwi
            method_3: () => void;

            // 855 obf: bootstrap._uvd
            method_1434: () => number;

            // 855 obf: bootstrap._qip
            method_1423: (arg0: unknown) => void;

            // 855 obf: bootstrap._bg
            method_1: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1460: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1461: () => undefined;
                    method_1462: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1463: () => undefined;
                    method_1444: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1400: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1443: (
                        arg0: {
                            // 855 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1400: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 855 obf: bootstrap._kpw
                            field_1661: unknown;
                            // 855 obf: bootstrap._jzk
                            field_1669: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1445: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 855 obf: bootstrap._fue
                            method_1336: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1464: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1413: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1411: (arg0?: AudioNodeList) => boolean;
                    method_1414: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1415: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1408: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1395: (arg0: { method_1145: unknown }[], arg1: number) => undefined;
                    method_1393: (arg0?: { method_1336: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1394: (
                        arg0: {
                            // 855 obf: bootstrap._fue
                            method_1336: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1436: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1465: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                    method_1431: (
                        arg0: { method_1452: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1432: (
                        arg0: { method_1412: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1439: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1440: (arg0?: { method_1412: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1466: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                    method_1441: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                    method_1467: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                    method_1442: (
                        arg0: { method_1412: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1430: (
                        arg0: { method_1452: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1437: (arg0: { method_1452: (arg0: unknown) => unknown }) => number;
                    method_1468: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1438: (arg0: unknown) => boolean;
                    method_1469: () => number;
                    method_1392: () => number;
                    method_1446: (arg0: unknown) => unknown;
                    method_1470: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1670: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var2_2);
        (var7[AudioChannelConstants.field_1647] as
            | NonNullable<typeof var7>[number]
            | {
                  // 855 obf: bootstrap._bub
                  method_1407: () => void;

                  // 855 obf: bootstrap._uuq
                  method_1427: () => number;

                  // 855 obf: bootstrap._dos
                  method_235: () => number;

                  // 855 obf: bootstrap._uvc
                  method_1433: () => number;

                  // 855 obf: bootstrap._qir
                  method_1422: () => void;

                  // 855 obf: bootstrap._cwi
                  method_3: () => void;

                  // 855 obf: bootstrap._uvd
                  method_1434: () => unknown;

                  // 855 obf: bootstrap._qip
                  method_1423: (arg0: unknown) => void;

                  // 855 obf: bootstrap._bg
                  method_1: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1460: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1461: () => undefined;
                          method_1462: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1463: () => undefined;
                          method_1444: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1400: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1443: (
                              arg0: {
                                  // 855 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1400: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 855 obf: bootstrap._kpw
                                  field_1661: unknown;
                                  // 855 obf: bootstrap._jzk
                                  field_1669: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1445: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 855 obf: bootstrap._fue
                                  method_1336: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1464: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1413: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1411: (arg0?: {
                              method_1412: (arg0: unknown) => unknown;
                              method_1452: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1414: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1415: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1408: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1395: (arg0: { method_1145: unknown }[], arg1: number) => undefined;
                          method_1393: (arg0?: { method_1336: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1394: (
                              arg0: {
                                  // 855 obf: bootstrap._fue
                                  method_1336: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1436: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1465: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                          method_1431: (
                              arg0: { method_1452: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1432: (
                              arg0: { method_1412: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1439: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1440: (arg0?: { method_1412: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1466: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                          method_1441: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                          method_1467: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                          method_1442: (
                              arg0: { method_1412: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1430: (
                              arg0: { method_1452: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1437: (arg0: { method_1452: (arg0: unknown) => unknown }) => number;
                          method_1468: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1438: (arg0: unknown) => boolean;
                          method_1469: () => number;
                          method_1392: () => number;
                          method_1446: (arg0: unknown) => unknown;
                          method_1470: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1670: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 855 obf: bootstrap._bub
            method_1407: () => void;

            // 855 obf: bootstrap._uuq
            method_1427: () => number;

            // 855 obf: bootstrap._dos
            method_235: () => number;

            // 855 obf: bootstrap._uvc
            method_1433: () => number;

            // 855 obf: bootstrap._qir
            method_1422: () => void;

            // 855 obf: bootstrap._cwi
            method_3: () => void;

            // 855 obf: bootstrap._uvd
            method_1434: () => number;

            // 855 obf: bootstrap._qip
            method_1423: (arg0: unknown) => void;

            // 855 obf: bootstrap._bg
            method_1: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1460: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1461: () => undefined;
                    method_1462: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1463: () => undefined;
                    method_1444: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1400: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1443: (
                        arg0: {
                            // 855 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1400: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 855 obf: bootstrap._kpw
                            field_1661: unknown;
                            // 855 obf: bootstrap._jzk
                            field_1669: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1445: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 855 obf: bootstrap._fue
                            method_1336: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1464: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1413: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1411: (arg0?: AudioNodeList) => boolean;
                    method_1414: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1415: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1408: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1395: (arg0: { method_1145: unknown }[], arg1: number) => undefined;
                    method_1393: (arg0?: { method_1336: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1394: (
                        arg0: {
                            // 855 obf: bootstrap._fue
                            method_1336: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1436: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1465: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                    method_1431: (
                        arg0: { method_1452: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1432: (
                        arg0: { method_1412: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1439: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1440: (arg0?: { method_1412: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1466: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                    method_1441: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                    method_1467: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                    method_1442: (
                        arg0: { method_1412: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1430: (
                        arg0: { method_1452: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1437: (arg0: { method_1452: (arg0: unknown) => unknown }) => number;
                    method_1468: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1438: (arg0: unknown) => boolean;
                    method_1469: () => number;
                    method_1392: () => number;
                    method_1446: (arg0: unknown) => unknown;
                    method_1470: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1670: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var3);
        for (let var5_2 = 0; var5_2 < arg0.field_1667; var5_2++) {
            (var7[AudioChannelConstants.field_1648 + var5_2] as
                | NonNullable<typeof var7>[number]
                | {
                      // 855 obf: bootstrap._bub
                      method_1407: () => void;

                      // 855 obf: bootstrap._uuq
                      method_1427: () => number;

                      // 855 obf: bootstrap._dos
                      method_235: () => number;

                      // 855 obf: bootstrap._uvc
                      method_1433: () => number;

                      // 855 obf: bootstrap._qir
                      method_1422: () => void;

                      // 855 obf: bootstrap._cwi
                      method_3: () => void;

                      // 855 obf: bootstrap._uvd
                      method_1434: () => unknown;

                      // 855 obf: bootstrap._qip
                      method_1423: (arg0: unknown) => void;

                      // 855 obf: bootstrap._bg
                      method_1: (
                          arg0: number,
                          arg1: number,
                          arg2: {
                              method_1460: () => boolean;
                              releaseResources: () => void;
                              closeAudio: () => void;
                              method_1461: () => undefined;
                              method_1462: (arg0: unknown, arg1?: unknown) => undefined;
                              toRotationMat4: (arg0?: unknown) => undefined;
                              createPanner: () => undefined;
                              createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                              createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                              createGain: () => undefined;
                              method_1463: () => undefined;
                              method_1444: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: boolean,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_1400: () => unknown },
                                  arg8: unknown,
                                  arg9: unknown,
                                  arg10: unknown
                              ) => null | undefined;
                              method_1443: (
                                  arg0: {
                                      // 855 obf: bootstrap.numberOfChannels
                                      numberOfChannels: number;
                                  },
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: boolean,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_1400: () => unknown },
                                  arg8: unknown,
                                  arg9: {
                                      // 855 obf: bootstrap._kpw
                                      field_1661: unknown;
                                      // 855 obf: bootstrap._jzk
                                      field_1669: number;
                                  },
                                  arg10: unknown,
                                  arg11: unknown,
                                  arg12?: unknown,
                                  arg13?: unknown,
                                  arg14?: unknown
                              ) => undefined;
                              method_1445: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: {
                                      // 855 obf: bootstrap._fue
                                      method_1336: () => unknown;
                                  },
                                  arg4: unknown,
                                  arg5: unknown
                              ) => undefined;
                              method_1464: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                              method_1413: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number) => undefined;
                              method_1411: (arg0?: {
                                  method_1412: (arg0: unknown) => unknown;
                                  method_1452: (arg0: unknown) => unknown;
                              }) => boolean;
                              method_1414: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1415: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1408: (arg0?: AudioBuss) => unknown[] | undefined;
                              method_1395: (arg0: { method_1145: unknown }[], arg1: number) => undefined;
                              method_1393: (arg0?: { method_1336: unknown }[], arg1?: AudioBuss) => undefined;
                              method_1394: (
                                  arg0: {
                                      // 855 obf: bootstrap._fue
                                      method_1336: () => unknown;
                                  },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => void;
                              method_1436: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                              method_1465: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                              method_1431: (
                                  arg0: { method_1452: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1432: (
                                  arg0: { method_1412: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1439: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                              method_1440: (arg0?: { method_1412: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                              method_1466: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                              method_1441: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                              method_1467: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                              method_1442: (
                                  arg0: { method_1412: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1430: (
                                  arg0: { method_1452: (arg0: unknown) => unknown },
                                  arg1: number[],
                                  arg2: unknown,
                                  arg3: number
                              ) => undefined;
                              method_1437: (arg0: { method_1452: (arg0: unknown) => unknown }) => number;
                              method_1468: () => undefined;
                              decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                              method_1438: (arg0: unknown) => boolean;
                              method_1469: () => number;
                              method_1392: () => number;
                              method_1446: (arg0: unknown) => unknown;
                              method_1470: (arg0: unknown[], arg1: unknown[]) => void;
                              field_1670: AudioContext | undefined;
                          },
                          arg3: boolean
                      ) => void;
                  }[]) = new Array<{
                // 855 obf: bootstrap._bub
                method_1407: () => void;

                // 855 obf: bootstrap._uuq
                method_1427: () => number;

                // 855 obf: bootstrap._dos
                method_235: () => number;

                // 855 obf: bootstrap._uvc
                method_1433: () => number;

                // 855 obf: bootstrap._qir
                method_1422: () => void;

                // 855 obf: bootstrap._cwi
                method_3: () => void;

                // 855 obf: bootstrap._uvd
                method_1434: () => number;

                // 855 obf: bootstrap._qip
                method_1423: (arg0: unknown) => void;

                // 855 obf: bootstrap._bg
                method_1: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1460: () => boolean;
                        releaseResources: () => void;
                        closeAudio: () => void;
                        method_1461: () => undefined;
                        method_1462: (arg0: unknown, arg1?: unknown) => undefined;
                        toRotationMat4: (arg0?: unknown) => undefined;
                        createPanner: () => undefined;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                        createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                        createGain: () => undefined;
                        method_1463: () => undefined;
                        method_1444: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: boolean,
                            arg5: number,
                            arg6: number,
                            arg7: { method_1400: () => unknown },
                            arg8: unknown,
                            arg9: unknown,
                            arg10: number
                        ) => null | undefined;
                        method_1443: (
                            arg0: {
                                // 855 obf: bootstrap.numberOfChannels
                                numberOfChannels: number;
                            },
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: boolean,
                            arg5: number,
                            arg6: number,
                            arg7: { method_1400: () => unknown },
                            arg8: unknown,
                            arg9: {
                                // 855 obf: bootstrap._kpw
                                field_1661: unknown;
                                // 855 obf: bootstrap._jzk
                                field_1669: number;
                            },
                            arg10: number,
                            arg11: unknown,
                            arg12?: unknown,
                            arg13?: unknown,
                            arg14?: unknown
                        ) => undefined;
                        method_1445: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: {
                                // 855 obf: bootstrap._fue
                                method_1336: () => unknown;
                            },
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;
                        method_1464: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                        method_1413: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number) => undefined;
                        method_1411: (arg0?: AudioNodeList) => boolean;
                        method_1414: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1415: (arg0?: { method_1412: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1408: (arg0?: AudioBuss) => unknown[] | undefined;
                        method_1395: (arg0: { method_1145: unknown }[], arg1: number) => undefined;
                        method_1393: (arg0?: { method_1336: unknown }[], arg1?: AudioBuss) => undefined;
                        method_1394: (
                            arg0: {
                                // 855 obf: bootstrap._fue
                                method_1336: () => unknown;
                            },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => void;
                        method_1436: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                        method_1465: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                        method_1431: (
                            arg0: { method_1452: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1432: (
                            arg0: { method_1412: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1439: (arg0: { method_1412: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                        method_1440: (arg0?: { method_1412: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                        method_1466: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                        method_1441: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                        method_1467: (arg0?: { method_1412: (arg0: unknown) => unknown }) => undefined;
                        method_1442: (
                            arg0: { method_1412: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1430: (
                            arg0: { method_1452: (arg0: unknown) => unknown },
                            arg1: number[],
                            arg2: unknown,
                            arg3: number
                        ) => undefined;
                        method_1437: (arg0: { method_1452: (arg0: unknown) => unknown }) => number;
                        method_1468: () => undefined;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                        method_1438: (arg0: unknown) => boolean;
                        method_1469: () => number;
                        method_1392: () => number;
                        method_1446: (arg0: unknown) => unknown;
                        method_1470: (arg0: unknown[], arg1: unknown[]) => void;
                        field_1670: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }>(arg0.field_1668[var5_2]);
        }
        for (let var6 = 0; var6 < var4; var6++) {
            const var7_2 = var7[var6];
            for (let var8_2 = 0; var8_2 < var7_2.length; var8_2++) {
                let var9 = var6;
                if (var9 >= AudioChannelConstants.field_1648) {
                    var9 = AudioChannelConstants.field_1649;
                }
                (var7_2[var8_2] as NonNullable<typeof var7_2>[number] | VoiceInstance) = VoiceInstance();
                (var7_2[var8_2].method_1 as (arg0: number, arg1: number, arg2: typeof var5, arg3: boolean) => void)(3, var9, var5, false);
            }
        }
        var1 = true;
    };
    if (arg0.field_1664 !== undefined) {
        method_7711(arg0.field_1664);
    }
    return var5;
};
