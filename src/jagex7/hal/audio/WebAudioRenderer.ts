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

// 822 obf: bootstrap.bev
export interface WebAudioRenderer {
    // 822 obf: bootstrap.bev._jvj
    method_1383: () => boolean;

    // 822 obf: bootstrap.bev._gjy
    releaseResources: () => void;

    // 822 obf: bootstrap._eka
    closeAudio: () => void;

    // 822 obf: bootstrap.bev._jvl
    method_1327: () =>
        | {
              // 822 obf: bootstrap._bul
              method_1316: () => void;

              // 822 obf: bootstrap._bg
              method_1: (arg0: {
                  method_1383: () => boolean;
                  releaseResources: () => void;
                  closeAudio: () => void;
                  method_1327: () => undefined;
                  method_1326: (arg0: unknown, arg1?: unknown) => undefined;
                  toRotationMat4: (arg0?: unknown) => undefined;
                  createPanner: () => undefined;
                  createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                  createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                  createGain: () => undefined;
                  method_1384: () => undefined;
                  method_1377: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: boolean,
                      arg5: number,
                      arg6: number,
                      arg7: { method_1344: () => unknown },
                      arg8: unknown,
                      arg9: unknown,
                      arg10: number
                  ) => null | undefined;
                  method_1376: (
                      arg0: {
                          // 822 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;
                      },
                      arg1: unknown,
                      arg2: number,
                      arg3: unknown,
                      arg4: boolean,
                      arg5: number,
                      arg6: number,
                      arg7: { method_1344: () => unknown },
                      arg8: unknown,
                      arg9: {
                          // 822 obf: bootstrap._klc
                          field_1343: unknown;
                          // 822 obf: bootstrap._jvt
                          field_1351: number;
                      },
                      arg10: number,
                      arg11: unknown,
                      arg12?: unknown,
                      arg13?: unknown,
                      arg14?: unknown
                  ) => undefined;
                  method_1378: (
                      arg0: unknown,
                      arg1: unknown,
                      arg2: unknown,
                      arg3: {
                          // 822 obf: bootstrap._fvx
                          method_1355: () => unknown;
                      },
                      arg4: unknown,
                      arg5: unknown
                  ) => undefined;
                  method_1385: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                  method_1359: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number) => undefined;
                  method_1358: (arg0?: AudioNodeList) => boolean;
                  method_1360: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1361: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                  method_1351: (arg0?: AudioBuss) => unknown[] | undefined;
                  method_1339: (arg0: { method_24: unknown }[], arg1: number) => undefined;
                  method_1337: (arg0?: { method_1355: unknown }[], arg1?: AudioBuss) => undefined;
                  method_1338: (
                      arg0: {
                          // 822 obf: bootstrap._fvx
                          method_1355: () => unknown;
                      },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => void;
                  method_1369: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                  method_1386: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                  method_1365: (
                      arg0: { method_1354: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1366: (
                      arg0: { method_1353: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1372: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                  method_1373: (arg0?: { method_1353: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                  method_1387: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                  method_1374: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                  method_1388: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                  method_1375: (
                      arg0: { method_1353: (arg0: unknown) => unknown },
                      arg1: unknown,
                      arg2: unknown,
                      arg3: unknown
                  ) => undefined;
                  method_1364: (
                      arg0: { method_1354: (arg0: unknown) => unknown },
                      arg1: number[],
                      arg2: unknown,
                      arg3: number
                  ) => undefined;
                  method_1370: (arg0: { method_1354: (arg0: unknown) => unknown }) => number;
                  method_1389: () => undefined;
                  decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                  method_1371: (arg0: unknown) => boolean;
                  method_1390: () => number;
                  method_1336: () => number;
                  method_1379: (arg0: unknown) => unknown;
                  method_1391: (arg0: unknown[], arg1: unknown[]) => void;
                  field_1352: AudioContext | undefined;
              }) => boolean;
          }
        | undefined;

    // 822 obf: bootstrap.bev._jvn
    method_1326: (arg0: unknown, arg1?: unknown) => unknown;

    // 822 obf: bootstrap.bev._ekj
    toRotationMat4: (arg0?: unknown) => unknown;

    // 822 obf: bootstrap.bev.createPanner
    createPanner: () => PannerNode | undefined;

    // 822 obf: bootstrap.bev.createChannelSplitter
    createChannelSplitter: (arg0: number, arg1?: unknown) => ChannelSplitterNode | undefined;

    // 822 obf: bootstrap.bev.createChannelMerger
    createChannelMerger: (arg0: number, arg1?: unknown) => ChannelMergerNode | undefined;

    // 822 obf: bootstrap.bev.createGain
    createGain: () => unknown;

    // 822 obf: bootstrap.bev._jvo
    method_1384: () =>
        | {
              // 822 obf: bootstrap.type
              type: string;
              // 822 obf: bootstrap.frequency
              frequency: { value: number };
          }
        | undefined;

    // 822 obf: bootstrap.bev._jvs
    method_1377: (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 822 obf: bootstrap._obd
            method_1344: () => { method_1355: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => null | undefined;

    // 822 obf: bootstrap.bev._jvv
    method_1376: (
        arg0: {
            // 822 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 822 obf: bootstrap._obd
            method_1344: () => { method_1355: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 822 obf: bootstrap._klc
            field_1343: unknown;
            // 822 obf: bootstrap._jvt
            field_1351: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;

    // 822 obf: bootstrap.bev._jvx
    method_1378: (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._fvx
            method_1355: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;

    // 822 obf: bootstrap.bev._jvz
    method_1385: (
        arg0: {
            // 822 obf: bootstrap._mth
            method_1353: (arg0: number) => { method_1355: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => void;

    // 822 obf: bootstrap.bev._jwa
    method_1359: (
        arg0: {
            // 822 obf: bootstrap._mth
            method_1353: (
                arg0: number
            ) =>
                | { method_1355: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1355: () => { gain: unknown } };
        },
        arg1: number
    ) => void;

    // 822 obf: bootstrap.bev._jwc
    method_1358: (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1355: () => { field_1344: number } } | { method_1355: () => { gain: { value: unknown } } };

        // 822 obf: bootstrap._mti
        method_1354: (arg0: number) => { method_1355: () => { gain: unknown } }[];
    }) => boolean;

    // 822 obf: bootstrap.bev._jwe
    method_1360: (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1355: () => { field_1344: number } };
    }) => boolean | undefined;

    // 822 obf: bootstrap.bev._jwf
    method_1361: (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1355: () => { field_1344: number } };
    }) => boolean | undefined;

    // 822 obf: bootstrap.bev._jwh
    method_1351: (arg0?: AudioBuss) => unknown[] | undefined;

    // 822 obf: bootstrap.bev._jwi
    method_1339: (arg0: { method_24: () => number }[], arg1: number) => void;

    // 822 obf: bootstrap.bev._jwj
    method_1337: (
        arg0?: { method_1355: () => unknown }[],
        arg1?: {
            // 822 obf: bootstrap._oaz
            method_1343: () => { method_1355: () => unknown };
        }
    ) => undefined;

    // 822 obf: bootstrap.bev._jwk
    method_1338: (
        arg0: {
            // 822 obf: bootstrap._fvx
            method_1355: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 822 obf: bootstrap.bev._jwl
    method_1369: (
        arg0: {
            // 822 obf: bootstrap._mth
            method_1353: (arg0: number) => {
                method_1356: () => number;
                method_1355: () => { gain: unknown };
                method_1357: (arg0: number) => void;
            };
        },
        arg1: number,
        arg2: number
    ) => void;

    // 822 obf: bootstrap.bev._jwm
    method_1386: (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1356: () => unknown };
    }) => unknown;

    // 822 obf: bootstrap.bev._jwn
    method_1365: (
        arg0: {
            // 822 obf: bootstrap._mti
            method_1354: (arg0: number) => { method_1355: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 822 obf: bootstrap.bev._jwo
    method_1366: (
        arg0: {
            // 822 obf: bootstrap._mth
            method_1353: (arg0: number) => {
                method_1355: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 822 obf: bootstrap.bev._jwq
    method_1372: (
        arg0: {
            // 822 obf: bootstrap._mth
            method_1353: (arg0: number) => {
                method_1356: () => unknown;
                method_1355: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1357: (arg0: unknown[]) => void;
            };
        },
        arg1: unknown[]
    ) => void;

    // 822 obf: bootstrap.bev._jwr
    method_1373: (
        arg0?: {
            // 822 obf: bootstrap._mth
            method_1353: (arg0: number) => {
                method_1356: () => unknown;
                method_1355: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1357: (arg0: unknown[]) => void;
            };
        },
        arg1?: unknown[]
    ) => void;

    // 822 obf: bootstrap.bev._jws
    method_1387: (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1355: () => { distanceModel: string } };
    }) => void;

    // 822 obf: bootstrap.bev._jwt
    method_1374: (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1355: () => { distanceModel: string } };
    }) => void;

    // 822 obf: bootstrap.bev._jwv
    method_1388: (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1355: () => { distanceModel: string } };
    }) => void;

    // 822 obf: bootstrap.bev._jww
    method_1375: (
        arg0: {
            // 822 obf: bootstrap._mth
            method_1353: (arg0: number) => {
                method_1355: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
            };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ) => void;

    // 822 obf: bootstrap.bev._jwy
    method_1364: (
        arg0: {
            // 822 obf: bootstrap._mti
            method_1354: (
                arg0: number
            ) => { method_1356: () => number; method_1355: () => { gain: unknown }; method_1357: (arg0: number) => void }[];
        },
        arg1: number[],
        arg2: unknown,
        arg3: number
    ) => void;

    // 822 obf: bootstrap.bev._jxa
    method_1370: (arg0: {
        // 822 obf: bootstrap._mti
        method_1354: (arg0: number) => { method_1355: () => { gain: unknown } }[];
    }) => number;

    // 822 obf: bootstrap.bev._ejw
    method_1389: () => void;

    // 822 obf: bootstrap.bev.decodeAudioData
    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;

    // 822 obf: bootstrap.bev._jxc
    method_1371: (arg0: unknown) => boolean;

    // 822 obf: bootstrap.bev._jxe
    method_1390: () => number;

    // 822 obf: bootstrap.bev._jxf
    method_1336: () => number;

    // 822 obf: bootstrap.bev._jxh
    method_1379: (arg0: unknown) => unknown;

    // 822 obf: bootstrap.bev._ejy
    method_1391: (arg0: unknown[], arg1: unknown[]) => void;
    // 822 obf: bootstrap.bev._jxj
    field_1352: AudioContext | undefined;
}

// 822 obf: bootstrap.bev.a
// 822 obf: bootstrap.bev
export const WebAudioRenderer = (arg0: {
    // 822 obf: bootstrap._ejv
    field_1346: { field_1347: number; field_1348: number[]; field_1349: number; field_1350: number[] };
}) => {
    let var1: boolean;
    let var2: AudioContext | undefined;
    let method_7787: () => number;
    let method_7790: (
        arg0: {
            // 822 obf: bootstrap._dro
            method_1058: () => number;
        },
        arg1: {
            // 822 obf: bootstrap._dro
            method_1058: () => number;
        }
    ) => number;

    var1 = false;
    var2 = undefined;
    const var6: {
        method_1197: () => unknown;
        method_1199: () => unknown;
        method_1200: () => (arg0: unknown) => void;
        method_1201: () => (arg0: unknown) => void;
    }[] = [];
    const active = new Map<unknown, AudioDecodeRequest>();
    const listeners = new AbortController();
    let decodeLimit = 1;
    let var7: {
        method_1316: () => void;
        method_1363: () => number;
        method_1058: () => number;
        method_1367: () => number;
        method_1312: () => void;
        method_3: () => void;
        method_1368: () => number;
        method_1311: (arg0: unknown) => void;
        method_1: (
            arg0: number,
            arg1: number,
            arg2: {
                method_1383: () => boolean;
                releaseResources: () => unknown;
                closeAudio: () => unknown;
                method_1327: () => unknown;
                method_1326: (arg0: unknown, arg1?: unknown) => unknown;
                toRotationMat4: (arg0?: unknown) => unknown;
                createPanner: () => unknown;
                createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                createGain: () => unknown;
                method_1384: () => unknown;
                method_1377: (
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
                method_1376: (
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
                method_1378: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                method_1385: (arg0: unknown, arg1: unknown) => unknown;
                method_1359: (arg0: unknown, arg1: number) => unknown;
                method_1358: (arg0?: unknown) => boolean;
                method_1360: (arg0?: unknown) => boolean | undefined;
                method_1361: (arg0?: unknown) => boolean | undefined;
                method_1351: (arg0?: AudioBuss) => unknown;
                method_1339: (arg0: unknown, arg1: number) => unknown;
                method_1337: (arg0?: unknown, arg1?: unknown) => unknown;
                method_1338: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1369: (arg0: unknown, arg1: number, arg2: number) => unknown;
                method_1386: (arg0?: unknown) => unknown;
                method_1365: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1366: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1372: (arg0: unknown, arg1: unknown) => unknown;
                method_1373: (arg0?: unknown, arg1?: unknown) => unknown;
                method_1387: (arg0?: unknown) => unknown;
                method_1374: (arg0?: unknown) => unknown;
                method_1388: (arg0?: unknown) => unknown;
                method_1375: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                method_1364: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                method_1370: (arg0: unknown) => number;
                method_1389: () => unknown;
                decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                method_1371: (arg0: unknown) => boolean;
                method_1390: () => number;
                method_1336: () => number;
                method_1379: (arg0: unknown) => unknown;
                method_1391: (arg0: unknown, arg1: unknown) => unknown;
                field_1352: AudioContext | undefined;
            },
            arg3: boolean
        ) => void;
    }[][];
    let var8: AudioMixer;

    const method_7756 = (): void => {
        listeners.abort();
        var1 = false;
        var6.length = 0;
        active.clear();
        if (var2 && var2.state !== 'closed') {
            void var2.close().catch(() => {});
        }
    };

    function resumeAudio(event: {
        // 822 obf: bootstrap.type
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

    const method_7757 = () => {
        if (!var1) {
            return undefined;
        }
        const var1_2 = var2!.createPanner();
        var1_2.panningModel = 'equalpower';
        return var1_2;
    };

    const method_7758 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelSplitter(arg0);
    };

    const method_7759 = (arg0: number, arg1?: unknown) => {
        if (!var1) {
            return undefined;
        }
        return var2!.createChannelMerger(arg0);
    };

    const method_7760 = () => {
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

    const method_7761 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 822 obf: bootstrap.type
            type: string;
            // 822 obf: bootstrap.frequency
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
        // 822 obf: bootstrap.bev._jvj
        method_1383(): boolean {
            return var1;
        },
        releaseResources: method_7756,
        closeAudio: method_7756,

        // 822 obf: bootstrap.bev._jvl
        method_1327() {
            if (!var1) {
                return undefined;
            }
            return var8;
        },

        // 822 obf: bootstrap.bev._jvn
        method_1326(arg0: unknown, arg1?: unknown) {
            if (!var1) {
                return undefined;
            }
            if (arg1 === undefined || arg1 === null) {
                return undefined;
            }
            for (let var1_2 = 0; var1_2 < var7.length; var1_2++) {
                if (var7[var1_2].length > 0) {
                    const var2 = var7[var1_2][0];
                    if (var2.method_1368() !== arg0) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1367();
                        if (var5 === VoiceState.field_1335) {
                            var4.method_1311(arg1);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },

        // 822 obf: bootstrap.bev._ekj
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
                    if (var2.method_1368() !== AudioChannelConstants.field_1332) {
                        continue;
                    }
                    for (let var3 = 0; var3 < var7[var1_2].length; var3++) {
                        const var4 = var7[var1_2][var3];
                        const var5 = var4.method_1367();
                        if (var5 === VoiceState.field_1335) {
                            var4.method_1311(arg0);
                            return var4;
                        }
                    }
                }
            }
            return undefined;
        },
        createPanner: method_7757,
        createChannelSplitter: method_7758,
        createChannelMerger: method_7759,
        createGain: method_7760,
        method_1384: method_7761
    } as WebAudioRenderer;

    const method_7762 = () => {
        if (!var1) {
            return undefined;
        }
        let var1_2: {
            // 822 obf: bootstrap.type
            type: string;
            // 822 obf: bootstrap.frequency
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
    var5.method_1384 = method_7761;
    const method_7763 = (
        arg0: AudioBuffer | null,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 822 obf: bootstrap._obd
            method_1344: () => { method_1355: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) => {
        let var1_2:
            | {
                  // 822 obf: bootstrap.connect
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
        const var2_2 = method_7760();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg7.method_1344().method_1355());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7787());
        if (arg9) {
            (var1_2 as
                | {
                      // 822 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7757();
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
        (var3_2 as typeof var3_2 & { field_1345: unknown }).field_1345 = arg1;
        (var3_2 as typeof var3_2 & { endTime: number }).endTime = arg2;
        if (arg2 >= 0 && arg4) {
            if (var3_2.stop !== undefined) {
                var3_2.stop(arg2);
            } else {
                (var3_2 as typeof var3_2 & { noteOff: (arg0: number) => void }).noteOff(arg2);
            }
        }
        const var4: unknown[] = [];
        const var5 = new AudioNodeHandle(AudioNodeType.field_1317, var2_2);
        const var6 = new AudioNodeHandle(AudioNodeType.field_1315, var3_2);
        var5.method_1357(arg8);
        var4.push(var5);
        if (arg9) {
            const var7 = new AudioNodeHandle(AudioNodeType.field_1316, var1_2);
            var4.push(var7);
        }
        var4.push(var6);
        return new AudioNodeList(var4 as { method_24: () => unknown }[]);
    };
    var5.method_1377 = method_7763 as (
        arg0: unknown,
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 822 obf: bootstrap._obd
            method_1344: () => { method_1355: () => unknown };
        },
        arg8: unknown,
        arg9: unknown,
        arg10: unknown
    ) => null | undefined;
    const method_7764 = (
        arg0: {
            // 822 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: number,
        arg6: number,
        arg7: {
            // 822 obf: bootstrap._obd
            method_1344: () => { method_1355: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 822 obf: bootstrap._klc
            field_1343: unknown;
            // 822 obf: bootstrap._jvt
            field_1351: number;
        },
        arg10: number,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => {
        let var1_2:
            | {
                  // 822 obf: bootstrap.connect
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
        const var3_2 = method_7760();
        const var4 = method_7761();
        if (arg11) {
            (var1_2 as
                | {
                      // 822 obf: bootstrap.connect
                      connect: (arg0: unknown) => void;
                  }
                | {
                      // 822 obf: bootstrap.type
                      type: string;
                      // 822 obf: bootstrap.frequency
                      frequency: { value: number };
                  }
                | undefined) = method_7762();
            var1_2!.connect(arg7.method_1344().method_1355());
            (
                var4 as typeof var4 & {
                    connect: (
                        arg0:
                            | {
                                  // 822 obf: bootstrap.connect
                                  connect: (arg0: unknown) => void;
                              }
                            | undefined
                    ) => void;
                }
            ).connect(var1_2);
        } else {
            (var4 as typeof var4 & { connect: (arg0: unknown) => void }).connect(arg7.method_1344().method_1355());
        }
        (
            var3_2 as {
                connect: (
                    arg0:
                        | {
                              // 822 obf: bootstrap.type
                              type: string;
                              // 822 obf: bootstrap.frequency
                              frequency: { value: number };
                          }
                        | undefined
                ) => void;
            }
        ).connect(var4);
        (var3_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg8, method_7787());
        const var5 = arg9.field_1343 ? 2 : arg0.numberOfChannels;
        const var6 = 2;
        arg9.field_1351 = var6;
        const var7 = method_7758(var6);
        const var8 = method_7759(var6);
        const var9: unknown[] = [];
        let var10_2 = 0;
        for (let var11_2 = 0; var11_2 < var6; var11_2++) {
            const var12_2 = method_7760();
            (
                var7!.connect as ((arg0: AudioNode | AudioParam, arg1: number, arg2: number) => AudioNode & void) &
                    typeof ChannelSplitterNode.prototype.connect
            )(var12_2 as AudioNode | AudioParam, var10_2, 0);
            (var12_2 as { connect: (arg0: ChannelMergerNode | undefined, arg1: number, arg2: number) => void }).connect(var8, 0, var11_2);
            (var12_2 as { gain: { setValueAtTime: (arg0: number, arg1: number) => void } }).gain.setValueAtTime(0, method_7787());
            var9.push(var12_2);
            ++var10_2;
            if (var10_2 >= var5) {
                var10_2 = var5 - 1;
            }
        }
        let var13_2:
            | {
                  // 822 obf: bootstrap.connect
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
        if (arg9.field_1343) {
            (var13_2 as
                | {
                      // 822 obf: bootstrap.connect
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
                | undefined) = method_7757();
            (var13_2!.connect as (arg0: typeof var7) => void)(var7);
        }
        (var8!.connect as (arg0: AudioNode | AudioParam) => AudioNode & void)(var3_2 as AudioNode | AudioParam);
        const var14_2 = var2.createBufferSource();
        (var14_2.buffer as
            | AudioBuffer
            | {
                  // 822 obf: bootstrap.numberOfChannels
                  numberOfChannels: number;
              }
            | null) = arg0;
        (
            var14_2.connect as ((
                arg0:
                    | ChannelSplitterNode
                    | {
                          // 822 obf: bootstrap.connect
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
        const var16 = new AudioNodeHandle(AudioNodeType.field_1321, var4);
        if (arg11) {
            var2_2 = new AudioNodeHandle(AudioNodeType.field_1322, var1_2);
        }
        const var17 = new AudioNodeHandle(AudioNodeType.field_1317, var3_2);
        const var18 = new AudioNodeHandle(AudioNodeType.field_1315, var14_2);
        const var19 = new AudioNodeHandle(AudioNodeType.field_1323, var7);
        const var20 = new AudioNodeHandle(AudioNodeType.field_1324, var8);
        if (var13_2 !== undefined) {
            const var21 = new AudioNodeHandle(AudioNodeType.field_1316, var13_2);
            var15_2.push(var21);
        }
        for (let var22 = 0; var22 < var6; var22++) {
            const var23 = new AudioNodeHandle(AudioNodeType.field_1325, var9[var22]);
            var23.method_1357(0);
            var15_2.push(var23);
        }
        var15_2.push(var16);
        if (arg11) {
            var15_2.push(var2_2);
        }
        var17.method_1357(arg8);
        var15_2.push(var17);
        var15_2.push(var19);
        var15_2.push(var20);
        var15_2.push(var18);
        return new AudioNodeList(var15_2 as { method_24: () => unknown }[]);
    };
    var5.method_1376 = method_7764 as (
        arg0: {
            // 822 obf: bootstrap.numberOfChannels
            numberOfChannels: number;
        },
        arg1: unknown,
        arg2: number,
        arg3: unknown,
        arg4: boolean,
        arg5: unknown,
        arg6: unknown,
        arg7: {
            // 822 obf: bootstrap._obd
            method_1344: () => { method_1355: () => unknown };
        },
        arg8: unknown,
        arg9: {
            // 822 obf: bootstrap._klc
            field_1343: unknown;
            // 822 obf: bootstrap._jvt
            field_1351: number;
        },
        arg10: unknown,
        arg11: unknown,
        arg12?: unknown,
        arg13?: unknown,
        arg14?: unknown
    ) => undefined;
    const method_7765 = (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._fvx
            method_1355: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => {
        let var1_2:
            | {
                  // 822 obf: bootstrap.connect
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
        const var2_2 = method_7760();
        (var2_2 as { connect: (arg0: unknown) => void }).connect(arg3.method_1355());
        (var2_2 as { gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }).gain.setValueAtTime(arg4, method_7787());
        if (arg5) {
            (var1_2 as
                | {
                      // 822 obf: bootstrap.connect
                      connect: (
                          arg0:
                              | { connect: (arg0: unknown) => void; gain: { setValueAtTime: (arg0: unknown, arg1: number) => void } }
                              | undefined
                      ) => void;
                  }
                | PannerNode
                | undefined) = method_7757();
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
        const var5 = new AudioNodeHandle(AudioNodeType.field_1317, var2_2);
        let var6: AudioNodeHandle = new AudioNodeHandle(AudioNodeType.field_1316, var1_2);
        const var7 = new AudioNodeHandle(AudioNodeType.field_1315, var3_2);
        var4.push(var5);
        if (arg5) {
            var6 = new AudioNodeHandle(AudioNodeType.field_1316, var1_2);
            var4.push(var6);
        }
        var4.push(var7);
        return new AudioNodeList(var4 as { method_24: () => unknown }[]);
    };
    var5.method_1378 = method_7765 as (
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._fvx
            method_1355: () => unknown;
        },
        arg4: unknown,
        arg5: unknown
    ) => undefined;
    const method_7766 = (
        arg0: {
            // 822 obf: bootstrap._mth
            method_1353: (arg0: number) => { method_1355: () => { start: (arg0: unknown) => unknown; noteOn: (arg0: unknown) => unknown } };
        },
        arg1: unknown
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1353(AudioNodeType.field_1315).method_1355();
        if (var1_2 !== undefined) {
            if (var1_2.start !== undefined) {
                var1_2.start(arg1);
            } else {
                var1_2.noteOn(arg1);
            }
        }
    };
    var5.method_1385 = method_7766;
    const method_7767 = (
        arg0: {
            // 822 obf: bootstrap._mth
            method_1353: (
                arg0: number
            ) =>
                | { method_1355: () => { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown } }
                | { method_1355: () => { gain: unknown } };
        },
        arg1: number
    ) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1353(AudioNodeType.field_1315).method_1355();
        if (var1_2 !== undefined) {
            const gain = arg0.method_1353(AudioNodeType.field_1317);
            const time = method_7787();
            if (gain && arg1 <= time && (((var1_2 as typeof var1_2 & { scheduledStart: unknown }).scheduledStart ?? 0) as number) <= time) {
                rampGain(
                    (
                        gain.method_1355() as (
                            | { scheduledStart: number; stop: (arg0: unknown) => unknown; noteOff: (arg0: unknown) => unknown }
                            | { gain: unknown }
                        ) & {
                            gain: {
                                // 822 obf: bootstrap.value
                                value: unknown;

                                // 822 mapped synthetic member
                                cancelScheduledValues: (arg0: number) => void;

                                // 822 obf: bootstrap.setValueAtTime
                                setValueAtTime: (arg0: unknown, arg1: number) => void;

                                // 822 obf: bootstrap.linearRampToValueAtTime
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
    var5.method_1359 = method_7767;
    const method_7768 = (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1355: () => { field_1344: number } } | { method_1355: () => { gain: { value: unknown } } };

        // 822 obf: bootstrap._mti
        method_1354: (arg0: number) => { method_1355: () => { gain: unknown } }[];
    }): boolean => {
        if (!var1) {
            return false;
        }
        if (arg0 === undefined) {
            return false;
        }
        const var1_2 = arg0.method_1353(AudioNodeType.field_1315);
        if (var1_2 === undefined) {
            return false;
        }
        const var2 = arg0.method_1353(AudioNodeType.field_1317);
        const var3 = arg0.method_1354(AudioNodeType.field_1325);
        const var4 =
            (var1_2.method_1355() as ({ field_1344: number } | { gain: { value: unknown } }) & { field_1344: number }).field_1344 ===
            PlaybackState.field_1337;
        if (var2 === undefined && (var3 === undefined || var3.length <= 0)) {
            return var4;
        }
        let var5 = (var2.method_1355() as ({ field_1344: number } | { gain: { value: unknown } }) & { gain: { value: unknown } }).gain
            .value;
        let var6 = false;
        for (let var7 = 0; var7 < var3.length; var7++) {
            const var8 =
                (var2.method_1355() as ({ field_1344: number } | { gain: { value: unknown } }) & { gain: { value: number } }).gain.value *
                (var3[var7].method_1355().gain as { value: number }).value;
            if (var8 > (var5 as number) || var6 === false) {
                var5 = var8;
                var6 = true;
            }
        }
        return var4 && (var5 as number) > 0.01;
    };
    var5.method_1358 = method_7768;
    const method_7769 = (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1355: () => { field_1344: number } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1353(AudioNodeType.field_1315);
        if (var1_2 === undefined) {
            return true;
        } else {
            return var1_2.method_1355().field_1344 === PlaybackState.FINISHED_STATE;
        }
    };
    var5.method_1360 = method_7769;
    const method_7770 = (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1355: () => { field_1344: number } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1353(AudioNodeType.field_1315);
        if (var1_2 === undefined) {
            return false;
        } else {
            return var1_2.method_1355().field_1344 === PlaybackState.field_1337;
        }
    };
    var5.method_1361 = method_7770;
    const method_7771 = (arg0?: AudioBuss) => {
        if (!var1) {
            return;
        }
        if (var2 == undefined) {
            return undefined;
        }
        const var1_2: unknown[] = [];
        const var2_2 = method_7760();
        let var3:
            | {
                  // 822 obf: bootstrap._fvx
                  method_1355: () => unknown;
              }
            | undefined = undefined;
        if (arg0 !== undefined) {
            var3 = arg0.method_1343() as
                | {
                      // 822 obf: bootstrap._fvx
                      method_1355: () => unknown;
                  }
                | undefined;
        }
        (var2_2 as { connect: (arg0: unknown) => void }).connect(var3 !== undefined ? var3.method_1355() : var2.destination);
        const var4 = new AudioNodeHandle(AudioNodeType.field_1317, var2_2);
        var1_2.push(var4);
        return var1_2;
    };
    var5.method_1351 = method_7771;

    // 822 obf: bootstrap.bev._jwi
    var5.method_1339 = (arg0: { method_24: () => number }[], arg1: number) => {
        if (!var1) {
            return;
        }
        if (arg0 !== undefined) {
            let var1_2:
                | {
                      // 822 obf: bootstrap._fvx
                      method_1355: () => { gain: unknown };
                  }
                | undefined = undefined;
            for (let var2 = 0; var2 < arg0.length; var2++) {
                if (arg0[var2].method_24() === AudioNodeType.field_1317) {
                    (var1_2 as
                        | {
                              // 822 obf: bootstrap._fvx
                              method_1355: () => { gain: unknown };
                          }
                        | { method_24: () => number }
                        | undefined) = arg0[var2];
                    break;
                }
            }
            if (var1_2 !== undefined) {
                rampGain(
                    (
                        var1_2 as {
                            method_1355: () => {
                                gain: {
                                    // 822 obf: bootstrap.value
                                    value: unknown;

                                    // 822 mapped synthetic member
                                    cancelScheduledValues: (arg0: number) => void;

                                    // 822 obf: bootstrap.setValueAtTime
                                    setValueAtTime: (arg0: unknown, arg1: number) => void;

                                    // 822 obf: bootstrap.linearRampToValueAtTime
                                    linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                                };
                            };
                        }
                    ).method_1355().gain,
                    arg1
                );
            }
        }
    };

    // 822 obf: bootstrap.bev._jwj
    Object.defineProperty(var5, 'method_1337', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: (
            arg0?: { method_1355: () => unknown }[],
            arg1?: {
                // 822 obf: bootstrap._oaz
                method_1343: () => { method_1355: () => unknown };
            }
        ) => {
            if (!var1) {
                return;
            }
            if (arg0 !== undefined) {
                let var1_2:
                    | {
                          // 822 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined = undefined;
                var1_2 = arg0[arg0.length - 1].method_1355() as
                    | {
                          // 822 obf: bootstrap.connect
                          connect: (arg0: { connect: (arg0: unknown) => void } | undefined) => void;
                      }
                    | undefined;
                const var2_2 = method_7761();
                (var1_2!.connect as (arg0: typeof var2_2) => void)(var2_2);
                if (arg1 !== undefined) {
                    const var3 = arg1.method_1343();
                    (var2_2 as typeof var2_2 & { connect: (arg0: unknown) => void }).connect(var3.method_1355());
                } else {
                    (var2_2 as typeof var2_2 & { connect: (arg0: AudioDestinationNode) => void }).connect(var2!.destination);
                }
                const var4 = new AudioNodeHandle(AudioNodeType.field_1321, var2_2);
                arg0.push(var4);
            }
        }
    });
    const method_7772 = (
        arg0: {
            // 822 obf: bootstrap._fvx
            method_1355: () => { Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } };
        },
        arg1: unknown,
        arg2: unknown,
        arg3: unknown
    ): void => {
        (
            arg0.method_1355() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                Q: { value: unknown };
            }
        ).Q.value = arg2;
        (
            arg0.method_1355() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                frequency: { value: unknown };
            }
        ).frequency.value = arg1;
        (
            arg0.method_1355() as ({ Q: { value: unknown } } | { frequency: { value: unknown } } | { gain: { value: unknown } }) & {
                gain: { value: unknown };
            }
        ).gain.value = arg3;
    };
    var5.method_1338 = method_7772;
    const method_7773 = (
        arg0: {
            // 822 obf: bootstrap._mth
            method_1353: (arg0: number) => {
                method_1356: () => number;
                method_1355: () => { gain: unknown };
                method_1357: (arg0: number) => void;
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
        const var1_2 = arg0.method_1353(AudioNodeType.field_1317);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1356();
            if (var2 !== arg1) {
                rampGain(
                    var1_2.method_1355().gain as {
                        // 822 obf: bootstrap.value
                        value: unknown;

                        // 822 mapped synthetic member
                        cancelScheduledValues: (arg0: number) => void;

                        // 822 obf: bootstrap.setValueAtTime
                        setValueAtTime: (arg0: unknown, arg1: number) => void;

                        // 822 obf: bootstrap.linearRampToValueAtTime
                        linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                    },
                    arg1,
                    arg2
                );
                var1_2.method_1357(arg1);
            }
        }
    };
    var5.method_1369 = method_7773;
    const method_7774 = (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1356: () => unknown };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1353(AudioNodeType.field_1317);
        if (var1_2 !== undefined) {
            return var1_2.method_1356();
        }
    };
    var5.method_1386 = method_7774;
    const method_7775 = (
        arg0: {
            // 822 obf: bootstrap._mti
            method_1354: (arg0: number) => { method_1355: () => { frequency: unknown } | { Q: unknown } | { gain: unknown } }[];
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
        const var1_2 = arg0.method_1354(AudioNodeType.field_1321);
        if (var1_2 !== null && var1_2 != undefined) {
            for (let var2 = 0; var2 < var1_2.length; var2++) {
                (
                    var1_2[var2].method_1355() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        frequency: { value: unknown };
                    }
                ).frequency.value = arg1;
                (
                    var1_2[var2].method_1355() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & { Q: { value: unknown } }
                ).Q.value = arg2;
                (
                    var1_2[var2].method_1355() as ({ frequency: unknown } | { Q: unknown } | { gain: unknown }) & {
                        gain: { value: unknown };
                    }
                ).gain.value = arg3;
            }
        }
    };
    var5.method_1365 = method_7775;
    const method_7776 = (
        arg0: {
            // 822 obf: bootstrap._mth
            method_1353: (arg0: number) => {
                method_1355: () => { frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } };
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
        const var1_2 = arg0.method_1353(AudioNodeType.field_1322);
        if (var1_2 !== null && var1_2 != undefined) {
            (
                var1_2.method_1355() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    frequency: { value: unknown };
                }
            ).frequency.value = arg1;
            (
                var1_2.method_1355() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    Q: { value: unknown };
                }
            ).Q.value = arg2;
            (
                var1_2.method_1355() as ({ frequency: { value: unknown } } | { Q: { value: unknown } } | { gain: { value: unknown } }) & {
                    gain: { value: unknown };
                }
            ).gain.value = arg3;
        }
    };
    var5.method_1366 = method_7776;
    const method_7777 = (
        arg0: {
            // 822 obf: bootstrap._mth
            method_1353: (arg0: number) => {
                method_1356: () => unknown;
                method_1355: () => { setPosition: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1357: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_1353(AudioNodeType.field_1316);
        if (var1_2 !== null && var1_2 != undefined) {
            const var2 = var1_2.method_1356();
            if (var2 != arg1) {
                var1_2.method_1355().setPosition(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1357(arg1);
            }
        }
    };
    var5.method_1372 = method_7777;
    const method_7778 = (
        arg0?: {
            // 822 obf: bootstrap._mth
            method_1353: (arg0: number) => {
                method_1356: () => unknown;
                method_1355: () => { setVelocity: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown };
                method_1357: (arg0: unknown[]) => void;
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
        const var1_2 = arg0.method_1353(AudioNodeType.field_1316);
        if (var1_2 !== undefined) {
            const var2 = var1_2.method_1356();
            if (var2 !== arg1) {
                var1_2.method_1355().setVelocity?.(arg1[0], arg1[1], arg1[2]);
                var1_2.method_1357(arg1);
            }
        }
    };
    var5.method_1373 = method_7778;
    const method_7779 = (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1355: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1353(AudioNodeType.field_1316);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1355().distanceModel = 'exponential';
        }
    };
    var5.method_1387 = method_7779;
    const method_7780 = (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1355: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1353(AudioNodeType.field_1316);
        if (var1_2 !== null && var1_2 !== undefined) {
            var1_2.method_1355().distanceModel = 'linear';
        }
    };
    var5.method_1374 = method_7780;
    const method_7781 = (arg0?: {
        // 822 obf: bootstrap._mth
        method_1353: (arg0: number) => { method_1355: () => { distanceModel: string } };
    }) => {
        if (!var1) {
            return;
        }
        if (arg0 === undefined) {
            return;
        }
        const var1_2 = arg0.method_1353(AudioNodeType.field_1316);
        if (var1_2 !== undefined && var1_2 !== undefined) {
            var1_2.method_1355().distanceModel = 'inverse';
        }
    };
    var5.method_1388 = method_7781;
    const method_7782 = (
        arg0: {
            // 822 obf: bootstrap._mth
            method_1353: (arg0: number) => {
                method_1355: () => { refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown };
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
        const var1_2 = arg0.method_1353(AudioNodeType.field_1316);
        if (var1_2 !== undefined) {
            (
                var1_2.method_1355() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    refDistance: {} | null;
                }
            ).refDistance = arg1;
            (
                var1_2.method_1355() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    maxDistance: {} | null;
                }
            ).maxDistance = arg2;
            (
                var1_2.method_1355() as ({ refDistance: unknown } | { maxDistance: unknown } | { rolloffFactor: unknown }) & {
                    rolloffFactor: unknown;
                }
            ).rolloffFactor = arg3;
        }
    };
    var5.method_1375 = method_7782;

    // 822 obf: bootstrap.bev._jwy
    var5.method_1364 = (
        arg0: {
            // 822 obf: bootstrap._mti
            method_1354: (
                arg0: number
            ) => { method_1356: () => number; method_1355: () => { gain: unknown }; method_1357: (arg0: number) => void }[];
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
        const var1_2 = arg0.method_1354(AudioNodeType.field_1325);
        if (var1_2.length > 0) {
            for (let var2 = 0; var2 < arg1.length; var2++) {
                const var3 = var1_2[var2].method_1356();
                if (var3 !== arg1[var2]) {
                    rampGain(
                        var1_2[var2].method_1355().gain as {
                            // 822 obf: bootstrap.value
                            value: unknown;

                            // 822 mapped synthetic member
                            cancelScheduledValues: (arg0: number) => void;

                            // 822 obf: bootstrap.setValueAtTime
                            setValueAtTime: (arg0: unknown, arg1: number) => void;

                            // 822 obf: bootstrap.linearRampToValueAtTime
                            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
                        },
                        arg1[var2],
                        arg3
                    );
                    var1_2[var2].method_1357(arg1[var2]);
                }
            }
        }
    };

    // 822 obf: bootstrap.bev._jxa
    var5.method_1370 = (arg0: {
        // 822 obf: bootstrap._mti
        method_1354: (arg0: number) => { method_1355: () => { gain: unknown } }[];
    }): number => {
        const var1 = arg0.method_1354(AudioNodeType.field_1317);
        const var2 = arg0.method_1354(AudioNodeType.field_1325);
        let var3 = 1;
        if (var1 !== undefined) {
            for (let var4 = 0; var4 < var1.length; var4++) {
                var3 *= (var1[var4].method_1355().gain as { value: number }).value;
            }
        }
        if (var2 !== undefined) {
            let var5 = 0;
            for (let var6 = 0; var6 < var2.length; var6++) {
                var5 += (var2[var6].method_1355().gain as { value: number }).value;
            }
            var5 /= var2.length;
            var3 *= var5;
        }
        return var3;
    };
    const method_7783 = () => {
        let var1_2: number;

        if (!var1) {
            return;
        }
        if (var8 != undefined) {
            var8.method_1316();
        }
        for (let var2_2 = 0; var2_2 < var7.length; var2_2++) {
            if (var7[var2_2].length > 0) {
                let var3: boolean | number = false;
                for (var1_2 = 0; var1_2 < var7[var2_2].length; var1_2++) {
                    var7[var2_2][var1_2].method_1316();
                    var3 = +var3 | +var7[var2_2][var1_2].method_1363();
                }
                if (var3) {
                    var7[var2_2].sort(method_7790);
                }
                const var4_2 = 3;
                let var5 = false;
                var1_2 = var7[var2_2].length - 1;
                while (var5 == false) {
                    const var6_2 = var7[var2_2][var1_2].method_1058();
                    const var7_2 = var7[var2_2][var1_2].method_1367();
                    if (var6_2 < 0) {
                        if (var7_2 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1312();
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
                        const var8_2 = var7[var2_2][var1_2].method_1058();
                        const var9 = var7[var2_2][var1_2].method_1367();
                        if (var9 === VoiceState.PLAYING) {
                            var7[var2_2][var1_2].method_1312();
                            var7[var2_2][var1_2].method_3();
                        }
                        var1_2--;
                    }
                }
            }
        }
        for (let index = 0; index < var6.length && active.size < decodeLimit; index++) {
            const request = var6[index];
            const voice = request.method_1197();
            if (active.has(voice)) {
                continue;
            }
            var6.splice(index--, 1);
            (active.set as ((arg0: typeof voice, arg1: typeof request) => ReturnType<typeof active.set>) & typeof active.set)(
                voice,
                request
            );
            void var2!
                .decodeAudioData(request.method_1199() as ArrayBuffer)
                .then(
                    (buffer: unknown) => {
                        if (var1) {
                            request.method_1200()(buffer);
                        }
                    },
                    (error: unknown) => {
                        if (var1) {
                            request.method_1201()?.(error);
                        }
                    }
                )
                .finally(() => active.delete(voice));
        }
    };
    var5.method_1389 = method_7783;
    const method_7784 = (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown): void => {
        const var1 = new AudioDecodeRequest();
        var1.method_1(arg0, arg1, arg2, arg3, arg4);
        (var6.push as ((arg0: typeof var1) => number) & typeof var6.push)(var1);
    };
    var5.decodeAudioData = method_7784;
    const method_7785 = (arg0: unknown): boolean => {
        for (let index = var6.length - 1; index >= 0; index--) {
            if (var6[index].method_1197() === arg0) {
                var6.splice(index, 1);
            }
        }
        return !active.has(arg0);
    };
    var5.method_1371 = method_7785;
    const method_7786 = (): number => {
        return active.size;
    };
    var5.method_1390 = method_7786;
    const gainRampSeconds = 0.005;
    function rampGain(
        gain: {
            // 822 obf: bootstrap.value
            value: unknown;

            // 822 mapped synthetic member
            cancelScheduledValues: (arg0: number) => void;

            // 822 obf: bootstrap.setValueAtTime
            setValueAtTime: (arg0: unknown, arg1: number) => void;

            // 822 obf: bootstrap.linearRampToValueAtTime
            linearRampToValueAtTime: (arg0: number, arg1: number) => void;
        },
        target: number,
        seconds = gainRampSeconds
    ): void {
        const time = method_7787();
        const current = gain.value;
        gain.cancelScheduledValues(time);
        gain.setValueAtTime(current, time);
        gain.linearRampToValueAtTime(target, time + Math.max(gainRampSeconds, seconds));
    }

    method_7787 = (): number => var2!.currentTime;
    var5.method_1336 = method_7787;
    const method_7788 = (arg0: unknown) => active.get(arg0)?.method_1198();
    var5.method_1379 = method_7788;
    const method_7789 = (arg0: unknown[], arg1: unknown[]): void => {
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
    var5.method_1391 = method_7789;
    method_7790 = (arg0, arg1): number => {
        const var1 = arg0.method_1058();
        const var2 = arg1.method_1058();
        return var2 - var1;
    };

    const method_7791 = (arg0: {
        // 822 obf: bootstrap._iuf
        field_1347: number;
        // 822 obf: bootstrap._iub
        field_1348: number[];
        // 822 obf: bootstrap._iuc
        field_1349: number;
        // 822 obf: bootstrap._iud
        field_1350: number[];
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
        decodeLimit = Math.max(1, arg0.field_1347 || 1);
        const options = { capture: true, signal: listeners.signal };
        for (const event of ['pointerdown', 'pointerup', 'keydown', 'pageshow', 'focus']) {
            window.addEventListener(event, resumeAudio, options);
        }
        document.addEventListener('visibilitychange', resumeAudio, options);
        var5.field_1352 = var2;
        const var1_2 = arg0.field_1348[AudioChannelConstants.field_1328];
        const var2_2 = arg0.field_1348[AudioChannelConstants.field_1329];
        const var3 = arg0.field_1348[AudioChannelConstants.field_1330];
        const var4 = AudioChannelConstants.field_1331 + arg0.field_1349;
        var7 = new Array<
            {
                method_1316: () => void;
                method_1363: () => number;
                method_1058: () => number;
                method_1367: () => number;
                method_1312: () => void;
                method_3: () => void;
                method_1368: () => number;
                method_1311: (arg0: unknown) => void;
                method_1: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1383: () => boolean;
                        releaseResources: () => unknown;
                        closeAudio: () => unknown;
                        method_1327: () => unknown;
                        method_1326: (arg0: unknown, arg1?: unknown) => unknown;
                        toRotationMat4: (arg0?: unknown) => unknown;
                        createPanner: () => unknown;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => unknown;
                        createChannelMerger: (arg0: number, arg1?: unknown) => unknown;
                        createGain: () => unknown;
                        method_1384: () => unknown;
                        method_1377: (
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
                        method_1376: (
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
                        method_1378: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown) => unknown;
                        method_1385: (arg0: unknown, arg1: unknown) => unknown;
                        method_1359: (arg0: unknown, arg1: number) => unknown;
                        method_1358: (arg0?: unknown) => boolean;
                        method_1360: (arg0?: unknown) => boolean | undefined;
                        method_1361: (arg0?: unknown) => boolean | undefined;
                        method_1351: (arg0?: AudioBuss) => unknown;
                        method_1339: (arg0: unknown, arg1: number) => unknown;
                        method_1337: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_1338: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1369: (arg0: unknown, arg1: number, arg2: number) => unknown;
                        method_1386: (arg0?: unknown) => unknown;
                        method_1365: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1366: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1372: (arg0: unknown, arg1: unknown) => unknown;
                        method_1373: (arg0?: unknown, arg1?: unknown) => unknown;
                        method_1387: (arg0?: unknown) => unknown;
                        method_1374: (arg0?: unknown) => unknown;
                        method_1388: (arg0?: unknown) => unknown;
                        method_1375: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => unknown;
                        method_1364: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number) => unknown;
                        method_1370: (arg0: unknown) => number;
                        method_1389: () => unknown;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        method_1371: (arg0: unknown) => boolean;
                        method_1390: () => number;
                        method_1336: () => number;
                        method_1379: (arg0: unknown) => unknown;
                        method_1391: (arg0: unknown, arg1: unknown) => unknown;
                        field_1352: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }[]
        >(var4);
        (var7[AudioChannelConstants.field_1328] as
            | NonNullable<typeof var7>[number]
            | {
                  // 822 obf: bootstrap._bul
                  method_1316: () => void;

                  // 822 obf: bootstrap._uhq
                  method_1363: () => number;

                  // 822 obf: bootstrap._dro
                  method_1058: () => number;

                  // 822 obf: bootstrap._uif
                  method_1367: () => number;

                  // 822 obf: bootstrap._pzd
                  method_1312: () => void;

                  // 822 obf: bootstrap._cwn
                  method_3: () => void;

                  // 822 obf: bootstrap._uig
                  method_1368: () => unknown;

                  // 822 obf: bootstrap._pzb
                  method_1311: (arg0: unknown) => void;

                  // 822 obf: bootstrap._bg
                  method_1: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1383: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1327: () => undefined;
                          method_1326: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1384: () => undefined;
                          method_1377: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1344: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1376: (
                              arg0: {
                                  // 822 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1344: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 822 obf: bootstrap._klc
                                  field_1343: unknown;
                                  // 822 obf: bootstrap._jvt
                                  field_1351: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1378: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 822 obf: bootstrap._fvx
                                  method_1355: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1385: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1359: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1358: (arg0?: {
                              method_1353: (arg0: unknown) => unknown;
                              method_1354: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1360: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1361: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1351: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1339: (arg0: { method_24: unknown }[], arg1: number) => undefined;
                          method_1337: (arg0?: { method_1355: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1338: (
                              arg0: {
                                  // 822 obf: bootstrap._fvx
                                  method_1355: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1369: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1386: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                          method_1365: (
                              arg0: { method_1354: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1366: (
                              arg0: { method_1353: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1372: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1373: (arg0?: { method_1353: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1387: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                          method_1374: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                          method_1388: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                          method_1375: (
                              arg0: { method_1353: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1364: (
                              arg0: { method_1354: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1370: (arg0: { method_1354: (arg0: unknown) => unknown }) => number;
                          method_1389: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1371: (arg0: unknown) => boolean;
                          method_1390: () => number;
                          method_1336: () => number;
                          method_1379: (arg0: unknown) => unknown;
                          method_1391: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1352: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 822 obf: bootstrap._bul
            method_1316: () => void;

            // 822 obf: bootstrap._uhq
            method_1363: () => number;

            // 822 obf: bootstrap._dro
            method_1058: () => number;

            // 822 obf: bootstrap._uif
            method_1367: () => number;

            // 822 obf: bootstrap._pzd
            method_1312: () => void;

            // 822 obf: bootstrap._cwn
            method_3: () => void;

            // 822 obf: bootstrap._uig
            method_1368: () => number;

            // 822 obf: bootstrap._pzb
            method_1311: (arg0: unknown) => void;

            // 822 obf: bootstrap._bg
            method_1: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1383: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1327: () => undefined;
                    method_1326: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1384: () => undefined;
                    method_1377: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1344: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1376: (
                        arg0: {
                            // 822 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1344: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 822 obf: bootstrap._klc
                            field_1343: unknown;
                            // 822 obf: bootstrap._jvt
                            field_1351: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1378: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 822 obf: bootstrap._fvx
                            method_1355: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1385: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1359: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1358: (arg0?: AudioNodeList) => boolean;
                    method_1360: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1361: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1351: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1339: (arg0: { method_24: unknown }[], arg1: number) => undefined;
                    method_1337: (arg0?: { method_1355: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1338: (
                        arg0: {
                            // 822 obf: bootstrap._fvx
                            method_1355: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1369: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1386: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                    method_1365: (
                        arg0: { method_1354: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1366: (
                        arg0: { method_1353: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1372: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1373: (arg0?: { method_1353: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1387: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                    method_1374: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                    method_1388: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                    method_1375: (
                        arg0: { method_1353: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1364: (
                        arg0: { method_1354: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1370: (arg0: { method_1354: (arg0: unknown) => unknown }) => number;
                    method_1389: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1371: (arg0: unknown) => boolean;
                    method_1390: () => number;
                    method_1336: () => number;
                    method_1379: (arg0: unknown) => unknown;
                    method_1391: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1352: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var1_2);
        (var7[AudioChannelConstants.field_1329] as
            | NonNullable<typeof var7>[number]
            | {
                  // 822 obf: bootstrap._bul
                  method_1316: () => void;

                  // 822 obf: bootstrap._uhq
                  method_1363: () => number;

                  // 822 obf: bootstrap._dro
                  method_1058: () => number;

                  // 822 obf: bootstrap._uif
                  method_1367: () => number;

                  // 822 obf: bootstrap._pzd
                  method_1312: () => void;

                  // 822 obf: bootstrap._cwn
                  method_3: () => void;

                  // 822 obf: bootstrap._uig
                  method_1368: () => unknown;

                  // 822 obf: bootstrap._pzb
                  method_1311: (arg0: unknown) => void;

                  // 822 obf: bootstrap._bg
                  method_1: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1383: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1327: () => undefined;
                          method_1326: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1384: () => undefined;
                          method_1377: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1344: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1376: (
                              arg0: {
                                  // 822 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1344: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 822 obf: bootstrap._klc
                                  field_1343: unknown;
                                  // 822 obf: bootstrap._jvt
                                  field_1351: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1378: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 822 obf: bootstrap._fvx
                                  method_1355: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1385: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1359: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1358: (arg0?: {
                              method_1353: (arg0: unknown) => unknown;
                              method_1354: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1360: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1361: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1351: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1339: (arg0: { method_24: unknown }[], arg1: number) => undefined;
                          method_1337: (arg0?: { method_1355: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1338: (
                              arg0: {
                                  // 822 obf: bootstrap._fvx
                                  method_1355: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1369: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1386: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                          method_1365: (
                              arg0: { method_1354: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1366: (
                              arg0: { method_1353: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1372: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1373: (arg0?: { method_1353: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1387: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                          method_1374: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                          method_1388: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                          method_1375: (
                              arg0: { method_1353: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1364: (
                              arg0: { method_1354: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1370: (arg0: { method_1354: (arg0: unknown) => unknown }) => number;
                          method_1389: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1371: (arg0: unknown) => boolean;
                          method_1390: () => number;
                          method_1336: () => number;
                          method_1379: (arg0: unknown) => unknown;
                          method_1391: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1352: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 822 obf: bootstrap._bul
            method_1316: () => void;

            // 822 obf: bootstrap._uhq
            method_1363: () => number;

            // 822 obf: bootstrap._dro
            method_1058: () => number;

            // 822 obf: bootstrap._uif
            method_1367: () => number;

            // 822 obf: bootstrap._pzd
            method_1312: () => void;

            // 822 obf: bootstrap._cwn
            method_3: () => void;

            // 822 obf: bootstrap._uig
            method_1368: () => number;

            // 822 obf: bootstrap._pzb
            method_1311: (arg0: unknown) => void;

            // 822 obf: bootstrap._bg
            method_1: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1383: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1327: () => undefined;
                    method_1326: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1384: () => undefined;
                    method_1377: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1344: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1376: (
                        arg0: {
                            // 822 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1344: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 822 obf: bootstrap._klc
                            field_1343: unknown;
                            // 822 obf: bootstrap._jvt
                            field_1351: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1378: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 822 obf: bootstrap._fvx
                            method_1355: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1385: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1359: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1358: (arg0?: AudioNodeList) => boolean;
                    method_1360: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1361: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1351: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1339: (arg0: { method_24: unknown }[], arg1: number) => undefined;
                    method_1337: (arg0?: { method_1355: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1338: (
                        arg0: {
                            // 822 obf: bootstrap._fvx
                            method_1355: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1369: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1386: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                    method_1365: (
                        arg0: { method_1354: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1366: (
                        arg0: { method_1353: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1372: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1373: (arg0?: { method_1353: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1387: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                    method_1374: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                    method_1388: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                    method_1375: (
                        arg0: { method_1353: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1364: (
                        arg0: { method_1354: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1370: (arg0: { method_1354: (arg0: unknown) => unknown }) => number;
                    method_1389: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1371: (arg0: unknown) => boolean;
                    method_1390: () => number;
                    method_1336: () => number;
                    method_1379: (arg0: unknown) => unknown;
                    method_1391: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1352: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var2_2);
        (var7[AudioChannelConstants.field_1330] as
            | NonNullable<typeof var7>[number]
            | {
                  // 822 obf: bootstrap._bul
                  method_1316: () => void;

                  // 822 obf: bootstrap._uhq
                  method_1363: () => number;

                  // 822 obf: bootstrap._dro
                  method_1058: () => number;

                  // 822 obf: bootstrap._uif
                  method_1367: () => number;

                  // 822 obf: bootstrap._pzd
                  method_1312: () => void;

                  // 822 obf: bootstrap._cwn
                  method_3: () => void;

                  // 822 obf: bootstrap._uig
                  method_1368: () => unknown;

                  // 822 obf: bootstrap._pzb
                  method_1311: (arg0: unknown) => void;

                  // 822 obf: bootstrap._bg
                  method_1: (
                      arg0: number,
                      arg1: number,
                      arg2: {
                          method_1383: () => boolean;
                          releaseResources: () => void;
                          closeAudio: () => void;
                          method_1327: () => undefined;
                          method_1326: (arg0: unknown, arg1?: unknown) => undefined;
                          toRotationMat4: (arg0?: unknown) => undefined;
                          createPanner: () => undefined;
                          createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                          createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                          createGain: () => undefined;
                          method_1384: () => undefined;
                          method_1377: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1344: () => unknown },
                              arg8: unknown,
                              arg9: unknown,
                              arg10: unknown
                          ) => null | undefined;
                          method_1376: (
                              arg0: {
                                  // 822 obf: bootstrap.numberOfChannels
                                  numberOfChannels: number;
                              },
                              arg1: unknown,
                              arg2: number,
                              arg3: unknown,
                              arg4: boolean,
                              arg5: unknown,
                              arg6: unknown,
                              arg7: { method_1344: () => unknown },
                              arg8: unknown,
                              arg9: {
                                  // 822 obf: bootstrap._klc
                                  field_1343: unknown;
                                  // 822 obf: bootstrap._jvt
                                  field_1351: number;
                              },
                              arg10: unknown,
                              arg11: unknown,
                              arg12?: unknown,
                              arg13?: unknown,
                              arg14?: unknown
                          ) => undefined;
                          method_1378: (
                              arg0: unknown,
                              arg1: unknown,
                              arg2: unknown,
                              arg3: {
                                  // 822 obf: bootstrap._fvx
                                  method_1355: () => unknown;
                              },
                              arg4: unknown,
                              arg5: unknown
                          ) => undefined;
                          method_1385: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                          method_1359: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number) => undefined;
                          method_1358: (arg0?: {
                              method_1353: (arg0: unknown) => unknown;
                              method_1354: (arg0: unknown) => unknown;
                          }) => boolean;
                          method_1360: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1361: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                          method_1351: (arg0?: AudioBuss) => unknown[] | undefined;
                          method_1339: (arg0: { method_24: unknown }[], arg1: number) => undefined;
                          method_1337: (arg0?: { method_1355: unknown }[], arg1?: AudioBuss) => undefined;
                          method_1338: (
                              arg0: {
                                  // 822 obf: bootstrap._fvx
                                  method_1355: () => unknown;
                              },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => void;
                          method_1369: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                          method_1386: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                          method_1365: (
                              arg0: { method_1354: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1366: (
                              arg0: { method_1353: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1372: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                          method_1373: (arg0?: { method_1353: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                          method_1387: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                          method_1374: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                          method_1388: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                          method_1375: (
                              arg0: { method_1353: (arg0: unknown) => unknown },
                              arg1: unknown,
                              arg2: unknown,
                              arg3: unknown
                          ) => undefined;
                          method_1364: (
                              arg0: { method_1354: (arg0: unknown) => unknown },
                              arg1: number[],
                              arg2: unknown,
                              arg3: number
                          ) => undefined;
                          method_1370: (arg0: { method_1354: (arg0: unknown) => unknown }) => number;
                          method_1389: () => undefined;
                          decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                          method_1371: (arg0: unknown) => boolean;
                          method_1390: () => number;
                          method_1336: () => number;
                          method_1379: (arg0: unknown) => unknown;
                          method_1391: (arg0: unknown[], arg1: unknown[]) => void;
                          field_1352: AudioContext | undefined;
                      },
                      arg3: boolean
                  ) => void;
              }[]) = new Array<{
            // 822 obf: bootstrap._bul
            method_1316: () => void;

            // 822 obf: bootstrap._uhq
            method_1363: () => number;

            // 822 obf: bootstrap._dro
            method_1058: () => number;

            // 822 obf: bootstrap._uif
            method_1367: () => number;

            // 822 obf: bootstrap._pzd
            method_1312: () => void;

            // 822 obf: bootstrap._cwn
            method_3: () => void;

            // 822 obf: bootstrap._uig
            method_1368: () => number;

            // 822 obf: bootstrap._pzb
            method_1311: (arg0: unknown) => void;

            // 822 obf: bootstrap._bg
            method_1: (
                arg0: number,
                arg1: number,
                arg2: {
                    method_1383: () => boolean;
                    releaseResources: () => void;
                    closeAudio: () => void;
                    method_1327: () => undefined;
                    method_1326: (arg0: unknown, arg1?: unknown) => undefined;
                    toRotationMat4: (arg0?: unknown) => undefined;
                    createPanner: () => undefined;
                    createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                    createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                    createGain: () => undefined;
                    method_1384: () => undefined;
                    method_1377: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1344: () => unknown },
                        arg8: unknown,
                        arg9: unknown,
                        arg10: number
                    ) => null | undefined;
                    method_1376: (
                        arg0: {
                            // 822 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;
                        },
                        arg1: unknown,
                        arg2: number,
                        arg3: unknown,
                        arg4: boolean,
                        arg5: number,
                        arg6: number,
                        arg7: { method_1344: () => unknown },
                        arg8: unknown,
                        arg9: {
                            // 822 obf: bootstrap._klc
                            field_1343: unknown;
                            // 822 obf: bootstrap._jvt
                            field_1351: number;
                        },
                        arg10: number,
                        arg11: unknown,
                        arg12?: unknown,
                        arg13?: unknown,
                        arg14?: unknown
                    ) => undefined;
                    method_1378: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: unknown,
                        arg3: {
                            // 822 obf: bootstrap._fvx
                            method_1355: () => unknown;
                        },
                        arg4: unknown,
                        arg5: unknown
                    ) => undefined;
                    method_1385: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                    method_1359: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number) => undefined;
                    method_1358: (arg0?: AudioNodeList) => boolean;
                    method_1360: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1361: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                    method_1351: (arg0?: AudioBuss) => unknown[] | undefined;
                    method_1339: (arg0: { method_24: unknown }[], arg1: number) => undefined;
                    method_1337: (arg0?: { method_1355: unknown }[], arg1?: AudioBuss) => undefined;
                    method_1338: (
                        arg0: {
                            // 822 obf: bootstrap._fvx
                            method_1355: () => unknown;
                        },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => void;
                    method_1369: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                    method_1386: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                    method_1365: (
                        arg0: { method_1354: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1366: (
                        arg0: { method_1353: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1372: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                    method_1373: (arg0?: { method_1353: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                    method_1387: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                    method_1374: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                    method_1388: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                    method_1375: (
                        arg0: { method_1353: (arg0: unknown) => unknown },
                        arg1: unknown,
                        arg2: unknown,
                        arg3: unknown
                    ) => undefined;
                    method_1364: (
                        arg0: { method_1354: (arg0: unknown) => unknown },
                        arg1: number[],
                        arg2: unknown,
                        arg3: number
                    ) => undefined;
                    method_1370: (arg0: { method_1354: (arg0: unknown) => unknown }) => number;
                    method_1389: () => undefined;
                    decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                    method_1371: (arg0: unknown) => boolean;
                    method_1390: () => number;
                    method_1336: () => number;
                    method_1379: (arg0: unknown) => unknown;
                    method_1391: (arg0: unknown[], arg1: unknown[]) => void;
                    field_1352: AudioContext | undefined;
                },
                arg3: boolean
            ) => void;
        }>(var3);
        for (let var5_2 = 0; var5_2 < arg0.field_1349; var5_2++) {
            (var7[AudioChannelConstants.field_1331 + var5_2] as
                | NonNullable<typeof var7>[number]
                | {
                      // 822 obf: bootstrap._bul
                      method_1316: () => void;

                      // 822 obf: bootstrap._uhq
                      method_1363: () => number;

                      // 822 obf: bootstrap._dro
                      method_1058: () => number;

                      // 822 obf: bootstrap._uif
                      method_1367: () => number;

                      // 822 obf: bootstrap._pzd
                      method_1312: () => void;

                      // 822 obf: bootstrap._cwn
                      method_3: () => void;

                      // 822 obf: bootstrap._uig
                      method_1368: () => unknown;

                      // 822 obf: bootstrap._pzb
                      method_1311: (arg0: unknown) => void;

                      // 822 obf: bootstrap._bg
                      method_1: (
                          arg0: number,
                          arg1: number,
                          arg2: {
                              method_1383: () => boolean;
                              releaseResources: () => void;
                              closeAudio: () => void;
                              method_1327: () => undefined;
                              method_1326: (arg0: unknown, arg1?: unknown) => undefined;
                              toRotationMat4: (arg0?: unknown) => undefined;
                              createPanner: () => undefined;
                              createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                              createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                              createGain: () => undefined;
                              method_1384: () => undefined;
                              method_1377: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: boolean,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_1344: () => unknown },
                                  arg8: unknown,
                                  arg9: unknown,
                                  arg10: unknown
                              ) => null | undefined;
                              method_1376: (
                                  arg0: {
                                      // 822 obf: bootstrap.numberOfChannels
                                      numberOfChannels: number;
                                  },
                                  arg1: unknown,
                                  arg2: number,
                                  arg3: unknown,
                                  arg4: boolean,
                                  arg5: unknown,
                                  arg6: unknown,
                                  arg7: { method_1344: () => unknown },
                                  arg8: unknown,
                                  arg9: {
                                      // 822 obf: bootstrap._klc
                                      field_1343: unknown;
                                      // 822 obf: bootstrap._jvt
                                      field_1351: number;
                                  },
                                  arg10: unknown,
                                  arg11: unknown,
                                  arg12?: unknown,
                                  arg13?: unknown,
                                  arg14?: unknown
                              ) => undefined;
                              method_1378: (
                                  arg0: unknown,
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: {
                                      // 822 obf: bootstrap._fvx
                                      method_1355: () => unknown;
                                  },
                                  arg4: unknown,
                                  arg5: unknown
                              ) => undefined;
                              method_1385: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                              method_1359: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number) => undefined;
                              method_1358: (arg0?: {
                                  method_1353: (arg0: unknown) => unknown;
                                  method_1354: (arg0: unknown) => unknown;
                              }) => boolean;
                              method_1360: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1361: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                              method_1351: (arg0?: AudioBuss) => unknown[] | undefined;
                              method_1339: (arg0: { method_24: unknown }[], arg1: number) => undefined;
                              method_1337: (arg0?: { method_1355: unknown }[], arg1?: AudioBuss) => undefined;
                              method_1338: (
                                  arg0: {
                                      // 822 obf: bootstrap._fvx
                                      method_1355: () => unknown;
                                  },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => void;
                              method_1369: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                              method_1386: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                              method_1365: (
                                  arg0: { method_1354: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1366: (
                                  arg0: { method_1353: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1372: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                              method_1373: (arg0?: { method_1353: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                              method_1387: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                              method_1374: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                              method_1388: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                              method_1375: (
                                  arg0: { method_1353: (arg0: unknown) => unknown },
                                  arg1: unknown,
                                  arg2: unknown,
                                  arg3: unknown
                              ) => undefined;
                              method_1364: (
                                  arg0: { method_1354: (arg0: unknown) => unknown },
                                  arg1: number[],
                                  arg2: unknown,
                                  arg3: number
                              ) => undefined;
                              method_1370: (arg0: { method_1354: (arg0: unknown) => unknown }) => number;
                              method_1389: () => undefined;
                              decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                              method_1371: (arg0: unknown) => boolean;
                              method_1390: () => number;
                              method_1336: () => number;
                              method_1379: (arg0: unknown) => unknown;
                              method_1391: (arg0: unknown[], arg1: unknown[]) => void;
                              field_1352: AudioContext | undefined;
                          },
                          arg3: boolean
                      ) => void;
                  }[]) = new Array<{
                // 822 obf: bootstrap._bul
                method_1316: () => void;

                // 822 obf: bootstrap._uhq
                method_1363: () => number;

                // 822 obf: bootstrap._dro
                method_1058: () => number;

                // 822 obf: bootstrap._uif
                method_1367: () => number;

                // 822 obf: bootstrap._pzd
                method_1312: () => void;

                // 822 obf: bootstrap._cwn
                method_3: () => void;

                // 822 obf: bootstrap._uig
                method_1368: () => number;

                // 822 obf: bootstrap._pzb
                method_1311: (arg0: unknown) => void;

                // 822 obf: bootstrap._bg
                method_1: (
                    arg0: number,
                    arg1: number,
                    arg2: {
                        method_1383: () => boolean;
                        releaseResources: () => void;
                        closeAudio: () => void;
                        method_1327: () => undefined;
                        method_1326: (arg0: unknown, arg1?: unknown) => undefined;
                        toRotationMat4: (arg0?: unknown) => undefined;
                        createPanner: () => undefined;
                        createChannelSplitter: (arg0: number, arg1?: unknown) => undefined;
                        createChannelMerger: (arg0: number, arg1?: unknown) => undefined;
                        createGain: () => undefined;
                        method_1384: () => undefined;
                        method_1377: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: boolean,
                            arg5: number,
                            arg6: number,
                            arg7: { method_1344: () => unknown },
                            arg8: unknown,
                            arg9: unknown,
                            arg10: number
                        ) => null | undefined;
                        method_1376: (
                            arg0: {
                                // 822 obf: bootstrap.numberOfChannels
                                numberOfChannels: number;
                            },
                            arg1: unknown,
                            arg2: number,
                            arg3: unknown,
                            arg4: boolean,
                            arg5: number,
                            arg6: number,
                            arg7: { method_1344: () => unknown },
                            arg8: unknown,
                            arg9: {
                                // 822 obf: bootstrap._klc
                                field_1343: unknown;
                                // 822 obf: bootstrap._jvt
                                field_1351: number;
                            },
                            arg10: number,
                            arg11: unknown,
                            arg12?: unknown,
                            arg13?: unknown,
                            arg14?: unknown
                        ) => undefined;
                        method_1378: (
                            arg0: unknown,
                            arg1: unknown,
                            arg2: unknown,
                            arg3: {
                                // 822 obf: bootstrap._fvx
                                method_1355: () => unknown;
                            },
                            arg4: unknown,
                            arg5: unknown
                        ) => undefined;
                        method_1385: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown) => undefined;
                        method_1359: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number) => undefined;
                        method_1358: (arg0?: AudioNodeList) => boolean;
                        method_1360: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1361: (arg0?: { method_1353: (arg0: unknown) => unknown }) => boolean | undefined;
                        method_1351: (arg0?: AudioBuss) => unknown[] | undefined;
                        method_1339: (arg0: { method_24: unknown }[], arg1: number) => undefined;
                        method_1337: (arg0?: { method_1355: unknown }[], arg1?: AudioBuss) => undefined;
                        method_1338: (
                            arg0: {
                                // 822 obf: bootstrap._fvx
                                method_1355: () => unknown;
                            },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => void;
                        method_1369: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: number, arg2: number) => undefined;
                        method_1386: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                        method_1365: (
                            arg0: { method_1354: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1366: (
                            arg0: { method_1353: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1372: (arg0: { method_1353: (arg0: unknown) => unknown }, arg1: unknown[]) => undefined;
                        method_1373: (arg0?: { method_1353: (arg0: unknown) => unknown }, arg1?: unknown[]) => undefined;
                        method_1387: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                        method_1374: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                        method_1388: (arg0?: { method_1353: (arg0: unknown) => unknown }) => undefined;
                        method_1375: (
                            arg0: { method_1353: (arg0: unknown) => unknown },
                            arg1: unknown,
                            arg2: unknown,
                            arg3: unknown
                        ) => undefined;
                        method_1364: (
                            arg0: { method_1354: (arg0: unknown) => unknown },
                            arg1: number[],
                            arg2: unknown,
                            arg3: number
                        ) => undefined;
                        method_1370: (arg0: { method_1354: (arg0: unknown) => unknown }) => number;
                        method_1389: () => undefined;
                        decodeAudioData: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => void;
                        method_1371: (arg0: unknown) => boolean;
                        method_1390: () => number;
                        method_1336: () => number;
                        method_1379: (arg0: unknown) => unknown;
                        method_1391: (arg0: unknown[], arg1: unknown[]) => void;
                        field_1352: AudioContext | undefined;
                    },
                    arg3: boolean
                ) => void;
            }>(arg0.field_1350[var5_2]);
        }
        for (let var6 = 0; var6 < var4; var6++) {
            const var7_2 = var7[var6];
            for (let var8_2 = 0; var8_2 < var7_2.length; var8_2++) {
                let var9 = var6;
                if (var9 >= AudioChannelConstants.field_1331) {
                    var9 = AudioChannelConstants.field_1332;
                }
                (var7_2[var8_2] as NonNullable<typeof var7_2>[number] | VoiceInstance) = VoiceInstance();
                (var7_2[var8_2].method_1 as (arg0: number, arg1: number, arg2: typeof var5, arg3: boolean) => void)(3, var9, var5, false);
            }
        }
        var1 = true;
    };
    if (arg0.field_1346 !== undefined) {
        method_7791(arg0.field_1346);
    }
    return var5;
};
