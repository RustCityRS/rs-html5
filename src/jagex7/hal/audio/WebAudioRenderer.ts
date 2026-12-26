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

// 858 obf: bootstrap.bxw
export interface WebAudioRenderer {
    // 858 obf: bootstrap.bxw._jzg
    method_779: () => boolean;

    // 858 obf: bootstrap.bxw._gho
    releaseResources: () => void;

    // 858 obf: bootstrap._ehn
    closeAudio: () => void;

    // 858 obf: bootstrap.bxw._jzh
    method_780: () =>
        | {
              // 858 obf: bootstrap._bvf
              updateData: () => void;

              // 858 obf: bootstrap._bf
              method_7: (arg0: {
                  method_779: () => boolean;
                  releaseResources: () => void;
                  closeAudio: () => void;
                  method_780: () => undefined;
                  method_781: (arg0: unknown, arg1?: unknown) => undefined;
                  toRotationMat4: (arg0?: unknown) => undefined;
                  createPanner: () => undefined;
                  createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                  createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                  createGain: () => undefined;
                  method_782: () => undefined;
                  method_763: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: boolean,
                      arg5: number,
                      arg6: number,
                      arg7: { method_720: () => unknown },
                      arg8: unknown,
                      arg9: unknown,
                      arg10: number
                  ) => null | undefined;
                  method_762: (
                      arg0: {
                          // 858 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;
                      },
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: boolean,
                      arg5: number,
                      arg6: number,
                      arg7: { method_720: () => unknown },
                      arg8: unknown,
                      arg9: {
                          // 858 obf: bootstrap._kpo
                          field_809: unknown;
                          // 858 obf: bootstrap._jzn
                          field_813: number;
                      },
                      arg10: number,
                      arg11: unknown,
                      arg12?: unknown,
                      arg13?: unknown,
                      arg14?: unknown
                  ) => undefined;
                  method_764: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: {
                          // 858 obf: bootstrap._fts
                          getNode: () => unknown;
                      },
                      arg4: unknown,
                      arg5: unknown
                  ) => undefined;
                  method_783: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                  method_732: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number) => undefined;
                  method_730: (arg0?: AudioNodeList) => boolean;
                  method_733: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_734: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_727: (arg0?: AudioBuss) => unknown[] | undefined;
                  method_715: (arg0: { method_33: unknown }[], arg1: number) => undefined;
                  method_713: (arg0?: { getNode: unknown }[], arg1?: AudioBuss) => undefined;
                  method_714: (
                      arg0: {
                          // 858 obf: bootstrap._fts
                          getNode: () => unknown;
                      },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => void;
                  method_755: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                  method_784: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                  method_750: (arg0: { method_778: (arg0: unknown) => unknown }, arg1: unknown, arg2: unknown, arg3: unknown) => undefined;
                  method_751: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown, arg2: unknown, arg3: unknown) => undefined;
                  method_758: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                  method_759: (arg0?: { method_731: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                  method_785: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                  method_760: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                  method_786: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                  method_761: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown, arg2: unknown, arg3: unknown) => undefined;
                  method_749: (arg0: { method_778: (arg0: unknown) => unknown }, arg1: number[], arg2: unknown, arg3: number) => undefined;
                  method_756: (arg0: { method_778: (arg0: unknown) => unknown }) => number;
                  method_787: () => undefined;
                  decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                  method_757: (arg0: unknown) => boolean;
                  method_788: () => number;
                  method_712: () => number;
                  method_765: (arg0: unknown) => unknown;
                  method_789: (arg0: unknown[], arg1: unknown[]) => void;
                  field_814: AudioContext | undefined;
              }) => boolean;
          }
        | undefined;

    // 858 obf: bootstrap.bxw._jzi
    method_781: (arg0: unknown, arg1?: unknown) => unknown;

    // 858 obf: bootstrap.bxw._ehx
    toRotationMat4: (arg0?: unknown) => unknown;

    // 858 obf: bootstrap.bxw.createPanner
    createPanner: () => PannerNode | undefined;

    // 858 obf: bootstrap.bxw.createChannelSplitter
    createChannelSplitter: (arg0: number, arg1?: unknown) => ChannelSplitterNode | undefined;

    // 858 obf: bootstrap.bxw.createChannelMerger
    createChannelMerger: (arg0: number, arg1?: unknown) => ChannelMergerNode | undefined;

    // 858 obf: bootstrap.bxw.createGain
    createGain: () => unknown;

    // 858 obf: bootstrap.bxw._jzk
    method_782: () =>
        | {
              // 858 obf: bootstrap.type
              type: string;
              // 858 obf: bootstrap.frequency
              frequency: { value: number };
          }
        | undefined;

    // 858 obf: bootstrap.bxw._jzm
    method_763: (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 858 obf: bootstrap._ogd
            method_720: () => { getNode: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => null | undefined;

    // 858 obf: bootstrap.bxw._jzp
    method_762: (
        arg0: {
            // 858 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 858 obf: bootstrap._ogd
            method_720: () => { getNode: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 858 obf: bootstrap._kpo
            field_809: unknown;
            // 858 obf: bootstrap._jzn
            field_813: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;

    // 858 obf: bootstrap.bxw._jzr
    method_764: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._fts
            getNode: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 858 obf: bootstrap.bxw._jzt
    method_783: (
        arg0: {
            // 858 obf: bootstrap._mym
            method_731: (arg0: number) => { getNode: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => void;

    // 858 obf: bootstrap.bxw._jzv
    method_732: (
        arg0: {
            // 858 obf: bootstrap._mym
            method_731: (
                arg0: number
            ) =>
                | { getNode: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { getNode: () => { gain: unknown } };
        },
        arg1: number
    ) => void;

    // 858 obf: bootstrap.bxw._jzw
    method_730: (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { getNode: () => { field_810: number } } | { getNode: () => { gain: { value: unknown } } };

        // 858 obf: bootstrap._myn
        method_778: (arg0: number) => { getNode: () => { gain: unknown } }[];
    }) => boolean;

    // 858 obf: bootstrap.bxw._jzy
    method_733: (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { getNode: () => { field_810: number } };
    }) => boolean | undefined;

    // 858 obf: bootstrap.bxw._jzz
    method_734: (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { getNode: () => { field_810: number } };
    }) => boolean | undefined;

    // 858 obf: bootstrap.bxw._kaa
    method_727: (arg0?: AudioBuss) => unknown[] | undefined;

    // 858 obf: bootstrap.bxw._kab
    method_715: (arg0: { method_33: () => number }[], arg1: number) => void;

    // 858 obf: bootstrap.bxw._kac
    method_713: (
        arg0?: { getNode: () => unknown }[],
        arg1?: {
            // 858 obf: bootstrap._ogb
            method_719: () => { getNode: () => unknown };
        }
    ) => undefined;

    // 858 obf: bootstrap.bxw._kad
    method_714: (
        arg0: {
            // 858 obf: bootstrap._fts
            getNode: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 858 obf: bootstrap.bxw._kaf
    method_755: (
        arg0: {
            // 858 obf: bootstrap._mym
            method_731: (arg0: number) => {
                method_776: () => number;
                getNode: () => { gain: unknown };
                method_777: (arg0: number) => void;
            };
        },
        arg1: number,
        arg2: number
    ) => void;

    // 858 obf: bootstrap.bxw._kah
    method_784: (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { method_776: () => unknown };
    }) => unknown;

    // 858 obf: bootstrap.bxw._kai
    method_750: (
        arg0: {
            // 858 obf: bootstrap._myn
            method_778: (arg0: number) => { getNode: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 858 obf: bootstrap.bxw._kaj
    method_751: (
        arg0: {
            // 858 obf: bootstrap._mym
            method_731: (arg0: number) => {
                getNode: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 858 obf: bootstrap.bxw._kak
    method_758: (
        arg0: {
            // 858 obf: bootstrap._mym
            method_731: (arg0: number) => {
                method_776: () => unknown;
                getNode: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_777: (arg0: unknown[]) => void;
            };
        },
        arg1: unknown[]
    ) => void;

    // 858 obf: bootstrap.bxw._kal
    method_759: (
        arg0?: {
            // 858 obf: bootstrap._mym
            method_731: (arg0: number) => {
                method_776: () => unknown;
                getNode: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_777: (arg0: unknown[]) => void;
            };
        },
        arg1?: unknown[]
    ) => void;

    // 858 obf: bootstrap.bxw._kam
    method_785: (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { getNode: () => { distanceModel: string } };
    }) => void;

    // 858 obf: bootstrap.bxw._kao
    method_760: (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { getNode: () => { distanceModel: string } };
    }) => void;

    // 858 obf: bootstrap.bxw._kaq
    method_786: (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { getNode: () => { distanceModel: string } };
    }) => void;

    // 858 obf: bootstrap.bxw._kas
    method_761: (
        arg0: {
            // 858 obf: bootstrap._mym
            method_731: (arg0: number) => {
                getNode: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 858 obf: bootstrap.bxw._kau
    method_749: (
        arg0: {
            // 858 obf: bootstrap._myn
            method_778: (
                arg0: number
            ) => { method_776: () => number; getNode: () => { gain: unknown }; method_777: (arg0: number) => void }[];
        },
        arg1: number[],
        arg2: unknown,
        arg3: number
    ) => void;

    // 858 obf: bootstrap.bxw._kaw
    method_756: (arg0: {
        // 858 obf: bootstrap._myn
        method_778: (arg0: number) => { getNode: () => { gain: unknown } }[];
    }) => number;

    // 858 obf: bootstrap.bxw._ehl
    method_787: () => void;

    // 858 obf: bootstrap.bxw.decodeAudioData
    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 858 obf: bootstrap.bxw._kax
    method_757: (arg0: unknown) => boolean;

    // 858 obf: bootstrap.bxw._kay
    method_788: () => number;

    // 858 obf: bootstrap.bxw._kba
    method_712: () => number;

    // 858 obf: bootstrap.bxw._kbc
    method_765: (arg0: unknown) => unknown;

    // 858 obf: bootstrap.bxw._ehm
    method_789: (arg0: unknown[], arg1: unknown[]) => void;
    // 858 obf: bootstrap.bxw._kbe
    field_814: AudioContext | undefined;
}

// 858 obf: bootstrap.bxw.a
// 858 obf: bootstrap.bxw
export const WebAudioRenderer = (arg0: {
    // 858 obf: bootstrap._ehj
    field_812: { field_638: number; field_635: number[]; field_636: number; field_637: number[] };
}) => {
    let var1: boolean;
    let var2: AudioContext | undefined;
    let method_6426: () => number;
    let method_6429: (
        arg0: {
            // 858 obf: bootstrap._dpn
            getPriority: () => number;
        },
        arg1: {
            // 858 obf: bootstrap._dpn
            getPriority: () => number;
        }
    ) => number;

    var1 = false;
    var2 = undefined;
    const var6: {
        method_771: () => unknown;
        method_773: () => unknown;
        method_774: () => (arg0: unknown) => void;
        method_775: () => (arg0: unknown) => void;
    }[] = [];
    const active = new Map<unknown, AudioDecodeRequest>();
    const listeners = new AbortController();
    let decodeLimit = 1;
    let var7: {
        updateData: () => void;
        method_746: () => number;
        getPriority: () => number;
        method_752: () => number;
        method_741: () => void;
        destruct: () => void;
        method_753: () => number;
        method_742: (arg0: unknown) => void;
        method_7: (
            arg0: number,
            arg1: number,
            arg2: {
                method_779: () => boolean;
                releaseResources: () => unknown;
                closeAudio: () => unknown;
                method_780: () => unknown;
                method_781: (arg0: unknown, arg1?: unknown) => unknown;
                toRotationMat4: (arg0?: unknown) => unknown;
                createPanner: () => unknown;
                createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                createGain: () => unknown;
                method_782: () => unknown;
                method_763: (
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
                method_762: (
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
                method_764: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                method_783: (arg0: unknown, arg1: unknown) => unknown;
                method_732: (arg0: unknown, arg1: number) => unknown;
                method_730: (arg0?: unknown) => boolean;
                method_733: (arg0?: unknown) => boolean | undefined;
                method_734: (arg0?: unknown) => boolean | undefined;
                method_727: (arg0?: AudioBuss) => unknown;
                method_715: (arg0: unknown, arg1: number) => unknown;
                method_713: (arg0?: unknown, arg1?: unknown) => unknown;
                method_714: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_755: (arg0: unknown, arg1: number, arg2: number) => unknown;
                method_784: (arg0?: unknown) => unknown;
                method_750: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_751: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_758: (arg0: unknown, arg1: unknown) => unknown;
                method_759: (arg0?: unknown, arg1?: unknown) => unknown;
                method_785: (arg0?: unknown) => unknown;
                method_760: (arg0?: unknown) => unknown;
                method_786: (arg0?: unknown) => unknown;
                method_761: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_749: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                method_756: (arg0: unknown) => number;
                method_787: () => unknown;
                decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                method_757: (arg0: unknown) => boolean;
                method_788: () => number;
                method_712: () => number;
                method_765: (arg0: unknown) => unknown;
                method_789: (arg0: unknown, arg1: unknown) => unknown;
                field_814: AudioContext | undefined;
            },
            arg3: boolean
        ) => void;
    }[][];
    let var8: AudioMixer;

    const method_6395 = (): void => {
        listeners.abort();
        var1 = false;
        var6.length = 0;
        active.clear();
        if (var2 && var2.state !== 'closed') {
            void var2.close().catch(() => {});
        }
    };

    function resumeAudio(event: {
        // 858 obf: bootstrap.type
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

    const method_6396 = () => {
        if (!var1) {
            return undefined;
        }
        const var1_2 = var2!.createPanner();
        var1_2.panningModel = 'equalpower';
        return var1_2;
    };

    const method_6397 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelSplitter(arg0);
    };

    const method_6398 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelMerger(arg0);
    };

    const method_6399 = () => {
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

    const method_6400 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 858 obf: bootstrap.type
            type: string;
            // 858 obf: bootstrap.frequency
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
        // 858 obf: bootstrap.bxw._jzg
        method_779(): boolean {
            return var1;
        },
        releaseResources: method_6395,
        closeAudio: method_6395,

        // 858 obf: bootstrap.bxw._jzh
        method_780() {
            if (!var1) {
                return undefined;
            }
            return var8;
        },

        // 858 obf: bootstrap.bxw._jzi
        method_781(arg0: unknown, arg1?: unknown) {
            if (!var1) {
                return undefined;
            }
            if (arg1 === undefined || arg1 === null) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var7.length; var1_2++) {
                if (var7[var1_2].length > 0) {
                    const var2 = var7[var1_2][0];
                    if (var2.method_753() !== arg0) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_752();
                        if (var5 === VoiceState.AVAILABLE) {
                            var4.method_742(arg1);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },

        // 858 obf: bootstrap.bxw._ehx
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
                    if (var2.method_753() !== AudioChannelConstants.CUSTOM) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_752();
                        if (var5 === VoiceState.AVAILABLE) {
                            var4.method_742(arg0);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },
        createPanner: method_6396,
        createChannelSplitter: method_6397,
        createChannelMerger: method_6398,
        createGain: method_6399,
        method_782: method_6400
    } as WebAudioRenderer;

    const method_6401 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 858 obf: bootstrap.type
            type: string;
            // 858 obf: bootstrap.frequency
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
    var5.method_782 = method_6400;
    const method_6402 = (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 858 obf: bootstrap._ogd
            method_720: () => { getNode: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => {
        let var1_2:
            | {
                  // 858 obf: bootstrap.connect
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
        const var2_2 = method_6399();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg7.method_720().getNode());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_6426());
        if (arg9) {
            (var1_2 as
                | {
                      // 858 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_6396();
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
        (var3_2 as typeof var3_2 & { field_811: unknown }).field_811 = arg1;
        (var3_2 as typeof var3_2 & { endTime: number }).endTime = arg2;
        if (arg2 >= 0 && arg4) {
            if (var3_2.stop !== undefined) {
                var3_2.stop(arg2);
            } else {
                (var3_2 as typeof var3_2 & { noteOff: (arg0: number) => void }).noteOff(arg2);
            }
        }
        const var4: unknown[] = [];
        const var5 = new AudioNodeHandle(AudioNodeType.GAIN, var2_2);
        const var6 = new AudioNodeHandle(AudioNodeType.SOURCE, var3_2);
        var5.method_777(arg8);
        var4.push(var5);
        if (arg9) {
            const var7 = new AudioNodeHandle(AudioNodeType.PANNER, var1_2);
            var4.push(var7);
        }
        var4.push(var6);
        return new AudioNodeList(var4 as { method_33: () => unknown }[]);
    };
    var5.method_763 = method_6402 as (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 858 obf: bootstrap._ogd
            method_720: () => { getNode: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: unknown
    ) => null | undefined;
    const method_6403 = (
        arg0: {
            // 858 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 858 obf: bootstrap._ogd
            method_720: () => { getNode: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 858 obf: bootstrap._kpo
            field_809: unknown;
            // 858 obf: bootstrap._jzn
            field_813: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => {
        let var1_2:
            | {
                  // 858 obf: bootstrap.connect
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
        const var3_2 = method_6399();
        const var4 = method_6400();
        if (arg11) {
            (var1_2 as
                | {
                      // 858 obf: bootstrap.connect
                      connect: (arg0: unknown) => void;
                  }
                | {
                      // 858 obf: bootstrap.type
                      type: string;
                      // 858 obf: bootstrap.frequency
                      frequency: { value: number };
                  }
                | undefined) = method_6401();
            var1_2!.connect(arg7.method_720().getNode());
            (
                var4 as typeof var4 & {
                    connect: (
                        arg0:
                            | {
                                  // 858 obf: bootstrap.connect
                                  connect: (arg0: unknown) => void;
                              }
                            | undefined
                    ) => void;
                }
            ).connect(var1_2);
        } else {
            (var4 as typeof var4 & { connect: (arg0: unknown) => void }).connect(arg7.method_720().getNode());
        }
        (
            var3_2 as {
                connect: (
                    arg0:
                        | {
                              // 858 obf: bootstrap.type
                              type: string;
                              // 858 obf: bootstrap.frequency
                              frequency: { value: number };
                          }
                        | undefined
                ) => void;
            }
        ).connect(var4);
        (var3_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_6426());
        const var5 = arg9.field_809 ? 2 : arg0.numberOfChannels;
        const var6 = 2;
        arg9.field_813 = var6;
        const var7 = method_6397(var6);
        const var8 = method_6398(var6);
        const var9: unknown[] = [];
        let var10_2 = 0;
        for (let var11_2 = 0; var11_2 < var6; var11_2++) {
            const var12_2 = method_6399();
            (
                var7!.connect as ((arg0: AudioNode | AudioParam, arg1: number, arg2: number) => AudioNode & void) &
                    typeof ChannelSplitterNode.prototype.connect
            )(var12_2 as AudioNode | AudioParam, var10_2, 0);
            (var12_2 as { connect: (arg0: ChannelMergerNode | undefined, arg1: number, arg2: number) => void }).connect(var8, 0, var11_2);
            (var12_2 as { gain: { setValueAtTime: (arg0: number, arg1: number) => void } }).gain.setValueAtTime(0, method_6426());
            var9.push(var12_2);
            ++var10_2;
            if (var10_2 >= var5) {
                var10_2 = var5 - 1;
            }
        }
        let var13_2:
            | {
                  // 858 obf: bootstrap.connect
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
        if (arg9.field_809) {
            (var13_2 as
                | {
                      // 858 obf: bootstrap.connect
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
                | undefined) = method_6396();
            (var13_2!.connect as (arg0: typeof var7) => void)(var7);
        }
        (var8!.connect as (arg0: AudioNode | AudioParam) => AudioNode & void)(var3_2 as AudioNode | AudioParam);
        const var14_2 = var2.createBufferSource();
        (var14_2.buffer as
            | AudioBuffer
            | {
                  // 858 obf: bootstrap.numberOfChannels
                  numberOfChannels: number;
              }
            | null) = arg0;
        (
            var14_2.connect as ((
                arg0:
                    | ChannelSplitterNode
                    | {
                          // 858 obf: bootstrap.connect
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
        const var16 = new AudioNodeHandle(AudioNodeType.LOW_PASS, var4);
        if (arg11) {
            var2_2 = new AudioNodeHandle(AudioNodeType.HIGH_PASS, var1_2);
        }
        const var17 = new AudioNodeHandle(AudioNodeType.GAIN, var3_2);
        const var18 = new AudioNodeHandle(AudioNodeType.SOURCE, var14_2);
        const var19 = new AudioNodeHandle(AudioNodeType.CHANNEL_SPLITTER, var7);
        const var20 = new AudioNodeHandle(AudioNodeType.CHANNEL_MERGER, var8);
        if (var13_2 !== undefined) {
            const var21 = new AudioNodeHandle(AudioNodeType.PANNER, var13_2);
            var15_2.push(var21);
        }
        for (let var22 = 0; var22 < var6; var22++) {
            const var23 = new AudioNodeHandle(AudioNodeType.CHANNEL_GAIN, var9[var22]);
            var23.method_777(0);
            var15_2.push(var23);
        }
        var15_2.push(var16);
        if (arg11) {
            var15_2.push(var2_2);
        }
        var17.method_777(arg8);
        var15_2.push(var17);
        var15_2.push(var19);
        var15_2.push(var20);
        var15_2.push(var18);
        return new AudioNodeList(var15_2 as { method_33: () => unknown }[]);
    };
    var5.method_762 = method_6403 as (
        arg0: {
            // 858 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 858 obf: bootstrap._ogd
            method_720: () => { getNode: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 858 obf: bootstrap._kpo
            field_809: unknown;
            // 858 obf: bootstrap._jzn
            field_813: number;
        },
        arg10: unknown,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;
    const method_6404 = (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._fts
            getNode: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => {
        let var1_2:
            | {
                  // 858 obf: bootstrap.connect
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
        const var2_2 = method_6399();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg3.getNode());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg4, method_6426());
        if (arg5) {
            (var1_2 as
                | {
                      // 858 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_6396();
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
        const var5 = new AudioNodeHandle(AudioNodeType.GAIN, var2_2);
        let var6: AudioNodeHandle = new AudioNodeHandle(AudioNodeType.PANNER, var1_2);
        const var7 = new AudioNodeHandle(AudioNodeType.SOURCE, var3_2);
        var4.push(var5);
        if (arg5) {
            var6 = new AudioNodeHandle(AudioNodeType.PANNER, var1_2);
            var4.push(var6);
        }
        var4.push(var7);
        return new AudioNodeList(var4 as { method_33: () => unknown }[]);
    };
    var5.method_764 = method_6404 as (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._fts
            getNode: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;
    const method_6405 = (
        arg0: {
            // 858 obf: bootstrap._mym
            method_731: (arg0: number) => { getNode: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_731(AudioNodeType.SOURCE).getNode();
        if (var1_2 !== undefined) {
            if (var1_2.start !== undefined) {
                var1_2.start(arg1);
            } else {
                var1_2.noteOn(arg1);
            }
        }
    };
    var5.method_783 = method_6405;
    const method_6406 = (
        arg0: {
            // 858 obf: bootstrap._mym
            method_731: (
                arg0: number
            ) =>
                | { getNode: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { getNode: () => { gain: unknown } };
        },
        arg1: number
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_731(AudioNodeType.SOURCE).getNode();
        if (var1_2 !== undefined) {
            const gain = arg0.method_731(AudioNodeType.GAIN);
            const time = method_6426();
            if (gain && arg1 <= time && (((var1_2 as typeof var1_2 & { scheduledStart: unknown }).scheduledStart ?? 0) as number) <= time) {
                rampGain(
                    (
                        gain.getNode() as (
                            | { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown }
                            | { gain: unknown }
                        ) & {
                            gain: {
                                // 858 obf: bootstrap.value
                                value: unknown;

                                // 858 mapped synthetic member
                                cancelScheduledValues: (arg0: number) => void;

                                // 858 obf: bootstrap.setValueAtTime
                                setValueAtTime: (arg0: unknown, arg1: number) => void;

                                // 858 obf: bootstrap.linearRampToValueAtTime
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
    var5.method_732 = method_6406;
    const method_6407 = (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { getNode: () => { field_810: number } } | { getNode: () => { gain: { value: unknown } } };

        // 858 obf: bootstrap._myn
        method_778: (arg0: number) => { getNode: () => { gain: unknown } }[];
    }): boolean => {
        if (!var1) {
            return false;
        }
        if (arg0 === undefined) {
            return false;
        }
        const var1_2 = arg0.method_731(AudioNodeType.SOURCE);
        if (var1_2 === undefined) {
            return false;
        }
        const var2 = arg0.method_731(AudioNodeType.GAIN);
        const var3 = arg0.method_778(AudioNodeType.CHANNEL_GAIN);
        const var4 =
            (var1_2.getNode() as ({ field_810: number } | { gain: { value: unknown } }) & { field_810: number }).field_810 ===
            PlaybackState.PLAYING_STATE;
        if (var2 === undefined && (var3 === undefined || var3.length <= 0)) {
            return var4;
        }
        let var5 = (var2.getNode() as ({ field_810: number } | { gain: { value: unknown } }) & { gain: { value: unknown } }).gain.value;
        let var6 = false;
        for (let var7 = 0; var7 < var3.length; var7++) {
            const var8 =
                (var2.getNode() as ({ field_810: number } | { gain: { value: unknown } }) & { gain: { value: number } }).gain.value *
                (var3[var7].getNode().gain as { value: number }).value;
            if (var8 > (var5 as number) || var6 === false) {
                var5 = var8;
                var6 = true;
            }
        }
        return var4 && (var5 as number) > 0.01;
    };
    var5.method_730 = method_6407;
    const method_6408 = (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { getNode: () => { field_810: number } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_731(AudioNodeType.SOURCE);
        if (var1_2 === undefined) {
            return true;
        } else {
            return var1_2.getNode().field_810 === PlaybackState.FINISHED_STATE;
        }
    };
    var5.method_733 = method_6408;
    const method_6409 = (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { getNode: () => { field_810: number } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_731(AudioNodeType.SOURCE);
        if (var1_2 === undefined) {
            return false;
        } else {
            return var1_2.getNode().field_810 === PlaybackState.PLAYING_STATE;
        }
    };
    var5.method_734 = method_6409;
    const method_6410 = (arg0?: AudioBuss) => {
        if (!var1) {
            return;
        }
        if (var2 == undefined) {
            return undefined;
        }
        const var1_2: unknown[] = [];
        const var2_2 = method_6399();
        let var3:
            | {
                  // 858 obf: bootstrap._fts
                  getNode: () => unknown;
              }
            | undefined = undefined;
        if (arg0 !== undefined) {
            var3 = arg0.method_719() as
                | {
                      // 858 obf: bootstrap._fts
                      getNode: () => unknown;
                  }
                | undefined;
        }
        (var2_2 as { connect: (arg0: unknown) => void }).connect(var3 !== undefined ? var3.getNode() : var2.destination);
        const var4 = new AudioNodeHandle(AudioNodeType.GAIN, var2_2);
        var1_2.push(var4);
        return var1_2;
    };
    var5.method_727 = method_6410;

    // 858 obf: bootstrap.bxw._kab
    var5.method_715 = (arg0: { method_33: () => number }[], arg1: number) => {
        if (!var1) {
            return;
        }
        if (arg0 !== undefined) {
            let var1_2:
                | {
                      // 858 obf: bootstrap._fts
                      getNode: () => { gain: unknown };
                  }
                | undefined = undefined;
            for (let var2 = 0; var2 < arg0.length; var2++) {
                if (arg0[var2].method_33() === AudioNodeType.GAIN) {
                    (var1_2 as
                        | {
                              // 858 obf: bootstrap._fts
                              getNode: () => { gain: unknown };
                          }
                        | { method_33: () => number }
                        | undefined) = arg0[var2];
                    break;
                }
            }
            if (var1_2 !== undefined) {
                rampGain(
                    (
                        var1_2 as {
                            getNode: () => {
                                gain: {
                                    // 858 obf: bootstrap.value
                                    value: unknown;

                                    // 858 mapped synthetic member
                                    cancelScheduledValues: (arg0: number) => void;

                                    // 858 obf: bootstrap.setValueAtTime
                                    setValueAtTime: (arg0: unknown, arg1: number) => void;

                                    // 858 obf: bootstrap.linearRampToValueAtTime
                                    linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                                };
                            };
                        }
                    ).getNode().gain,
                    arg1
                );
            }
        }
    };

    // 858 obf: bootstrap.bxw._kac
    Object.defineProperty(var5, 'method_713', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0?: { getNode: () => unknown }[],
            arg1?: {
                // 858 obf: bootstrap._ogb
                method_719: () => { getNode: () => unknown };
            }
        ) => {
            if (!var1) {
                return;
            }
            if (arg0 !== undefined) {
                let var1_2:
                    | {
                          // 858 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined = undefined;
                var1_2 = arg0[arg0.length - 1].getNode() as
                    | {
                          // 858 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined;
                const var2_2 = method_6400();
                (var1_2!.connect as (arg0: typeof var2_2) => void)(var2_2);
                if (arg1 !== undefined) {
                    const var3 = arg1.method_719();
                    (var2_2 as typeof var2_2 & { connect: (arg0: unknown) => void }).connect(var3.getNode());
                } else {
                    (var2_2 as typeof var2_2 & { connect: (arg0: AudioDestinationNode) => void }).connect(var2!.destination);
                }
                const var4 = new AudioNodeHandle(AudioNodeType.LOW_PASS, var2_2);
                arg0.push(var4);
            }
        }
    });
    const method_6411 = (
        arg0: {
            // 858 obf: bootstrap._fts
            getNode: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            arg0.getNode() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                Q: { value: unknown };
            }
        ).Q.value = arg2;
        (
            arg0.getNode() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                frequency: { value: unknown };
            }
        ).frequency.value = arg1;
        (
            arg0.getNode() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                gain: { value: unknown };
            }
        ).gain.value = arg3;
    };
    var5.method_714 = method_6411;
    const method_6412 = (
        arg0: {
            // 858 obf: bootstrap._mym
            method_731: (arg0: number) => {
                method_776: () => number;
                getNode: () => { gain: unknown };
                method_777: (arg0: number) => void;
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
        const var1_2 = arg0.method_731(AudioNodeType.GAIN);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_776();
            if (var2 !== arg1) {
                rampGain(
                    var1_2.getNode().gain as {
                        // 858 obf: bootstrap.value
                        value: unknown;

                        // 858 mapped synthetic member
                        cancelScheduledValues: (arg0: number) => void;

                        // 858 obf: bootstrap.setValueAtTime
                        setValueAtTime: (arg0: unknown, arg1: number) => void;

                        // 858 obf: bootstrap.linearRampToValueAtTime
                        linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                    },
                    arg1,
                    arg2
                );
                var1_2.method_777(arg1);
            }
        }
    };
    var5.method_755 = method_6412;
    const method_6413 = (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { method_776: () => unknown };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_731(AudioNodeType.GAIN);
        if (var1_2 !== undefined) {
            return var1_2.method_776();
        }
    };
    var5.method_784 = method_6413;
    const method_6414 = (
        arg0: {
            // 858 obf: bootstrap._myn
            method_778: (arg0: number) => { getNode: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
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
        const var1_2 = arg0.method_778(AudioNodeType.LOW_PASS);
        if (var1_2 !== null && var1_2 != undefined) {
            for (let var2 = 0; var2 < var1_2.length; var2++) {
                (
                    var1_2[var2].getNode() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        frequency: { value: unknown };
                    }
                ).frequency.value = arg1;
                (
                    var1_2[var2].getNode() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & { Q: { value: unknown } }
                ).Q.value = arg2;
                (
                    var1_2[var2].getNode() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & { gain: { value: unknown } }
                ).gain.value = arg3;
            }
        }
    };
    var5.method_750 = method_6414;
    const method_6415 = (
        arg0: {
            // 858 obf: bootstrap._mym
            method_731: (arg0: number) => {
                getNode: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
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
        const var1_2 = arg0.method_731(AudioNodeType.HIGH_PASS);
        if (var1_2 !== null && var1_2 != undefined) {
            (
                var1_2.getNode() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    frequency: { value: unknown };
                }
            ).frequency.value = arg1;
            (
                var1_2.getNode() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    Q: { value: unknown };
                }
            ).Q.value = arg2;
            (
                var1_2.getNode() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    gain: { value: unknown };
                }
            ).gain.value = arg3;
        }
    };
    var5.method_751 = method_6415;
    const method_6416 = (
        arg0: {
            // 858 obf: bootstrap._mym
            method_731: (arg0: number) => {
                method_776: () => unknown;
                getNode: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_777: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_731(AudioNodeType.PANNER);
        if (var1_2 !== null && var1_2 != undefined) {
            const var2 = var1_2.method_776();
            if (var2 != arg1) {
                var1_2.getNode().setPosition(arg1[0], arg1[1], arg1[2]);
                var1_2.method_777(arg1);
            }
        }
    };
    var5.method_758 = method_6416;
    const method_6417 = (
        arg0?: {
            // 858 obf: bootstrap._mym
            method_731: (arg0: number) => {
                method_776: () => unknown;
                getNode: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_777: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_731(AudioNodeType.PANNER);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_776();
            if (var2 !== arg1) {
                var1_2.getNode().setVelocity?.(arg1[0], arg1[1], arg1[2]);
                var1_2.method_777(arg1);
            }
        }
    };
    var5.method_759 = method_6417;
    const method_6418 = (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { getNode: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_731(AudioNodeType.PANNER);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.getNode().distanceModel = 'exponential';
        }
    };
    var5.method_785 = method_6418;
    const method_6419 = (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { getNode: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_731(AudioNodeType.PANNER);
        if (var1_2 !== null && var1_2 !== undefined) {
            var1_2.getNode().distanceModel = 'linear';
        }
    };
    var5.method_760 = method_6419;
    const method_6420 = (arg0?: {
        // 858 obf: bootstrap._mym
        method_731: (arg0: number) => { getNode: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_731(AudioNodeType.PANNER);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.getNode().distanceModel = 'inverse';
        }
    };
    var5.method_786 = method_6420;
    const method_6421 = (
        arg0: {
            // 858 obf: bootstrap._mym
            method_731: (arg0: number) => {
                getNode: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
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
        const var1_2 = arg0.method_731(AudioNodeType.PANNER);
        if (var1_2 !== undefined) {
            (
                var1_2.getNode() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    refDistance: {} | null;
                }
            ).refDistance = arg1;
            (
                var1_2.getNode() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    maxDistance: {} | null;
                }
            ).maxDistance = arg2;
            (
                var1_2.getNode() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    rolloffFactor: unknown;
                }
            ).rolloffFactor = arg3;
        }
    };
    var5.method_761 = method_6421;

    // 858 obf: bootstrap.bxw._kau
    var5.method_749 = (
        arg0: {
            // 858 obf: bootstrap._myn
            method_778: (
                arg0: number
            ) => { method_776: () => number; getNode: () => { gain: unknown }; method_777: (arg0: number) => void }[];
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
        const var1_2 = arg0.method_778(AudioNodeType.CHANNEL_GAIN);
        if (var1_2.length > 0) {
            for (let var2 = 0; var2 < arg1.length; var2++) {
                const var3 = var1_2[var2].method_776();
                if (var3 !== arg1[var2]) {
                    rampGain(
                        var1_2[var2].getNode().gain as {
                            // 858 obf: bootstrap.value
                            value: unknown;

                            // 858 mapped synthetic member
                            cancelScheduledValues: (arg0: number) => void;

                            // 858 obf: bootstrap.setValueAtTime
                            setValueAtTime: (arg0: unknown, arg1: number) => void;

                            // 858 obf: bootstrap.linearRampToValueAtTime
                            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                        },
                        arg1[var2],
                        arg3
                    );
                    var1_2[var2].method_777(arg1[var2]);
                }
            }
        }
    };

    // 858 obf: bootstrap.bxw._kaw
    var5.method_756 = (arg0: {
        // 858 obf: bootstrap._myn
        method_778: (arg0: number) => { getNode: () => { gain: unknown } }[];
    }): number => {
        const var1 = arg0.method_778(AudioNodeType.GAIN);
        const var2 = arg0.method_778(AudioNodeType.CHANNEL_GAIN);
        let var3 = 1;
        if (var1 !== undefined) {
            for (let var4 = 0; var4 < var1.length; var4++) {
                var3 *= (var1[var4].getNode().gain as { value: number }).value;
            }
        }
        if (var2 !== undefined) {
            let var5 = 0;
            for (let var6 = 0; var6 < var2.length; var6++) {
                var5 += (var2[var6].getNode().gain as { value: number }).value;
            }
            var5 /= var2.length;
            var3 *= var5;
        }
        return var3;
    };
    const method_6422 = () => {
        let var1_2: number;

        if (!var1) {
            return;
        }
        if (var8 != undefined) {
            var8.updateData();
        }
        for (let var2_2 = 0; var2_2 < var7.length; var2_2++) {
            if (var7[var2_2].length > 0) {
                let var3: boolean | number = false;
                for (var1_2 = 0; var1_2 < var7[var2_2].length; var1_2++) {
                    var7[var2_2][var1_2].updateData();
                    var3 = +var3 | +var7[var2_2][var1_2].method_746();
                }
                if (var3) {
                    var7[var2_2].sort(method_6429);
                }
                const var4_2 = 3;
                let var5 = false;
                var1_2 = var7[var2_2].length - 1;
                while (var5 == false) {
                    const var6_2 = var7[var2_2][var1_2].getPriority();
                    const var7_2 = var7[var2_2][var1_2].method_752();
                    if (var6_2 < 0) {
                        if (var7_2 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_741();
                            var7[var2_2][var1_2].destruct();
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
                        const var8_2 = var7[var2_2][var1_2].getPriority();
                        const var9 = var7[var2_2][var1_2].method_752();
                        if (var9 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_741();
                            var7[var2_2][var1_2].destruct();
                        }
                        var1_2--;
                    }
                }
            }
        }
        for (let index = 0; index < var6.length && active.size < decodeLimit; index++) {
            const request = var6[index];
            const voice = request.method_771();
            if (active.has(voice)) {
                continue;
            }
            var6.splice(index--, 1);
            (active.set as ((arg0: typeof voice, arg1: typeof request) => ReturnType<typeof active.set>) & typeof active.set)(
                voice,
                request
            );
            void var2!
                .decodeAudioData(request.method_773() as ArrayBuffer)
                .then(
                    (buffer: unknown) => {
                        if (var1) {
                            request.method_774()(buffer);
                        }
                    },
                    (error: unknown) => {
                        if (var1) {
                            request.method_775()?.(error);
                        }
                    }
                )
                .finally(() => active.delete(voice));
        }
    };
    var5.method_787 = method_6422;
    const method_6423 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        const var1 = new AudioDecodeRequest();
        var1.method_7(arg0, arg1, arg2, arg3, arg4);
        (var6.push as ((arg0: typeof var1) => number) & typeof var6.push)(var1);
    };
    var5.decodeAudioData = method_6423;
    const method_6424 = (arg0: unknown): boolean => {
        for (let index = var6.length - 1; index >= 0; index--) {
            if (var6[index].method_771() === arg0) {
                var6.splice(index, 1);
            }
        }
        return !active.has(arg0);
    };
    var5.method_757 = method_6424;
    const method_6425 = (): number => {
        return active.size;
    };
    var5.method_788 = method_6425;
    const gainRampSeconds = 0.005;
    function rampGain(
        gain: {
            // 858 obf: bootstrap.value
            value: unknown;

            // 858 mapped synthetic member
            cancelScheduledValues: (arg0: number) => void;

            // 858 obf: bootstrap.setValueAtTime
            setValueAtTime: (arg0: unknown, arg1: number) => void;

            // 858 obf: bootstrap.linearRampToValueAtTime
            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
        },
        target: number,
        seconds = gainRampSeconds
    ): void {
        const time = method_6426();
        const current = gain.value;
        gain.cancelScheduledValues(time);
        gain.setValueAtTime(current, time);
        gain.linearRampToValueAtTime(target, time + Math.max(gainRampSeconds, seconds));
    }

    method_6426 = (): number => var2!.currentTime;
    var5.method_712 = method_6426;
    const method_6427 = (arg0: unknown) => active.get(arg0)?.method_772();
    var5.method_765 = method_6427;
    const method_6428 = (arg0: unknown[], arg1: unknown[]): void => {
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
    var5.method_789 = method_6428;
    method_6429 = (arg0, arg1): number => {
        const var1 = arg0.getPriority();
        const var2 = arg1.getPriority();
        return var2 - var1;
    };

    const method_6430 = (arg0: {
        // 858 obf: bootstrap._ixu
        field_638: number;
        // 858 obf: bootstrap._ixo
        field_635: number[];
        // 858 obf: bootstrap._ixq
        field_636: number;
        // 858 obf: bootstrap._ixs
        field_637: number[];
    }) => {
        if (var1 === true) {
            return;
        }
        var8 = new AudioMixer();
        if (var8.method_7(var5) === false) {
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
        decodeLimit = Math.max(1, arg0.field_638 || 1);
        const options = { capture: true, signal: listeners.signal };
        for (const event of ['pointerdown', 'pointerup', 'keydown', 'pageshow', 'focus']) {
            window.addEventListener(event, resumeAudio, options);
        }
        document.addEventListener('visibilitychange', resumeAudio, options);
        var5.field_814 = var2;
        const var1_2 = arg0.field_635[AudioChannelConstants.field_633];
        const var2_2 = arg0.field_635[AudioChannelConstants.SAMPLE];
        const var3 = arg0.field_635[AudioChannelConstants.field_634];
        const var4 = AudioChannelConstants.CUSTOM_START + arg0.field_636;
        var7 = new Array<
            {
                updateData: () => void;
                method_746: () => number;
                getPriority: () => number;
                method_752: () => number;
                method_741: () => void;
                destruct: () => void;
                method_753: () => number;
                method_742: (arg0: unknown) => void;
                method_7: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_779: () => boolean;
                        releaseResources: () => unknown;
                        closeAudio: () => unknown;
                        method_780: () => unknown;
                        method_781: (arg0: unknown, arg1?: unknown) => unknown;
                        toRotationMat4: (arg0?: unknown) => unknown;
                        createPanner: () => unknown;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                        createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                        createGain: () => unknown;
                        method_782: () => unknown;
                        method_763: (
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
                        method_762: (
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
                        method_764: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                        method_783: (arg0: unknown, arg1: unknown) => unknown;
                        method_732: (arg0: unknown, arg1: number) => unknown;
                        method_730: (arg0?: unknown) => boolean;
                        method_733: (arg0?: unknown) => boolean | undefined;
                        method_734: (arg0?: unknown) => boolean | undefined;
                        method_727: (arg0?: AudioBuss) => unknown;
                        method_715: (arg0: unknown, arg1: number) => unknown;
                        method_713: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_714: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_755: (arg0: unknown, arg1: number, arg2: number) => unknown;
                        method_784: (arg0?: unknown) => unknown;
                        method_750: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_751: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_758: (arg0: unknown, arg1: unknown) => unknown;
                        method_759: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_785: (arg0?: unknown) => unknown;
                        method_760: (arg0?: unknown) => unknown;
                        method_786: (arg0?: unknown) => unknown;
                        method_761: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_749: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                        method_756: (arg0: unknown) => number;
                        method_787: () => unknown;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_757: (arg0: unknown) => boolean;
                        method_788: () => number;
                        method_712: () => number;
                        method_765: (arg0: unknown) => unknown;
                        method_789: (arg0: unknown, arg1: unknown) => unknown;
                        field_814: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }[]
        >(var4);
        (var7[AudioChannelConstants.field_633] as
            | NonNullable<typeof var7>[number]
            | {
                  // 858 obf: bootstrap._bvf
                  updateData: () => void;

                  // 858 obf: bootstrap._usz
                  method_746: () => number;

                  // 858 obf: bootstrap._dpn
                  getPriority: () => number;

                  // 858 obf: bootstrap._utn
                  method_752: () => number;

                  // 858 obf: bootstrap._qhm
                  method_741: () => void;

                  // 858 obf: bootstrap._cxc
                  destruct: () => void;

                  // 858 obf: bootstrap._utp
                  method_753: () => unknown;

                  // 858 obf: bootstrap._qhk
                  method_742: (arg0: unknown) => void;

                  // 858 obf: bootstrap._bf
                  method_7: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_779: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_780: () => undefined;
                          method_781: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_782: () => undefined;
                          method_763: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_720: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_762: (
                              arg0: {
                                  // 858 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_720: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 858 obf: bootstrap._kpo
                                  field_809: unknown;
                                  // 858 obf: bootstrap._jzn
                                  field_813: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_764: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 858 obf: bootstrap._fts
                                  getNode: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_783: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_732: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_730: (arg0?: {
                              method_731: (arg0: unknown) => unknown;
                              method_778: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_733: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_734: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_727: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_715: (arg0: { method_33: unknown }[], arg1: number) => undefined;
                          method_713: (arg0?: { getNode: unknown }[], arg1?: AudioBuss) => undefined;
                          method_714: (
                              arg0: {
                                  // 858 obf: bootstrap._fts
                                  getNode: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_755: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_784: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                          method_750: (
                              arg0: { method_778: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_751: (
                              arg0: { method_731: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_758: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_759: (arg0?: { method_731: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_785: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                          method_760: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                          method_786: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                          method_761: (
                              arg0: { method_731: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_749: (
                              arg0: { method_778: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_756: (arg0: { method_778: (arg0: unknown) => unknown }) => number;
                          method_787: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_757: (arg0: unknown) => boolean;
                          method_788: () => number;
                          method_712: () => number;
                          method_765: (arg0: unknown) => unknown;
                          method_789: (arg0: unknown[], arg1: unknown[]) => void;
                          field_814: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 858 obf: bootstrap._bvf
            updateData: () => void;

            // 858 obf: bootstrap._usz
            method_746: () => number;

            // 858 obf: bootstrap._dpn
            getPriority: () => number;

            // 858 obf: bootstrap._utn
            method_752: () => number;

            // 858 obf: bootstrap._qhm
            method_741: () => void;

            // 858 obf: bootstrap._cxc
            destruct: () => void;

            // 858 obf: bootstrap._utp
            method_753: () => number;

            // 858 obf: bootstrap._qhk
            method_742: (arg0: unknown) => void;

            // 858 obf: bootstrap._bf
            method_7: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_779: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_780: () => undefined;
                    method_781: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_782: () => undefined;
                    method_763: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_720: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_762: (
                        arg0: {
                            // 858 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_720: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 858 obf: bootstrap._kpo
                            field_809: unknown;
                            // 858 obf: bootstrap._jzn
                            field_813: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_764: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 858 obf: bootstrap._fts
                            getNode: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_783: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_732: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_730: (arg0?: AudioNodeList) => boolean;
                    method_733: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_734: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_727: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_715: (arg0: { method_33: unknown }[], arg1: number) => undefined;
                    method_713: (arg0?: { getNode: unknown }[], arg1?: AudioBuss) => undefined;
                    method_714: (
                        arg0: {
                            // 858 obf: bootstrap._fts
                            getNode: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_755: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_784: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                    method_750: (
                        arg0: { method_778: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_751: (
                        arg0: { method_731: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_758: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_759: (arg0?: { method_731: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_785: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                    method_760: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                    method_786: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                    method_761: (
                        arg0: { method_731: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_749: (
                        arg0: { method_778: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_756: (arg0: { method_778: (arg0: unknown) => unknown }) => number;
                    method_787: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_757: (arg0: unknown) => boolean;
                    method_788: () => number;
                    method_712: () => number;
                    method_765: (arg0: unknown) => unknown;
                    method_789: (arg0: unknown[], arg1: unknown[]) => void;
                    field_814: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var1_2);
        (var7[AudioChannelConstants.SAMPLE] as
            | NonNullable<typeof var7>[number]
            | {
                  // 858 obf: bootstrap._bvf
                  updateData: () => void;

                  // 858 obf: bootstrap._usz
                  method_746: () => number;

                  // 858 obf: bootstrap._dpn
                  getPriority: () => number;

                  // 858 obf: bootstrap._utn
                  method_752: () => number;

                  // 858 obf: bootstrap._qhm
                  method_741: () => void;

                  // 858 obf: bootstrap._cxc
                  destruct: () => void;

                  // 858 obf: bootstrap._utp
                  method_753: () => unknown;

                  // 858 obf: bootstrap._qhk
                  method_742: (arg0: unknown) => void;

                  // 858 obf: bootstrap._bf
                  method_7: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_779: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_780: () => undefined;
                          method_781: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_782: () => undefined;
                          method_763: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_720: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_762: (
                              arg0: {
                                  // 858 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_720: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 858 obf: bootstrap._kpo
                                  field_809: unknown;
                                  // 858 obf: bootstrap._jzn
                                  field_813: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_764: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 858 obf: bootstrap._fts
                                  getNode: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_783: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_732: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_730: (arg0?: {
                              method_731: (arg0: unknown) => unknown;
                              method_778: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_733: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_734: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_727: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_715: (arg0: { method_33: unknown }[], arg1: number) => undefined;
                          method_713: (arg0?: { getNode: unknown }[], arg1?: AudioBuss) => undefined;
                          method_714: (
                              arg0: {
                                  // 858 obf: bootstrap._fts
                                  getNode: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_755: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_784: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                          method_750: (
                              arg0: { method_778: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_751: (
                              arg0: { method_731: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_758: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_759: (arg0?: { method_731: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_785: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                          method_760: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                          method_786: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                          method_761: (
                              arg0: { method_731: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_749: (
                              arg0: { method_778: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_756: (arg0: { method_778: (arg0: unknown) => unknown }) => number;
                          method_787: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_757: (arg0: unknown) => boolean;
                          method_788: () => number;
                          method_712: () => number;
                          method_765: (arg0: unknown) => unknown;
                          method_789: (arg0: unknown[], arg1: unknown[]) => void;
                          field_814: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 858 obf: bootstrap._bvf
            updateData: () => void;

            // 858 obf: bootstrap._usz
            method_746: () => number;

            // 858 obf: bootstrap._dpn
            getPriority: () => number;

            // 858 obf: bootstrap._utn
            method_752: () => number;

            // 858 obf: bootstrap._qhm
            method_741: () => void;

            // 858 obf: bootstrap._cxc
            destruct: () => void;

            // 858 obf: bootstrap._utp
            method_753: () => number;

            // 858 obf: bootstrap._qhk
            method_742: (arg0: unknown) => void;

            // 858 obf: bootstrap._bf
            method_7: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_779: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_780: () => undefined;
                    method_781: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_782: () => undefined;
                    method_763: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_720: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_762: (
                        arg0: {
                            // 858 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_720: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 858 obf: bootstrap._kpo
                            field_809: unknown;
                            // 858 obf: bootstrap._jzn
                            field_813: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_764: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 858 obf: bootstrap._fts
                            getNode: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_783: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_732: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_730: (arg0?: AudioNodeList) => boolean;
                    method_733: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_734: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_727: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_715: (arg0: { method_33: unknown }[], arg1: number) => undefined;
                    method_713: (arg0?: { getNode: unknown }[], arg1?: AudioBuss) => undefined;
                    method_714: (
                        arg0: {
                            // 858 obf: bootstrap._fts
                            getNode: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_755: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_784: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                    method_750: (
                        arg0: { method_778: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_751: (
                        arg0: { method_731: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_758: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_759: (arg0?: { method_731: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_785: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                    method_760: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                    method_786: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                    method_761: (
                        arg0: { method_731: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_749: (
                        arg0: { method_778: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_756: (arg0: { method_778: (arg0: unknown) => unknown }) => number;
                    method_787: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_757: (arg0: unknown) => boolean;
                    method_788: () => number;
                    method_712: () => number;
                    method_765: (arg0: unknown) => unknown;
                    method_789: (arg0: unknown[], arg1: unknown[]) => void;
                    field_814: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var2_2);
        (var7[AudioChannelConstants.field_634] as
            | NonNullable<typeof var7>[number]
            | {
                  // 858 obf: bootstrap._bvf
                  updateData: () => void;

                  // 858 obf: bootstrap._usz
                  method_746: () => number;

                  // 858 obf: bootstrap._dpn
                  getPriority: () => number;

                  // 858 obf: bootstrap._utn
                  method_752: () => number;

                  // 858 obf: bootstrap._qhm
                  method_741: () => void;

                  // 858 obf: bootstrap._cxc
                  destruct: () => void;

                  // 858 obf: bootstrap._utp
                  method_753: () => unknown;

                  // 858 obf: bootstrap._qhk
                  method_742: (arg0: unknown) => void;

                  // 858 obf: bootstrap._bf
                  method_7: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_779: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_780: () => undefined;
                          method_781: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_782: () => undefined;
                          method_763: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_720: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_762: (
                              arg0: {
                                  // 858 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_720: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 858 obf: bootstrap._kpo
                                  field_809: unknown;
                                  // 858 obf: bootstrap._jzn
                                  field_813: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_764: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 858 obf: bootstrap._fts
                                  getNode: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_783: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_732: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_730: (arg0?: {
                              method_731: (arg0: unknown) => unknown;
                              method_778: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_733: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_734: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_727: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_715: (arg0: { method_33: unknown }[], arg1: number) => undefined;
                          method_713: (arg0?: { getNode: unknown }[], arg1?: AudioBuss) => undefined;
                          method_714: (
                              arg0: {
                                  // 858 obf: bootstrap._fts
                                  getNode: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_755: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_784: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                          method_750: (
                              arg0: { method_778: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_751: (
                              arg0: { method_731: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_758: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_759: (arg0?: { method_731: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_785: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                          method_760: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                          method_786: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                          method_761: (
                              arg0: { method_731: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_749: (
                              arg0: { method_778: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_756: (arg0: { method_778: (arg0: unknown) => unknown }) => number;
                          method_787: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_757: (arg0: unknown) => boolean;
                          method_788: () => number;
                          method_712: () => number;
                          method_765: (arg0: unknown) => unknown;
                          method_789: (arg0: unknown[], arg1: unknown[]) => void;
                          field_814: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 858 obf: bootstrap._bvf
            updateData: () => void;

            // 858 obf: bootstrap._usz
            method_746: () => number;

            // 858 obf: bootstrap._dpn
            getPriority: () => number;

            // 858 obf: bootstrap._utn
            method_752: () => number;

            // 858 obf: bootstrap._qhm
            method_741: () => void;

            // 858 obf: bootstrap._cxc
            destruct: () => void;

            // 858 obf: bootstrap._utp
            method_753: () => number;

            // 858 obf: bootstrap._qhk
            method_742: (arg0: unknown) => void;

            // 858 obf: bootstrap._bf
            method_7: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_779: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_780: () => undefined;
                    method_781: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_782: () => undefined;
                    method_763: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_720: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_762: (
                        arg0: {
                            // 858 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_720: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 858 obf: bootstrap._kpo
                            field_809: unknown;
                            // 858 obf: bootstrap._jzn
                            field_813: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_764: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 858 obf: bootstrap._fts
                            getNode: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_783: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_732: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_730: (arg0?: AudioNodeList) => boolean;
                    method_733: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_734: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_727: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_715: (arg0: { method_33: unknown }[], arg1: number) => undefined;
                    method_713: (arg0?: { getNode: unknown }[], arg1?: AudioBuss) => undefined;
                    method_714: (
                        arg0: {
                            // 858 obf: bootstrap._fts
                            getNode: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_755: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_784: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                    method_750: (
                        arg0: { method_778: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_751: (
                        arg0: { method_731: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_758: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_759: (arg0?: { method_731: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_785: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                    method_760: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                    method_786: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                    method_761: (
                        arg0: { method_731: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_749: (
                        arg0: { method_778: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_756: (arg0: { method_778: (arg0: unknown) => unknown }) => number;
                    method_787: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_757: (arg0: unknown) => boolean;
                    method_788: () => number;
                    method_712: () => number;
                    method_765: (arg0: unknown) => unknown;
                    method_789: (arg0: unknown[], arg1: unknown[]) => void;
                    field_814: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var3);
        for (let var5_2 = 0; var5_2 < arg0.field_636; var5_2++) {
            (var7[AudioChannelConstants.CUSTOM_START + var5_2] as
                | NonNullable<typeof var7>[number]
                | {
                      // 858 obf: bootstrap._bvf
                      updateData: () => void;

                      // 858 obf: bootstrap._usz
                      method_746: () => number;

                      // 858 obf: bootstrap._dpn
                      getPriority: () => number;

                      // 858 obf: bootstrap._utn
                      method_752: () => number;

                      // 858 obf: bootstrap._qhm
                      method_741: () => void;

                      // 858 obf: bootstrap._cxc
                      destruct: () => void;

                      // 858 obf: bootstrap._utp
                      method_753: () => unknown;

                      // 858 obf: bootstrap._qhk
                      method_742: (arg0: unknown) => void;

                      // 858 obf: bootstrap._bf
                      method_7: (
                          arg0: number,
                          arg1: number,
                          arg2: {
                              method_779: () => boolean;
                              releaseResources: () => void;
                              closeAudio: () => void;
                              method_780: () => undefined;
                              method_781: (arg0: unknown, arg1?: unknown) => undefined;
                              toRotationMat4: (arg0?: unknown) => undefined;
                              createPanner: () => undefined;
                              createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                              createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                              createGain: () => undefined;
                              method_782: () => undefined;
                              method_763: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: boolean,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_720: () => unknown },
                                  arg8: unknown,
                                  arg9: unknown,
                                  arg10: unknown
                              ) => null | undefined;
                              method_762: (
                                  arg0: {
                                      // 858 obf: bootstrap.numberOfChannels
                                      numberOfChannels: number;
                                  },
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: boolean,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_720: () => unknown },
                                  arg8: unknown,
                                  arg9: {
                                      // 858 obf: bootstrap._kpo
                                      field_809: unknown;
                                      // 858 obf: bootstrap._jzn
                                      field_813: number;
                                  },
                                  arg10: unknown,
                                  arg11: unknown,
                                  arg12?: unknown,
                                  arg13?: unknown,
                                  arg14?: unknown
                              ) => undefined;
                              method_764: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: {
                                      // 858 obf: bootstrap._fts
                                      getNode: () => unknown;
                                  },
                                  arg4: unknown,
                                  arg5: unknown
                              ) => undefined;
                              method_783: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                              method_732: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number) => undefined;
                              method_730: (arg0?: {
                                  method_731: (arg0: unknown) => unknown;
                                  method_778: (arg0: unknown) => unknown;
                              }) => boolean;
                              method_733: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_734: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_727: (arg0?: AudioBuss) => unknown[] | undefined;
                              method_715: (arg0: { method_33: unknown }[], arg1: number) => undefined;
                              method_713: (arg0?: { getNode: unknown }[], arg1?: AudioBuss) => undefined;
                              method_714: (
                                  arg0: {
                                      // 858 obf: bootstrap._fts
                                      getNode: () => unknown;
                                  },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => void;
                              method_755: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                              method_784: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                              method_750: (
                                  arg0: { method_778: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_751: (
                                  arg0: { method_731: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_758: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                              method_759: (arg0?: { method_731: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                              method_785: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                              method_760: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                              method_786: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                              method_761: (
                                  arg0: { method_731: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_749: (
                                  arg0: { method_778: (arg0: unknown) => unknown },
                                  arg1: number[],
                                  arg2: unknown,
                                  arg3: number
                              ) => undefined;
                              method_756: (arg0: { method_778: (arg0: unknown) => unknown }) => number;
                              method_787: () => undefined;
                              decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                              method_757: (arg0: unknown) => boolean;
                              method_788: () => number;
                              method_712: () => number;
                              method_765: (arg0: unknown) => unknown;
                              method_789: (arg0: unknown[], arg1: unknown[]) => void;
                              field_814: AudioContext | undefined;
                          },
                          arg3: boolean
                      ) => void;
                  }[]) = new Array<{
                // 858 obf: bootstrap._bvf
                updateData: () => void;

                // 858 obf: bootstrap._usz
                method_746: () => number;

                // 858 obf: bootstrap._dpn
                getPriority: () => number;

                // 858 obf: bootstrap._utn
                method_752: () => number;

                // 858 obf: bootstrap._qhm
                method_741: () => void;

                // 858 obf: bootstrap._cxc
                destruct: () => void;

                // 858 obf: bootstrap._utp
                method_753: () => number;

                // 858 obf: bootstrap._qhk
                method_742: (arg0: unknown) => void;

                // 858 obf: bootstrap._bf
                method_7: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_779: () => boolean;
                        releaseResources: () => void;
                        closeAudio: () => void;
                        method_780: () => undefined;
                        method_781: (arg0: unknown, arg1?: unknown) => undefined;
                        toRotationMat4: (arg0?: unknown) => undefined;
                        createPanner: () => undefined;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                        createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                        createGain: () => undefined;
                        method_782: () => undefined;
                        method_763: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: boolean,
                            arg5: number,
                            arg6: number,
                            arg7: { method_720: () => unknown },
                            arg8: unknown,
                            arg9: unknown,
                            arg10: number
                        ) => null | undefined;
                        method_762: (
                            arg0: {
                                // 858 obf: bootstrap.numberOfChannels
                                numberOfChannels: number;
                            },
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: boolean,
                            arg5: number,
                            arg6: number,
                            arg7: { method_720: () => unknown },
                            arg8: unknown,
                            arg9: {
                                // 858 obf: bootstrap._kpo
                                field_809: unknown;
                                // 858 obf: bootstrap._jzn
                                field_813: number;
                            },
                            arg10: number,
                            arg11: unknown,
                            arg12?: unknown,
                            arg13?: unknown,
                            arg14?: unknown
                        ) => undefined;
                        method_764: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: {
                                // 858 obf: bootstrap._fts
                                getNode: () => unknown;
                            },
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;
                        method_783: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                        method_732: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number) => undefined;
                        method_730: (arg0?: AudioNodeList) => boolean;
                        method_733: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_734: (arg0?: { method_731: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_727: (arg0?: AudioBuss) => unknown[] | undefined;
                        method_715: (arg0: { method_33: unknown }[], arg1: number) => undefined;
                        method_713: (arg0?: { getNode: unknown }[], arg1?: AudioBuss) => undefined;
                        method_714: (
                            arg0: {
                                // 858 obf: bootstrap._fts
                                getNode: () => unknown;
                            },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => void;
                        method_755: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                        method_784: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                        method_750: (
                            arg0: { method_778: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_751: (
                            arg0: { method_731: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_758: (arg0: { method_731: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                        method_759: (arg0?: { method_731: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                        method_785: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                        method_760: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                        method_786: (arg0?: { method_731: (arg0: unknown) => unknown }) => undefined;
                        method_761: (
                            arg0: { method_731: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_749: (
                            arg0: { method_778: (arg0: unknown) => unknown },
                            arg1: number[],
                            arg2: unknown,
                            arg3: number
                        ) => undefined;
                        method_756: (arg0: { method_778: (arg0: unknown) => unknown }) => number;
                        method_787: () => undefined;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                        method_757: (arg0: unknown) => boolean;
                        method_788: () => number;
                        method_712: () => number;
                        method_765: (arg0: unknown) => unknown;
                        method_789: (arg0: unknown[], arg1: unknown[]) => void;
                        field_814: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }>(arg0.field_637[var5_2]);
        }
        for (let var6 = 0; var6 < var4; var6++) {
            const var7_2 = var7[var6];
            for (let var8_2 = 0; var8_2 < var7_2.length; var8_2++) {
                let var9 = var6;
                if (var9 >= AudioChannelConstants.CUSTOM_START) {
                    var9 = AudioChannelConstants.CUSTOM;
                }
                (var7_2[var8_2] as NonNullable<typeof var7_2>[number] | VoiceInstance) = VoiceInstance();
                (var7_2[var8_2].method_7 as (arg0: number, arg1: number, arg2: typeof var5, arg3: boolean) => void)(3, var9, var5, false);
            }
        }
        var1 = true;
    };
    if (arg0.field_812 !== undefined) {
        method_6430(arg0.field_812);
    }
    return var5;
};
