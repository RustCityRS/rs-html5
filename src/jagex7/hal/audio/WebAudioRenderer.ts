import type { AudioBuss } from './AudioBuss';
import { AudioChannelConstants } from './AudioChannelConstants';
import { AudioDecodeRequest } from './AudioDecodeRequest';
import { AudioMixer } from './AudioMixer';
import { AudioNodeHandle } from './AudioNodeHandle';
import { AudioNodeList } from './AudioNodeList';
import { AudioNodeType } from './AudioNodeType';
import { VoiceInstance } from './VoiceInstance';
import { VoiceState } from './VoiceState';

// 783 obf: bootstrap.fg
export interface WebAudioRenderer {
    // 783 obf: bootstrap.fg._joe
    method_1385: () => boolean;

    // 783 obf: bootstrap.fg._gcv
    releaseResources: () => void;

    // 783 obf: bootstrap._eev
    closeAudio: () => void;

    // 783 obf: bootstrap.fg._jof
    method_1386: () =>
        | {
              // 783 obf: bootstrap._bty
              method_740: () => void;

              // 783 obf: bootstrap._bg
              method_1: (arg0: {
                  method_1385: () => boolean;
                  releaseResources: () => void;
                  closeAudio: () => void;
                  method_1386: () => undefined;
                  method_1387: (arg0: unknown, arg1?: unknown) => undefined;
                  toRotationMat4: (arg0?: unknown) => undefined;
                  createPanner: () => undefined;
                  createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                  createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                  createGain: () => undefined;
                  method_1388: () => undefined;
                  method_1371: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: unknown,
                      arg5: number,
                      arg6: number,
                      arg7: { method_733: () => unknown },
                      arg8: unknown,
                      arg9: unknown,
                      arg10: number
                  ) => null | undefined;
                  method_1370: (
                      arg0: {
                          // 783 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;
                      },
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: unknown,
                      arg5: number,
                      arg6: number,
                      arg7: { method_733: () => unknown },
                      arg8: unknown,
                      arg9: {
                          // 783 obf: bootstrap._kdi
                          field_1438: unknown;
                          // 783 obf: bootstrap._jol
                          field_1445: number;
                      },
                      arg10: number,
                      arg11: unknown,
                      arg12?: unknown,
                      arg13?: unknown,
                      arg14?: unknown
                  ) => undefined;
                  method_1372: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: {
                          // 783 obf: bootstrap._fqd
                          method_1337: () => unknown;
                      },
                      arg4: unknown,
                      arg5: unknown
                  ) => undefined;
                  method_1389: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                  method_1338: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number) => undefined;
                  method_1336: (arg0?: AudioNodeList) => boolean;
                  method_1339: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1340: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1333: (arg0?: AudioBuss) => unknown[] | undefined;
                  method_728: (arg0: { method_199: unknown }[], arg1: number) => undefined;
                  method_726: (arg0?: { method_1337: unknown }[], arg1?: AudioBuss) => undefined;
                  method_727: (
                      arg0: {
                          // 783 obf: bootstrap._fqd
                          method_1337: () => unknown;
                      },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => void;
                  method_1363: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                  method_1390: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                  method_1358: (
                      arg0: { method_1332: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1359: (
                      arg0: { method_1331: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1366: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                  method_1367: (arg0?: { method_1331: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                  method_1391: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                  method_1368: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                  method_1392: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                  method_1369: (
                      arg0: { method_1331: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1357: (
                      arg0: { method_1332: (arg0: unknown) => unknown },
                      arg1: number[],
                      arg2: unknown,
                      arg3: number
                  ) => undefined;
                  method_1364: (arg0: { method_1332: (arg0: unknown) => unknown }) => number;
                  method_1393: () => undefined;
                  decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                  method_1365: (arg0: unknown) => boolean;
                  method_1394: () => number;
                  method_725: () => number;
                  method_1373: (arg0: unknown) => unknown;
                  method_1395: (arg0: unknown[], arg1: unknown[]) => void;
                  field_1446: AudioContext | undefined;
              }) => boolean;
          }
        | undefined;

    // 783 obf: bootstrap.fg._jog
    method_1387: (arg0: unknown, arg1?: unknown) => unknown;

    // 783 obf: bootstrap.fg._efh
    toRotationMat4: (arg0?: unknown) => unknown;

    // 783 obf: bootstrap.fg.createPanner
    createPanner: () => PannerNode | undefined;

    // 783 obf: bootstrap.fg.createChannelSplitter
    createChannelSplitter: (arg0: number, arg1?: unknown) => ChannelSplitterNode | undefined;

    // 783 obf: bootstrap.fg.createChannelMerger
    createChannelMerger: (arg0: number, arg1?: unknown) => ChannelMergerNode | undefined;

    // 783 obf: bootstrap.fg.createGain
    createGain: () => unknown;

    // 783 obf: bootstrap.fg._joh
    method_1388: () =>
        | {
              // 783 obf: bootstrap.type
              type: string;
              // 783 obf: bootstrap.frequency
              frequency: { value: number };
          }
        | undefined;

    // 783 obf: bootstrap.fg._jok
    method_1371: (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: number,
        arg7: {
            // 783 obf: bootstrap._nlw
            method_733: () => { method_1337: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => null | undefined;

    // 783 obf: bootstrap.fg._jon
    method_1370: (
        arg0: {
            // 783 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: number,
        arg7: {
            // 783 obf: bootstrap._nlw
            method_733: () => { method_1337: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 783 obf: bootstrap._kdi
            field_1438: unknown;
            // 783 obf: bootstrap._jol
            field_1445: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;

    // 783 obf: bootstrap.fg._jop
    method_1372: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._fqd
            method_1337: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 783 obf: bootstrap.fg._jor
    method_1389: (
        arg0: {
            // 783 obf: bootstrap._mjl
            method_1331: (arg0: number) => { method_1337: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => void;

    // 783 obf: bootstrap.fg._jot
    method_1338: (
        arg0: {
            // 783 obf: bootstrap._mjl
            method_1331: (
                arg0: number
            ) =>
                | { method_1337: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1337: () => { gain: unknown } };
        },
        arg1: number
    ) => void;

    // 783 obf: bootstrap.fg._jou
    method_1336: (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (
            arg0: number
        ) =>
            | { method_1337: () => { playbackState: unknown } | { PLAYING_STATE: unknown } }
            | { method_1337: () => { gain: { value: unknown } } };

        // 783 obf: bootstrap._mjm
        method_1332: (arg0: number) => { method_1337: () => { gain: unknown } }[];
    }) => boolean;

    // 783 obf: bootstrap.fg._jow
    method_1339: (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (arg0: number) => { method_1337: () => { playbackState: unknown } | { FINISHED_STATE: unknown } };
    }) => boolean | undefined;

    // 783 obf: bootstrap.fg._jox
    method_1340: (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (arg0: number) => { method_1337: () => { playbackState: unknown } | { SCHEDULED_STATE: unknown } };
    }) => boolean | undefined;

    // 783 obf: bootstrap.fg._joz
    method_1333: (arg0?: AudioBuss) => unknown[] | undefined;

    // 783 obf: bootstrap.fg._jpb
    method_728: (arg0: { method_199: () => number }[], arg1: number) => void;

    // 783 obf: bootstrap.fg._jpc
    method_726: (
        arg0?: { method_1337: () => unknown }[],
        arg1?: {
            // 783 obf: bootstrap._nlv
            method_732: () => { method_1337: () => unknown };
        }
    ) => undefined;

    // 783 obf: bootstrap.fg._jpd
    method_727: (
        arg0: {
            // 783 obf: bootstrap._fqd
            method_1337: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 783 obf: bootstrap.fg._jpf
    method_1363: (
        arg0: {
            // 783 obf: bootstrap._mjl
            method_1331: (arg0: number) => {
                method_1376: () => number;
                method_1337: () => { gain: unknown };
                method_1377: (arg0: number) => void;
            };
        },
        arg1: number,
        arg2: number
    ) => void;

    // 783 obf: bootstrap.fg._jpg
    method_1390: (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (arg0: number) => { method_1376: () => unknown };
    }) => unknown;

    // 783 obf: bootstrap.fg._jpi
    method_1358: (
        arg0: {
            // 783 obf: bootstrap._mjm
            method_1332: (arg0: number) => { method_1337: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 783 obf: bootstrap.fg._jpj
    method_1359: (
        arg0: {
            // 783 obf: bootstrap._mjl
            method_1331: (arg0: number) => {
                method_1337: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 783 obf: bootstrap.fg._jpl
    method_1366: (
        arg0: {
            // 783 obf: bootstrap._mjl
            method_1331: (arg0: number) => {
                method_1376: () => unknown;
                method_1337: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1377: (arg0: unknown[]) => void;
            };
        },
        arg1: unknown[]
    ) => void;

    // 783 obf: bootstrap.fg._jpm
    method_1367: (
        arg0?: {
            // 783 obf: bootstrap._mjl
            method_1331: (arg0: number) => {
                method_1376: () => unknown;
                method_1337: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1377: (arg0: unknown[]) => void;
            };
        },
        arg1?: unknown[]
    ) => void;

    // 783 obf: bootstrap.fg._jpo
    method_1391: (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (arg0: number) => { method_1337: () => { distanceModel: string } };
    }) => void;

    // 783 obf: bootstrap.fg._jpp
    method_1368: (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (arg0: number) => { method_1337: () => { distanceModel: string } };
    }) => void;

    // 783 obf: bootstrap.fg._jpq
    method_1392: (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (arg0: number) => { method_1337: () => { distanceModel: string } };
    }) => void;

    // 783 obf: bootstrap.fg._jps
    method_1369: (
        arg0: {
            // 783 obf: bootstrap._mjl
            method_1331: (arg0: number) => {
                method_1337: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 783 obf: bootstrap.fg._jpu
    method_1357: (
        arg0: {
            // 783 obf: bootstrap._mjm
            method_1332: (
                arg0: number
            ) => { method_1376: () => number; method_1337: () => { gain: unknown }; method_1377: (arg0: number) => void }[];
        },
        arg1: number[],
        arg2: unknown,
        arg3: number
    ) => void;

    // 783 obf: bootstrap.fg._jpw
    method_1364: (arg0: {
        // 783 obf: bootstrap._mjm
        method_1332: (arg0: number) => { method_1337: () => { gain: unknown } }[];
    }) => number;

    // 783 obf: bootstrap.fg._eer
    method_1393: () => void;

    // 783 obf: bootstrap.fg.decodeAudioData
    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 783 obf: bootstrap.fg._jpx
    method_1365: (arg0: unknown) => boolean;

    // 783 obf: bootstrap.fg._jpy
    method_1394: () => number;

    // 783 obf: bootstrap.fg._jqa
    method_725: () => number;

    // 783 obf: bootstrap.fg._jqc
    method_1373: (arg0: unknown) => unknown;

    // 783 obf: bootstrap.fg._eet
    method_1395: (arg0: unknown[], arg1: unknown[]) => void;
    // 783 obf: bootstrap.fg._jqe
    field_1446: AudioContext | undefined;
}

// 783 obf: bootstrap.fg.a
// 783 obf: bootstrap.fg
export const WebAudioRenderer = (arg0: {
    // 783 obf: bootstrap._eeq
    field_1440: { field_1441: number; field_1442: number[]; field_1443: number; field_1444: number[] };
}) => {
    let var1: boolean;
    let var2: AudioContext | undefined;
    let method_7556: () => number;
    let method_7559: (
        arg0: {
            // 783 obf: bootstrap._dow
            method_1353: () => number;
        },
        arg1: {
            // 783 obf: bootstrap._dow
            method_1353: () => number;
        }
    ) => number;

    var1 = false;
    var2 = undefined;
    const var6: {
        method_1380: () => unknown;
        method_1382: () => unknown;
        method_1383: () => (arg0: unknown) => void;
        method_1384: () => (arg0: unknown) => void;
    }[] = [];
    const active = new Map<unknown, AudioDecodeRequest>();
    const listeners = new AbortController();
    let decodeLimit = 1;
    let var7: {
        method_740: () => void;
        method_1354: () => number;
        method_1353: () => number;
        method_1360: () => number;
        method_1347: () => void;
        method_3: () => void;
        method_1361: () => number;
        method_1348: (arg0: unknown) => void;
        method_1: (
            arg0: number,
            arg1: number,
            arg2: {
                method_1385: () => boolean;
                releaseResources: () => unknown;
                closeAudio: () => unknown;
                method_1386: () => unknown;
                method_1387: (arg0: unknown, arg1?: unknown) => unknown;
                toRotationMat4: (arg0?: unknown) => unknown;
                createPanner: () => unknown;
                createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                createGain: () => unknown;
                method_1388: () => unknown;
                method_1371: (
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
                method_1370: (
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
                method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                method_1389: (arg0: unknown, arg1: unknown) => unknown;
                method_1338: (arg0: unknown, arg1: number) => unknown;
                method_1336: (arg0?: unknown) => boolean;
                method_1339: (arg0?: unknown) => boolean | undefined;
                method_1340: (arg0?: unknown) => boolean | undefined;
                method_1333: (arg0?: AudioBuss) => unknown;
                method_728: (arg0: unknown, arg1: number) => unknown;
                method_726: (arg0?: unknown, arg1?: unknown) => unknown;
                method_727: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1363: (arg0: unknown, arg1: number, arg2: number) => unknown;
                method_1390: (arg0?: unknown) => unknown;
                method_1358: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1359: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1366: (arg0: unknown, arg1: unknown) => unknown;
                method_1367: (arg0?: unknown, arg1?: unknown) => unknown;
                method_1391: (arg0?: unknown) => unknown;
                method_1368: (arg0?: unknown) => unknown;
                method_1392: (arg0?: unknown) => unknown;
                method_1369: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1357: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                method_1364: (arg0: unknown) => number;
                method_1393: () => unknown;
                decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                method_1365: (arg0: unknown) => boolean;
                method_1394: () => number;
                method_725: () => number;
                method_1373: (arg0: unknown) => unknown;
                method_1395: (arg0: unknown, arg1: unknown) => unknown;
                field_1446: AudioContext | undefined;
            },
            arg3: boolean
        ) => void;
    }[][];
    let var8: AudioMixer;

    const method_7525 = (): void => {
        listeners.abort();
        var1 = false;
        var6.length = 0;
        active.clear();
        if (var2 && var2.state !== 'closed') {
            void var2.close().catch(() => {});
        }
    };

    function resumeAudio(event: {
        // 783 obf: bootstrap.type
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

    const method_7526 = () => {
        if (!var1) {
            return undefined;
        }
        const var1_2 = var2!.createPanner();
        var1_2.panningModel = 'equalpower';
        return var1_2;
    };

    const method_7527 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelSplitter(arg0);
    };

    const method_7528 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelMerger(arg0);
    };

    const method_7529 = () => {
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

    const method_7530 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 783 obf: bootstrap.type
            type: string;
            // 783 obf: bootstrap.frequency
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
        // 783 obf: bootstrap.fg._joe
        method_1385(): boolean {
            return var1;
        },
        releaseResources: method_7525,
        closeAudio: method_7525,

        // 783 obf: bootstrap.fg._jof
        method_1386() {
            if (!var1) {
                return undefined;
            }
            return var8;
        },

        // 783 obf: bootstrap.fg._jog
        method_1387(arg0: unknown, arg1?: unknown) {
            if (!var1) {
                return undefined;
            }
            if (arg1 === undefined || arg1 === null) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var7.length; var1_2++) {
                if (var7[var1_2].length > 0) {
                    const var2 = var7[var1_2][0];
                    if (var2.method_1361() !== arg0) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1360();
                        if (var5 === VoiceState.field_1424) {
                            var4.method_1348(arg1);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },

        // 783 obf: bootstrap.fg._efh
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
                    if (var2.method_1361() !== AudioChannelConstants.field_1432) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1360();
                        if (var5 === VoiceState.field_1424) {
                            var4.method_1348(arg0);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },
        createPanner: method_7526,
        createChannelSplitter: method_7527,
        createChannelMerger: method_7528,
        createGain: method_7529,
        method_1388: method_7530
    } as WebAudioRenderer;

    const method_7531 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 783 obf: bootstrap.type
            type: string;
            // 783 obf: bootstrap.frequency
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
    var5.method_1388 = method_7530;
    const method_7532 = (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: number,
        arg7: {
            // 783 obf: bootstrap._nlw
            method_733: () => { method_1337: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => {
        let var1_2:
            | {
                  // 783 obf: bootstrap.connect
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
        const var2_2 = method_7529();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg7.method_733().method_1337());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7556());
        if (arg9) {
            (var1_2 as
                | {
                      // 783 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7526();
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
        (var3_2 as typeof var3_2 & { field_1439: unknown }).field_1439 = arg1;
        (var3_2 as typeof var3_2 & { endTime: number }).endTime = arg2;
        if (arg2 >= 0) {
            if (var3_2.stop !== undefined) {
                var3_2.stop(arg2);
            } else {
                (var3_2 as typeof var3_2 & { noteOff: (arg0: number) => void }).noteOff(arg2);
            }
        }
        const var4: unknown[] = [];
        const var5 = new AudioNodeHandle(AudioNodeType.field_922, var2_2);
        const var6 = new AudioNodeHandle(AudioNodeType.field_920, var3_2);
        var5.method_1377(arg8);
        var4.push(var5);
        if (arg9) {
            const var7 = new AudioNodeHandle(AudioNodeType.field_921, var1_2);
            var4.push(var7);
        }
        var4.push(var6);
        return new AudioNodeList(var4 as { method_199: () => unknown }[]);
    };
    var5.method_1371 = method_7532 as (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 783 obf: bootstrap._nlw
            method_733: () => { method_1337: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: unknown
    ) => null | undefined;
    const method_7533 = (
        arg0: {
            // 783 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: number,
        arg6: number,
        arg7: {
            // 783 obf: bootstrap._nlw
            method_733: () => { method_1337: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 783 obf: bootstrap._kdi
            field_1438: unknown;
            // 783 obf: bootstrap._jol
            field_1445: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => {
        let var1_2:
            | {
                  // 783 obf: bootstrap.connect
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
        const var3_2 = method_7529();
        const var4 = method_7530();
        if (arg11) {
            (var1_2 as
                | {
                      // 783 obf: bootstrap.connect
                      connect: (arg0: unknown) => void;
                  }
                | {
                      // 783 obf: bootstrap.type
                      type: string;
                      // 783 obf: bootstrap.frequency
                      frequency: { value: number };
                  }
                | undefined) = method_7531();
            var1_2!.connect(arg7.method_733().method_1337());
            (
                var4 as typeof var4 & {
                    connect: (
                        arg0:
                            | {
                                  // 783 obf: bootstrap.connect
                                  connect: (arg0: unknown) => void;
                              }
                            | undefined
                    ) => void;
                }
            ).connect(var1_2);
        } else {
            (var4 as typeof var4 & { connect: (arg0: unknown) => void }).connect(arg7.method_733().method_1337());
        }
        (
            var3_2 as {
                connect: (
                    arg0:
                        | {
                              // 783 obf: bootstrap.type
                              type: string;
                              // 783 obf: bootstrap.frequency
                              frequency: { value: number };
                          }
                        | undefined
                ) => void;
            }
        ).connect(var4);
        (var3_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7556());
        const var5 = arg9.field_1438 ? 2 : arg0.numberOfChannels;
        const var6 = 2;
        arg9.field_1445 = var6;
        const var7 = method_7527(var6);
        const var8 = method_7528(var6);
        const var9: unknown[] = [];
        let var10_2 = 0;
        for (let var11_2 = 0; var11_2 < var6; var11_2++) {
            const var12_2 = method_7529();
            (
                var7!.connect as ((arg0: AudioNode | AudioParam, arg1: number, arg2: number) => AudioNode & void) &
                    typeof ChannelSplitterNode.prototype.connect
            )(var12_2 as AudioNode | AudioParam, var10_2, 0);
            (var12_2 as { connect: (arg0: ChannelMergerNode | undefined, arg1: number, arg2: number) => void }).connect(var8, 0, var11_2);
            (var12_2 as { gain: { setValueAtTime: (arg0: number, arg1: number) => void } }).gain.setValueAtTime(0, method_7556());
            var9.push(var12_2);
            ++var10_2;
            if (var10_2 >= var5) {
                var10_2 = var5 - 1;
            }
        }
        let var13_2:
            | {
                  // 783 obf: bootstrap.connect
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
        if (arg9.field_1438) {
            (var13_2 as
                | {
                      // 783 obf: bootstrap.connect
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
                | undefined) = method_7526();
            (var13_2!.connect as (arg0: typeof var7) => void)(var7);
        }
        (var8!.connect as (arg0: AudioNode | AudioParam) => AudioNode & void)(var3_2 as AudioNode | AudioParam);
        const var14_2 = var2.createBufferSource();
        (var14_2.buffer as
            | AudioBuffer
            | {
                  // 783 obf: bootstrap.numberOfChannels
                  numberOfChannels: number;
              }
            | null) = arg0;
        (
            var14_2.connect as ((
                arg0:
                    | ChannelSplitterNode
                    | {
                          // 783 obf: bootstrap.connect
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
        const var16 = new AudioNodeHandle(AudioNodeType.field_926, var4);
        if (arg11) {
            var2_2 = new AudioNodeHandle(AudioNodeType.field_927, var1_2);
        }
        const var17 = new AudioNodeHandle(AudioNodeType.field_922, var3_2);
        const var18 = new AudioNodeHandle(AudioNodeType.field_920, var14_2);
        const var19 = new AudioNodeHandle(AudioNodeType.field_928, var7);
        const var20 = new AudioNodeHandle(AudioNodeType.field_929, var8);
        if (var13_2 !== undefined) {
            const var21 = new AudioNodeHandle(AudioNodeType.field_921, var13_2);
            var15_2.push(var21);
        }
        for (let var22 = 0; var22 < var6; var22++) {
            const var23 = new AudioNodeHandle(AudioNodeType.field_930, var9[var22]);
            var23.method_1377(0);
            var15_2.push(var23);
        }
        var15_2.push(var16);
        if (arg11) {
            var15_2.push(var2_2);
        }
        var17.method_1377(arg8);
        var15_2.push(var17);
        var15_2.push(var19);
        var15_2.push(var20);
        var15_2.push(var18);
        return new AudioNodeList(var15_2 as { method_199: () => unknown }[]);
    };
    var5.method_1370 = method_7533 as (
        arg0: {
            // 783 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 783 obf: bootstrap._nlw
            method_733: () => { method_1337: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 783 obf: bootstrap._kdi
            field_1438: unknown;
            // 783 obf: bootstrap._jol
            field_1445: number;
        },
        arg10: unknown,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;
    const method_7534 = (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._fqd
            method_1337: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => {
        let var1_2:
            | {
                  // 783 obf: bootstrap.connect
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
        const var2_2 = method_7529();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg3.method_1337());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg4, method_7556());
        if (arg5) {
            (var1_2 as
                | {
                      // 783 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7526();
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
        const var5 = new AudioNodeHandle(AudioNodeType.field_922, var2_2);
        let var6: AudioNodeHandle = new AudioNodeHandle(AudioNodeType.field_921, var1_2);
        const var7 = new AudioNodeHandle(AudioNodeType.field_920, var3_2);
        var4.push(var5);
        if (arg5) {
            var6 = new AudioNodeHandle(AudioNodeType.field_921, var1_2);
            var4.push(var6);
        }
        var4.push(var7);
        return new AudioNodeList(var4 as { method_199: () => unknown }[]);
    };
    var5.method_1372 = method_7534 as (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._fqd
            method_1337: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;
    const method_7535 = (
        arg0: {
            // 783 obf: bootstrap._mjl
            method_1331: (arg0: number) => { method_1337: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1331(AudioNodeType.field_920).method_1337();
        if (var1_2 !== undefined) {
            if (var1_2.start !== undefined) {
                var1_2.start(arg1);
            } else {
                var1_2.noteOn(arg1);
            }
        }
    };
    var5.method_1389 = method_7535;
    const method_7536 = (
        arg0: {
            // 783 obf: bootstrap._mjl
            method_1331: (
                arg0: number
            ) =>
                | { method_1337: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1337: () => { gain: unknown } };
        },
        arg1: number
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1331(AudioNodeType.field_920).method_1337();
        if (var1_2 !== undefined) {
            const gain = arg0.method_1331(AudioNodeType.field_922);
            const time = method_7556();
            if (gain && arg1 <= time && (((var1_2 as typeof var1_2 & { scheduledStart: unknown }).scheduledStart ?? 0) as number) <= time) {
                rampGain(
                    (
                        gain.method_1337() as (
                            | { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown }
                            | { gain: unknown }
                        ) & {
                            gain: {
                                // 783 obf: bootstrap.value
                                value: unknown;

                                // 783 mapped synthetic member
                                cancelScheduledValues: (arg0: number) => void;

                                // 783 obf: bootstrap.setValueAtTime
                                setValueAtTime: (arg0: unknown, arg1: number) => void;

                                // 783 obf: bootstrap.linearRampToValueAtTime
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
    var5.method_1338 = method_7536;
    const method_7537 = (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (
            arg0: number
        ) =>
            | { method_1337: () => { playbackState: unknown } | { PLAYING_STATE: unknown } }
            | { method_1337: () => { gain: { value: unknown } } };

        // 783 obf: bootstrap._mjm
        method_1332: (arg0: number) => { method_1337: () => { gain: unknown } }[];
    }): boolean => {
        if (!var1) {
            return false;
        }
        if (arg0 === undefined) {
            return false;
        }
        const var1_2 = arg0.method_1331(AudioNodeType.field_920);
        if (var1_2 === undefined) {
            return false;
        }
        const var2 = arg0.method_1331(AudioNodeType.field_922);
        const var3 = arg0.method_1332(AudioNodeType.field_930);
        const var4 =
            (
                var1_2.method_1337() as ({ playbackState: unknown } | { PLAYING_STATE: unknown } | { gain: { value: unknown } }) & {
                    playbackState: unknown;
                }
            ).playbackState ===
            (
                var1_2.method_1337() as ({ playbackState: unknown } | { PLAYING_STATE: unknown } | { gain: { value: unknown } }) & {
                    PLAYING_STATE: unknown;
                }
            ).PLAYING_STATE;
        if (var2 === undefined && (var3 === undefined || var3.length <= 0)) {
            return var4;
        }
        let var5 = (
            var2.method_1337() as ({ playbackState: unknown } | { PLAYING_STATE: unknown } | { gain: { value: unknown } }) & {
                gain: { value: unknown };
            }
        ).gain.value;
        let var6 = false;
        for (let var7 = 0; var7 < var3.length; var7++) {
            const var8 =
                (
                    var2.method_1337() as ({ playbackState: unknown } | { PLAYING_STATE: unknown } | { gain: { value: unknown } }) & {
                        gain: { value: number };
                    }
                ).gain.value * (var3[var7].method_1337().gain as { value: number }).value;
            if (var8 > (var5 as number) || var6 === false) {
                var5 = var8;
                var6 = true;
            }
        }
        return var4 && (var5 as number) > 0.01;
    };
    var5.method_1336 = method_7537;
    const method_7538 = (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (arg0: number) => { method_1337: () => { playbackState: unknown } | { FINISHED_STATE: unknown } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1331(AudioNodeType.field_920);
        if (var1_2 === undefined) {
            return true;
        } else {
            return (
                (var1_2.method_1337() as ({ playbackState: unknown } | { FINISHED_STATE: unknown }) & { playbackState: unknown })
                    .playbackState ===
                (var1_2.method_1337() as ({ playbackState: unknown } | { FINISHED_STATE: unknown }) & { FINISHED_STATE: unknown })
                    .FINISHED_STATE
            );
        }
    };
    var5.method_1339 = method_7538;
    const method_7539 = (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (arg0: number) => { method_1337: () => { playbackState: unknown } | { SCHEDULED_STATE: unknown } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1331(AudioNodeType.field_920);
        if (var1_2 === undefined) {
            return false;
        } else {
            return (
                (var1_2.method_1337() as ({ playbackState: unknown } | { SCHEDULED_STATE: unknown }) & { playbackState: unknown })
                    .playbackState ===
                (var1_2.method_1337() as ({ playbackState: unknown } | { SCHEDULED_STATE: unknown }) & { SCHEDULED_STATE: unknown })
                    .SCHEDULED_STATE
            );
        }
    };
    var5.method_1340 = method_7539;
    const method_7540 = (arg0?: AudioBuss) => {
        if (!var1) {
            return;
        }
        if (var2 == undefined) {
            return undefined;
        }
        const var1_2: unknown[] = [];
        const var2_2 = method_7529();
        let var3:
            | {
                  // 783 obf: bootstrap._fqd
                  method_1337: () => unknown;
              }
            | undefined = undefined;
        if (arg0 !== undefined) {
            var3 = arg0.method_732() as
                | {
                      // 783 obf: bootstrap._fqd
                      method_1337: () => unknown;
                  }
                | undefined;
        }
        (var2_2 as { connect: (arg0: unknown) => void }).connect(var3 !== undefined ? var3.method_1337() : var2.destination);
        const var4 = new AudioNodeHandle(AudioNodeType.field_922, var2_2);
        var1_2.push(var4);
        return var1_2;
    };
    var5.method_1333 = method_7540;

    // 783 obf: bootstrap.fg._jpb
    var5.method_728 = (arg0: { method_199: () => number }[], arg1: number) => {
        if (!var1) {
            return;
        }
        if (arg0 !== undefined) {
            let var1_2:
                | {
                      // 783 obf: bootstrap._fqd
                      method_1337: () => { gain: unknown };
                  }
                | undefined = undefined;
            for (let var2 = 0; var2 < arg0.length; var2++) {
                if (arg0[var2].method_199() === AudioNodeType.field_922) {
                    (var1_2 as
                        | {
                              // 783 obf: bootstrap._fqd
                              method_1337: () => { gain: unknown };
                          }
                        | { method_199: () => number }
                        | undefined) = arg0[var2];
                    break;
                }
            }
            if (var1_2 !== undefined) {
                rampGain(
                    (
                        var1_2 as {
                            method_1337: () => {
                                gain: {
                                    // 783 obf: bootstrap.value
                                    value: unknown;

                                    // 783 mapped synthetic member
                                    cancelScheduledValues: (arg0: number) => void;

                                    // 783 obf: bootstrap.setValueAtTime
                                    setValueAtTime: (arg0: unknown, arg1: number) => void;

                                    // 783 obf: bootstrap.linearRampToValueAtTime
                                    linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                                };
                            };
                        }
                    ).method_1337().gain,
                    arg1
                );
            }
        }
    };

    // 783 obf: bootstrap.fg._jpc
    Object.defineProperty(var5, 'method_726', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0?: { method_1337: () => unknown }[],
            arg1?: {
                // 783 obf: bootstrap._nlv
                method_732: () => { method_1337: () => unknown };
            }
        ) => {
            if (!var1) {
                return;
            }
            if (arg0 !== undefined) {
                let var1_2:
                    | {
                          // 783 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined = undefined;
                var1_2 = arg0[arg0.length - 1].method_1337() as
                    | {
                          // 783 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined;
                const var2_2 = method_7530();
                (var1_2!.connect as (arg0: typeof var2_2) => void)(var2_2);
                if (arg1 !== undefined) {
                    const var3 = arg1.method_732();
                    (var2_2 as typeof var2_2 & { connect: (arg0: unknown) => void }).connect(var3.method_1337());
                } else {
                    (var2_2 as typeof var2_2 & { connect: (arg0: AudioDestinationNode) => void }).connect(var2!.destination);
                }
                const var4 = new AudioNodeHandle(AudioNodeType.field_926, var2_2);
                arg0.push(var4);
            }
        }
    });
    const method_7541 = (
        arg0: {
            // 783 obf: bootstrap._fqd
            method_1337: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            arg0.method_1337() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                Q: { value: unknown };
            }
        ).Q.value = arg2;
        (
            arg0.method_1337() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                frequency: { value: unknown };
            }
        ).frequency.value = arg1;
        (
            arg0.method_1337() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                gain: { value: unknown };
            }
        ).gain.value = arg3;
    };
    var5.method_727 = method_7541;
    const method_7542 = (
        arg0: {
            // 783 obf: bootstrap._mjl
            method_1331: (arg0: number) => {
                method_1376: () => number;
                method_1337: () => { gain: unknown };
                method_1377: (arg0: number) => void;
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
        const var1_2 = arg0.method_1331(AudioNodeType.field_922);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1376();
            if (var2 !== arg1) {
                rampGain(
                    var1_2.method_1337().gain as {
                        // 783 obf: bootstrap.value
                        value: unknown;

                        // 783 mapped synthetic member
                        cancelScheduledValues: (arg0: number) => void;

                        // 783 obf: bootstrap.setValueAtTime
                        setValueAtTime: (arg0: unknown, arg1: number) => void;

                        // 783 obf: bootstrap.linearRampToValueAtTime
                        linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                    },
                    arg1,
                    arg2
                );
                var1_2.method_1377(arg1);
            }
        }
    };
    var5.method_1363 = method_7542;
    const method_7543 = (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (arg0: number) => { method_1376: () => unknown };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1331(AudioNodeType.field_922);
        if (var1_2 !== undefined) {
            return var1_2.method_1376();
        }
    };
    var5.method_1390 = method_7543;
    const method_7544 = (
        arg0: {
            // 783 obf: bootstrap._mjm
            method_1332: (arg0: number) => { method_1337: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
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
        const var1_2 = arg0.method_1332(AudioNodeType.field_926);
        if (var1_2 !== null && var1_2 != undefined) {
            for (let var2 = 0; var2 < var1_2.length; var2++) {
                (
                    var1_2[var2].method_1337() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        frequency: { value: unknown };
                    }
                ).frequency.value = arg1;
                (
                    var1_2[var2].method_1337() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & { Q: { value: unknown } }
                ).Q.value = arg2;
                (
                    var1_2[var2].method_1337() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        gain: { value: unknown };
                    }
                ).gain.value = arg3;
            }
        }
    };
    var5.method_1358 = method_7544;
    const method_7545 = (
        arg0: {
            // 783 obf: bootstrap._mjl
            method_1331: (arg0: number) => {
                method_1337: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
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
        const var1_2 = arg0.method_1331(AudioNodeType.field_927);
        if (var1_2 !== null && var1_2 != undefined) {
            (
                var1_2.method_1337() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    frequency: { value: unknown };
                }
            ).frequency.value = arg1;
            (
                var1_2.method_1337() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    Q: { value: unknown };
                }
            ).Q.value = arg2;
            (
                var1_2.method_1337() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    gain: { value: unknown };
                }
            ).gain.value = arg3;
        }
    };
    var5.method_1359 = method_7545;
    const method_7546 = (
        arg0: {
            // 783 obf: bootstrap._mjl
            method_1331: (arg0: number) => {
                method_1376: () => unknown;
                method_1337: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1377: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_1331(AudioNodeType.field_921);
        if (var1_2 !== null && var1_2 != undefined) {
            const var2 = var1_2.method_1376();
            if (var2 != arg1) {
                var1_2.method_1337().setPosition(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1377(arg1);
            }
        }
    };
    var5.method_1366 = method_7546;
    const method_7547 = (
        arg0?: {
            // 783 obf: bootstrap._mjl
            method_1331: (arg0: number) => {
                method_1376: () => unknown;
                method_1337: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1377: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_1331(AudioNodeType.field_921);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1376();
            if (var2 !== arg1) {
                var1_2.method_1337().setVelocity?.(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1377(arg1);
            }
        }
    };
    var5.method_1367 = method_7547;
    const method_7548 = (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (arg0: number) => { method_1337: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1331(AudioNodeType.field_921);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1337().distanceModel = 'exponential';
        }
    };
    var5.method_1391 = method_7548;
    const method_7549 = (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (arg0: number) => { method_1337: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1331(AudioNodeType.field_921);
        if (var1_2 !== null && var1_2 !== undefined) {
            var1_2.method_1337().distanceModel = 'linear';
        }
    };
    var5.method_1368 = method_7549;
    const method_7550 = (arg0?: {
        // 783 obf: bootstrap._mjl
        method_1331: (arg0: number) => { method_1337: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1331(AudioNodeType.field_921);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1337().distanceModel = 'inverse';
        }
    };
    var5.method_1392 = method_7550;
    const method_7551 = (
        arg0: {
            // 783 obf: bootstrap._mjl
            method_1331: (arg0: number) => {
                method_1337: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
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
        const var1_2 = arg0.method_1331(AudioNodeType.field_921);
        if (var1_2 !== undefined) {
            (
                var1_2.method_1337() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    refDistance: {} | null;
                }
            ).refDistance = arg1;
            (
                var1_2.method_1337() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    maxDistance: {} | null;
                }
            ).maxDistance = arg2;
            (
                var1_2.method_1337() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    rolloffFactor: unknown;
                }
            ).rolloffFactor = arg3;
        }
    };
    var5.method_1369 = method_7551;

    // 783 obf: bootstrap.fg._jpu
    var5.method_1357 = (
        arg0: {
            // 783 obf: bootstrap._mjm
            method_1332: (
                arg0: number
            ) => { method_1376: () => number; method_1337: () => { gain: unknown }; method_1377: (arg0: number) => void }[];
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
        const var1_2 = arg0.method_1332(AudioNodeType.field_930);
        if (var1_2.length > 0) {
            for (let var2 = 0; var2 < arg1.length; var2++) {
                const var3 = var1_2[var2].method_1376();
                if (var3 !== arg1[var2]) {
                    rampGain(
                        var1_2[var2].method_1337().gain as {
                            // 783 obf: bootstrap.value
                            value: unknown;

                            // 783 mapped synthetic member
                            cancelScheduledValues: (arg0: number) => void;

                            // 783 obf: bootstrap.setValueAtTime
                            setValueAtTime: (arg0: unknown, arg1: number) => void;

                            // 783 obf: bootstrap.linearRampToValueAtTime
                            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                        },
                        arg1[var2],
                        arg3
                    );
                    var1_2[var2].method_1377(arg1[var2]);
                }
            }
        }
    };

    // 783 obf: bootstrap.fg._jpw
    var5.method_1364 = (arg0: {
        // 783 obf: bootstrap._mjm
        method_1332: (arg0: number) => { method_1337: () => { gain: unknown } }[];
    }): number => {
        const var1 = arg0.method_1332(AudioNodeType.field_922);
        const var2 = arg0.method_1332(AudioNodeType.field_930);
        let var3 = 1;
        if (var1 !== undefined) {
            for (let var4 = 0; var4 < var1.length; var4++) {
                var3 *= (var1[var4].method_1337().gain as { value: number }).value;
            }
        }
        if (var2 !== undefined) {
            let var5 = 0;
            for (let var6 = 0; var6 < var2.length; var6++) {
                var5 += (var2[var6].method_1337().gain as { value: number }).value;
            }
            var5 /= var2.length;
            var3 *= var5;
        }
        return var3;
    };
    const method_7552 = () => {
        let var1_2: number;

        if (!var1) {
            return;
        }
        if (var8 != undefined) {
            var8.method_740();
        }
        for (let var2_2 = 0; var2_2 < var7.length; var2_2++) {
            if (var7[var2_2].length > 0) {
                let var3: boolean | number = false;
                for (var1_2 = 0; var1_2 < var7[var2_2].length; var1_2++) {
                    var7[var2_2][var1_2].method_740();
                    var3 = +var3 | +var7[var2_2][var1_2].method_1354();
                }
                if (var3) {
                    var7[var2_2].sort(method_7559);
                }
                const var4_2 = 3;
                let var5 = false;
                var1_2 = var7[var2_2].length - 1;
                while (var5 == false) {
                    const var6_2 = var7[var2_2][var1_2].method_1353();
                    const var7_2 = var7[var2_2][var1_2].method_1360();
                    if (var6_2 < 0) {
                        if (var7_2 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1347();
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
                        const var8_2 = var7[var2_2][var1_2].method_1353();
                        const var9 = var7[var2_2][var1_2].method_1360();
                        if (var9 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1347();
                            var7[var2_2][var1_2].method_3();
                        }
                        var1_2--;
                    }
                }
            }
        }
        for (let index = 0; index < var6.length && active.size < decodeLimit; index++) {
            const request = var6[index];
            const voice = request.method_1380();
            if (active.has(voice)) {
                continue;
            }
            var6.splice(index--, 1);
            (active.set as ((arg0: typeof voice, arg1: typeof request) => ReturnType<typeof active.set>) & typeof active.set)(
                voice,
                request
            );
            void var2!
                .decodeAudioData(request.method_1382() as ArrayBuffer)
                .then(
                    (buffer: unknown) => {
                        if (var1) {
                            request.method_1383()(buffer);
                        }
                    },
                    (error: unknown) => {
                        if (var1) {
                            request.method_1384()?.(error);
                        }
                    }
                )
                .finally(() => active.delete(voice));
        }
    };
    var5.method_1393 = method_7552;
    const method_7553 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        const var1 = new AudioDecodeRequest();
        var1.method_1(arg0, arg1, arg2, arg3, arg4);
        (var6.push as ((arg0: typeof var1) => number) & typeof var6.push)(var1);
    };
    var5.decodeAudioData = method_7553;
    const method_7554 = (arg0: unknown): boolean => {
        for (let index = var6.length - 1; index >= 0; index--) {
            if (var6[index].method_1380() === arg0) {
                var6.splice(index, 1);
            }
        }
        return !active.has(arg0);
    };
    var5.method_1365 = method_7554;
    const method_7555 = (): number => {
        return active.size;
    };
    var5.method_1394 = method_7555;
    const gainRampSeconds = 0.005;
    function rampGain(
        gain: {
            // 783 obf: bootstrap.value
            value: unknown;

            // 783 mapped synthetic member
            cancelScheduledValues: (arg0: number) => void;

            // 783 obf: bootstrap.setValueAtTime
            setValueAtTime: (arg0: unknown, arg1: number) => void;

            // 783 obf: bootstrap.linearRampToValueAtTime
            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
        },
        target: number,
        seconds = gainRampSeconds
    ): void {
        const time = method_7556();
        const current = gain.value;
        gain.cancelScheduledValues(time);
        gain.setValueAtTime(current, time);
        gain.linearRampToValueAtTime(target, time + Math.max(gainRampSeconds, seconds));
    }

    method_7556 = (): number => var2!.currentTime;
    var5.method_725 = method_7556;
    const method_7557 = (arg0: unknown) => active.get(arg0)?.method_1381();
    var5.method_1373 = method_7557;
    const method_7558 = (arg0: unknown[], arg1: unknown[]): void => {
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
    var5.method_1395 = method_7558;
    method_7559 = (arg0, arg1): number => {
        const var1 = arg0.method_1353();
        const var2 = arg1.method_1353();
        return var2 - var1;
    };

    const method_7560 = (arg0: {
        // 783 obf: bootstrap._ini
        field_1441: number;
        // 783 obf: bootstrap._ind
        field_1442: number[];
        // 783 obf: bootstrap._inf
        field_1443: number;
        // 783 obf: bootstrap._ing
        field_1444: number[];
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
        decodeLimit = Math.max(1, arg0.field_1441 || 1);
        const options = { capture: true, signal: listeners.signal };
        for (const event of ['pointerdown', 'pointerup', 'keydown', 'pageshow', 'focus']) {
            window.addEventListener(event, resumeAudio, options);
        }
        document.addEventListener('visibilitychange', resumeAudio, options);
        var5.field_1446 = var2;
        const var1_2 = arg0.field_1442[AudioChannelConstants.field_1428];
        const var2_2 = arg0.field_1442[AudioChannelConstants.field_1429];
        const var3 = arg0.field_1442[AudioChannelConstants.field_1430];
        const var4 = AudioChannelConstants.field_1431 + arg0.field_1443;
        var7 = new Array<
            {
                method_740: () => void;
                method_1354: () => number;
                method_1353: () => number;
                method_1360: () => number;
                method_1347: () => void;
                method_3: () => void;
                method_1361: () => number;
                method_1348: (arg0: unknown) => void;
                method_1: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1385: () => boolean;
                        releaseResources: () => unknown;
                        closeAudio: () => unknown;
                        method_1386: () => unknown;
                        method_1387: (arg0: unknown, arg1?: unknown) => unknown;
                        toRotationMat4: (arg0?: unknown) => unknown;
                        createPanner: () => unknown;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                        createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                        createGain: () => unknown;
                        method_1388: () => unknown;
                        method_1371: (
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
                        method_1370: (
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
                        method_1372: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                        method_1389: (arg0: unknown, arg1: unknown) => unknown;
                        method_1338: (arg0: unknown, arg1: number) => unknown;
                        method_1336: (arg0?: unknown) => boolean;
                        method_1339: (arg0?: unknown) => boolean | undefined;
                        method_1340: (arg0?: unknown) => boolean | undefined;
                        method_1333: (arg0?: AudioBuss) => unknown;
                        method_728: (arg0: unknown, arg1: number) => unknown;
                        method_726: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_727: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1363: (arg0: unknown, arg1: number, arg2: number) => unknown;
                        method_1390: (arg0?: unknown) => unknown;
                        method_1358: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1359: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1366: (arg0: unknown, arg1: unknown) => unknown;
                        method_1367: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_1391: (arg0?: unknown) => unknown;
                        method_1368: (arg0?: unknown) => unknown;
                        method_1392: (arg0?: unknown) => unknown;
                        method_1369: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1357: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                        method_1364: (arg0: unknown) => number;
                        method_1393: () => unknown;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1365: (arg0: unknown) => boolean;
                        method_1394: () => number;
                        method_725: () => number;
                        method_1373: (arg0: unknown) => unknown;
                        method_1395: (arg0: unknown, arg1: unknown) => unknown;
                        field_1446: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }[]
        >(var4);
        (var7[AudioChannelConstants.field_1428] as
            | NonNullable<typeof var7>[number]
            | {
                  // 783 obf: bootstrap._bty
                  method_740: () => void;

                  // 783 obf: bootstrap._thv
                  method_1354: () => number;

                  // 783 obf: bootstrap._dow
                  method_1353: () => number;

                  // 783 obf: bootstrap._tih
                  method_1360: () => number;

                  // 783 obf: bootstrap._pjg
                  method_1347: () => void;

                  // 783 obf: bootstrap._cux
                  method_3: () => void;

                  // 783 obf: bootstrap._tii
                  method_1361: () => unknown;

                  // 783 obf: bootstrap._pjf
                  method_1348: (arg0: unknown) => void;

                  // 783 obf: bootstrap._bg
                  method_1: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1385: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1386: () => undefined;
                          method_1387: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1388: () => undefined;
                          method_1371: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_733: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1370: (
                              arg0: {
                                  // 783 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_733: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 783 obf: bootstrap._kdi
                                  field_1438: unknown;
                                  // 783 obf: bootstrap._jol
                                  field_1445: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1372: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 783 obf: bootstrap._fqd
                                  method_1337: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1389: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1338: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1336: (arg0?: {
                              method_1331: (arg0: unknown) => unknown;
                              method_1332: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1339: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1340: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1333: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_728: (arg0: { method_199: unknown }[], arg1: number) => undefined;
                          method_726: (arg0?: { method_1337: unknown }[], arg1?: AudioBuss) => undefined;
                          method_727: (
                              arg0: {
                                  // 783 obf: bootstrap._fqd
                                  method_1337: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1363: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1390: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                          method_1358: (
                              arg0: { method_1332: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1359: (
                              arg0: { method_1331: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1366: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1367: (arg0?: { method_1331: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1391: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                          method_1368: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                          method_1392: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                          method_1369: (
                              arg0: { method_1331: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1357: (
                              arg0: { method_1332: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1364: (arg0: { method_1332: (arg0: unknown) => unknown }) => number;
                          method_1393: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1365: (arg0: unknown) => boolean;
                          method_1394: () => number;
                          method_725: () => number;
                          method_1373: (arg0: unknown) => unknown;
                          method_1395: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1446: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 783 obf: bootstrap._bty
            method_740: () => void;

            // 783 obf: bootstrap._thv
            method_1354: () => number;

            // 783 obf: bootstrap._dow
            method_1353: () => number;

            // 783 obf: bootstrap._tih
            method_1360: () => number;

            // 783 obf: bootstrap._pjg
            method_1347: () => void;

            // 783 obf: bootstrap._cux
            method_3: () => void;

            // 783 obf: bootstrap._tii
            method_1361: () => number;

            // 783 obf: bootstrap._pjf
            method_1348: (arg0: unknown) => void;

            // 783 obf: bootstrap._bg
            method_1: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1385: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1386: () => undefined;
                    method_1387: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1388: () => undefined;
                    method_1371: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_733: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1370: (
                        arg0: {
                            // 783 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_733: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 783 obf: bootstrap._kdi
                            field_1438: unknown;
                            // 783 obf: bootstrap._jol
                            field_1445: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1372: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 783 obf: bootstrap._fqd
                            method_1337: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1389: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1338: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1336: (arg0?: AudioNodeList) => boolean;
                    method_1339: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1340: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1333: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_728: (arg0: { method_199: unknown }[], arg1: number) => undefined;
                    method_726: (arg0?: { method_1337: unknown }[], arg1?: AudioBuss) => undefined;
                    method_727: (
                        arg0: {
                            // 783 obf: bootstrap._fqd
                            method_1337: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1363: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1390: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                    method_1358: (
                        arg0: { method_1332: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1359: (
                        arg0: { method_1331: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1366: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1367: (arg0?: { method_1331: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1391: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                    method_1368: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                    method_1392: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                    method_1369: (
                        arg0: { method_1331: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1357: (
                        arg0: { method_1332: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1364: (arg0: { method_1332: (arg0: unknown) => unknown }) => number;
                    method_1393: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1365: (arg0: unknown) => boolean;
                    method_1394: () => number;
                    method_725: () => number;
                    method_1373: (arg0: unknown) => unknown;
                    method_1395: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1446: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var1_2);
        (var7[AudioChannelConstants.field_1429] as
            | NonNullable<typeof var7>[number]
            | {
                  // 783 obf: bootstrap._bty
                  method_740: () => void;

                  // 783 obf: bootstrap._thv
                  method_1354: () => number;

                  // 783 obf: bootstrap._dow
                  method_1353: () => number;

                  // 783 obf: bootstrap._tih
                  method_1360: () => number;

                  // 783 obf: bootstrap._pjg
                  method_1347: () => void;

                  // 783 obf: bootstrap._cux
                  method_3: () => void;

                  // 783 obf: bootstrap._tii
                  method_1361: () => unknown;

                  // 783 obf: bootstrap._pjf
                  method_1348: (arg0: unknown) => void;

                  // 783 obf: bootstrap._bg
                  method_1: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1385: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1386: () => undefined;
                          method_1387: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1388: () => undefined;
                          method_1371: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_733: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1370: (
                              arg0: {
                                  // 783 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_733: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 783 obf: bootstrap._kdi
                                  field_1438: unknown;
                                  // 783 obf: bootstrap._jol
                                  field_1445: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1372: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 783 obf: bootstrap._fqd
                                  method_1337: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1389: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1338: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1336: (arg0?: {
                              method_1331: (arg0: unknown) => unknown;
                              method_1332: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1339: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1340: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1333: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_728: (arg0: { method_199: unknown }[], arg1: number) => undefined;
                          method_726: (arg0?: { method_1337: unknown }[], arg1?: AudioBuss) => undefined;
                          method_727: (
                              arg0: {
                                  // 783 obf: bootstrap._fqd
                                  method_1337: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1363: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1390: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                          method_1358: (
                              arg0: { method_1332: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1359: (
                              arg0: { method_1331: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1366: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1367: (arg0?: { method_1331: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1391: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                          method_1368: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                          method_1392: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                          method_1369: (
                              arg0: { method_1331: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1357: (
                              arg0: { method_1332: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1364: (arg0: { method_1332: (arg0: unknown) => unknown }) => number;
                          method_1393: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1365: (arg0: unknown) => boolean;
                          method_1394: () => number;
                          method_725: () => number;
                          method_1373: (arg0: unknown) => unknown;
                          method_1395: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1446: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 783 obf: bootstrap._bty
            method_740: () => void;

            // 783 obf: bootstrap._thv
            method_1354: () => number;

            // 783 obf: bootstrap._dow
            method_1353: () => number;

            // 783 obf: bootstrap._tih
            method_1360: () => number;

            // 783 obf: bootstrap._pjg
            method_1347: () => void;

            // 783 obf: bootstrap._cux
            method_3: () => void;

            // 783 obf: bootstrap._tii
            method_1361: () => number;

            // 783 obf: bootstrap._pjf
            method_1348: (arg0: unknown) => void;

            // 783 obf: bootstrap._bg
            method_1: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1385: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1386: () => undefined;
                    method_1387: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1388: () => undefined;
                    method_1371: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_733: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1370: (
                        arg0: {
                            // 783 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_733: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 783 obf: bootstrap._kdi
                            field_1438: unknown;
                            // 783 obf: bootstrap._jol
                            field_1445: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1372: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 783 obf: bootstrap._fqd
                            method_1337: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1389: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1338: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1336: (arg0?: AudioNodeList) => boolean;
                    method_1339: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1340: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1333: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_728: (arg0: { method_199: unknown }[], arg1: number) => undefined;
                    method_726: (arg0?: { method_1337: unknown }[], arg1?: AudioBuss) => undefined;
                    method_727: (
                        arg0: {
                            // 783 obf: bootstrap._fqd
                            method_1337: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1363: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1390: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                    method_1358: (
                        arg0: { method_1332: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1359: (
                        arg0: { method_1331: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1366: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1367: (arg0?: { method_1331: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1391: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                    method_1368: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                    method_1392: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                    method_1369: (
                        arg0: { method_1331: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1357: (
                        arg0: { method_1332: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1364: (arg0: { method_1332: (arg0: unknown) => unknown }) => number;
                    method_1393: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1365: (arg0: unknown) => boolean;
                    method_1394: () => number;
                    method_725: () => number;
                    method_1373: (arg0: unknown) => unknown;
                    method_1395: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1446: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var2_2);
        (var7[AudioChannelConstants.field_1430] as
            | NonNullable<typeof var7>[number]
            | {
                  // 783 obf: bootstrap._bty
                  method_740: () => void;

                  // 783 obf: bootstrap._thv
                  method_1354: () => number;

                  // 783 obf: bootstrap._dow
                  method_1353: () => number;

                  // 783 obf: bootstrap._tih
                  method_1360: () => number;

                  // 783 obf: bootstrap._pjg
                  method_1347: () => void;

                  // 783 obf: bootstrap._cux
                  method_3: () => void;

                  // 783 obf: bootstrap._tii
                  method_1361: () => unknown;

                  // 783 obf: bootstrap._pjf
                  method_1348: (arg0: unknown) => void;

                  // 783 obf: bootstrap._bg
                  method_1: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1385: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1386: () => undefined;
                          method_1387: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1388: () => undefined;
                          method_1371: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_733: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1370: (
                              arg0: {
                                  // 783 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: unknown,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_733: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 783 obf: bootstrap._kdi
                                  field_1438: unknown;
                                  // 783 obf: bootstrap._jol
                                  field_1445: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1372: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 783 obf: bootstrap._fqd
                                  method_1337: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1389: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1338: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1336: (arg0?: {
                              method_1331: (arg0: unknown) => unknown;
                              method_1332: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1339: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1340: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1333: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_728: (arg0: { method_199: unknown }[], arg1: number) => undefined;
                          method_726: (arg0?: { method_1337: unknown }[], arg1?: AudioBuss) => undefined;
                          method_727: (
                              arg0: {
                                  // 783 obf: bootstrap._fqd
                                  method_1337: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1363: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1390: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                          method_1358: (
                              arg0: { method_1332: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1359: (
                              arg0: { method_1331: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1366: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1367: (arg0?: { method_1331: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1391: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                          method_1368: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                          method_1392: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                          method_1369: (
                              arg0: { method_1331: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1357: (
                              arg0: { method_1332: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1364: (arg0: { method_1332: (arg0: unknown) => unknown }) => number;
                          method_1393: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1365: (arg0: unknown) => boolean;
                          method_1394: () => number;
                          method_725: () => number;
                          method_1373: (arg0: unknown) => unknown;
                          method_1395: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1446: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 783 obf: bootstrap._bty
            method_740: () => void;

            // 783 obf: bootstrap._thv
            method_1354: () => number;

            // 783 obf: bootstrap._dow
            method_1353: () => number;

            // 783 obf: bootstrap._tih
            method_1360: () => number;

            // 783 obf: bootstrap._pjg
            method_1347: () => void;

            // 783 obf: bootstrap._cux
            method_3: () => void;

            // 783 obf: bootstrap._tii
            method_1361: () => number;

            // 783 obf: bootstrap._pjf
            method_1348: (arg0: unknown) => void;

            // 783 obf: bootstrap._bg
            method_1: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1385: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1386: () => undefined;
                    method_1387: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1388: () => undefined;
                    method_1371: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_733: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1370: (
                        arg0: {
                            // 783 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: unknown,
                        arg5: number,
                        arg6: number,
                        arg7: { method_733: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 783 obf: bootstrap._kdi
                            field_1438: unknown;
                            // 783 obf: bootstrap._jol
                            field_1445: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1372: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 783 obf: bootstrap._fqd
                            method_1337: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1389: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1338: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1336: (arg0?: AudioNodeList) => boolean;
                    method_1339: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1340: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1333: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_728: (arg0: { method_199: unknown }[], arg1: number) => undefined;
                    method_726: (arg0?: { method_1337: unknown }[], arg1?: AudioBuss) => undefined;
                    method_727: (
                        arg0: {
                            // 783 obf: bootstrap._fqd
                            method_1337: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1363: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1390: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                    method_1358: (
                        arg0: { method_1332: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1359: (
                        arg0: { method_1331: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1366: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1367: (arg0?: { method_1331: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1391: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                    method_1368: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                    method_1392: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                    method_1369: (
                        arg0: { method_1331: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1357: (
                        arg0: { method_1332: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1364: (arg0: { method_1332: (arg0: unknown) => unknown }) => number;
                    method_1393: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1365: (arg0: unknown) => boolean;
                    method_1394: () => number;
                    method_725: () => number;
                    method_1373: (arg0: unknown) => unknown;
                    method_1395: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1446: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var3);
        for (let var5_2 = 0; var5_2 < arg0.field_1443; var5_2++) {
            (var7[AudioChannelConstants.field_1431 + var5_2] as
                | NonNullable<typeof var7>[number]
                | {
                      // 783 obf: bootstrap._bty
                      method_740: () => void;

                      // 783 obf: bootstrap._thv
                      method_1354: () => number;

                      // 783 obf: bootstrap._dow
                      method_1353: () => number;

                      // 783 obf: bootstrap._tih
                      method_1360: () => number;

                      // 783 obf: bootstrap._pjg
                      method_1347: () => void;

                      // 783 obf: bootstrap._cux
                      method_3: () => void;

                      // 783 obf: bootstrap._tii
                      method_1361: () => unknown;

                      // 783 obf: bootstrap._pjf
                      method_1348: (arg0: unknown) => void;

                      // 783 obf: bootstrap._bg
                      method_1: (
                          arg0: number,
                          arg1: number,
                          arg2: {
                              method_1385: () => boolean;
                              releaseResources: () => void;
                              closeAudio: () => void;
                              method_1386: () => undefined;
                              method_1387: (arg0: unknown, arg1?: unknown) => undefined;
                              toRotationMat4: (arg0?: unknown) => undefined;
                              createPanner: () => undefined;
                              createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                              createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                              createGain: () => undefined;
                              method_1388: () => undefined;
                              method_1371: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: unknown,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_733: () => unknown },
                                  arg8: unknown,
                                  arg9: unknown,
                                  arg10: unknown
                              ) => null | undefined;
                              method_1370: (
                                  arg0: {
                                      // 783 obf: bootstrap.numberOfChannels
                                      numberOfChannels: number;
                                  },
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: unknown,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_733: () => unknown },
                                  arg8: unknown,
                                  arg9: {
                                      // 783 obf: bootstrap._kdi
                                      field_1438: unknown;
                                      // 783 obf: bootstrap._jol
                                      field_1445: number;
                                  },
                                  arg10: unknown,
                                  arg11: unknown,
                                  arg12?: unknown,
                                  arg13?: unknown,
                                  arg14?: unknown
                              ) => undefined;
                              method_1372: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: {
                                      // 783 obf: bootstrap._fqd
                                      method_1337: () => unknown;
                                  },
                                  arg4: unknown,
                                  arg5: unknown
                              ) => undefined;
                              method_1389: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                              method_1338: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number) => undefined;
                              method_1336: (arg0?: {
                                  method_1331: (arg0: unknown) => unknown;
                                  method_1332: (arg0: unknown) => unknown;
                              }) => boolean;
                              method_1339: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1340: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1333: (arg0?: AudioBuss) => unknown[] | undefined;
                              method_728: (arg0: { method_199: unknown }[], arg1: number) => undefined;
                              method_726: (arg0?: { method_1337: unknown }[], arg1?: AudioBuss) => undefined;
                              method_727: (
                                  arg0: {
                                      // 783 obf: bootstrap._fqd
                                      method_1337: () => unknown;
                                  },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => void;
                              method_1363: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                              method_1390: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                              method_1358: (
                                  arg0: { method_1332: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1359: (
                                  arg0: { method_1331: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1366: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                              method_1367: (arg0?: { method_1331: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                              method_1391: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                              method_1368: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                              method_1392: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                              method_1369: (
                                  arg0: { method_1331: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1357: (
                                  arg0: { method_1332: (arg0: unknown) => unknown },
                                  arg1: number[],
                                  arg2: unknown,
                                  arg3: number
                              ) => undefined;
                              method_1364: (arg0: { method_1332: (arg0: unknown) => unknown }) => number;
                              method_1393: () => undefined;
                              decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                              method_1365: (arg0: unknown) => boolean;
                              method_1394: () => number;
                              method_725: () => number;
                              method_1373: (arg0: unknown) => unknown;
                              method_1395: (arg0: unknown[], arg1: unknown[]) => void;
                              field_1446: AudioContext | undefined;
                          },
                          arg3: boolean
                      ) => void;
                  }[]) = new Array<{
                // 783 obf: bootstrap._bty
                method_740: () => void;

                // 783 obf: bootstrap._thv
                method_1354: () => number;

                // 783 obf: bootstrap._dow
                method_1353: () => number;

                // 783 obf: bootstrap._tih
                method_1360: () => number;

                // 783 obf: bootstrap._pjg
                method_1347: () => void;

                // 783 obf: bootstrap._cux
                method_3: () => void;

                // 783 obf: bootstrap._tii
                method_1361: () => number;

                // 783 obf: bootstrap._pjf
                method_1348: (arg0: unknown) => void;

                // 783 obf: bootstrap._bg
                method_1: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1385: () => boolean;
                        releaseResources: () => void;
                        closeAudio: () => void;
                        method_1386: () => undefined;
                        method_1387: (arg0: unknown, arg1?: unknown) => undefined;
                        toRotationMat4: (arg0?: unknown) => undefined;
                        createPanner: () => undefined;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                        createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                        createGain: () => undefined;
                        method_1388: () => undefined;
                        method_1371: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: number,
                            arg7: { method_733: () => unknown },
                            arg8: unknown,
                            arg9: unknown,
                            arg10: number
                        ) => null | undefined;
                        method_1370: (
                            arg0: {
                                // 783 obf: bootstrap.numberOfChannels
                                numberOfChannels: number;
                            },
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: unknown,
                            arg5: number,
                            arg6: number,
                            arg7: { method_733: () => unknown },
                            arg8: unknown,
                            arg9: {
                                // 783 obf: bootstrap._kdi
                                field_1438: unknown;
                                // 783 obf: bootstrap._jol
                                field_1445: number;
                            },
                            arg10: number,
                            arg11: unknown,
                            arg12?: unknown,
                            arg13?: unknown,
                            arg14?: unknown
                        ) => undefined;
                        method_1372: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: {
                                // 783 obf: bootstrap._fqd
                                method_1337: () => unknown;
                            },
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;
                        method_1389: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                        method_1338: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number) => undefined;
                        method_1336: (arg0?: AudioNodeList) => boolean;
                        method_1339: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1340: (arg0?: { method_1331: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1333: (arg0?: AudioBuss) => unknown[] | undefined;
                        method_728: (arg0: { method_199: unknown }[], arg1: number) => undefined;
                        method_726: (arg0?: { method_1337: unknown }[], arg1?: AudioBuss) => undefined;
                        method_727: (
                            arg0: {
                                // 783 obf: bootstrap._fqd
                                method_1337: () => unknown;
                            },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => void;
                        method_1363: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                        method_1390: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                        method_1358: (
                            arg0: { method_1332: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1359: (
                            arg0: { method_1331: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1366: (arg0: { method_1331: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                        method_1367: (arg0?: { method_1331: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                        method_1391: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                        method_1368: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                        method_1392: (arg0?: { method_1331: (arg0: unknown) => unknown }) => undefined;
                        method_1369: (
                            arg0: { method_1331: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1357: (
                            arg0: { method_1332: (arg0: unknown) => unknown },
                            arg1: number[],
                            arg2: unknown,
                            arg3: number
                        ) => undefined;
                        method_1364: (arg0: { method_1332: (arg0: unknown) => unknown }) => number;
                        method_1393: () => undefined;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                        method_1365: (arg0: unknown) => boolean;
                        method_1394: () => number;
                        method_725: () => number;
                        method_1373: (arg0: unknown) => unknown;
                        method_1395: (arg0: unknown[], arg1: unknown[]) => void;
                        field_1446: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }>(arg0.field_1444[var5_2]);
        }
        for (let var6 = 0; var6 < var4; var6++) {
            const var7_2 = var7[var6];
            for (let var8_2 = 0; var8_2 < var7_2.length; var8_2++) {
                let var9 = var6;
                if (var9 >= AudioChannelConstants.field_1431) {
                    var9 = AudioChannelConstants.field_1432;
                }
                (var7_2[var8_2] as NonNullable<typeof var7_2>[number] | VoiceInstance) = VoiceInstance();
                (var7_2[var8_2].method_1 as (arg0: number, arg1: number, arg2: typeof var5, arg3: boolean) => void)(3, var9, var5, false);
            }
        }
        var1 = true;
    };
    if (arg0.field_1440 !== undefined) {
        method_7560(arg0.field_1440);
    }
    return var5;
};
