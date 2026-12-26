import type { AudioBuss } from './AudioBuss';
import { AudioChannelConstants } from './AudioChannelConstants';
import { AudioDecodeRequest } from './AudioDecodeRequest';
import { AudioMixer } from './AudioMixer';
import { AudioNodeHandle } from './AudioNodeHandle';
import { AudioNodeList } from './AudioNodeList';
import { AudioNodeType } from './AudioNodeType';
import { VoiceInstance } from './VoiceInstance';
import { VoiceState } from './VoiceState';

// 780 obf: bootstrap.bzo
export interface WebAudioRenderer {
    // 780 obf: bootstrap.bzo._joc
    method_1172: () => boolean;

    // 780 obf: bootstrap.bzo._gcu
    releaseResources: () => void;

    // 780 obf: bootstrap._efk
    closeAudio: () => void;

    // 780 obf: bootstrap.bzo._joe
    method_1173: () =>
        | {
              // 780 obf: bootstrap._bue
              method_1124: () => void;

              // 780 obf: bootstrap._bi
              method_7: (arg0: {
                  method_1172: () => boolean;
                  releaseResources: () => void;
                  closeAudio: () => void;
                  method_1173: () => undefined;
                  method_1174: (arg0: unknown, arg1?: unknown) => undefined;
                  toRotationMat4: (arg0?: unknown) => undefined;
                  createPanner: () => undefined;
                  createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                  createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                  createGain: () => undefined;
                  method_1175: () => undefined;
                  method_1160: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: unknown,
                      arg5: number,
                      arg6: number,
                      arg7: { method_1117: () => unknown },
                      arg8: unknown,
                      arg9: unknown,
                      arg10: number
                  ) => null | undefined;
                  method_1159: (
                      arg0: {
                          // 780 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;
                      },
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: unknown,
                      arg5: number,
                      arg6: number,
                      arg7: { method_1117: () => unknown },
                      arg8: unknown,
                      arg9: {
                          // 780 obf: bootstrap._kdh
                          field_1199: unknown;
                          // 780 obf: bootstrap._joj
                          field_1205: number;
                      },
                      arg10: number,
                      arg11: unknown,
                      arg12?: unknown,
                      arg13?: unknown,
                      arg14?: unknown
                  ) => undefined;
                  method_1161: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: {
                          // 780 obf: bootstrap._fqg
                          method_1100: () => unknown;
                      },
                      arg4: unknown,
                      arg5: unknown
                  ) => undefined;
                  method_1176: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                  method_1131: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number) => undefined;
                  method_1128: (arg0?: AudioNodeList) => boolean;
                  method_1129: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1130: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1125: (arg0?: AudioBuss) => unknown[] | undefined;
                  method_1112: (arg0: { method_1099: unknown }[], arg1: number) => undefined;
                  method_1110: (arg0?: { method_1100: unknown }[], arg1?: AudioBuss) => undefined;
                  method_1111: (
                      arg0: {
                          // 780 obf: bootstrap._fqg
                          method_1100: () => unknown;
                      },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => void;
                  method_1152: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                  method_1177: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                  method_1147: (
                      arg0: { method_1106: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1148: (
                      arg0: { method_1105: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1155: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                  method_1156: (arg0?: { method_1105: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                  method_1178: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                  method_1157: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                  method_1179: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                  method_1158: (
                      arg0: { method_1105: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1146: (
                      arg0: { method_1106: (arg0: unknown) => unknown },
                      arg1: number[],
                      arg2: unknown,
                      arg3: number
                  ) => undefined;
                  method_1153: (arg0: { method_1106: (arg0: unknown) => unknown }) => number;
                  method_1180: () => undefined;
                  decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                  method_1154: (arg0: unknown) => boolean;
                  method_1181: () => number;
                  method_1109: () => number;
                  method_1162: (arg0: unknown) => unknown;
                  method_1182: (arg0: unknown[], arg1: unknown[]) => void;
                  field_1206: AudioContext | undefined;
              }) => boolean;
          }
        | undefined;

    // 780 obf: bootstrap.bzo._jof
    method_1174: (arg0: unknown, arg1?: unknown) => unknown;

    // 780 obf: bootstrap.bzo._efv
    toRotationMat4: (arg0?: unknown) => unknown;

    // 780 obf: bootstrap.bzo.createPanner
    createPanner: () => PannerNode | undefined;

    // 780 obf: bootstrap.bzo.createChannelSplitter
    createChannelSplitter: (arg0: number, arg1?: unknown) => ChannelSplitterNode | undefined;

    // 780 obf: bootstrap.bzo.createChannelMerger
    createChannelMerger: (arg0: number, arg1?: unknown) => ChannelMergerNode | undefined;

    // 780 obf: bootstrap.bzo.createGain
    createGain: () => unknown;

    // 780 obf: bootstrap.bzo._joh
    method_1175: () =>
        | {
              // 780 obf: bootstrap.type
              type: string;
              // 780 obf: bootstrap.frequency
              frequency: { value: number };
          }
        | undefined;

    // 780 obf: bootstrap.bzo._joi
    method_1160: (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: number,
        arg7: {
            // 780 obf: bootstrap._nmf
            method_1117: () => { method_1100: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => null | undefined;

    // 780 obf: bootstrap.bzo._jol
    method_1159: (
        arg0: {
            // 780 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: number,
        arg7: {
            // 780 obf: bootstrap._nmf
            method_1117: () => { method_1100: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 780 obf: bootstrap._kdh
            field_1199: unknown;
            // 780 obf: bootstrap._joj
            field_1205: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;

    // 780 obf: bootstrap.bzo._jom
    method_1161: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._fqg
            method_1100: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 780 obf: bootstrap.bzo._jon
    method_1176: (
        arg0: {
            // 780 obf: bootstrap._mjz
            method_1105: (arg0: number) => { method_1100: () => { noteOn: (arg0: unknown) => unknown; start: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => void;

    // 780 obf: bootstrap.bzo._jop
    method_1131: (
        arg0: {
            // 780 obf: bootstrap._mjz
            method_1105: (
                arg0: number
            ) =>
                | { method_1100: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1100: () => { gain: unknown } };
        },
        arg1: number
    ) => void;

    // 780 obf: bootstrap.bzo._joq
    method_1128: (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (
            arg0: number
        ) =>
            | { method_1100: () => { playbackState: unknown } | { PLAYING_STATE: unknown } }
            | { method_1100: () => { gain: { value: unknown } } };

        // 780 obf: bootstrap._mka
        method_1106: (arg0: number) => { method_1100: () => { gain: unknown } }[];
    }) => boolean;

    // 780 obf: bootstrap.bzo._jos
    method_1129: (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (arg0: number) => { method_1100: () => { playbackState: unknown } | { FINISHED_STATE: unknown } };
    }) => boolean | undefined;

    // 780 obf: bootstrap.bzo._jou
    method_1130: (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (arg0: number) => { method_1100: () => { playbackState: unknown } | { SCHEDULED_STATE: unknown } };
    }) => boolean | undefined;

    // 780 obf: bootstrap.bzo._jow
    method_1125: (arg0?: AudioBuss) => unknown[] | undefined;

    // 780 obf: bootstrap.bzo._jox
    method_1112: (arg0: { method_1099: () => number }[], arg1: number) => void;

    // 780 obf: bootstrap.bzo._joz
    method_1110: (
        arg0?: { method_1100: () => unknown }[],
        arg1?: {
            // 780 obf: bootstrap._nme
            method_1116: () => { method_1100: () => unknown };
        }
    ) => undefined;

    // 780 obf: bootstrap.bzo._jpa
    method_1111: (
        arg0: {
            // 780 obf: bootstrap._fqg
            method_1100: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 780 obf: bootstrap.bzo._jpc
    method_1152: (
        arg0: {
            // 780 obf: bootstrap._mjz
            method_1105: (arg0: number) => {
                method_1101: () => number;
                method_1100: () => { gain: unknown };
                method_1102: (arg0: number) => void;
            };
        },
        arg1: number,
        arg2: number
    ) => void;

    // 780 obf: bootstrap.bzo._jpd
    method_1177: (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (arg0: number) => { method_1101: () => unknown };
    }) => unknown;

    // 780 obf: bootstrap.bzo._jpe
    method_1147: (
        arg0: {
            // 780 obf: bootstrap._mka
            method_1106: (arg0: number) => { method_1100: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 780 obf: bootstrap.bzo._jpf
    method_1148: (
        arg0: {
            // 780 obf: bootstrap._mjz
            method_1105: (arg0: number) => {
                method_1100: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 780 obf: bootstrap.bzo._jpg
    method_1155: (
        arg0: {
            // 780 obf: bootstrap._mjz
            method_1105: (arg0: number) => {
                method_1101: () => unknown;
                method_1100: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1102: (arg0: unknown[]) => void;
            };
        },
        arg1: unknown[]
    ) => void;

    // 780 obf: bootstrap.bzo._jpi
    method_1156: (
        arg0?: {
            // 780 obf: bootstrap._mjz
            method_1105: (arg0: number) => {
                method_1101: () => unknown;
                method_1100: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1102: (arg0: unknown[]) => void;
            };
        },
        arg1?: unknown[]
    ) => void;

    // 780 obf: bootstrap.bzo._jpj
    method_1178: (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (arg0: number) => { method_1100: () => { distanceModel: string } };
    }) => void;

    // 780 obf: bootstrap.bzo._jpk
    method_1157: (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (arg0: number) => { method_1100: () => { distanceModel: string } };
    }) => void;

    // 780 obf: bootstrap.bzo._jpm
    method_1179: (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (arg0: number) => { method_1100: () => { distanceModel: string } };
    }) => void;

    // 780 obf: bootstrap.bzo._jpo
    method_1158: (
        arg0: {
            // 780 obf: bootstrap._mjz
            method_1105: (arg0: number) => {
                method_1100: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 780 obf: bootstrap.bzo._jpq
    method_1146: (
        arg0: {
            // 780 obf: bootstrap._mka
            method_1106: (
                arg0: number
            ) => { method_1101: () => number; method_1100: () => { gain: unknown }; method_1102: (arg0: number) => void }[];
        },
        arg1: number[],
        arg2: unknown,
        arg3: number
    ) => void;

    // 780 obf: bootstrap.bzo._jpr
    method_1153: (arg0: {
        // 780 obf: bootstrap._mka
        method_1106: (arg0: number) => { method_1100: () => { gain: unknown } }[];
    }) => number;

    // 780 obf: bootstrap.bzo._efg
    method_1180: () => void;

    // 780 obf: bootstrap.bzo.decodeAudioData
    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 780 obf: bootstrap.bzo._jpt
    method_1154: (arg0: unknown) => boolean;

    // 780 obf: bootstrap.bzo._jpv
    method_1181: () => number;

    // 780 obf: bootstrap.bzo._jpw
    method_1109: () => number;

    // 780 obf: bootstrap.bzo._jpx
    method_1162: (arg0: unknown) => unknown;

    // 780 obf: bootstrap.bzo._efi
    method_1182: (arg0: unknown[], arg1: unknown[]) => void;
    // 780 obf: bootstrap.bzo._jqa
    field_1206: AudioContext | undefined;
}

// 780 obf: bootstrap.bzo.a
// 780 obf: bootstrap.bzo
export const WebAudioRenderer = (arg0: {
    // 780 obf: bootstrap._efe
    field_1200: { field_1201: number; field_1202: number[]; field_1203: number; field_1204: number[] };
}) => {
    let var1: boolean;
    let var2: AudioContext | undefined;
    let method_7518: () => number;
    let method_7521: (
        arg0: {
            // 780 obf: bootstrap._dpr
            method_1142: () => number;
        },
        arg1: {
            // 780 obf: bootstrap._dpr
            method_1142: () => number;
        }
    ) => number;

    var1 = false;
    var2 = undefined;
    const var6: {
        method_1167: () => unknown;
        method_1169: () => unknown;
        method_1170: () => (arg0: unknown) => void;
        method_1171: () => (arg0: unknown) => void;
    }[] = [];
    const active = new Map<unknown, AudioDecodeRequest>();
    const listeners = new AbortController();
    let decodeLimit = 1;
    let var7: {
        method_1124: () => void;
        method_1143: () => number;
        method_1142: () => number;
        method_1149: () => number;
        method_1136: () => void;
        method_9: () => void;
        method_1150: () => number;
        method_1137: (arg0: unknown) => void;
        method_7: (
            arg0: number,
            arg1: number,
            arg2: {
                method_1172: () => boolean;
                releaseResources: () => unknown;
                closeAudio: () => unknown;
                method_1173: () => unknown;
                method_1174: (arg0: unknown, arg1?: unknown) => unknown;
                toRotationMat4: (arg0?: unknown) => unknown;
                createPanner: () => unknown;
                createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                createGain: () => unknown;
                method_1175: () => unknown;
                method_1160: (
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
                method_1159: (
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
                method_1161: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                method_1176: (arg0: unknown, arg1: unknown) => unknown;
                method_1131: (arg0: unknown, arg1: number) => unknown;
                method_1128: (arg0?: unknown) => boolean;
                method_1129: (arg0?: unknown) => boolean | undefined;
                method_1130: (arg0?: unknown) => boolean | undefined;
                method_1125: (arg0?: AudioBuss) => unknown;
                method_1112: (arg0: unknown, arg1: number) => unknown;
                method_1110: (arg0?: unknown, arg1?: unknown) => unknown;
                method_1111: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1152: (arg0: unknown, arg1: number, arg2: number) => unknown;
                method_1177: (arg0?: unknown) => unknown;
                method_1147: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1148: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1155: (arg0: unknown, arg1: unknown) => unknown;
                method_1156: (arg0?: unknown, arg1?: unknown) => unknown;
                method_1178: (arg0?: unknown) => unknown;
                method_1157: (arg0?: unknown) => unknown;
                method_1179: (arg0?: unknown) => unknown;
                method_1158: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1146: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                method_1153: (arg0: unknown) => number;
                method_1180: () => unknown;
                decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                method_1154: (arg0: unknown) => boolean;
                method_1181: () => number;
                method_1109: () => number;
                method_1162: (arg0: unknown) => unknown;
                method_1182: (arg0: unknown, arg1: unknown) => unknown;
                field_1206: AudioContext | undefined;
            },
            arg3: boolean
        ) => void;
    }[][];
    let var8: AudioMixer;

    const method_7487 = (): void => {
        listeners.abort();
        var1 = false;
        var6.length = 0;
        active.clear();
        if (var2 && var2.state !== 'closed') {
            void var2.close().catch(() => {});
        }
    };

    function resumeAudio(event: {
        // 780 obf: bootstrap.type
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

    const method_7488 = () => {
        if (!var1) {
            return undefined;
        }
        const var1_2 = var2!.createPanner();
        var1_2.panningModel = 'equalpower';
        return var1_2;
    };

    const method_7489 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelSplitter(arg0);
    };

    const method_7490 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelMerger(arg0);
    };

    const method_7491 = () => {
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

    const method_7492 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 780 obf: bootstrap.type
            type: string;
            // 780 obf: bootstrap.frequency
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
        // 780 obf: bootstrap.bzo._joc
        method_1172(): boolean {
            return var1;
        },
        releaseResources: method_7487,
        closeAudio: method_7487,

        // 780 obf: bootstrap.bzo._joe
        method_1173() {
            if (!var1) {
                return undefined;
            }
            return var8;
        },

        // 780 obf: bootstrap.bzo._jof
        method_1174(arg0: unknown, arg1?: unknown) {
            if (!var1) {
                return undefined;
            }
            if (arg1 === undefined || arg1 === null) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var7.length; var1_2++) {
                if (var7[var1_2].length > 0) {
                    const var2 = var7[var1_2][0];
                    if (var2.method_1150() !== arg0) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1149();
                        if (var5 === VoiceState.field_1185) {
                            var4.method_1137(arg1);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },

        // 780 obf: bootstrap.bzo._efv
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
                    if (var2.method_1150() !== AudioChannelConstants.field_1193) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1149();
                        if (var5 === VoiceState.field_1185) {
                            var4.method_1137(arg0);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },
        createPanner: method_7488,
        createChannelSplitter: method_7489,
        createChannelMerger: method_7490,
        createGain: method_7491,
        method_1175: method_7492
    } as WebAudioRenderer;

    const method_7493 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 780 obf: bootstrap.type
            type: string;
            // 780 obf: bootstrap.frequency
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
    var5.method_1175 = method_7492;
    const method_7494 = (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: number,
        arg7: {
            // 780 obf: bootstrap._nmf
            method_1117: () => { method_1100: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => {
        let var1_2:
            | {
                  // 780 obf: bootstrap.connect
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
        const var2_2 = method_7491();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg7.method_1117().method_1100());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7518());
        if (arg9) {
            (var1_2 as
                | {
                      // 780 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7488();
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
        (var3_2 as typeof var3_2 & { endTime: number }).endTime = arg2;
        if ((var3_2 as typeof var3_2 & { noteOn: unknown }).noteOn !== undefined) {
            (var3_2 as typeof var3_2 & { noteOn: (arg0: unknown) => void }).noteOn(arg1);
        } else {
            (var3_2 as typeof var3_2 & { scheduledStart: unknown }).scheduledStart = arg1;
            (var3_2.start as ((arg0: number | undefined, arg1: typeof arg3) => void) & typeof var3_2.start)(
                arg1 as number | undefined,
                arg3
            );
        }
        if (arg2 >= 0) {
            if ((var3_2 as typeof var3_2 & { noteOff: unknown }).noteOff !== undefined) {
                (var3_2 as typeof var3_2 & { noteOff: (arg0: number) => void }).noteOff(arg2);
            } else {
                var3_2.stop(arg2);
            }
        }
        const var4: unknown[] = [];
        const var5 = new AudioNodeHandle(AudioNodeType.field_1157, var2_2);
        const var6 = new AudioNodeHandle(AudioNodeType.field_1155, var3_2);
        var5.method_1102(arg8);
        var4.push(var5);
        if (arg9) {
            const var7 = new AudioNodeHandle(AudioNodeType.field_1156, var1_2);
            var4.push(var7);
        }
        var4.push(var6);
        return new AudioNodeList(var4 as { method_1099: () => unknown }[]);
    };
    var5.method_1160 = method_7494 as (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 780 obf: bootstrap._nmf
            method_1117: () => { method_1100: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: unknown
    ) => null | undefined;
    const method_7495 = (
        arg0: {
            // 780 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: number,
        arg7: {
            // 780 obf: bootstrap._nmf
            method_1117: () => { method_1100: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 780 obf: bootstrap._kdh
            field_1199: unknown;
            // 780 obf: bootstrap._joj
            field_1205: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => {
        let var1_2:
            | {
                  // 780 obf: bootstrap.connect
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
        const var3_2 = method_7491();
        const var4 = method_7492();
        if (arg11) {
            (var1_2 as
                | {
                      // 780 obf: bootstrap.connect
                      connect: (arg0: unknown) => void;
                  }
                | {
                      // 780 obf: bootstrap.type
                      type: string;
                      // 780 obf: bootstrap.frequency
                      frequency: { value: number };
                  }
                | undefined) = method_7493();
            var1_2!.connect(arg7.method_1117().method_1100());
            (
                var4 as typeof var4 & {
                    connect: (
                        arg0:
                            | {
                                  // 780 obf: bootstrap.connect
                                  connect: (arg0: unknown) => void;
                              }
                            | undefined
                    ) => void;
                }
            ).connect(var1_2);
        } else {
            (var4 as typeof var4 & { connect: (arg0: unknown) => void }).connect(arg7.method_1117().method_1100());
        }
        (
            var3_2 as {
                connect: (
                    arg0:
                        | {
                              // 780 obf: bootstrap.type
                              type: string;
                              // 780 obf: bootstrap.frequency
                              frequency: { value: number };
                          }
                        | undefined
                ) => void;
            }
        ).connect(var4);
        (var3_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7518());
        const var5 = arg9.field_1199 ? 2 : arg0.numberOfChannels;
        const var6 = 2;
        arg9.field_1205 = var6;
        const var7 = method_7489(var6);
        const var8 = method_7490(var6);
        const var9: unknown[] = [];
        let var10_2 = 0;
        for (let var11_2 = 0; var11_2 < var6; var11_2++) {
            const var12_2 = method_7491();
            (
                var7!.connect as ((arg0: AudioNode | AudioParam, arg1: number, arg2: number) => AudioNode & void) &
                    typeof ChannelSplitterNode.prototype.connect
            )(var12_2 as AudioNode | AudioParam, var10_2, 0);
            (var12_2 as { connect: (arg0: ChannelMergerNode | undefined, arg1: number, arg2: number) => void }).connect(var8, 0, var11_2);
            (var12_2 as { gain: { setValueAtTime: (arg0: number, arg1: number) => void } }).gain.setValueAtTime(0, method_7518());
            var9.push(var12_2);
            ++var10_2;
            if (var10_2 >= var5) {
                var10_2 = var5 - 1;
            }
        }
        let var13_2:
            | {
                  // 780 obf: bootstrap.connect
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
        if (arg9.field_1199) {
            (var13_2 as
                | {
                      // 780 obf: bootstrap.connect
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
                | undefined) = method_7488();
            (var13_2!.connect as (arg0: typeof var7) => void)(var7);
        }
        (var8!.connect as (arg0: AudioNode | AudioParam) => AudioNode & void)(var3_2 as AudioNode | AudioParam);
        const var14_2 = var2.createBufferSource();
        (var14_2.buffer as
            | AudioBuffer
            | {
                  // 780 obf: bootstrap.numberOfChannels
                  numberOfChannels: number;
              }
            | null) = arg0;
        (
            var14_2.connect as ((
                arg0:
                    | ChannelSplitterNode
                    | {
                          // 780 obf: bootstrap.connect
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
        if ((var14_2 as typeof var14_2 & { noteOn: unknown }).noteOn !== undefined) {
            (var14_2 as typeof var14_2 & { noteOn: (arg0: unknown) => void }).noteOn(arg1);
        } else {
            (var14_2 as typeof var14_2 & { scheduledStart: unknown }).scheduledStart = arg1;
            (var14_2.start as ((arg0: number | undefined, arg1: typeof arg3) => void) & typeof var14_2.start)(
                arg1 as number | undefined,
                arg3
            );
        }
        if (arg2 >= 0) {
            if ((var14_2 as typeof var14_2 & { noteOff: unknown }).noteOff !== undefined) {
                (var14_2 as typeof var14_2 & { noteOff: (arg0: number) => void }).noteOff(arg2);
            } else {
                var14_2.stop(arg2);
            }
        }
        const var15_2: unknown[] = [];
        const var16 = new AudioNodeHandle(AudioNodeType.field_1161, var4);
        if (arg11) {
            var2_2 = new AudioNodeHandle(AudioNodeType.field_1162, var1_2);
        }
        const var17 = new AudioNodeHandle(AudioNodeType.field_1157, var3_2);
        const var18 = new AudioNodeHandle(AudioNodeType.field_1155, var14_2);
        const var19 = new AudioNodeHandle(AudioNodeType.field_1163, var7);
        const var20 = new AudioNodeHandle(AudioNodeType.field_1164, var8);
        if (var13_2 !== undefined) {
            const var21 = new AudioNodeHandle(AudioNodeType.field_1156, var13_2);
            var15_2.push(var21);
        }
        for (let var22 = 0; var22 < var6; var22++) {
            const var23 = new AudioNodeHandle(AudioNodeType.field_1165, var9[var22]);
            var23.method_1102(0);
            var15_2.push(var23);
        }
        var15_2.push(var16);
        if (arg11) {
            var15_2.push(var2_2);
        }
        var17.method_1102(arg8);
        var15_2.push(var17);
        var15_2.push(var19);
        var15_2.push(var20);
        var15_2.push(var18);
        return new AudioNodeList(var15_2 as { method_1099: () => unknown }[]);
    };
    var5.method_1159 = method_7495 as (
        arg0: {
            // 780 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 780 obf: bootstrap._nmf
            method_1117: () => { method_1100: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 780 obf: bootstrap._kdh
            field_1199: unknown;
            // 780 obf: bootstrap._joj
            field_1205: number;
        },
        arg10: unknown,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;
    const method_7496 = (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._fqg
            method_1100: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => {
        let var1_2:
            | {
                  // 780 obf: bootstrap.connect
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
        const var2_2 = method_7491();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg3.method_1100());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg4, method_7518());
        if (arg5) {
            (var1_2 as
                | {
                      // 780 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7488();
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
        const var5 = new AudioNodeHandle(AudioNodeType.field_1157, var2_2);
        let var6: AudioNodeHandle = new AudioNodeHandle(AudioNodeType.field_1156, var1_2);
        const var7 = new AudioNodeHandle(AudioNodeType.field_1155, var3_2);
        var4.push(var5);
        if (arg5) {
            var6 = new AudioNodeHandle(AudioNodeType.field_1156, var1_2);
            var4.push(var6);
        }
        var4.push(var7);
        return new AudioNodeList(var4 as { method_1099: () => unknown }[]);
    };
    var5.method_1161 = method_7496 as (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._fqg
            method_1100: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;
    const method_7497 = (
        arg0: {
            // 780 obf: bootstrap._mjz
            method_1105: (arg0: number) => { method_1100: () => { noteOn: (arg0: unknown) => unknown; start: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1105(AudioNodeType.field_1155).method_1100();
        if (var1_2 !== undefined) {
            if (var1_2.noteOn !== undefined) {
                var1_2.noteOn(arg1);
            } else {
                var1_2.start(arg1);
            }
        }
    };
    var5.method_1176 = method_7497;
    const method_7498 = (
        arg0: {
            // 780 obf: bootstrap._mjz
            method_1105: (
                arg0: number
            ) =>
                | { method_1100: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1100: () => { gain: unknown } };
        },
        arg1: number
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1105(AudioNodeType.field_1155).method_1100();
        if (var1_2 !== undefined) {
            const gain = arg0.method_1105(AudioNodeType.field_1157);
            const time = method_7518();
            if (gain && arg1 <= time && (((var1_2 as typeof var1_2 & { scheduledStart: unknown }).scheduledStart ?? 0) as number) <= time) {
                rampGain(
                    (
                        gain.method_1100() as (
                            | { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown }
                            | { gain: unknown }
                        ) & {
                            gain: {
                                // 780 obf: bootstrap.value
                                value: unknown;

                                // 780 mapped synthetic member
                                cancelScheduledValues: (arg0: number) => void;

                                // 780 obf: bootstrap.setValueAtTime
                                setValueAtTime: (arg0: unknown, arg1: number) => void;

                                // 780 obf: bootstrap.linearRampToValueAtTime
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
    var5.method_1131 = method_7498;
    const method_7499 = (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (
            arg0: number
        ) =>
            | { method_1100: () => { playbackState: unknown } | { PLAYING_STATE: unknown } }
            | { method_1100: () => { gain: { value: unknown } } };

        // 780 obf: bootstrap._mka
        method_1106: (arg0: number) => { method_1100: () => { gain: unknown } }[];
    }): boolean => {
        if (!var1) {
            return false;
        }
        if (arg0 === undefined) {
            return false;
        }
        const var1_2 = arg0.method_1105(AudioNodeType.field_1155);
        if (var1_2 === undefined) {
            return false;
        }
        const var2 = arg0.method_1105(AudioNodeType.field_1157);
        const var3 = arg0.method_1106(AudioNodeType.field_1165);
        const var4 =
            (
                var1_2.method_1100() as ({ playbackState: unknown } | { PLAYING_STATE: unknown } | { gain: { value: unknown } }) & {
                    playbackState: unknown;
                }
            ).playbackState ===
            (
                var1_2.method_1100() as ({ playbackState: unknown } | { PLAYING_STATE: unknown } | { gain: { value: unknown } }) & {
                    PLAYING_STATE: unknown;
                }
            ).PLAYING_STATE;
        if (var2 === undefined && (var3 === undefined || var3.length <= 0)) {
            return var4;
        }
        let var5 = (
            var2.method_1100() as ({ playbackState: unknown } | { PLAYING_STATE: unknown } | { gain: { value: unknown } }) & {
                gain: { value: unknown };
            }
        ).gain.value;
        let var6 = false;
        for (let var7 = 0; var7 < var3.length; var7++) {
            const var8 =
                (
                    var2.method_1100() as ({ playbackState: unknown } | { PLAYING_STATE: unknown } | { gain: { value: unknown } }) & {
                        gain: { value: number };
                    }
                ).gain.value * (var3[var7].method_1100().gain as { value: number }).value;
            if (var8 > (var5 as number) || var6 === false) {
                var5 = var8;
                var6 = true;
            }
        }
        return var4 && (var5 as number) > 0.01;
    };
    var5.method_1128 = method_7499;
    const method_7500 = (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (arg0: number) => { method_1100: () => { playbackState: unknown } | { FINISHED_STATE: unknown } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1105(AudioNodeType.field_1155);
        if (var1_2 === undefined) {
            return true;
        } else {
            return (
                (var1_2.method_1100() as ({ playbackState: unknown } | { FINISHED_STATE: unknown }) & { playbackState: unknown })
                    .playbackState ===
                (var1_2.method_1100() as ({ playbackState: unknown } | { FINISHED_STATE: unknown }) & { FINISHED_STATE: unknown })
                    .FINISHED_STATE
            );
        }
    };
    var5.method_1129 = method_7500;
    const method_7501 = (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (arg0: number) => { method_1100: () => { playbackState: unknown } | { SCHEDULED_STATE: unknown } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1105(AudioNodeType.field_1155);
        if (var1_2 === undefined) {
            return false;
        } else {
            return (
                (var1_2.method_1100() as ({ playbackState: unknown } | { SCHEDULED_STATE: unknown }) & { playbackState: unknown })
                    .playbackState ===
                (var1_2.method_1100() as ({ playbackState: unknown } | { SCHEDULED_STATE: unknown }) & { SCHEDULED_STATE: unknown })
                    .SCHEDULED_STATE
            );
        }
    };
    var5.method_1130 = method_7501;
    const method_7502 = (arg0?: AudioBuss) => {
        if (!var1) {
            return;
        }
        if (var2 == undefined) {
            return undefined;
        }
        const var1_2: unknown[] = [];
        const var2_2 = method_7491();
        let var3:
            | {
                  // 780 obf: bootstrap._fqg
                  method_1100: () => unknown;
              }
            | undefined = undefined;
        if (arg0 !== undefined) {
            var3 = arg0.method_1116() as
                | {
                      // 780 obf: bootstrap._fqg
                      method_1100: () => unknown;
                  }
                | undefined;
        }
        (var2_2 as { connect: (arg0: unknown) => void }).connect(var3 !== undefined ? var3.method_1100() : var2.destination);
        const var4 = new AudioNodeHandle(AudioNodeType.field_1157, var2_2);
        var1_2.push(var4);
        return var1_2;
    };
    var5.method_1125 = method_7502;

    // 780 obf: bootstrap.bzo._jox
    var5.method_1112 = (arg0: { method_1099: () => number }[], arg1: number) => {
        if (!var1) {
            return;
        }
        if (arg0 !== undefined) {
            let var1_2:
                | {
                      // 780 obf: bootstrap._fqg
                      method_1100: () => { gain: unknown };
                  }
                | undefined = undefined;
            for (let var2 = 0; var2 < arg0.length; var2++) {
                if (arg0[var2].method_1099() === AudioNodeType.field_1157) {
                    (var1_2 as
                        | {
                              // 780 obf: bootstrap._fqg
                              method_1100: () => { gain: unknown };
                          }
                        | { method_1099: () => number }
                        | undefined) = arg0[var2];
                    break;
                }
            }
            if (var1_2 !== undefined) {
                rampGain(
                    (
                        var1_2 as {
                            method_1100: () => {
                                gain: {
                                    // 780 obf: bootstrap.value
                                    value: unknown;

                                    // 780 mapped synthetic member
                                    cancelScheduledValues: (arg0: number) => void;

                                    // 780 obf: bootstrap.setValueAtTime
                                    setValueAtTime: (arg0: unknown, arg1: number) => void;

                                    // 780 obf: bootstrap.linearRampToValueAtTime
                                    linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                                };
                            };
                        }
                    ).method_1100().gain,
                    arg1
                );
            }
        }
    };

    // 780 obf: bootstrap.bzo._joz
    Object.defineProperty(var5, 'method_1110', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0?: { method_1100: () => unknown }[],
            arg1?: {
                // 780 obf: bootstrap._nme
                method_1116: () => { method_1100: () => unknown };
            }
        ) => {
            if (!var1) {
                return;
            }
            if (arg0 !== undefined) {
                let var1_2:
                    | {
                          // 780 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined = undefined;
                var1_2 = arg0[arg0.length - 1].method_1100() as
                    | {
                          // 780 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined;
                const var2_2 = method_7492();
                (var1_2!.connect as (arg0: typeof var2_2) => void)(var2_2);
                if (arg1 !== undefined) {
                    const var3 = arg1.method_1116();
                    (var2_2 as typeof var2_2 & { connect: (arg0: unknown) => void }).connect(var3.method_1100());
                } else {
                    (var2_2 as typeof var2_2 & { connect: (arg0: AudioDestinationNode) => void }).connect(var2!.destination);
                }
                const var4 = new AudioNodeHandle(AudioNodeType.field_1161, var2_2);
                arg0.push(var4);
            }
        }
    });
    const method_7503 = (
        arg0: {
            // 780 obf: bootstrap._fqg
            method_1100: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            arg0.method_1100() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                Q: { value: unknown };
            }
        ).Q.value = arg2;
        (
            arg0.method_1100() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                frequency: { value: unknown };
            }
        ).frequency.value = arg1;
        (
            arg0.method_1100() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                gain: { value: unknown };
            }
        ).gain.value = arg3;
    };
    var5.method_1111 = method_7503;
    const method_7504 = (
        arg0: {
            // 780 obf: bootstrap._mjz
            method_1105: (arg0: number) => {
                method_1101: () => number;
                method_1100: () => { gain: unknown };
                method_1102: (arg0: number) => void;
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
        const var1_2 = arg0.method_1105(AudioNodeType.field_1157);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1101();
            if (var2 !== arg1) {
                rampGain(
                    var1_2.method_1100().gain as {
                        // 780 obf: bootstrap.value
                        value: unknown;

                        // 780 mapped synthetic member
                        cancelScheduledValues: (arg0: number) => void;

                        // 780 obf: bootstrap.setValueAtTime
                        setValueAtTime: (arg0: unknown, arg1: number) => void;

                        // 780 obf: bootstrap.linearRampToValueAtTime
                        linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                    },
                    arg1,
                    arg2
                );
                var1_2.method_1102(arg1);
            }
        }
    };
    var5.method_1152 = method_7504;
    const method_7505 = (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (arg0: number) => { method_1101: () => unknown };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1105(AudioNodeType.field_1157);
        if (var1_2 !== undefined) {
            return var1_2.method_1101();
        }
    };
    var5.method_1177 = method_7505;
    const method_7506 = (
        arg0: {
            // 780 obf: bootstrap._mka
            method_1106: (arg0: number) => { method_1100: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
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
        const var1_2 = arg0.method_1106(AudioNodeType.field_1161);
        if (var1_2 !== null && var1_2 != undefined) {
            for (let var2 = 0; var2 < var1_2.length; var2++) {
                (
                    var1_2[var2].method_1100() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        frequency: { value: unknown };
                    }
                ).frequency.value = arg1;
                (
                    var1_2[var2].method_1100() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & { Q: { value: unknown } }
                ).Q.value = arg2;
                (
                    var1_2[var2].method_1100() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        gain: { value: unknown };
                    }
                ).gain.value = arg3;
            }
        }
    };
    var5.method_1147 = method_7506;
    const method_7507 = (
        arg0: {
            // 780 obf: bootstrap._mjz
            method_1105: (arg0: number) => {
                method_1100: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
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
        const var1_2 = arg0.method_1105(AudioNodeType.field_1162);
        if (var1_2 !== null && var1_2 != undefined) {
            (
                var1_2.method_1100() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    frequency: { value: unknown };
                }
            ).frequency.value = arg1;
            (
                var1_2.method_1100() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    Q: { value: unknown };
                }
            ).Q.value = arg2;
            (
                var1_2.method_1100() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    gain: { value: unknown };
                }
            ).gain.value = arg3;
        }
    };
    var5.method_1148 = method_7507;
    const method_7508 = (
        arg0: {
            // 780 obf: bootstrap._mjz
            method_1105: (arg0: number) => {
                method_1101: () => unknown;
                method_1100: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1102: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_1105(AudioNodeType.field_1156);
        if (var1_2 !== null && var1_2 != undefined) {
            const var2 = var1_2.method_1101();
            if (var2 != arg1) {
                var1_2.method_1100().setPosition(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1102(arg1);
            }
        }
    };
    var5.method_1155 = method_7508;
    const method_7509 = (
        arg0?: {
            // 780 obf: bootstrap._mjz
            method_1105: (arg0: number) => {
                method_1101: () => unknown;
                method_1100: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1102: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_1105(AudioNodeType.field_1156);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1101();
            if (var2 !== arg1) {
                var1_2.method_1100().setVelocity?.(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1102(arg1);
            }
        }
    };
    var5.method_1156 = method_7509;
    const method_7510 = (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (arg0: number) => { method_1100: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1105(AudioNodeType.field_1156);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1100().distanceModel = 'exponential';
        }
    };
    var5.method_1178 = method_7510;
    const method_7511 = (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (arg0: number) => { method_1100: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1105(AudioNodeType.field_1156);
        if (var1_2 !== null && var1_2 !== undefined) {
            var1_2.method_1100().distanceModel = 'linear';
        }
    };
    var5.method_1157 = method_7511;
    const method_7512 = (arg0?: {
        // 780 obf: bootstrap._mjz
        method_1105: (arg0: number) => { method_1100: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1105(AudioNodeType.field_1156);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1100().distanceModel = 'inverse';
        }
    };
    var5.method_1179 = method_7512;
    const method_7513 = (
        arg0: {
            // 780 obf: bootstrap._mjz
            method_1105: (arg0: number) => {
                method_1100: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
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
        const var1_2 = arg0.method_1105(AudioNodeType.field_1156);
        if (var1_2 !== undefined) {
            (
                var1_2.method_1100() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    refDistance: {} | null;
                }
            ).refDistance = arg1;
            (
                var1_2.method_1100() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    maxDistance: {} | null;
                }
            ).maxDistance = arg2;
            (
                var1_2.method_1100() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    rolloffFactor: unknown;
                }
            ).rolloffFactor = arg3;
        }
    };
    var5.method_1158 = method_7513;

    // 780 obf: bootstrap.bzo._jpq
    var5.method_1146 = (
        arg0: {
            // 780 obf: bootstrap._mka
            method_1106: (
                arg0: number
            ) => { method_1101: () => number; method_1100: () => { gain: unknown }; method_1102: (arg0: number) => void }[];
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
        const var1_2 = arg0.method_1106(AudioNodeType.field_1165);
        if (var1_2.length > 0) {
            for (let var2 = 0; var2 < arg1.length; var2++) {
                const var3 = var1_2[var2].method_1101();
                if (var3 !== arg1[var2]) {
                    rampGain(
                        var1_2[var2].method_1100().gain as {
                            // 780 obf: bootstrap.value
                            value: unknown;

                            // 780 mapped synthetic member
                            cancelScheduledValues: (arg0: number) => void;

                            // 780 obf: bootstrap.setValueAtTime
                            setValueAtTime: (arg0: unknown, arg1: number) => void;

                            // 780 obf: bootstrap.linearRampToValueAtTime
                            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                        },
                        arg1[var2],
                        arg3
                    );
                    var1_2[var2].method_1102(arg1[var2]);
                }
            }
        }
    };

    // 780 obf: bootstrap.bzo._jpr
    var5.method_1153 = (arg0: {
        // 780 obf: bootstrap._mka
        method_1106: (arg0: number) => { method_1100: () => { gain: unknown } }[];
    }): number => {
        const var1 = arg0.method_1106(AudioNodeType.field_1157);
        const var2 = arg0.method_1106(AudioNodeType.field_1165);
        let var3 = 1;
        if (var1 !== undefined) {
            for (let var4 = 0; var4 < var1.length; var4++) {
                var3 *= (var1[var4].method_1100().gain as { value: number }).value;
            }
        }
        if (var2 !== undefined) {
            let var5 = 0;
            for (let var6 = 0; var6 < var2.length; var6++) {
                var5 += (var2[var6].method_1100().gain as { value: number }).value;
            }
            var5 /= var2.length;
            var3 *= var5;
        }
        return var3;
    };
    const method_7514 = () => {
        let var1_2: number;

        if (!var1) {
            return;
        }
        if (var8 != undefined) {
            var8.method_1124();
        }
        for (let var2_2 = 0; var2_2 < var7.length; var2_2++) {
            if (var7[var2_2].length > 0) {
                let var3: boolean | number = false;
                for (var1_2 = 0; var1_2 < var7[var2_2].length; var1_2++) {
                    var7[var2_2][var1_2].method_1124();
                    var3 = +var3 | +var7[var2_2][var1_2].method_1143();
                }
                if (var3) {
                    var7[var2_2].sort(method_7521);
                }
                const var4_2 = 3;
                let var5 = false;
                var1_2 = var7[var2_2].length - 1;
                while (var5 == false) {
                    const var6_2 = var7[var2_2][var1_2].method_1142();
                    const var7_2 = var7[var2_2][var1_2].method_1149();
                    if (var6_2 < 0) {
                        if (var7_2 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1136();
                            var7[var2_2][var1_2].method_9();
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
                        const var8_2 = var7[var2_2][var1_2].method_1142();
                        const var9 = var7[var2_2][var1_2].method_1149();
                        if (var9 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1136();
                            var7[var2_2][var1_2].method_9();
                        }
                        var1_2--;
                    }
                }
            }
        }
        for (let index = 0; index < var6.length && active.size < decodeLimit; index++) {
            const request = var6[index];
            const voice = request.method_1167();
            if (active.has(voice)) {
                continue;
            }
            var6.splice(index--, 1);
            (active.set as ((arg0: typeof voice, arg1: typeof request) => ReturnType<typeof active.set>) & typeof active.set)(
                voice,
                request
            );
            void var2!
                .decodeAudioData(request.method_1169() as ArrayBuffer)
                .then(
                    (buffer: unknown) => {
                        if (var1) {
                            request.method_1170()(buffer);
                        }
                    },
                    (error: unknown) => {
                        if (var1) {
                            request.method_1171()?.(error);
                        }
                    }
                )
                .finally(() => active.delete(voice));
        }
    };
    var5.method_1180 = method_7514;
    const method_7515 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        const var1 = new AudioDecodeRequest();
        var1.method_7(arg0, arg1, arg2, arg3, arg4);
        (var6.push as ((arg0: typeof var1) => number) & typeof var6.push)(var1);
    };
    var5.decodeAudioData = method_7515;
    const method_7516 = (arg0: unknown): boolean => {
        for (let index = var6.length - 1; index >= 0; index--) {
            if (var6[index].method_1167() === arg0) {
                var6.splice(index, 1);
            }
        }
        return !active.has(arg0);
    };
    var5.method_1154 = method_7516;
    const method_7517 = (): number => {
        return active.size;
    };
    var5.method_1181 = method_7517;
    const gainRampSeconds = 0.005;
    function rampGain(
        gain: {
            // 780 obf: bootstrap.value
            value: unknown;

            // 780 mapped synthetic member
            cancelScheduledValues: (arg0: number) => void;

            // 780 obf: bootstrap.setValueAtTime
            setValueAtTime: (arg0: unknown, arg1: number) => void;

            // 780 obf: bootstrap.linearRampToValueAtTime
            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
        },
        target: number,
        seconds = gainRampSeconds
    ): void {
        const time = method_7518();
        const current = gain.value;
        gain.cancelScheduledValues(time);
        gain.setValueAtTime(current, time);
        gain.linearRampToValueAtTime(target, time + Math.max(gainRampSeconds, seconds));
    }

    method_7518 = (): number => var2!.currentTime;
    var5.method_1109 = method_7518;
    const method_7519 = (arg0: unknown) => active.get(arg0)?.method_1168();
    var5.method_1162 = method_7519;
    const method_7520 = (arg0: unknown[], arg1: unknown[]): void => {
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
    var5.method_1182 = method_7520;
    method_7521 = (arg0, arg1): number => {
        const var1 = arg0.method_1142();
        const var2 = arg1.method_1142();
        return var2 - var1;
    };

    const method_7522 = (arg0: {
        // 780 obf: bootstrap._inn
        field_1201: number;
        // 780 obf: bootstrap._inj
        field_1202: number[];
        // 780 obf: bootstrap._ink
        field_1203: number;
        // 780 obf: bootstrap._inl
        field_1204: number[];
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
        decodeLimit = Math.max(1, arg0.field_1201 || 1);
        const options = { capture: true, signal: listeners.signal };
        for (const event of ['pointerdown', 'pointerup', 'keydown', 'pageshow', 'focus']) {
            window.addEventListener(event, resumeAudio, options);
        }
        document.addEventListener('visibilitychange', resumeAudio, options);
        var5.field_1206 = var2;
        const var1_2 = arg0.field_1202[AudioChannelConstants.field_1189];
        const var2_2 = arg0.field_1202[AudioChannelConstants.field_1190];
        const var3 = arg0.field_1202[AudioChannelConstants.field_1191];
        const var4 = AudioChannelConstants.field_1192 + arg0.field_1203;
        var7 = new Array<
            {
                method_1124: () => void;
                method_1143: () => number;
                method_1142: () => number;
                method_1149: () => number;
                method_1136: () => void;
                method_9: () => void;
                method_1150: () => number;
                method_1137: (arg0: unknown) => void;
                method_7: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1172: () => boolean;
                        releaseResources: () => unknown;
                        closeAudio: () => unknown;
                        method_1173: () => unknown;
                        method_1174: (arg0: unknown, arg1?: unknown) => unknown;
                        toRotationMat4: (arg0?: unknown) => unknown;
                        createPanner: () => unknown;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                        createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                        createGain: () => unknown;
                        method_1175: () => unknown;
                        method_1160: (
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
                        method_1159: (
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
                        method_1161: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                        method_1176: (arg0: unknown, arg1: unknown) => unknown;
                        method_1131: (arg0: unknown, arg1: number) => unknown;
                        method_1128: (arg0?: unknown) => boolean;
                        method_1129: (arg0?: unknown) => boolean | undefined;
                        method_1130: (arg0?: unknown) => boolean | undefined;
                        method_1125: (arg0?: AudioBuss) => unknown;
                        method_1112: (arg0: unknown, arg1: number) => unknown;
                        method_1110: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_1111: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1152: (arg0: unknown, arg1: number, arg2: number) => unknown;
                        method_1177: (arg0?: unknown) => unknown;
                        method_1147: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1148: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1155: (arg0: unknown, arg1: unknown) => unknown;
                        method_1156: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_1178: (arg0?: unknown) => unknown;
                        method_1157: (arg0?: unknown) => unknown;
                        method_1179: (arg0?: unknown) => unknown;
                        method_1158: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1146: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                        method_1153: (arg0: unknown) => number;
                        method_1180: () => unknown;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1154: (arg0: unknown) => boolean;
                        method_1181: () => number;
                        method_1109: () => number;
                        method_1162: (arg0: unknown) => unknown;
                        method_1182: (arg0: unknown, arg1: unknown) => unknown;
                        field_1206: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }[]
        >(var4);
        (var7[AudioChannelConstants.field_1189] as
            | NonNullable<typeof var7>[number]
            | {
                  // 780 obf: bootstrap._bue
                  method_1124: () => void;

                  // 780 obf: bootstrap._tgr
                  method_1143: () => number;

                  // 780 obf: bootstrap._dpr
                  method_1142: () => number;

                  // 780 obf: bootstrap._thd
                  method_1149: () => number;

                  // 780 obf: bootstrap._pjq
                  method_1136: () => void;

                  // 780 obf: bootstrap._cux
                  method_9: () => void;

                  // 780 obf: bootstrap._thf
                  method_1150: () => unknown;

                  // 780 obf: bootstrap._pjp
                  method_1137: (arg0: unknown) => void;

                  // 780 obf: bootstrap._bi
                  method_7: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1172: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1173: () => undefined;
                          method_1174: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1175: () => undefined;
                          method_1160: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1117: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1159: (
                              arg0: {
                                  // 780 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1117: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 780 obf: bootstrap._kdh
                                  field_1199: unknown;
                                  // 780 obf: bootstrap._joj
                                  field_1205: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1161: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 780 obf: bootstrap._fqg
                                  method_1100: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1176: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1131: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1128: (arg0?: {
                              method_1105: (arg0: unknown) => unknown;
                              method_1106: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1129: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1130: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1125: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1112: (arg0: { method_1099: unknown }[], arg1: number) => undefined;
                          method_1110: (arg0?: { method_1100: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1111: (
                              arg0: {
                                  // 780 obf: bootstrap._fqg
                                  method_1100: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1152: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1177: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                          method_1147: (
                              arg0: { method_1106: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1148: (
                              arg0: { method_1105: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1155: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1156: (arg0?: { method_1105: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1178: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                          method_1157: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                          method_1179: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                          method_1158: (
                              arg0: { method_1105: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1146: (
                              arg0: { method_1106: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1153: (arg0: { method_1106: (arg0: unknown) => unknown }) => number;
                          method_1180: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1154: (arg0: unknown) => boolean;
                          method_1181: () => number;
                          method_1109: () => number;
                          method_1162: (arg0: unknown) => unknown;
                          method_1182: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1206: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 780 obf: bootstrap._bue
            method_1124: () => void;

            // 780 obf: bootstrap._tgr
            method_1143: () => number;

            // 780 obf: bootstrap._dpr
            method_1142: () => number;

            // 780 obf: bootstrap._thd
            method_1149: () => number;

            // 780 obf: bootstrap._pjq
            method_1136: () => void;

            // 780 obf: bootstrap._cux
            method_9: () => void;

            // 780 obf: bootstrap._thf
            method_1150: () => number;

            // 780 obf: bootstrap._pjp
            method_1137: (arg0: unknown) => void;

            // 780 obf: bootstrap._bi
            method_7: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1172: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1173: () => undefined;
                    method_1174: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1175: () => undefined;
                    method_1160: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1117: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1159: (
                        arg0: {
                            // 780 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1117: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 780 obf: bootstrap._kdh
                            field_1199: unknown;
                            // 780 obf: bootstrap._joj
                            field_1205: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1161: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 780 obf: bootstrap._fqg
                            method_1100: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1176: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1131: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1128: (arg0?: AudioNodeList) => boolean;
                    method_1129: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1130: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1125: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1112: (arg0: { method_1099: unknown }[], arg1: number) => undefined;
                    method_1110: (arg0?: { method_1100: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1111: (
                        arg0: {
                            // 780 obf: bootstrap._fqg
                            method_1100: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1152: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1177: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                    method_1147: (
                        arg0: { method_1106: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1148: (
                        arg0: { method_1105: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1155: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1156: (arg0?: { method_1105: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1178: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                    method_1157: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                    method_1179: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                    method_1158: (
                        arg0: { method_1105: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1146: (
                        arg0: { method_1106: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1153: (arg0: { method_1106: (arg0: unknown) => unknown }) => number;
                    method_1180: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1154: (arg0: unknown) => boolean;
                    method_1181: () => number;
                    method_1109: () => number;
                    method_1162: (arg0: unknown) => unknown;
                    method_1182: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1206: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var1_2);
        (var7[AudioChannelConstants.field_1190] as
            | NonNullable<typeof var7>[number]
            | {
                  // 780 obf: bootstrap._bue
                  method_1124: () => void;

                  // 780 obf: bootstrap._tgr
                  method_1143: () => number;

                  // 780 obf: bootstrap._dpr
                  method_1142: () => number;

                  // 780 obf: bootstrap._thd
                  method_1149: () => number;

                  // 780 obf: bootstrap._pjq
                  method_1136: () => void;

                  // 780 obf: bootstrap._cux
                  method_9: () => void;

                  // 780 obf: bootstrap._thf
                  method_1150: () => unknown;

                  // 780 obf: bootstrap._pjp
                  method_1137: (arg0: unknown) => void;

                  // 780 obf: bootstrap._bi
                  method_7: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1172: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1173: () => undefined;
                          method_1174: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1175: () => undefined;
                          method_1160: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1117: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1159: (
                              arg0: {
                                  // 780 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1117: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 780 obf: bootstrap._kdh
                                  field_1199: unknown;
                                  // 780 obf: bootstrap._joj
                                  field_1205: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1161: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 780 obf: bootstrap._fqg
                                  method_1100: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1176: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1131: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1128: (arg0?: {
                              method_1105: (arg0: unknown) => unknown;
                              method_1106: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1129: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1130: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1125: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1112: (arg0: { method_1099: unknown }[], arg1: number) => undefined;
                          method_1110: (arg0?: { method_1100: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1111: (
                              arg0: {
                                  // 780 obf: bootstrap._fqg
                                  method_1100: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1152: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1177: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                          method_1147: (
                              arg0: { method_1106: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1148: (
                              arg0: { method_1105: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1155: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1156: (arg0?: { method_1105: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1178: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                          method_1157: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                          method_1179: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                          method_1158: (
                              arg0: { method_1105: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1146: (
                              arg0: { method_1106: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1153: (arg0: { method_1106: (arg0: unknown) => unknown }) => number;
                          method_1180: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1154: (arg0: unknown) => boolean;
                          method_1181: () => number;
                          method_1109: () => number;
                          method_1162: (arg0: unknown) => unknown;
                          method_1182: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1206: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 780 obf: bootstrap._bue
            method_1124: () => void;

            // 780 obf: bootstrap._tgr
            method_1143: () => number;

            // 780 obf: bootstrap._dpr
            method_1142: () => number;

            // 780 obf: bootstrap._thd
            method_1149: () => number;

            // 780 obf: bootstrap._pjq
            method_1136: () => void;

            // 780 obf: bootstrap._cux
            method_9: () => void;

            // 780 obf: bootstrap._thf
            method_1150: () => number;

            // 780 obf: bootstrap._pjp
            method_1137: (arg0: unknown) => void;

            // 780 obf: bootstrap._bi
            method_7: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1172: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1173: () => undefined;
                    method_1174: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1175: () => undefined;
                    method_1160: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1117: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1159: (
                        arg0: {
                            // 780 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1117: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 780 obf: bootstrap._kdh
                            field_1199: unknown;
                            // 780 obf: bootstrap._joj
                            field_1205: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1161: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 780 obf: bootstrap._fqg
                            method_1100: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1176: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1131: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1128: (arg0?: AudioNodeList) => boolean;
                    method_1129: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1130: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1125: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1112: (arg0: { method_1099: unknown }[], arg1: number) => undefined;
                    method_1110: (arg0?: { method_1100: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1111: (
                        arg0: {
                            // 780 obf: bootstrap._fqg
                            method_1100: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1152: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1177: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                    method_1147: (
                        arg0: { method_1106: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1148: (
                        arg0: { method_1105: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1155: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1156: (arg0?: { method_1105: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1178: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                    method_1157: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                    method_1179: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                    method_1158: (
                        arg0: { method_1105: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1146: (
                        arg0: { method_1106: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1153: (arg0: { method_1106: (arg0: unknown) => unknown }) => number;
                    method_1180: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1154: (arg0: unknown) => boolean;
                    method_1181: () => number;
                    method_1109: () => number;
                    method_1162: (arg0: unknown) => unknown;
                    method_1182: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1206: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var2_2);
        (var7[AudioChannelConstants.field_1191] as
            | NonNullable<typeof var7>[number]
            | {
                  // 780 obf: bootstrap._bue
                  method_1124: () => void;

                  // 780 obf: bootstrap._tgr
                  method_1143: () => number;

                  // 780 obf: bootstrap._dpr
                  method_1142: () => number;

                  // 780 obf: bootstrap._thd
                  method_1149: () => number;

                  // 780 obf: bootstrap._pjq
                  method_1136: () => void;

                  // 780 obf: bootstrap._cux
                  method_9: () => void;

                  // 780 obf: bootstrap._thf
                  method_1150: () => unknown;

                  // 780 obf: bootstrap._pjp
                  method_1137: (arg0: unknown) => void;

                  // 780 obf: bootstrap._bi
                  method_7: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1172: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1173: () => undefined;
                          method_1174: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1175: () => undefined;
                          method_1160: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1117: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1159: (
                              arg0: {
                                  // 780 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1117: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 780 obf: bootstrap._kdh
                                  field_1199: unknown;
                                  // 780 obf: bootstrap._joj
                                  field_1205: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1161: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 780 obf: bootstrap._fqg
                                  method_1100: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1176: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1131: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1128: (arg0?: {
                              method_1105: (arg0: unknown) => unknown;
                              method_1106: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1129: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1130: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1125: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1112: (arg0: { method_1099: unknown }[], arg1: number) => undefined;
                          method_1110: (arg0?: { method_1100: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1111: (
                              arg0: {
                                  // 780 obf: bootstrap._fqg
                                  method_1100: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1152: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1177: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                          method_1147: (
                              arg0: { method_1106: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1148: (
                              arg0: { method_1105: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1155: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1156: (arg0?: { method_1105: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1178: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                          method_1157: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                          method_1179: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                          method_1158: (
                              arg0: { method_1105: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1146: (
                              arg0: { method_1106: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1153: (arg0: { method_1106: (arg0: unknown) => unknown }) => number;
                          method_1180: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1154: (arg0: unknown) => boolean;
                          method_1181: () => number;
                          method_1109: () => number;
                          method_1162: (arg0: unknown) => unknown;
                          method_1182: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1206: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 780 obf: bootstrap._bue
            method_1124: () => void;

            // 780 obf: bootstrap._tgr
            method_1143: () => number;

            // 780 obf: bootstrap._dpr
            method_1142: () => number;

            // 780 obf: bootstrap._thd
            method_1149: () => number;

            // 780 obf: bootstrap._pjq
            method_1136: () => void;

            // 780 obf: bootstrap._cux
            method_9: () => void;

            // 780 obf: bootstrap._thf
            method_1150: () => number;

            // 780 obf: bootstrap._pjp
            method_1137: (arg0: unknown) => void;

            // 780 obf: bootstrap._bi
            method_7: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1172: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1173: () => undefined;
                    method_1174: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1175: () => undefined;
                    method_1160: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1117: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1159: (
                        arg0: {
                            // 780 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1117: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 780 obf: bootstrap._kdh
                            field_1199: unknown;
                            // 780 obf: bootstrap._joj
                            field_1205: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1161: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 780 obf: bootstrap._fqg
                            method_1100: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1176: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1131: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1128: (arg0?: AudioNodeList) => boolean;
                    method_1129: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1130: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1125: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1112: (arg0: { method_1099: unknown }[], arg1: number) => undefined;
                    method_1110: (arg0?: { method_1100: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1111: (
                        arg0: {
                            // 780 obf: bootstrap._fqg
                            method_1100: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1152: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1177: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                    method_1147: (
                        arg0: { method_1106: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1148: (
                        arg0: { method_1105: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1155: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1156: (arg0?: { method_1105: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1178: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                    method_1157: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                    method_1179: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                    method_1158: (
                        arg0: { method_1105: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1146: (
                        arg0: { method_1106: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1153: (arg0: { method_1106: (arg0: unknown) => unknown }) => number;
                    method_1180: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1154: (arg0: unknown) => boolean;
                    method_1181: () => number;
                    method_1109: () => number;
                    method_1162: (arg0: unknown) => unknown;
                    method_1182: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1206: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var3);
        for (let var5_2 = 0; var5_2 < arg0.field_1203; var5_2++) {
            (var7[AudioChannelConstants.field_1192 + var5_2] as
                | NonNullable<typeof var7>[number]
                | {
                      // 780 obf: bootstrap._bue
                      method_1124: () => void;

                      // 780 obf: bootstrap._tgr
                      method_1143: () => number;

                      // 780 obf: bootstrap._dpr
                      method_1142: () => number;

                      // 780 obf: bootstrap._thd
                      method_1149: () => number;

                      // 780 obf: bootstrap._pjq
                      method_1136: () => void;

                      // 780 obf: bootstrap._cux
                      method_9: () => void;

                      // 780 obf: bootstrap._thf
                      method_1150: () => unknown;

                      // 780 obf: bootstrap._pjp
                      method_1137: (arg0: unknown) => void;

                      // 780 obf: bootstrap._bi
                      method_7: (
                          arg0: number,
                          arg1: number,
                          arg2: {
                              method_1172: () => boolean;
                              releaseResources: () => void;
                              closeAudio: () => void;
                              method_1173: () => undefined;
                              method_1174: (arg0: unknown, arg1?: unknown) => undefined;
                              toRotationMat4: (arg0?: unknown) => undefined;
                              createPanner: () => undefined;
                              createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                              createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                              createGain: () => undefined;
                              method_1175: () => undefined;
                              method_1160: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: unknown,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_1117: () => unknown },
                                  arg8: unknown,
                                  arg9: unknown,
                                  arg10: unknown
                              ) => null | undefined;
                              method_1159: (
                                  arg0: {
                                      // 780 obf: bootstrap.numberOfChannels
                                      numberOfChannels: number;
                                  },
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: unknown,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_1117: () => unknown },
                                  arg8: unknown,
                                  arg9: {
                                      // 780 obf: bootstrap._kdh
                                      field_1199: unknown;
                                      // 780 obf: bootstrap._joj
                                      field_1205: number;
                                  },
                                  arg10: unknown,
                                  arg11: unknown,
                                  arg12?: unknown,
                                  arg13?: unknown,
                                  arg14?: unknown
                              ) => undefined;
                              method_1161: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: {
                                      // 780 obf: bootstrap._fqg
                                      method_1100: () => unknown;
                                  },
                                  arg4: unknown,
                                  arg5: unknown
                              ) => undefined;
                              method_1176: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                              method_1131: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number) => undefined;
                              method_1128: (arg0?: {
                                  method_1105: (arg0: unknown) => unknown;
                                  method_1106: (arg0: unknown) => unknown;
                              }) => boolean;
                              method_1129: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1130: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1125: (arg0?: AudioBuss) => unknown[] | undefined;
                              method_1112: (arg0: { method_1099: unknown }[], arg1: number) => undefined;
                              method_1110: (arg0?: { method_1100: unknown }[], arg1?: AudioBuss) => undefined;
                              method_1111: (
                                  arg0: {
                                      // 780 obf: bootstrap._fqg
                                      method_1100: () => unknown;
                                  },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => void;
                              method_1152: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                              method_1177: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                              method_1147: (
                                  arg0: { method_1106: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1148: (
                                  arg0: { method_1105: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1155: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                              method_1156: (arg0?: { method_1105: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                              method_1178: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                              method_1157: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                              method_1179: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                              method_1158: (
                                  arg0: { method_1105: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1146: (
                                  arg0: { method_1106: (arg0: unknown) => unknown },
                                  arg1: number[],
                                  arg2: unknown,
                                  arg3: number
                              ) => undefined;
                              method_1153: (arg0: { method_1106: (arg0: unknown) => unknown }) => number;
                              method_1180: () => undefined;
                              decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                              method_1154: (arg0: unknown) => boolean;
                              method_1181: () => number;
                              method_1109: () => number;
                              method_1162: (arg0: unknown) => unknown;
                              method_1182: (arg0: unknown[], arg1: unknown[]) => void;
                              field_1206: AudioContext | undefined;
                          },
                          arg3: boolean
                      ) => void;
                  }[]) = new Array<{
                // 780 obf: bootstrap._bue
                method_1124: () => void;

                // 780 obf: bootstrap._tgr
                method_1143: () => number;

                // 780 obf: bootstrap._dpr
                method_1142: () => number;

                // 780 obf: bootstrap._thd
                method_1149: () => number;

                // 780 obf: bootstrap._pjq
                method_1136: () => void;

                // 780 obf: bootstrap._cux
                method_9: () => void;

                // 780 obf: bootstrap._thf
                method_1150: () => number;

                // 780 obf: bootstrap._pjp
                method_1137: (arg0: unknown) => void;

                // 780 obf: bootstrap._bi
                method_7: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1172: () => boolean;
                        releaseResources: () => void;
                        closeAudio: () => void;
                        method_1173: () => undefined;
                        method_1174: (arg0: unknown, arg1?: unknown) => undefined;
                        toRotationMat4: (arg0?: unknown) => undefined;
                        createPanner: () => undefined;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                        createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                        createGain: () => undefined;
                        method_1175: () => undefined;
                        method_1160: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: number,
                            arg7: { method_1117: () => unknown },
                            arg8: unknown,
                            arg9: unknown,
                            arg10: number
                        ) => null | undefined;
                        method_1159: (
                            arg0: {
                                // 780 obf: bootstrap.numberOfChannels
                                numberOfChannels: number;
                            },
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: number,
                            arg7: { method_1117: () => unknown },
                            arg8: unknown,
                            arg9: {
                                // 780 obf: bootstrap._kdh
                                field_1199: unknown;
                                // 780 obf: bootstrap._joj
                                field_1205: number;
                            },
                            arg10: number,
                            arg11: unknown,
                            arg12?: unknown,
                            arg13?: unknown,
                            arg14?: unknown
                        ) => undefined;
                        method_1161: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: {
                                // 780 obf: bootstrap._fqg
                                method_1100: () => unknown;
                            },
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;
                        method_1176: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                        method_1131: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number) => undefined;
                        method_1128: (arg0?: AudioNodeList) => boolean;
                        method_1129: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1130: (arg0?: { method_1105: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1125: (arg0?: AudioBuss) => unknown[] | undefined;
                        method_1112: (arg0: { method_1099: unknown }[], arg1: number) => undefined;
                        method_1110: (arg0?: { method_1100: unknown }[], arg1?: AudioBuss) => undefined;
                        method_1111: (
                            arg0: {
                                // 780 obf: bootstrap._fqg
                                method_1100: () => unknown;
                            },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => void;
                        method_1152: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                        method_1177: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                        method_1147: (
                            arg0: { method_1106: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1148: (
                            arg0: { method_1105: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1155: (arg0: { method_1105: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                        method_1156: (arg0?: { method_1105: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                        method_1178: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                        method_1157: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                        method_1179: (arg0?: { method_1105: (arg0: unknown) => unknown }) => undefined;
                        method_1158: (
                            arg0: { method_1105: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1146: (
                            arg0: { method_1106: (arg0: unknown) => unknown },
                            arg1: number[],
                            arg2: unknown,
                            arg3: number
                        ) => undefined;
                        method_1153: (arg0: { method_1106: (arg0: unknown) => unknown }) => number;
                        method_1180: () => undefined;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                        method_1154: (arg0: unknown) => boolean;
                        method_1181: () => number;
                        method_1109: () => number;
                        method_1162: (arg0: unknown) => unknown;
                        method_1182: (arg0: unknown[], arg1: unknown[]) => void;
                        field_1206: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }>(arg0.field_1204[var5_2]);
        }
        for (let var6 = 0; var6 < var4; var6++) {
            const var7_2 = var7[var6];
            for (let var8_2 = 0; var8_2 < var7_2.length; var8_2++) {
                let var9 = var6;
                if (var9 >= AudioChannelConstants.field_1192) {
                    var9 = AudioChannelConstants.field_1193;
                }
                (var7_2[var8_2] as NonNullable<typeof var7_2>[number] | VoiceInstance) = VoiceInstance();
                (var7_2[var8_2].method_7 as (arg0: number, arg1: number, arg2: typeof var5, arg3: boolean) => void)(3, var9, var5, false);
            }
        }
        var1 = true;
    };
    if (arg0.field_1200 !== undefined) {
        method_7522(arg0.field_1200);
    }
    return var5;
};
