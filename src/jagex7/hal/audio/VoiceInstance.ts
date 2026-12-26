import type { AudioBuss } from './AudioBuss';
import { Packet } from '../../bytepacking/Packet';
import { AudioChannelConstants } from './AudioChannelConstants';
import { AudioNodeType } from './AudioNodeType';
import { PlaybackState } from './PlaybackState';
import { VoiceState } from './VoiceState';

// 855 obf: bootstrap.sl
export interface VoiceInstance {
    // 855 obf: bootstrap.sl._bg
    method_1: (
        arg0: number,
        arg1: number,
        arg2: {
            // 855 obf: bootstrap._jzt
            method_1411: (arg0: { method_1412: (arg0: number) => { method_1336: unknown } } | undefined) => unknown;

            // 855 obf: bootstrap._kay
            method_1392: () => number;

            // 855 obf: bootstrap._jzr
            method_1413: (arg0: unknown, arg1: number) => void;

            // 855 obf: bootstrap._jzu
            method_1414: (arg0: { method_1412: (arg0: number) => { method_1336: unknown } } | undefined) => boolean;

            // 855 obf: bootstrap._jzv
            method_1415: (arg0: { method_1412: (arg0: number) => { method_1336: unknown } } | undefined) => boolean;

            // 855 obf: bootstrap.decodeAudioData
            decodeAudioData: (
                arg0: VoiceInstance,
                arg1: boolean | ArrayBuffer,
                arg2:
                    | ArrayBuffer
                    | ((arg0: {
                          // 855 obf: bootstrap.length
                          length: number;
                          // 855 obf: bootstrap.sampleRate
                          sampleRate: number;
                          // 855 obf: bootstrap.duration
                          duration: number;
                          // 855 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;

                          // 855 obf: bootstrap.getChannelData
                          getChannelData: (arg0: number) => unknown;
                      }) => void),
                arg3:
                    | ((arg0: {
                          // 855 obf: bootstrap.length
                          length: number;
                          // 855 obf: bootstrap.sampleRate
                          sampleRate: number;
                          // 855 obf: bootstrap.duration
                          duration: number;
                          // 855 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;

                          // 855 obf: bootstrap.getChannelData
                          getChannelData: (arg0: number) => unknown;
                      }) => void)
                    | (() => void),
                arg4?: () => void
            ) => void;

            // 855 obf: bootstrap._kac
            method_1436: (arg0: { method_1412: (arg0: number) => { method_1336: unknown } } | undefined, arg1: number) => void;

            // 855 obf: bootstrap._kau
            method_1437: (arg0: { method_1412: (arg0: number) => { method_1336: () => unknown } } | undefined) => number;

            // 855 obf: bootstrap._kav
            method_1438: (arg0: VoiceInstance) => unknown;

            // 855 obf: bootstrap._kai
            method_1439: (arg0: undefined, arg1: undefined) => void;

            // 855 obf: bootstrap._kak
            method_1440: (arg0: undefined, arg1: undefined) => void;

            // 855 obf: bootstrap._kao
            method_1441: (arg0: undefined) => void;

            // 855 obf: bootstrap._kas
            method_1442: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void;
            // 855 obf: bootstrap._kat
            method_1430: unknown;
            // 855 obf: bootstrap._kaf
            method_1431: unknown;
            // 855 obf: bootstrap._kah
            method_1432: unknown;

            // 855 obf: bootstrap._jzm
            method_1443: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: boolean,
                arg5: number,
                arg6: number,
                arg7: { method_1405: () => number } | undefined,
                arg8: number,
                arg9: {
                    field_1656: undefined;
                    setPosition: unknown;
                    setVelocity: unknown;
                    method_1430: unknown;
                    field_1657: boolean;
                    field_1658: number;
                    field_1659: number;
                    field_1660: number;
                    method_1431: unknown;
                    method_1432: unknown;
                    field_1661: unknown;
                },
                arg10: number,
                arg11: boolean,
                arg12: number,
                arg13: number,
                arg14: number
            ) => unknown;

            // 855 obf: bootstrap._jzj
            method_1444: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: boolean,
                arg5: number,
                arg6: number,
                arg7: { method_1405: () => number } | undefined,
                arg8: number,
                arg9: boolean,
                arg10: number
            ) => unknown;

            // 855 obf: bootstrap._jzo
            method_1445: (
                arg0: number,
                arg1: number,
                arg2: (arg0: { outputBuffer: { numberOfChannels: number; getChannelData: (arg0: unknown) => unknown } }) => void,
                arg3: { method_1405: () => number } | undefined,
                arg4: number,
                arg5: boolean
            ) => { method_1412: (arg0: number) => { method_1336: () => unknown } };

            // 855 obf: bootstrap._kba
            method_1446: (arg0: VoiceInstance) => boolean;
        },
        arg3: boolean
    ) => boolean;

    // 855 obf: bootstrap.sl._gis
    releaseResources: () => void;

    // 855 obf: bootstrap.sl._qix
    method_1416: () => boolean;

    // 855 obf: bootstrap.sl._uue
    method_1417: (
        arg0: ArrayBuffer | null | undefined,
        arg1: ((arg0: number) => ArrayBuffer | null | undefined) | undefined,
        arg2: AudioBuss,
        arg3: number,
        arg4: boolean,
        arg5: boolean,
        arg6: number,
        arg7: number
    ) => boolean | undefined;

    // 855 obf: bootstrap.sl._qhs
    method_1418: (arg0: number, arg1?: number) => void;

    // 855 obf: bootstrap.sl.start
    start: () => void;

    // 855 obf: bootstrap.sl._uug
    method_1419: () => void;

    // 855 obf: bootstrap.sl._uuh
    method_1420: () => void;

    // 855 obf: bootstrap.sl._uuj
    method_1421: () => void;

    // 855 obf: bootstrap.sl._qir
    method_1422: () => void;

    // 855 obf: bootstrap.sl._qip
    method_1423: (arg0: {
        // 855 obf: bootstrap._qhr
        method_1424: () =>
            | { method_1447: (arg0: number) => unknown }
            | {
                  method_1448: (
                      arg0: number,
                      arg1: {
                          length: number;
                          sampleRate: number;
                          duration: number;
                          numberOfChannels: number;
                          getChannelData: (arg0: unknown) => unknown;
                      }
                  ) => void;
              };
    }) => void;

    // 855 obf: bootstrap.sl._cwi
    method_3: () => void;

    // 855 obf: bootstrap.sl._ic
    method_1053: () => boolean;

    // 855 obf: bootstrap.sl._uum
    method_1425: () => boolean;

    // 855 obf: bootstrap.sl._uuo
    method_1426: () => { method_1424: () => { method_1447: unknown } | { method_1448: unknown } } | undefined;

    // 855 obf: bootstrap.sl._dos
    method_235: () => number;

    // 855 obf: bootstrap.sl._uuq
    method_1427: () => boolean;

    // 855 obf: bootstrap.sl._qiw
    method_1428: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 855 obf: bootstrap.sl._bub
    method_1407: () => void;

    // 855 obf: bootstrap.sl._qia
    method_1429: (
        arg0:
            | ((
                  arg0: undefined,
                  arg1: undefined,
                  arg2: {
                      field_1656: undefined;
                      setPosition: unknown;
                      setVelocity: unknown;
                      method_1430: unknown;
                      field_1657: boolean;
                      field_1658: number;
                      field_1659: number;
                      field_1660: number;
                      method_1431: unknown;
                      method_1432: unknown;
                      field_1661: unknown;
                  }
              ) => unknown)
            | undefined,
        arg1: {
            field_1656: undefined;
            setPosition: unknown;
            setVelocity: unknown;
            method_1430: unknown;
            field_1657: boolean;
            field_1658: number;
            field_1659: number;
            field_1660: number;
            method_1431: unknown;
            method_1432: unknown;
            field_1661: unknown;
        }
    ) => void;

    // 855 obf: bootstrap.sl._ogu
    method_82: () => VoiceInstanceFlag;

    // 855 obf: bootstrap.sl._uvc
    method_1433: () => number;

    // 855 obf: bootstrap.sl._uvd
    method_1434: () => number;

    // 855 obf: bootstrap.sl.setPosition
    setPosition: (arg0: unknown) => void;

    // 855 obf: bootstrap.sl.setVelocity
    setVelocity: (arg0: unknown) => void;

    // 855 obf: bootstrap.sl._qif
    method_1435: (arg0: number, arg1: number) => void;
}

// 855 mapped synthetic type
type VoiceInstanceFlag = boolean | (() => VoiceInstanceFlag);

// 855 obf: bootstrap.sl.a
// 855 obf: bootstrap.sl
export const VoiceInstance = () => {
    let method_7647: () => void;
    let method_7649: () => void;
    let method_7656: () => void;
    let method_7661: (arg0: unknown) => void;
    let method_7664: (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: { method_1405: () => number } | undefined,
        arg7: number,
        arg8: number
    ) =>
        | {
              // 855 obf: bootstrap._myo
              method_1412: (
                  arg0: number
              ) => { method_1336: () => { onended: (arg0: unknown) => unknown } } | { method_1336: () => { field_1662: number } };
          }
        | undefined;
    let method_7665: (
        arg0: number,
        arg1: number,
        arg2: (arg0: {
            // 855 obf: bootstrap.outputBuffer
            outputBuffer: { numberOfChannels: number; getChannelData: (arg0: number) => unknown };
        }) => void,
        arg3: { method_1405: () => number } | undefined,
        arg4: number
    ) => void;
    let method_7666: (arg0: number, arg1: number, arg2: number) => number;
    let method_7667: (
        arg0: {
            // 855 obf: bootstrap.length
            length: number;
            // 855 obf: bootstrap.sampleRate
            sampleRate: number;
            // 855 obf: bootstrap.duration
            duration: number;
            // 855 obf: bootstrap.numberOfChannels
            numberOfChannels: number;

            // 855 obf: bootstrap.getChannelData
            getChannelData: (arg0: number) => unknown;
        },
        arg1: number | undefined,
        arg2?: boolean,
        arg3?: boolean
    ) => void;
    let method_7668: () => void;
    let method_7672: () => boolean;

    let method_7669: VoiceInstanceFlag;

    const var13 = true;
    method_7669 = false;
    let var14: number = AudioChannelConstants.field_602;
    let var15: number = VoiceState.field_1650;
    let var16:
        | {
              // 855 obf: bootstrap._jzt
              method_1411: (arg0: { method_1412: (arg0: number) => { method_1336: unknown } } | undefined) => unknown;

              // 855 obf: bootstrap._kay
              method_1392: () => number;

              // 855 obf: bootstrap._jzr
              method_1413: (arg0: unknown, arg1: number) => void;

              // 855 obf: bootstrap._jzu
              method_1414: (arg0: { method_1412: (arg0: number) => { method_1336: unknown } } | undefined) => boolean;

              // 855 obf: bootstrap._jzv
              method_1415: (arg0: { method_1412: (arg0: number) => { method_1336: unknown } } | undefined) => boolean;

              // 855 obf: bootstrap.decodeAudioData
              decodeAudioData: (
                  arg0: VoiceInstance,
                  arg1: boolean | ArrayBuffer,
                  arg2:
                      | ArrayBuffer
                      | ((arg0: {
                            // 855 obf: bootstrap.length
                            length: number;
                            // 855 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 855 obf: bootstrap.duration
                            duration: number;
                            // 855 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 855 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }) => void),
                  arg3:
                      | ((arg0: {
                            // 855 obf: bootstrap.length
                            length: number;
                            // 855 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 855 obf: bootstrap.duration
                            duration: number;
                            // 855 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 855 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }) => void)
                      | (() => void),
                  arg4?: () => void
              ) => void;

              // 855 obf: bootstrap._kac
              method_1436: (arg0: { method_1412: (arg0: number) => { method_1336: unknown } } | undefined, arg1: number) => void;

              // 855 obf: bootstrap._kau
              method_1437: (arg0: { method_1412: (arg0: number) => { method_1336: () => unknown } } | undefined) => number;

              // 855 obf: bootstrap._kav
              method_1438: (arg0: VoiceInstance) => unknown;

              // 855 obf: bootstrap._kai
              method_1439: (arg0: undefined, arg1: undefined) => void;

              // 855 obf: bootstrap._kak
              method_1440: (arg0: undefined, arg1: undefined) => void;

              // 855 obf: bootstrap._kao
              method_1441: (arg0: undefined) => void;

              // 855 obf: bootstrap._kas
              method_1442: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void;
              // 855 obf: bootstrap._kat
              method_1430: unknown;
              // 855 obf: bootstrap._kaf
              method_1431: unknown;
              // 855 obf: bootstrap._kah
              method_1432: unknown;

              // 855 obf: bootstrap._jzm
              method_1443: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: number,
                  arg6: number,
                  arg7: { method_1405: () => number } | undefined,
                  arg8: number,
                  arg9: {
                      field_1656: undefined;
                      setPosition: unknown;
                      setVelocity: unknown;
                      method_1430: unknown;
                      field_1657: boolean;
                      field_1658: number;
                      field_1659: number;
                      field_1660: number;
                      method_1431: unknown;
                      method_1432: unknown;
                      field_1661: unknown;
                  },
                  arg10: number,
                  arg11: boolean,
                  arg12: number,
                  arg13: number,
                  arg14: number
              ) => unknown;

              // 855 obf: bootstrap._jzj
              method_1444: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: number,
                  arg6: number,
                  arg7: { method_1405: () => number } | undefined,
                  arg8: number,
                  arg9: boolean,
                  arg10: number
              ) => unknown;

              // 855 obf: bootstrap._jzo
              method_1445: (
                  arg0: number,
                  arg1: number,
                  arg2: (arg0: { outputBuffer: { numberOfChannels: number; getChannelData: (arg0: unknown) => unknown } }) => void,
                  arg3: { method_1405: () => number } | undefined,
                  arg4: number,
                  arg5: boolean
              ) => { method_1412: (arg0: number) => { method_1336: () => unknown } };

              // 855 obf: bootstrap._kba
              method_1446: (arg0: VoiceInstance) => boolean;
          }
        | undefined = undefined;
    let var17: ArrayBuffer | null | undefined;
    let var18: ((arg0: number) => ArrayBuffer | null | undefined) | undefined;
    let var19: number;
    let var20: number;
    let var21: number;
    let var22: number;
    let var23: number;
    let var24: number;
    let var25: boolean;
    let var26: number;
    let var27: number;
    let var28: number;
    let var29: number;
    let var30: number;
    let var31:
        | {
              // 855 obf: bootstrap._ohh
              method_1405: () => number;
          }
        | undefined;
    let var32: boolean;
    let var33:
        | ((
              arg0: undefined,
              arg1: undefined,
              arg2: {
                  field_1656: undefined;
                  setPosition: unknown;
                  setVelocity: unknown;
                  method_1430: unknown;
                  field_1657: boolean;
                  field_1658: number;
                  field_1659: number;
                  field_1660: number;
                  method_1431: unknown;
                  method_1432: unknown;
                  field_1661: unknown;
              }
          ) => unknown)
        | undefined;
    let var34: {
        // 855 obf: bootstrap._uus
        field_1656: unknown;
        // 855 obf: bootstrap.setPosition
        setPosition: unknown;
        // 855 obf: bootstrap.setVelocity
        setVelocity: unknown;
        // 855 obf: bootstrap._kat
        method_1430: unknown;
        // 855 obf: bootstrap._uuu
        field_1657: boolean;
        // 855 obf: bootstrap._uuv
        field_1658: number;
        // 855 obf: bootstrap._uuw
        field_1659: number;
        // 855 obf: bootstrap._uux
        field_1660: number;
        // 855 obf: bootstrap._kaf
        method_1431: unknown;
        // 855 obf: bootstrap._kah
        method_1432: unknown;
        // 855 obf: bootstrap._kpw
        field_1661: unknown;
    };
    let var35: unknown;
    let var36: unknown;
    let var37: number;
    let var38: number;
    let var39: number;
    let var40: boolean;
    let var41: (
        | {
              method_1412: (arg0: number) => {
                  method_1336: () => {
                      buffer: unknown;
                      endTime: number;
                      scheduledStart: unknown;
                      field_1663: unknown;
                      bufferOffset: unknown;
                      loopStart: number;
                      loopEnd: unknown;
                  };
              };
          }
        | undefined
    )[];
    let var42: number;
    let var43: number;
    let var44: number[];
    let var45: number[];
    let var46: number[];
    let var47: number;
    let var48: number;
    let var49: number;
    let var50: number;
    let var51: number;
    let var52: number;
    let var53: { sampleRate: number; duration: number; numberOfChannels: number; getChannelData: (arg0: number) => unknown }[] | undefined;
    let var54: number[];
    let var55: (number | undefined)[];
    let var56: number;
    let var57: number;
    let var58: number;
    let var59: boolean;
    let var60: boolean;
    let var61: number;
    let var62: number[];
    let var63: number[];
    let var64: number;
    let var65: number;
    let var66: number;
    let var67: number;
    let var68: number;
    let var69: number;
    let var70: number;
    let var71: boolean;
    let var72: number;
    let var73: boolean;
    let var74 = 0;
    const pausedPackets: (() => void)[] = [];
    let var75: number;
    let var76: boolean;
    let var77:
        | {
              // 855 obf: bootstrap._qhr
              method_1424: () =>
                  | { method_1447: (arg0: number) => unknown }
                  | {
                        method_1448: (
                            arg0: number,
                            arg1: {
                                length: number;
                                sampleRate: number;
                                duration: number;
                                numberOfChannels: number;
                                getChannelData: (arg0: unknown) => unknown;
                            }
                        ) => void;
                    };
          }
        | undefined;
    let var78 = false;
    let var79 = 3e3;
    let var80 = 0;
    let var81 = 1;

    const method_7644 = (): boolean => {
        for (let var1 = 0; var1 < var41.length; var1++) {
            const var2 = var41[var1];
            if (var16!.method_1411(var2)) {
                return true;
            }
        }
        return var26 > 0.01 && var41.length > 0;
    };

    const method_7645 = () => {
        let var1: ArrayBuffer | null | undefined;
        if (var17 !== undefined) {
            var1 = var17;
        } else if (var18 !== undefined) {
            var19 = 0;
            var1 = var18(var19);
        }

        if (var1 !== undefined && var1 !== null) {
            const var2 = Packet(undefined, var1);
            if (var2.g1() !== 74 || var2.g1() != 65 || var2.g1() !== 71 || var2.g1() !== 65) {
                throw new Error('1609 ');
            }
            var23 = var2.g4();
            var24 = var2.g4();
            if (var24 < 0) {
                var24 = ~var24;
                var25 = true;
            }
            var21 = var2.g4() || 22050;
            var20 = var2.g4();
            var43 = var2.g4();
            var51 = var52 > var43 ? var43 : var52;
            for (let var3 = 0; var3 < var43; var3++) {
                var44[var3] = var2.g4();
                var46[var3] = var2.g4();
            }
            var42 = var2.getPos();
            for (let var4 = 0; var4 < (var18 === undefined ? var43 : 1); var4++) {
                const var5 = var2.getPos();
                const var6 = var5 + var44[var4];
                var45[var4] = var5;
                var2.setPos(var6);
            }
            var53 = var59
                ? new Array<{
                      sampleRate: number;
                      duration: number;
                      numberOfChannels: number;
                      getChannelData: (arg0: number) => unknown;
                  }>(var51)
                : new Array<{
                      sampleRate: number;
                      duration: number;
                      numberOfChannels: number;
                      getChannelData: (arg0: number) => unknown;
                  }>(var43);
            var54 = new Array<number>(var53.length);
            var55 = new Array<number | undefined>(var53.length);
            return true;
        }
        if (var1 === undefined) {
            return undefined;
        } else {
            return false;
        }
    };

    const method_7646 = () => {
        if (var15 >= VoiceState.STOPPED || var15 < VoiceState.field_1652) {
            return;
        }
        var15 = VoiceState.STOPPED;
        for (let var1 = 0; var1 < var41.length; var1++) {
            const var2:
                | {
                      method_1412: (arg0: number) => {
                          method_1336: () => {
                              buffer: unknown;
                              endTime: unknown;
                              scheduledStart: unknown;
                              field_1663: unknown;
                              bufferOffset: unknown;
                              loopStart: unknown;
                              loopEnd: unknown;
                          };
                      };
                  }
                | undefined = var41[var1];
            const var3 = var16!.method_1414(var2);
            const var4 = var16!.method_1415(var2);
            if (var3 === true) {
                continue;
            }
            if (var4 === true) {
                var16!.method_1413(var2, 0);
            } else {
                var16!.method_1413(var2, 0);
            }
        }
        for (let var5 = 0; var5 < var41.length; var5++) {
            const var6:
                | {
                      method_1412: (arg0: number) => {
                          method_1336: () => {
                              buffer: unknown;
                              endTime: unknown;
                              scheduledStart: unknown;
                              field_1663: unknown;
                              bufferOffset: unknown;
                              loopStart: unknown;
                              loopEnd: unknown;
                          };
                      };
                  }
                | undefined = var41[var5];
            const var7 = var16!.method_1414(var6);
            if (var7 === true) {
                var41.splice(var5, 1);
                --var5;
                continue;
            }
        }
    };

    method_7647 = () => {
        if (!method_7672()) {
            return;
        }
        var15 = VoiceState.PLAYING;
        for (let channel = 0; channel < var20; channel++) {
            var63[channel] = 0;
        }
        if (var59 && var60) {
            method_7665(1, var20, method_7648, var31, var26);
            return;
        }
        const singleLoop = var43 === 1 && var71;
        var65 = var16!.method_1392();
        for (let slot = 0; slot < var53!.length; slot++) {
            const buffer = var53![slot];
            const loopStart = method_7666(var23, var21, buffer.sampleRate) / buffer.sampleRate;
            const loopEnd = method_7666(var24, var21, buffer.sampleRate) / buffer.sampleRate;
            const duration = buffer.duration / var39;
            const end = var72 < 0 ? -1 : var65 + duration * (singleLoop ? var72 : 1);
            (
                var41.push as ((
                    arg0:
                        | {
                              // 855 obf: bootstrap._myo
                              method_1412: (
                                  arg0: number
                              ) =>
                                  | { method_1336: () => { onended: (arg0: unknown) => unknown } }
                                  | { method_1336: () => { field_1662: number } };
                          }
                        | undefined
                ) => number) &
                    typeof var41.push
            )(method_7664(buffer, var65, end, loopStart, loopEnd, 0, var31, var26, var39));
            var55[slot] = var65;
            var54[slot] = duration;
            var65 += duration;
        }
    };

    const method_7648 = (arg0: {
        // 855 obf: bootstrap.outputBuffer
        outputBuffer: { numberOfChannels: number; getChannelData: (arg0: number) => unknown };
    }): void => {
        if (var58 < var45.length) {
            let var1 = var53![var61];
            const var2: number[] = new Array<number>(arg0.outputBuffer.numberOfChannels);
            const var3 = new Array<unknown[] | undefined>();
            let var4 = false;
            for (let var5 = 0; var5 < arg0.outputBuffer.numberOfChannels; var5++) {
                var62[var5] = 0;
                var2[var5] = arg0.outputBuffer.getChannelData(var5) as number;
                if (var1.numberOfChannels > var5) {
                    var3[var5] = var1.getChannelData(var5) as unknown[] | undefined;
                } else {
                    var3[var5] = undefined;
                }
            }
            while (var4 == false) {
                for (let var6 = 0; var6 < arg0.outputBuffer.numberOfChannels; var6++) {
                    for (let var7 = var62[var6]; var7 < (var2[var6] as number & { length: number }).length; var7++) {
                        if (var3[var6] != undefined) {
                            (var2[var6] as number & unknown[])[var7] = var3[var6]![var63[var6]];
                            var63[var6]++;
                            var62[var6]++;
                        } else {
                            (var2[var6] as number & number[])[var7] = 0;
                            var62[var6]++;
                        }
                        if (var3[var6] != undefined && var63[var6] >= var3[var6]!.length) {
                            break;
                        }
                    }
                }
                if (var3[0] != undefined && var63[0] >= var3[0].length) {
                    ++var58;
                    if (var58 >= var50) {
                        for (let var8 = 0; var8 < arg0.outputBuffer.numberOfChannels; var8++) {
                            var3[var8] = undefined;
                        }
                        if (var49 > 0) {
                            var49--;
                        }
                        if (var47 > 0) {
                            --var47;
                        }
                    } else {
                        var61++;
                        if (var58 == var50) {
                            console.log('===AUDIO BUFFERING STARVING!===');
                        }
                        if (var49 > 0) {
                            var49--;
                        }
                        if (var47 > 0) {
                            --var47;
                        }
                        if (var61 >= var53!.length) {
                            var61 = 0;
                        }
                        var1 = var53![var61];
                        for (let var9 = 0; var9 < arg0.outputBuffer.numberOfChannels; var9++) {
                            if (var1.numberOfChannels > var9) {
                                var3[var9] = var1.getChannelData(var9) as unknown[] | undefined;
                            } else {
                                var3[var9] = undefined;
                            }
                            var63[var9] = 0;
                        }
                    }
                }
                if (var62[0] >= (var2[0] as number & { length: number }).length) {
                    var4 = true;
                }
            }
        } else {
            for (let var10 = 0; var10 < arg0.outputBuffer.numberOfChannels; var10++) {
                const var11: number[] = arg0.outputBuffer.getChannelData(var10) as number[];
                for (let var12 = 0; var12 < var11.length; var12++) {
                    var11[var12] = 0;
                }
            }
        }
    };

    method_7649 = () => {
        let var1: boolean;

        let var2: ArrayBuffer | null | undefined = undefined;
        let var3: number | undefined = undefined;

        if (method_7672() === false) {
            return;
        }
        if (var59 == true) {
            if (var49 < var51 && var47 < var51) {
                let var4 = var71 === false || (var71 === true && (var70 < var72 || var72 < 0));
                if ((var4 && var48 < var43) || (var43 > 1 && var71 === true && var67 >= 0)) {
                    if (var18 !== undefined) {
                        var2 = var18(var46[var19]);
                        if (var2 === null || var2 === undefined) {
                            return;
                        }
                    }
                    if (var57 >= var43) {
                        var57 = var67;
                        var67 = -1;
                        ++var70;
                        if (var70 < var72 && var72 >= 0) {
                            var50 = 0;
                            var48 = 0;
                        }
                    }
                    var4 = var71 === false || (var71 === true && (var70 < var72 || var72 < 0));
                    if (var4) {
                        const var5 = var67 < 0;
                        if (var2 === undefined) {
                            var2 = var17!.slice(var45[var57], var45[var57] + var44[var57]);
                        } else if (var19 === 0) {
                            var2 = var2.slice(var45[0], var45[0] + var44[0]);
                        } else {
                            var2 = var2.slice(0, var44[var19]);
                        }

                        if (var2 === null || var2 === undefined) {
                            return;
                        }
                        var19++;
                        if (var19 >= var43) {
                            var19 = 0;
                        }
                        var3 = var56;
                        var1 = var5;
                        const var6 = var77!.method_1424();
                        if ((var6 as typeof var6 & { method_1447: unknown }).method_1447 === undefined || (var6 as typeof var6 & { method_1447: (arg0: number) => unknown }).method_1447(var57) === undefined) {
                            (
                                var16!.decodeAudioData as (
                                    arg0: typeof var12,
                                    arg1: boolean,
                                    arg2: typeof var2,
                                    arg3: (arg0: {
                                        // 855 obf: bootstrap.length
                                        length: number;
                                        // 855 obf: bootstrap.sampleRate
                                        sampleRate: number;
                                        // 855 obf: bootstrap.duration
                                        duration: number;
                                        // 855 obf: bootstrap.numberOfChannels
                                        numberOfChannels: number;

                                        // 855 obf: bootstrap.getChannelData
                                        getChannelData: (arg0: number) => unknown;
                                    }) => void,
                                    arg4: (() => void) | {}
                                ) => void
                            )(
                                var12,
                                var1,
                                var2,
                                (arg0): void => {
                                    if (var73) {
                                        pausedPackets.push(() => method_7667(arg0, var3, false, var1));
                                    } else {
                                        method_7667(arg0, var3, true);
                                    }
                                },
                                false ? {} : method_7668
                            );
                        } else {
                            (method_7667 as ((arg0: unknown, arg1: number, arg2: boolean, arg3: boolean) => void) & typeof method_7667)(
                                (
                                    var77!.method_1424() as (
                                        | { method_1447: (arg0: number) => unknown }
                                        | {
                                              method_1448: (
                                                  arg0: number,
                                                  arg1: {
                                                      length: number;
                                                      sampleRate: number;
                                                      duration: number;
                                                      numberOfChannels: number;
                                                      getChannelData: (arg0: unknown) => unknown;
                                                  }
                                              ) => void;
                                          }
                                    ) & {
                                        method_1447: (arg0: number) => {
                                            // 855 obf: bootstrap.length
                                            length: number;
                                            // 855 obf: bootstrap.sampleRate
                                            sampleRate: number;
                                            // 855 obf: bootstrap.duration
                                            duration: number;
                                            // 855 obf: bootstrap.numberOfChannels
                                            numberOfChannels: number;

                                            // 855 obf: bootstrap.getChannelData
                                            getChannelData: (arg0: number) => unknown;
                                        };
                                    }
                                ).method_1447(var57),
                                var3,
                                false,
                                var1
                            );
                        }
                        ++var57;
                        ++var47;
                        ++var48;
                        ++var56;
                        const var7 = var59 ? var51 : var43;
                        if (var56 >= var7) {
                            var56 = 0;
                        }
                    }
                }
            }
        } else if (var49 < var43 && var47 < var43 && var48 < var43) {
            if (var57 < var45.length) {
                var2 = var17!.slice(var45[var57], var45[var57] + var44[var57]);
                var57++;
                ++var47;
                ++var48;
                var3 = var56;
                (
                    var16!.decodeAudioData as (
                        arg0: typeof var12,
                        arg1: typeof var2,
                        arg2: (arg0: {
                            // 855 obf: bootstrap.length
                            length: number;
                            // 855 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 855 obf: bootstrap.duration
                            duration: number;
                            // 855 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 855 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }) => void,
                        arg3: (() => void) | {}
                    ) => void
                )(
                    var12,
                    var2,
                    (arg0): void => {
                        method_7667(arg0, var3);
                    },
                    false ? {} : method_7668
                );
                ++var56;
                const var8_2 = var59 ? var51 : var43;
                if (var56 >= var8_2) {
                    var56 = 0;
                }
            }
        }
    };

    const method_7650 = () => {
        if (var73) {
            return;
        }
        const var1 = var16!.method_1392();
        if (var28 >= 0) {
            if (var1 >= var29) {
                var26 = var28;
                var27 = -1;
                var28 = -1;
                var29 = -1;
                var30 = -1;
            } else {
                const var2 = var28 - var27;
                const var3 = var29 - var30;
                const var4_2 = var2 / var3;
                var26 = var27 + var4_2 * (var1 - var30);
                var26 = Math.max(0, Math.min(1, var26));
            }
        }
        if (var15 >= VoiceState.PLAYING && var59 === true && var60 === false) {
            let var5 = Number.MAX_VALUE;
            let var6 = 0;
            let var7 = 0;
            let var8 = 0;
            for (let var9 = 0; var9 < var54.length; var9++) {
                const var10 = var55[var9];
                const var11 = var54[var9];
                var8 += var11;
                if (var10! < var5) {
                    var5 = var10!;
                }
                if (var10! > var6) {
                    var6 = var10!;
                    var7 = var11;
                }
                if (var10 !== undefined && var10 + var11 <= var1 && !(var71 && var43 === 1)) {
                    var55[var9] = undefined;
                    if (var49 > 0) {
                        var49--;
                    }
                    if (var47 > 0) {
                        var47--;
                    }
                }
            }
            for (let var12 = 0; var12 < var41.length; var12++) {
                const var13 = var41[var12];
                const var14 = var16!.method_1414(var13);
                if (var14 === true) {
                    var41.splice(var12, 1);
                    --var12;
                    continue;
                }
                var16!.method_1436(var13, var26);
                if (var32 === true) {
                    method_7661(var13);
                }
            }
            if (var15 == VoiceState.PLAYING) {
                const var15_2 = var43 <= 1 && var71 === true;
                if (var15_2) {
                    if (var72 > 0 && var5 + var8 * var72 < var1) {
                        var15 = VoiceState.field_1654;
                    }
                } else if ((var71 === false || (var69 >= var72 && var72 >= 0)) && var50 >= var43 && var65 <= var1) {
                    var15 = VoiceState.field_1654;
                }
            }
        }
    };

    const method_7651 = (): void => {
        method_7656();
        var15 = VoiceState.field_1651;
    };

    method_7656 = (): void => {
        var17 = undefined;
        var18 = undefined;
        var19 = 0;
        var53 = undefined;
        var20 = 1;
        var21 = 22050;
        var22 = 0;
        var26 = 1;
        var27 = -1;
        var28 = -1;
        var29 = -1;
        var30 = -1;
        var31 = undefined;
        var32 = false;
        var33 = undefined;
        var34 = {} as {
            // 855 obf: bootstrap._uus
            field_1656: unknown;
            // 855 obf: bootstrap.setPosition
            setPosition: unknown;
            // 855 obf: bootstrap.setVelocity
            setVelocity: unknown;
            // 855 obf: bootstrap._kat
            method_1430: unknown;
            // 855 obf: bootstrap._uuu
            field_1657: boolean;
            // 855 obf: bootstrap._uuv
            field_1658: number;
            // 855 obf: bootstrap._uuw
            field_1659: number;
            // 855 obf: bootstrap._uux
            field_1660: number;
            // 855 obf: bootstrap._kaf
            method_1431: unknown;
            // 855 obf: bootstrap._kah
            method_1432: unknown;
            // 855 obf: bootstrap._kpw
            field_1661: unknown;
        };
        var35 = undefined;
        var36 = undefined;
        var37 = 0;
        var38 = 0;
        var39 = 1;
        var41 = [];
        var40 = false;
        var42 = 0;
        var43 = 0;
        var44 = new Array<number>();
        var45 = new Array<number>();
        var46 = new Array<number>();
        var47 = 0;
        var48 = 0;
        var49 = 0;
        var50 = 0;
        var53;
        var54;
        var55;
        var56 = 0;
        var57 = 0;
        var58 = 0;
        var59 = true;
        var60 = false;
        var61 = 0;
        var62 = new Array<number>();
        var63 = new Array<number>();
        var64 = 0;
        var65 = 0;
        var73 = false;
        var74 = 0;
        pausedPackets.length = 0;
        var66 = 0;
        var67 = -1;
        var68 = -1;
        var51 = 3;
        var69 = 0;
        var70 = 0;
        var71 = false;
        var72 = -1;
        var75 = -1;
        var76 = true;
        var77 = undefined;
        var78 = false;
        var79 = 3e3;
        var80 = 0;
        var81 = 1;
    };

    const method_7659 = (): void => {
        if (var15 >= VoiceState.field_1651 && var31 != undefined) {
            const var1 = var31.method_1405();
            let var2 = var1;
            let var3 = var26;
            for (let var4 = 0; var4 < var41.length; var4++) {
                const var5 = var16!.method_1437(var41[var4]);
                if (var5 > var3) {
                    var3 = var5;
                }
            }
            var2 *= var3;
            if (!method_7644() && var15 === VoiceState.PLAYING && !(var59 && var50 < var43)) {
                var2 = -1;
            }
            if (var75 != var2) {
                var75 = var2;
                var76 = true;
            }
        }
    };

    method_7661 = (arg0: unknown) => {
        if (var32 === false) {
            return;
        }
        if (var33 === undefined) {
            (var16!.method_1439 as (arg0_2: typeof arg0, arg1: typeof var35) => void)(arg0, var35);
            (var16!.method_1440 as (arg0_2: typeof arg0, arg1: typeof var36) => void)(arg0, var36);
            (var16!.method_1441 as (arg0_2: typeof arg0) => void)(arg0);
            (var16!.method_1442 as (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: number) => void)(arg0, var37, var38, 0.9);
        } else {
            var34.field_1656 = arg0;
            var34.setPosition = var16!.method_1439;
            var34.setVelocity = var16!.method_1440;
            var34.method_1430 = var16!.method_1430;
            var34.field_1657 = var78;
            var34.field_1658 = var79;
            var34.field_1659 = var80;
            var34.field_1660 = var81;
            var34.method_1431 = var16!.method_1431;
            var34.method_1432 = var16!.method_1432;
            (
                var33 as ((arg0: typeof var35, arg1: typeof var36, arg2: typeof var34) => ReturnType<NonNullable<typeof var33>>) &
                    typeof var33
            )(var35, var36, var34);
            (var16!.method_1441 as (arg0_2: typeof arg0) => void)(arg0);
            (var16!.method_1442 as (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: number) => void)(arg0, 1, 1e4, 0);
        }
    };

    const method_7663 = (arg0: {
        // 855 mapped synthetic member
        target: { field_1662: number };
    }): void => {
        arg0.target.field_1662 = PlaybackState.FINISHED_STATE;
    };

    method_7664 = (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: { method_1405: () => number } | undefined,
        arg7: number,
        arg8: number
    ) => {
        let var1:
            | {
                  // 855 obf: bootstrap._myo
                  method_1412: (
                      arg0: number
                  ) => { method_1336: () => { onended: (arg0: unknown) => unknown } } | { method_1336: () => { field_1662: number } };
              }
            | undefined = undefined;
        const var2 = var71 === true && var43 <= 1;
        if (var33 !== undefined && var34 !== undefined && var34.field_1661 !== undefined) {
            var1 = (
                var16!.method_1443 as (
                    arg0_2: typeof arg0,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: boolean,
                    arg5: number,
                    arg6_2: number,
                    arg7: typeof arg6,
                    arg8: number,
                    arg9: typeof var34,
                    arg10: number,
                    arg11: boolean,
                    arg12: number,
                    arg13: number,
                    arg14: number
                ) => unknown
            )(arg0, arg1, arg2, arg5, var2, var2 ? arg3 : -1, var2 ? arg4 : -1, arg6, arg7, var34, arg8, var78, var79, var80, var81) as
                | {
                      // 855 obf: bootstrap._myo
                      method_1412: (
                          arg0: number
                      ) => { method_1336: () => { onended: (arg0: unknown) => unknown } } | { method_1336: () => { field_1662: number } };
                  }
                | undefined;
        } else {
            var1 = var16!.method_1444(arg0, arg1, arg2, arg5, var2, var2 ? arg3 : -1, var2 ? arg4 : -1, arg6, arg7, var32, arg8) as
                | {
                      // 855 obf: bootstrap._myo
                      method_1412: (
                          arg0: number
                      ) => { method_1336: () => { onended: (arg0: unknown) => unknown } } | { method_1336: () => { field_1662: number } };
                  }
                | undefined;
        }
        if (var1 !== undefined) {
            (
                var1.method_1412(AudioNodeType.field_603).method_1336() as (
                    { onended: (arg0: unknown) => unknown } | { field_1662: number }
                ) & {
                    onended: (arg0: {
                        // 855 mapped synthetic member
                        target: { field_1662: number };
                    }) => void;
                }
            ).onended = method_7663;
            (
                var1.method_1412(AudioNodeType.field_603).method_1336() as (
                    { onended: (arg0: unknown) => unknown } | { field_1662: number }
                ) & { field_1662: number }
            ).field_1662 = PlaybackState.field_1655;
            return var1;
        }
    };

    method_7665 = (
        arg0: number,
        arg1: number,
        arg2: (arg0: {
            // 855 obf: bootstrap.outputBuffer
            outputBuffer: { numberOfChannels: number; getChannelData: (arg0: number) => unknown };
        }) => void,
        arg3: { method_1405: () => number } | undefined,
        arg4: number
    ): void => {
        const var1 = var16!.method_1445(arg0, arg1, arg2, arg3, arg4, var32);
        (
            var1.method_1412(AudioNodeType.field_603).method_1336() as {
                method_1449: (arg0: {
                    // 855 mapped synthetic member
                    target: { field_1662: number };
                }) => void;
            }
        ).method_1449 = method_7663;
        (var1.method_1412(AudioNodeType.field_603).method_1336() as { field_1662: number }).field_1662 = PlaybackState.field_1655;
        (var41.push as ((arg0: typeof var1) => number) & typeof var41.push)(var1);
    };

    method_7666 = (arg0: number, arg1: number, arg2: number): number => Math.max(Math.floor((arg2 / arg1) * arg0), 0);

    method_7667 = (arg0, arg1: number | undefined, arg2?: boolean, arg3?: boolean) => {
        if (var73) {
            return;
        }
        const var1 = arg2 ? var16!.method_1446(var12) : arg3;
        if (var15 >= VoiceState.STOPPED) {
            return;
        }
        const var2 = var66;
        let var3 = false;
        let var4 = false;
        let var5_2 = 0;
        let var6 = 0;
        let var7_2 = 0;
        const var8 = var71 === true && var43 === 1;
        let var9 = 0;
        var66 += arg0.length;
        const var10 = method_7666(var23, var21, arg0.sampleRate);
        let var11 = method_7666(var24, var21, arg0.sampleRate);
        if (var50 % var43 >= var43 - 1) {
            if (var11 > var66) {
                var11 = var66;
            }
        }
        if (var1 === true && var71 === true && var67 < 0 && var66 >= var10) {
            var67 = var50 % var43;
            var3 = true;
            var7_2 = var69 > 0 ? var10 - var2 : 0;
            var9 = var7_2 / arg0.sampleRate;
            var68 = -1;
        }
        if (var71 === true && var68 < 0 && var66 >= var11) {
            var68 = var50 % var43;
            var4 = true;
            const var12_2 = var66 - var2;
            var6 = (var11 - var2) / arg0.sampleRate;
            var66 = 0;
        }
        var53![arg1!] = arg0;
        const var13 = var77!.method_1424();
        if ((var13 as typeof var13 & { method_1448: unknown }).method_1448 !== undefined) {
            (
                var13 as typeof var13 & {
                    method_1448: (
                        arg0: number,
                        arg1: {
                            // 855 obf: bootstrap.length
                            length: number;
                            // 855 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 855 obf: bootstrap.duration
                            duration: number;
                            // 855 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 855 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }
                    ) => void;
                }
            ).method_1448(var50, arg0);
        }
        if (var59 && var15 === VoiceState.PLAYING && !var60) {
            var65 = Math.max(var65, var16!.method_1392());
            const duration = (arg0.duration - var9) / var39;
            var54[arg1!] = duration;
            var55[arg1!] = var65;
            var5_2 = var65 + (var4 ? (var6 - var9) / var39 : duration);
            (
                var41.push as ((
                    arg0:
                        | {
                              // 855 obf: bootstrap._myo
                              method_1412: (
                                  arg0: number
                              ) =>
                                  | { method_1336: () => { onended: (arg0: unknown) => unknown } }
                                  | { method_1336: () => { field_1662: number } };
                          }
                        | undefined
                ) => number) &
                    typeof var41.push
            )(method_7664(arg0, var65, var5_2, var9, var6, var9, var31, var26, var39));
            var65 += duration;
        }
        if (var4 === true) {
            ++var69;
        }
        ++var49;
        ++var50;
    };

    method_7668 = (): void => {
        method_7646();
    };

    method_7669 = (): VoiceInstanceFlag => {
        return method_7669;
    };

    method_7672 = (): boolean => {
        if (var15 === VoiceState.field_1650 || var15 === VoiceState.field_1651) {
            {
                return false;
            }
        }
        if (var17 === undefined && var18 === undefined) {
            {
                return false;
            }
        }
        if (var16 === undefined) {
            {
                return false;
            }
        }
        return true;
    };

    const var12 = {
        // 855 obf: bootstrap.sl._bg
        method_1(
            arg0: number,
            arg1: number,
            arg2: {
                // 855 obf: bootstrap._jzt
                method_1411: (arg0: { method_1412: (arg0: number) => { method_1336: unknown } } | undefined) => unknown;

                // 855 obf: bootstrap._kay
                method_1392: () => number;

                // 855 obf: bootstrap._jzr
                method_1413: (arg0: unknown, arg1: number) => void;

                // 855 obf: bootstrap._jzu
                method_1414: (arg0: { method_1412: (arg0: number) => { method_1336: unknown } } | undefined) => boolean;

                // 855 obf: bootstrap._jzv
                method_1415: (arg0: { method_1412: (arg0: number) => { method_1336: unknown } } | undefined) => boolean;

                // 855 obf: bootstrap.decodeAudioData
                decodeAudioData: (
                    arg0: VoiceInstance,
                    arg1: boolean | ArrayBuffer,
                    arg2:
                        | ArrayBuffer
                        | ((arg0: {
                              // 855 obf: bootstrap.length
                              length: number;
                              // 855 obf: bootstrap.sampleRate
                              sampleRate: number;
                              // 855 obf: bootstrap.duration
                              duration: number;
                              // 855 obf: bootstrap.numberOfChannels
                              numberOfChannels: number;

                              // 855 obf: bootstrap.getChannelData
                              getChannelData: (arg0: number) => unknown;
                          }) => void),
                    arg3:
                        | ((arg0: {
                              // 855 obf: bootstrap.length
                              length: number;
                              // 855 obf: bootstrap.sampleRate
                              sampleRate: number;
                              // 855 obf: bootstrap.duration
                              duration: number;
                              // 855 obf: bootstrap.numberOfChannels
                              numberOfChannels: number;

                              // 855 obf: bootstrap.getChannelData
                              getChannelData: (arg0: number) => unknown;
                          }) => void)
                        | (() => void),
                    arg4?: () => void
                ) => void;

                // 855 obf: bootstrap._kac
                method_1436: (arg0: { method_1412: (arg0: number) => { method_1336: unknown } } | undefined, arg1: number) => void;

                // 855 obf: bootstrap._kau
                method_1437: (arg0: { method_1412: (arg0: number) => { method_1336: () => unknown } } | undefined) => number;

                // 855 obf: bootstrap._kav
                method_1438: (arg0: VoiceInstance) => unknown;

                // 855 obf: bootstrap._kai
                method_1439: (arg0: undefined, arg1: undefined) => void;

                // 855 obf: bootstrap._kak
                method_1440: (arg0: undefined, arg1: undefined) => void;

                // 855 obf: bootstrap._kao
                method_1441: (arg0: undefined) => void;

                // 855 obf: bootstrap._kas
                method_1442: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void;
                // 855 obf: bootstrap._kat
                method_1430: unknown;
                // 855 obf: bootstrap._kaf
                method_1431: unknown;
                // 855 obf: bootstrap._kah
                method_1432: unknown;

                // 855 obf: bootstrap._jzm
                method_1443: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: boolean,
                    arg5: number,
                    arg6: number,
                    arg7: { method_1405: () => number } | undefined,
                    arg8: number,
                    arg9: {
                        field_1656: undefined;
                        setPosition: unknown;
                        setVelocity: unknown;
                        method_1430: unknown;
                        field_1657: boolean;
                        field_1658: number;
                        field_1659: number;
                        field_1660: number;
                        method_1431: unknown;
                        method_1432: unknown;
                        field_1661: unknown;
                    },
                    arg10: number,
                    arg11: boolean,
                    arg12: number,
                    arg13: number,
                    arg14: number
                ) => unknown;

                // 855 obf: bootstrap._jzj
                method_1444: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: boolean,
                    arg5: number,
                    arg6: number,
                    arg7: { method_1405: () => number } | undefined,
                    arg8: number,
                    arg9: boolean,
                    arg10: number
                ) => unknown;

                // 855 obf: bootstrap._jzo
                method_1445: (
                    arg0: number,
                    arg1: number,
                    arg2: (arg0: { outputBuffer: { numberOfChannels: number; getChannelData: (arg0: unknown) => unknown } }) => void,
                    arg3: { method_1405: () => number } | undefined,
                    arg4: number,
                    arg5: boolean
                ) => { method_1412: (arg0: number) => { method_1336: () => unknown } };

                // 855 obf: bootstrap._kba
                method_1446: (arg0: VoiceInstance) => boolean;
            },
            arg3: boolean
        ): boolean {
            method_7656();
            var40 = arg3;
            var14 = arg1;
            var15 = VoiceState.field_1651;
            var16 = arg2;
            var52 = arg0;
            method_7669 = true;
            return true;
        },

        // 855 obf: bootstrap.sl._gis
        releaseResources(): void {
            var17 = undefined;
            var14 = AudioChannelConstants.field_602;
            var15 = VoiceState.field_1650;
        },
        method_1416: method_7644,

        // 855 obf: bootstrap.sl._uue
        method_1417(
            arg0: ArrayBuffer | null | undefined,
            arg1: ((arg0: number) => ArrayBuffer | null | undefined) | undefined,
            arg2: AudioBuss,
            arg3: number,
            arg4: boolean,
            arg5: boolean,
            arg6: number,
            arg7: number
        ) {
            var17 = arg0;
            if (var17 !== null && var17 !== undefined && arg1 !== null && arg1 !== undefined) {
            }
            if ((var17 === null || var17 === undefined) && (arg1 === null || arg1 === undefined)) {
                return false;
            }
            if (var17 === undefined) {
                var18 = arg1;
            }
            var31 = arg2;
            var26 = arg3;
            var32 = arg4;
            var71 = arg5;
            var72 = arg6;
            var39 = arg7;
            var59 = true;
            return method_7645();
        },

        // 855 obf: bootstrap.sl._qhs
        method_1418(arg0: number, arg1?: number): void {
            if (arg1 !== undefined && arg1 > 0) {
                var27 = var26;
                var28 = arg0;
                var29 = var16!.method_1392() + arg1;
                var30 = var16!.method_1392();
            } else {
                var27 = -1;
                var28 = -1;
                var29 = -1;
                var30 = -1;
                var26 = arg0;
            }
        },

        // 855 obf: bootstrap.sl.start
        start() {
            if (var15 === VoiceState.STOPPED) {
                if (var41.length > 0) {
                    var15 = VoiceState.PLAYING;
                } else {
                    var15 = VoiceState.LOADING;
                }
                return;
            }
            if (var15 >= VoiceState.LOADING) {
                return;
            }
            var15 = VoiceState.LOADING;
            method_7649();
            if (var49 >= var51) {
                method_7647();
            }
        },

        // 855 obf: bootstrap.sl._uug
        method_1419() {
            if (var15 >= VoiceState.LOADING) {
                return;
            }
            var15 = VoiceState.LOADING;
            for (let count = var49; count < var51; count++) {
                method_7649();
            }
        },

        // 855 obf: bootstrap.sl._uuh
        method_1420() {
            if (var73) {
                return;
            }
            var73 = true;
            var74 = var16!.method_1392();
            for (const nodes of var41) {
                var16!.method_1413(nodes, 0);
            }
        },

        // 855 obf: bootstrap.sl._uuj
        method_1421() {
            if (!var73) {
                return;
            }
            var73 = false;
            const elapsed = var16!.method_1392() - var74;
            var65 += elapsed;
            for (let slot = 0; slot < var55.length; slot++) {
                if (var55[slot] !== undefined) {
                    var55[slot]! += elapsed;
                }
            }
            for (let index = 0; index < var41.length; index++) {
                const node = var41[index]!.method_1412(AudioNodeType.field_603).method_1336();
                if (!node.buffer) {
                    continue;
                }
                if (node.endTime >= 0 && node.endTime <= var74) {
                    var41.splice(index--, 1);
                    continue;
                }
                const scheduled = node.scheduledStart ?? node.field_1663;
                const offset = ((node.bufferOffset ?? 0) as number) + Math.max(0, var74 - (scheduled as number)) * var39;
                const end = node.endTime < 0 ? -1 : node.endTime + elapsed;
                (var41[index] as
                    | {
                          method_1412: (arg0: number) => {
                              method_1336: () => {
                                  buffer: unknown;
                                  endTime: unknown;
                                  scheduledStart: unknown;
                                  field_1663: unknown;
                                  bufferOffset: unknown;
                                  loopStart: unknown;
                                  loopEnd: unknown;
                              };
                          };
                      }
                    | {
                          // 855 obf: bootstrap._myo
                          method_1412: (
                              arg0: number
                          ) =>
                              | { method_1336: () => { onended: (arg0: unknown) => unknown } }
                              | { method_1336: () => { field_1662: number } };
                      }
                    | undefined) = (
                    method_7664 as ((
                        arg0: {},
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: number,
                        arg6: typeof var31,
                        arg7: number,
                        arg8: number
                    ) =>
                        | {
                              // 855 obf: bootstrap._myo
                              method_1412: (
                                  arg0: number
                              ) =>
                                  | { method_1336: () => { onended: (arg0: unknown) => unknown } }
                                  | { method_1336: () => { field_1662: number } };
                          }
                        | undefined) &
                        typeof method_7664
                )(
                    node.buffer,
                    Math.max(var74, scheduled as number) + elapsed,
                    end,
                    node.loopStart,
                    node.loopEnd,
                    offset,
                    var31,
                    var26,
                    var39
                );
            }
            for (const decode of pausedPackets.splice(0)) {
                decode();
            }
        },
        method_1422: method_7646,

        method_1423(arg0: {
            // 855 obf: bootstrap._qhr
            method_1424: () =>
                | { method_1447: (arg0: number) => unknown }
                | {
                      method_1448: (
                          arg0: number,
                          arg1: {
                              length: number;
                              sampleRate: number;
                              duration: number;
                              numberOfChannels: number;
                              getChannelData: (arg0: unknown) => unknown;
                          }
                      ) => void;
                  };
        }) {
            if (var15 >= VoiceState.field_1652) {
            }
            method_7656();
            var77 = arg0;
            var15 = VoiceState.field_1652;
            return;
        },

        method_3() {
            if (var15 < VoiceState.field_1652) {
            }
            var15 = VoiceState.RELEASING;
            return;
        },

        method_1053(): boolean {
            return var15 === VoiceState.field_1654;
        },

        method_1425: (): boolean => var15 === VoiceState.STOPPED,

        method_1426: () => var77,

        method_235: (): number => var75,

        // 855 obf: bootstrap.sl._uuq
        method_1427(): boolean {
            const var1 = var76;
            var76 = false;
            return var1;
        },

        // 855 obf: bootstrap.sl._qiw
        method_1428(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
            var78 = arg0;
            var79 = arg1;
            var80 = arg2;
            var81 = arg3;
        },

        method_1407() {
            if (var15 === VoiceState.RELEASING) {
                if (var16!.method_1438(var12)) {
                    method_7651();
                }
                return;
            }
            if (var73 || var15 >= VoiceState.STOPPED) {
                return;
            }
            method_7659();
            if (var15 >= VoiceState.LOADING) {
                if (var49 < (var59 ? var51 : var43)) {
                    method_7649();
                } else if (var15 < VoiceState.PLAYING) {
                    method_7647();
                }
            }
            method_7650();
        },

        method_1429(
            arg0:
                | ((
                      arg0: undefined,
                      arg1: undefined,
                      arg2: {
                          field_1656: undefined;
                          setPosition: unknown;
                          setVelocity: unknown;
                          method_1430: unknown;
                          field_1657: boolean;
                          field_1658: number;
                          field_1659: number;
                          field_1660: number;
                          method_1431: unknown;
                          method_1432: unknown;
                          field_1661: unknown;
                      }
                  ) => unknown)
                | undefined,
            arg1: {
                // 855 obf: bootstrap._uus
                field_1656: unknown;
                // 855 obf: bootstrap.setPosition
                setPosition: unknown;
                // 855 obf: bootstrap.setVelocity
                setVelocity: unknown;
                // 855 obf: bootstrap._kat
                method_1430: unknown;
                // 855 obf: bootstrap._uuu
                field_1657: boolean;
                // 855 obf: bootstrap._uuv
                field_1658: number;
                // 855 obf: bootstrap._uuw
                field_1659: number;
                // 855 obf: bootstrap._uux
                field_1660: number;
                // 855 obf: bootstrap._kaf
                method_1431: unknown;
                // 855 obf: bootstrap._kah
                method_1432: unknown;
                // 855 obf: bootstrap._kpw
                field_1661: unknown;
            }
        ): void {
            var33 = arg0;
            var34 = arg1;
        },
        method_82: method_7669,

        method_1433: (): number => var15,

        method_1434: (): number => var14,

        setPosition(arg0: unknown): void {
            var35 = arg0;
        },

        setVelocity(arg0: unknown): void {
            var36 = arg0;
        },

        method_1435(arg0: number, arg1: number): void {
            var37 = arg0;
            var38 = arg1;
        }
    } as VoiceInstance;

    return var12;
};
