import type { AudioBuss } from './AudioBuss';
import { Packet } from '../../bytepacking/Packet';
import { AudioChannelConstants } from './AudioChannelConstants';
import { AudioNodeType } from './AudioNodeType';
import { PlaybackState } from './PlaybackState';
import { VoiceState } from './VoiceState';

// 854 obf: bootstrap.cad
export interface VoiceInstance {
    // 854 obf: bootstrap.cad._bg
    method_1: (
        arg0: number,
        arg1: number,
        arg2: {
            // 854 obf: bootstrap._jzf
            method_1078: (arg0: { method_352: (arg0: number) => { method_1079: unknown } } | undefined) => unknown;

            // 854 obf: bootstrap._kam
            method_1080: () => number;

            // 854 obf: bootstrap._jze
            method_1081: (arg0: unknown, arg1: number) => void;

            // 854 obf: bootstrap._jzg
            method_1082: (arg0: { method_352: (arg0: number) => { method_1079: unknown } } | undefined) => boolean;

            // 854 obf: bootstrap._jzi
            method_1083: (arg0: { method_352: (arg0: number) => { method_1079: unknown } } | undefined) => boolean;

            // 854 obf: bootstrap.decodeAudioData
            decodeAudioData: (
                arg0: VoiceInstance,
                arg1: boolean | ArrayBuffer,
                arg2:
                    | ArrayBuffer
                    | ((arg0: {
                          // 854 obf: bootstrap.length
                          length: number;
                          // 854 obf: bootstrap.sampleRate
                          sampleRate: number;
                          // 854 obf: bootstrap.duration
                          duration: number;
                          // 854 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;

                          // 854 obf: bootstrap.getChannelData
                          getChannelData: (arg0: number) => unknown;
                      }) => void),
                arg3:
                    | ((arg0: {
                          // 854 obf: bootstrap.length
                          length: number;
                          // 854 obf: bootstrap.sampleRate
                          sampleRate: number;
                          // 854 obf: bootstrap.duration
                          duration: number;
                          // 854 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;

                          // 854 obf: bootstrap.getChannelData
                          getChannelData: (arg0: number) => unknown;
                      }) => void)
                    | (() => void),
                arg4?: () => void
            ) => void;

            // 854 obf: bootstrap._jzq
            method_1092: (arg0: { method_352: (arg0: number) => { method_1079: unknown } } | undefined, arg1: number) => void;

            // 854 obf: bootstrap._kah
            method_1093: (arg0: { method_352: (arg0: number) => { method_1079: () => unknown } } | undefined) => number;

            // 854 obf: bootstrap._kaj
            method_1094: (arg0: VoiceInstance) => unknown;

            // 854 obf: bootstrap._jzw
            method_1095: (arg0: undefined, arg1: undefined) => void;

            // 854 obf: bootstrap._jzy
            method_1096: (arg0: undefined, arg1: undefined) => void;

            // 854 obf: bootstrap._kab
            method_1097: (arg0: undefined) => void;

            // 854 obf: bootstrap._kae
            method_1098: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void;
            // 854 obf: bootstrap._kag
            method_1087: unknown;
            // 854 obf: bootstrap._jzt
            method_1088: unknown;
            // 854 obf: bootstrap._jzu
            method_1089: unknown;

            // 854 obf: bootstrap._jzb
            method_1099: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: boolean,
                arg5: number,
                arg6: number,
                arg7: { method_1084: () => number } | undefined,
                arg8: number,
                arg9: {
                    field_1122: undefined;
                    setPosition: unknown;
                    setVelocity: unknown;
                    method_1087: unknown;
                    field_1123: boolean;
                    field_1124: number;
                    field_1125: number;
                    field_1126: number;
                    method_1088: unknown;
                    method_1089: unknown;
                    field_1127: unknown;
                },
                arg10: number,
                arg11: boolean,
                arg12: number,
                arg13: number,
                arg14: number
            ) => unknown;

            // 854 obf: bootstrap._jyx
            method_1100: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: boolean,
                arg5: number,
                arg6: number,
                arg7: { method_1084: () => number } | undefined,
                arg8: number,
                arg9: boolean,
                arg10: number
            ) => unknown;

            // 854 obf: bootstrap._jzc
            method_1101: (
                arg0: number,
                arg1: number,
                arg2: (arg0: { outputBuffer: { numberOfChannels: number; getChannelData: (arg0: unknown) => unknown } }) => void,
                arg3: { method_1084: () => number } | undefined,
                arg4: number,
                arg5: boolean
            ) => { method_352: (arg0: number) => { method_1079: () => unknown } };

            // 854 obf: bootstrap._kao
            method_1102: (arg0: VoiceInstance) => boolean;
        },
        arg3: boolean
    ) => boolean;

    // 854 obf: bootstrap.cad._giw
    releaseResources: () => void;

    // 854 obf: bootstrap.cad._qip
    method_1049: () => boolean;

    // 854 obf: bootstrap.cad._uug
    method_1055: (
        arg0: ArrayBuffer | null | undefined,
        arg1: ((arg0: number) => ArrayBuffer | null | undefined) | undefined,
        arg2: AudioBuss,
        arg3: number,
        arg4: boolean,
        arg5: boolean,
        arg6: number,
        arg7: number
    ) => boolean | undefined;

    // 854 obf: bootstrap.cad._qhi
    method_1028: (arg0: number, arg1?: number) => void;

    // 854 obf: bootstrap.cad.start
    start: () => void;

    // 854 obf: bootstrap.cad._uuj
    method_1085: () => void;

    // 854 obf: bootstrap.cad._uuk
    method_1060: () => void;

    // 854 obf: bootstrap.cad._uum
    method_1061: () => void;

    // 854 obf: bootstrap.cad._qih
    method_1043: () => void;

    // 854 obf: bootstrap.cad._qif
    method_1042: (arg0: {
        // 854 obf: bootstrap._qhg
        method_1027: () =>
            | { method_1066: (arg0: number) => unknown }
            | {
                  method_1065: (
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

    // 854 obf: bootstrap.cad._cws
    method_3: () => void;

    // 854 obf: bootstrap.cad._ir
    method_789: () => boolean;

    // 854 obf: bootstrap.cad._uuq
    method_1056: () => boolean;

    // 854 obf: bootstrap.cad._uur
    method_1054: () => { method_1027: () => { method_1066: unknown } | { method_1065: unknown } } | undefined;

    // 854 obf: bootstrap.cad._dpn
    method_976: () => number;

    // 854 obf: bootstrap.cad._uut
    method_1086: () => boolean;

    // 854 obf: bootstrap.cad._qin
    method_1048: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 854 obf: bootstrap.cad._bur
    method_1047: () => void;

    // 854 obf: bootstrap.cad._qhq
    method_1033: (
        arg0:
            | ((
                  arg0: undefined,
                  arg1: undefined,
                  arg2: {
                      field_1122: undefined;
                      setPosition: unknown;
                      setVelocity: unknown;
                      method_1087: unknown;
                      field_1123: boolean;
                      field_1124: number;
                      field_1125: number;
                      field_1126: number;
                      method_1088: unknown;
                      method_1089: unknown;
                      field_1127: unknown;
                  }
              ) => unknown)
            | undefined,
        arg1: {
            field_1122: undefined;
            setPosition: unknown;
            setVelocity: unknown;
            method_1087: unknown;
            field_1123: boolean;
            field_1124: number;
            field_1125: number;
            field_1126: number;
            method_1088: unknown;
            method_1089: unknown;
            field_1127: unknown;
        }
    ) => void;

    // 854 obf: bootstrap.cad._ogc
    method_293: () => VoiceInstanceFlag;

    // 854 obf: bootstrap.cad._uvg
    method_1090: () => number;

    // 854 obf: bootstrap.cad._uvh
    method_1091: () => number;

    // 854 obf: bootstrap.cad.setPosition
    setPosition: (arg0: unknown) => void;

    // 854 obf: bootstrap.cad.setVelocity
    setVelocity: (arg0: unknown) => void;

    // 854 obf: bootstrap.cad._qhw
    method_1036: (arg0: number, arg1: number) => void;
}

// 854 mapped synthetic type
type VoiceInstanceFlag = boolean | (() => VoiceInstanceFlag);

// 854 obf: bootstrap.cad.a
// 854 obf: bootstrap.cad
export const VoiceInstance = () => {
    let method_7674: () => void;
    let method_7676: () => void;
    let method_7683: () => void;
    let method_7688: (arg0: unknown) => void;
    let method_7691: (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: { method_1084: () => number } | undefined,
        arg7: number,
        arg8: number
    ) =>
        | {
              // 854 obf: bootstrap._myo
              method_352: (
                  arg0: number
              ) => { method_1079: () => { onended: (arg0: unknown) => unknown } } | { method_1079: () => { field_1128: number } };
          }
        | undefined;
    let method_7692: (
        arg0: number,
        arg1: number,
        arg2: (arg0: {
            // 854 obf: bootstrap.outputBuffer
            outputBuffer: { numberOfChannels: number; getChannelData: (arg0: number) => unknown };
        }) => void,
        arg3: { method_1084: () => number } | undefined,
        arg4: number
    ) => void;
    let method_7693: (arg0: number, arg1: number, arg2: number) => number;
    let method_7694: (
        arg0: {
            // 854 obf: bootstrap.length
            length: number;
            // 854 obf: bootstrap.sampleRate
            sampleRate: number;
            // 854 obf: bootstrap.duration
            duration: number;
            // 854 obf: bootstrap.numberOfChannels
            numberOfChannels: number;

            // 854 obf: bootstrap.getChannelData
            getChannelData: (arg0: number) => unknown;
        },
        arg1: number | undefined,
        arg2?: boolean,
        arg3?: boolean
    ) => void;
    let method_7695: () => void;
    let method_7699: () => boolean;

    let method_7696: VoiceInstanceFlag;

    const var13 = true;
    method_7696 = false;
    let var14: number = AudioChannelConstants.field_444;
    let var15: number = VoiceState.field_936;
    let var16:
        | {
              // 854 obf: bootstrap._jzf
              method_1078: (arg0: { method_352: (arg0: number) => { method_1079: unknown } } | undefined) => unknown;

              // 854 obf: bootstrap._kam
              method_1080: () => number;

              // 854 obf: bootstrap._jze
              method_1081: (arg0: unknown, arg1: number) => void;

              // 854 obf: bootstrap._jzg
              method_1082: (arg0: { method_352: (arg0: number) => { method_1079: unknown } } | undefined) => boolean;

              // 854 obf: bootstrap._jzi
              method_1083: (arg0: { method_352: (arg0: number) => { method_1079: unknown } } | undefined) => boolean;

              // 854 obf: bootstrap.decodeAudioData
              decodeAudioData: (
                  arg0: VoiceInstance,
                  arg1: boolean | ArrayBuffer,
                  arg2:
                      | ArrayBuffer
                      | ((arg0: {
                            // 854 obf: bootstrap.length
                            length: number;
                            // 854 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 854 obf: bootstrap.duration
                            duration: number;
                            // 854 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 854 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }) => void),
                  arg3:
                      | ((arg0: {
                            // 854 obf: bootstrap.length
                            length: number;
                            // 854 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 854 obf: bootstrap.duration
                            duration: number;
                            // 854 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 854 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }) => void)
                      | (() => void),
                  arg4?: () => void
              ) => void;

              // 854 obf: bootstrap._jzq
              method_1092: (arg0: { method_352: (arg0: number) => { method_1079: unknown } } | undefined, arg1: number) => void;

              // 854 obf: bootstrap._kah
              method_1093: (arg0: { method_352: (arg0: number) => { method_1079: () => unknown } } | undefined) => number;

              // 854 obf: bootstrap._kaj
              method_1094: (arg0: VoiceInstance) => unknown;

              // 854 obf: bootstrap._jzw
              method_1095: (arg0: undefined, arg1: undefined) => void;

              // 854 obf: bootstrap._jzy
              method_1096: (arg0: undefined, arg1: undefined) => void;

              // 854 obf: bootstrap._kab
              method_1097: (arg0: undefined) => void;

              // 854 obf: bootstrap._kae
              method_1098: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void;
              // 854 obf: bootstrap._kag
              method_1087: unknown;
              // 854 obf: bootstrap._jzt
              method_1088: unknown;
              // 854 obf: bootstrap._jzu
              method_1089: unknown;

              // 854 obf: bootstrap._jzb
              method_1099: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: number,
                  arg6: number,
                  arg7: { method_1084: () => number } | undefined,
                  arg8: number,
                  arg9: {
                      field_1122: undefined;
                      setPosition: unknown;
                      setVelocity: unknown;
                      method_1087: unknown;
                      field_1123: boolean;
                      field_1124: number;
                      field_1125: number;
                      field_1126: number;
                      method_1088: unknown;
                      method_1089: unknown;
                      field_1127: unknown;
                  },
                  arg10: number,
                  arg11: boolean,
                  arg12: number,
                  arg13: number,
                  arg14: number
              ) => unknown;

              // 854 obf: bootstrap._jyx
              method_1100: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: number,
                  arg6: number,
                  arg7: { method_1084: () => number } | undefined,
                  arg8: number,
                  arg9: boolean,
                  arg10: number
              ) => unknown;

              // 854 obf: bootstrap._jzc
              method_1101: (
                  arg0: number,
                  arg1: number,
                  arg2: (arg0: { outputBuffer: { numberOfChannels: number; getChannelData: (arg0: unknown) => unknown } }) => void,
                  arg3: { method_1084: () => number } | undefined,
                  arg4: number,
                  arg5: boolean
              ) => { method_352: (arg0: number) => { method_1079: () => unknown } };

              // 854 obf: bootstrap._kao
              method_1102: (arg0: VoiceInstance) => boolean;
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
              // 854 obf: bootstrap._ogo
              method_1084: () => number;
          }
        | undefined;
    let var32: boolean;
    let var33:
        | ((
              arg0: undefined,
              arg1: undefined,
              arg2: {
                  field_1122: undefined;
                  setPosition: unknown;
                  setVelocity: unknown;
                  method_1087: unknown;
                  field_1123: boolean;
                  field_1124: number;
                  field_1125: number;
                  field_1126: number;
                  method_1088: unknown;
                  method_1089: unknown;
                  field_1127: unknown;
              }
          ) => unknown)
        | undefined;
    let var34: {
        // 854 obf: bootstrap._uuu
        field_1122: unknown;
        // 854 obf: bootstrap.setPosition
        setPosition: unknown;
        // 854 obf: bootstrap.setVelocity
        setVelocity: unknown;
        // 854 obf: bootstrap._kag
        method_1087: unknown;
        // 854 obf: bootstrap._uuv
        field_1123: boolean;
        // 854 obf: bootstrap._uux
        field_1124: number;
        // 854 obf: bootstrap._uuz
        field_1125: number;
        // 854 obf: bootstrap._uvb
        field_1126: number;
        // 854 obf: bootstrap._jzt
        method_1088: unknown;
        // 854 obf: bootstrap._jzu
        method_1089: unknown;
        // 854 obf: bootstrap._kpd
        field_1127: unknown;
    };
    let var35: unknown;
    let var36: unknown;
    let var37: number;
    let var38: number;
    let var39: number;
    let var40: boolean;
    let var41: (
        | {
              method_352: (arg0: number) => {
                  method_1079: () => {
                      buffer: unknown;
                      endTime: number;
                      scheduledStart: unknown;
                      field_1129: unknown;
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
              // 854 obf: bootstrap._qhg
              method_1027: () =>
                  | { method_1066: (arg0: number) => unknown }
                  | {
                        method_1065: (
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

    const method_7671 = (): boolean => {
        for (let var1 = 0; var1 < var41.length; var1++) {
            const var2 = var41[var1];
            if (var16!.method_1078(var2)) {
                return true;
            }
        }
        return var26 > 0.01 && var41.length > 0;
    };

    const method_7672 = () => {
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
                throw new Error('1818 ');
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

    const method_7673 = () => {
        if (var15 >= VoiceState.STOPPED || var15 < VoiceState.field_938) {
            return;
        }
        var15 = VoiceState.STOPPED;
        for (let var1 = 0; var1 < var41.length; var1++) {
            const var2:
                | {
                      method_352: (arg0: number) => {
                          method_1079: () => {
                              buffer: unknown;
                              endTime: unknown;
                              scheduledStart: unknown;
                              field_1129: unknown;
                              bufferOffset: unknown;
                              loopStart: unknown;
                              loopEnd: unknown;
                          };
                      };
                  }
                | undefined = var41[var1];
            const var3 = var16!.method_1082(var2);
            const var4 = var16!.method_1083(var2);
            if (var3 === true) {
                continue;
            }
            if (var4 === true) {
                var16!.method_1081(var2, 0);
            } else {
                var16!.method_1081(var2, 0);
            }
        }
        for (let var5 = 0; var5 < var41.length; var5++) {
            const var6:
                | {
                      method_352: (arg0: number) => {
                          method_1079: () => {
                              buffer: unknown;
                              endTime: unknown;
                              scheduledStart: unknown;
                              field_1129: unknown;
                              bufferOffset: unknown;
                              loopStart: unknown;
                              loopEnd: unknown;
                          };
                      };
                  }
                | undefined = var41[var5];
            const var7 = var16!.method_1082(var6);
            if (var7 === true) {
                var41.splice(var5, 1);
                --var5;
                continue;
            }
        }
    };

    method_7674 = () => {
        if (!method_7699()) {
            return;
        }
        var15 = VoiceState.PLAYING;
        for (let channel = 0; channel < var20; channel++) {
            var63[channel] = 0;
        }
        if (var59 && var60) {
            method_7692(1, var20, method_7675, var31, var26);
            return;
        }
        const singleLoop = var43 === 1 && var71;
        var65 = var16!.method_1080();
        for (let slot = 0; slot < var53!.length; slot++) {
            const buffer = var53![slot];
            const loopStart = method_7693(var23, var21, buffer.sampleRate) / buffer.sampleRate;
            const loopEnd = method_7693(var24, var21, buffer.sampleRate) / buffer.sampleRate;
            const duration = buffer.duration / var39;
            const end = var72 < 0 ? -1 : var65 + duration * (singleLoop ? var72 : 1);
            (
                var41.push as ((
                    arg0:
                        | {
                              // 854 obf: bootstrap._myo
                              method_352: (
                                  arg0: number
                              ) =>
                                  | { method_1079: () => { onended: (arg0: unknown) => unknown } }
                                  | { method_1079: () => { field_1128: number } };
                          }
                        | undefined
                ) => number) &
                    typeof var41.push
            )(method_7691(buffer, var65, end, loopStart, loopEnd, 0, var31, var26, var39));
            var55[slot] = var65;
            var54[slot] = duration;
            var65 += duration;
        }
    };

    const method_7675 = (arg0: {
        // 854 obf: bootstrap.outputBuffer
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

    method_7676 = () => {
        let var1: boolean;

        let var2: ArrayBuffer | null | undefined = undefined;
        let var3: number | undefined = undefined;

        if (method_7699() === false) {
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
                        const var6 = var77!.method_1027();
                        if ((var6 as typeof var6 & { method_1066: unknown }).method_1066 === undefined || (var6 as typeof var6 & { method_1066: (arg0: number) => unknown }).method_1066(var57) === undefined) {
                            (
                                var16!.decodeAudioData as (
                                    arg0: typeof var12,
                                    arg1: boolean,
                                    arg2: typeof var2,
                                    arg3: (arg0: {
                                        // 854 obf: bootstrap.length
                                        length: number;
                                        // 854 obf: bootstrap.sampleRate
                                        sampleRate: number;
                                        // 854 obf: bootstrap.duration
                                        duration: number;
                                        // 854 obf: bootstrap.numberOfChannels
                                        numberOfChannels: number;

                                        // 854 obf: bootstrap.getChannelData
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
                                        pausedPackets.push(() => method_7694(arg0, var3, false, var1));
                                    } else {
                                        method_7694(arg0, var3, true);
                                    }
                                },
                                false ? {} : method_7695
                            );
                        } else {
                            (method_7694 as ((arg0: unknown, arg1: number, arg2: boolean, arg3: boolean) => void) & typeof method_7694)(
                                (
                                    var77!.method_1027() as (
                                        | { method_1066: (arg0: number) => unknown }
                                        | {
                                              method_1065: (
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
                                        method_1066: (arg0: number) => {
                                            // 854 obf: bootstrap.length
                                            length: number;
                                            // 854 obf: bootstrap.sampleRate
                                            sampleRate: number;
                                            // 854 obf: bootstrap.duration
                                            duration: number;
                                            // 854 obf: bootstrap.numberOfChannels
                                            numberOfChannels: number;

                                            // 854 obf: bootstrap.getChannelData
                                            getChannelData: (arg0: number) => unknown;
                                        };
                                    }
                                ).method_1066(var57),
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
                            // 854 obf: bootstrap.length
                            length: number;
                            // 854 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 854 obf: bootstrap.duration
                            duration: number;
                            // 854 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 854 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }) => void,
                        arg3: (() => void) | {}
                    ) => void
                )(
                    var12,
                    var2,
                    (arg0): void => {
                        method_7694(arg0, var3);
                    },
                    false ? {} : method_7695
                );
                ++var56;
                const var8_2 = var59 ? var51 : var43;
                if (var56 >= var8_2) {
                    var56 = 0;
                }
            }
        }
    };

    const method_7677 = () => {
        if (var73) {
            return;
        }
        const var1 = var16!.method_1080();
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
                const var14 = var16!.method_1082(var13);
                if (var14 === true) {
                    var41.splice(var12, 1);
                    --var12;
                    continue;
                }
                var16!.method_1092(var13, var26);
                if (var32 === true) {
                    method_7688(var13);
                }
            }
            if (var15 == VoiceState.PLAYING) {
                const var15_2 = var43 <= 1 && var71 === true;
                if (var15_2) {
                    if (var72 > 0 && var5 + var8 * var72 < var1) {
                        var15 = VoiceState.field_940;
                    }
                } else if ((var71 === false || (var69 >= var72 && var72 >= 0)) && var50 >= var43 && var65 <= var1) {
                    var15 = VoiceState.field_940;
                }
            }
        }
    };

    const method_7678 = (): void => {
        method_7683();
        var15 = VoiceState.field_937;
    };

    method_7683 = (): void => {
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
            // 854 obf: bootstrap._uuu
            field_1122: unknown;
            // 854 obf: bootstrap.setPosition
            setPosition: unknown;
            // 854 obf: bootstrap.setVelocity
            setVelocity: unknown;
            // 854 obf: bootstrap._kag
            method_1087: unknown;
            // 854 obf: bootstrap._uuv
            field_1123: boolean;
            // 854 obf: bootstrap._uux
            field_1124: number;
            // 854 obf: bootstrap._uuz
            field_1125: number;
            // 854 obf: bootstrap._uvb
            field_1126: number;
            // 854 obf: bootstrap._jzt
            method_1088: unknown;
            // 854 obf: bootstrap._jzu
            method_1089: unknown;
            // 854 obf: bootstrap._kpd
            field_1127: unknown;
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

    const method_7686 = (): void => {
        if (var15 >= VoiceState.field_937 && var31 != undefined) {
            const var1 = var31.method_1084();
            let var2 = var1;
            let var3 = var26;
            for (let var4 = 0; var4 < var41.length; var4++) {
                const var5 = var16!.method_1093(var41[var4]);
                if (var5 > var3) {
                    var3 = var5;
                }
            }
            var2 *= var3;
            if (!method_7671() && var15 === VoiceState.PLAYING && !(var59 && var50 < var43)) {
                var2 = -1;
            }
            if (var75 != var2) {
                var75 = var2;
                var76 = true;
            }
        }
    };

    method_7688 = (arg0: unknown) => {
        if (var32 === false) {
            return;
        }
        if (var33 === undefined) {
            (var16!.method_1095 as (arg0_2: typeof arg0, arg1: typeof var35) => void)(arg0, var35);
            (var16!.method_1096 as (arg0_2: typeof arg0, arg1: typeof var36) => void)(arg0, var36);
            (var16!.method_1097 as (arg0_2: typeof arg0) => void)(arg0);
            (var16!.method_1098 as (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: number) => void)(arg0, var37, var38, 0.9);
        } else {
            var34.field_1122 = arg0;
            var34.setPosition = var16!.method_1095;
            var34.setVelocity = var16!.method_1096;
            var34.method_1087 = var16!.method_1087;
            var34.field_1123 = var78;
            var34.field_1124 = var79;
            var34.field_1125 = var80;
            var34.field_1126 = var81;
            var34.method_1088 = var16!.method_1088;
            var34.method_1089 = var16!.method_1089;
            (
                var33 as ((arg0: typeof var35, arg1: typeof var36, arg2: typeof var34) => ReturnType<NonNullable<typeof var33>>) &
                    typeof var33
            )(var35, var36, var34);
            (var16!.method_1097 as (arg0_2: typeof arg0) => void)(arg0);
            (var16!.method_1098 as (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: number) => void)(arg0, 1, 1e4, 0);
        }
    };

    const method_7690 = (arg0: {
        // 854 mapped synthetic member
        target: { field_1128: number };
    }): void => {
        arg0.target.field_1128 = PlaybackState.FINISHED_STATE;
    };

    method_7691 = (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: { method_1084: () => number } | undefined,
        arg7: number,
        arg8: number
    ) => {
        let var1:
            | {
                  // 854 obf: bootstrap._myo
                  method_352: (
                      arg0: number
                  ) => { method_1079: () => { onended: (arg0: unknown) => unknown } } | { method_1079: () => { field_1128: number } };
              }
            | undefined = undefined;
        const var2 = var71 === true && var43 <= 1;
        if (var33 !== undefined && var34 !== undefined && var34.field_1127 !== undefined) {
            var1 = (
                var16!.method_1099 as (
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
                      // 854 obf: bootstrap._myo
                      method_352: (
                          arg0: number
                      ) => { method_1079: () => { onended: (arg0: unknown) => unknown } } | { method_1079: () => { field_1128: number } };
                  }
                | undefined;
        } else {
            var1 = var16!.method_1100(arg0, arg1, arg2, arg5, var2, var2 ? arg3 : -1, var2 ? arg4 : -1, arg6, arg7, var32, arg8) as
                | {
                      // 854 obf: bootstrap._myo
                      method_352: (
                          arg0: number
                      ) => { method_1079: () => { onended: (arg0: unknown) => unknown } } | { method_1079: () => { field_1128: number } };
                  }
                | undefined;
        }
        if (var1 !== undefined) {
            (
                var1.method_352(AudioNodeType.field_445).method_1079() as (
                    { onended: (arg0: unknown) => unknown } | { field_1128: number }
                ) & {
                    onended: (arg0: {
                        // 854 mapped synthetic member
                        target: { field_1128: number };
                    }) => void;
                }
            ).onended = method_7690;
            (
                var1.method_352(AudioNodeType.field_445).method_1079() as (
                    { onended: (arg0: unknown) => unknown } | { field_1128: number }
                ) & { field_1128: number }
            ).field_1128 = PlaybackState.field_1121;
            return var1;
        }
    };

    method_7692 = (
        arg0: number,
        arg1: number,
        arg2: (arg0: {
            // 854 obf: bootstrap.outputBuffer
            outputBuffer: { numberOfChannels: number; getChannelData: (arg0: number) => unknown };
        }) => void,
        arg3: { method_1084: () => number } | undefined,
        arg4: number
    ): void => {
        const var1 = var16!.method_1101(arg0, arg1, arg2, arg3, arg4, var32);
        (
            var1.method_352(AudioNodeType.field_445).method_1079() as {
                method_1103: (arg0: {
                    // 854 mapped synthetic member
                    target: { field_1128: number };
                }) => void;
            }
        ).method_1103 = method_7690;
        (var1.method_352(AudioNodeType.field_445).method_1079() as { field_1128: number }).field_1128 = PlaybackState.field_1121;
        (var41.push as ((arg0: typeof var1) => number) & typeof var41.push)(var1);
    };

    method_7693 = (arg0: number, arg1: number, arg2: number): number => Math.max(Math.floor((arg2 / arg1) * arg0), 0);

    method_7694 = (arg0, arg1: number | undefined, arg2?: boolean, arg3?: boolean) => {
        if (var73) {
            return;
        }
        const var1 = arg2 ? var16!.method_1102(var12) : arg3;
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
        const var10 = method_7693(var23, var21, arg0.sampleRate);
        let var11 = method_7693(var24, var21, arg0.sampleRate);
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
        const var13 = var77!.method_1027();
        if ((var13 as typeof var13 & { method_1065: unknown }).method_1065 !== undefined) {
            (
                var13 as typeof var13 & {
                    method_1065: (
                        arg0: number,
                        arg1: {
                            // 854 obf: bootstrap.length
                            length: number;
                            // 854 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 854 obf: bootstrap.duration
                            duration: number;
                            // 854 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 854 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }
                    ) => void;
                }
            ).method_1065(var50, arg0);
        }
        if (var59 && var15 === VoiceState.PLAYING && !var60) {
            var65 = Math.max(var65, var16!.method_1080());
            const duration = (arg0.duration - var9) / var39;
            var54[arg1!] = duration;
            var55[arg1!] = var65;
            var5_2 = var65 + (var4 ? (var6 - var9) / var39 : duration);
            (
                var41.push as ((
                    arg0:
                        | {
                              // 854 obf: bootstrap._myo
                              method_352: (
                                  arg0: number
                              ) =>
                                  | { method_1079: () => { onended: (arg0: unknown) => unknown } }
                                  | { method_1079: () => { field_1128: number } };
                          }
                        | undefined
                ) => number) &
                    typeof var41.push
            )(method_7691(arg0, var65, var5_2, var9, var6, var9, var31, var26, var39));
            var65 += duration;
        }
        if (var4 === true) {
            ++var69;
        }
        ++var49;
        ++var50;
    };

    method_7695 = (): void => {
        method_7673();
    };

    method_7696 = (): VoiceInstanceFlag => {
        return method_7696;
    };

    method_7699 = (): boolean => {
        if (var15 === VoiceState.field_936 || var15 === VoiceState.field_937) {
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
        // 854 obf: bootstrap.cad._bg
        method_1(
            arg0: number,
            arg1: number,
            arg2: {
                // 854 obf: bootstrap._jzf
                method_1078: (arg0: { method_352: (arg0: number) => { method_1079: unknown } } | undefined) => unknown;

                // 854 obf: bootstrap._kam
                method_1080: () => number;

                // 854 obf: bootstrap._jze
                method_1081: (arg0: unknown, arg1: number) => void;

                // 854 obf: bootstrap._jzg
                method_1082: (arg0: { method_352: (arg0: number) => { method_1079: unknown } } | undefined) => boolean;

                // 854 obf: bootstrap._jzi
                method_1083: (arg0: { method_352: (arg0: number) => { method_1079: unknown } } | undefined) => boolean;

                // 854 obf: bootstrap.decodeAudioData
                decodeAudioData: (
                    arg0: VoiceInstance,
                    arg1: boolean | ArrayBuffer,
                    arg2:
                        | ArrayBuffer
                        | ((arg0: {
                              // 854 obf: bootstrap.length
                              length: number;
                              // 854 obf: bootstrap.sampleRate
                              sampleRate: number;
                              // 854 obf: bootstrap.duration
                              duration: number;
                              // 854 obf: bootstrap.numberOfChannels
                              numberOfChannels: number;

                              // 854 obf: bootstrap.getChannelData
                              getChannelData: (arg0: number) => unknown;
                          }) => void),
                    arg3:
                        | ((arg0: {
                              // 854 obf: bootstrap.length
                              length: number;
                              // 854 obf: bootstrap.sampleRate
                              sampleRate: number;
                              // 854 obf: bootstrap.duration
                              duration: number;
                              // 854 obf: bootstrap.numberOfChannels
                              numberOfChannels: number;

                              // 854 obf: bootstrap.getChannelData
                              getChannelData: (arg0: number) => unknown;
                          }) => void)
                        | (() => void),
                    arg4?: () => void
                ) => void;

                // 854 obf: bootstrap._jzq
                method_1092: (arg0: { method_352: (arg0: number) => { method_1079: unknown } } | undefined, arg1: number) => void;

                // 854 obf: bootstrap._kah
                method_1093: (arg0: { method_352: (arg0: number) => { method_1079: () => unknown } } | undefined) => number;

                // 854 obf: bootstrap._kaj
                method_1094: (arg0: VoiceInstance) => unknown;

                // 854 obf: bootstrap._jzw
                method_1095: (arg0: undefined, arg1: undefined) => void;

                // 854 obf: bootstrap._jzy
                method_1096: (arg0: undefined, arg1: undefined) => void;

                // 854 obf: bootstrap._kab
                method_1097: (arg0: undefined) => void;

                // 854 obf: bootstrap._kae
                method_1098: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void;
                // 854 obf: bootstrap._kag
                method_1087: unknown;
                // 854 obf: bootstrap._jzt
                method_1088: unknown;
                // 854 obf: bootstrap._jzu
                method_1089: unknown;

                // 854 obf: bootstrap._jzb
                method_1099: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: boolean,
                    arg5: number,
                    arg6: number,
                    arg7: { method_1084: () => number } | undefined,
                    arg8: number,
                    arg9: {
                        field_1122: undefined;
                        setPosition: unknown;
                        setVelocity: unknown;
                        method_1087: unknown;
                        field_1123: boolean;
                        field_1124: number;
                        field_1125: number;
                        field_1126: number;
                        method_1088: unknown;
                        method_1089: unknown;
                        field_1127: unknown;
                    },
                    arg10: number,
                    arg11: boolean,
                    arg12: number,
                    arg13: number,
                    arg14: number
                ) => unknown;

                // 854 obf: bootstrap._jyx
                method_1100: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: boolean,
                    arg5: number,
                    arg6: number,
                    arg7: { method_1084: () => number } | undefined,
                    arg8: number,
                    arg9: boolean,
                    arg10: number
                ) => unknown;

                // 854 obf: bootstrap._jzc
                method_1101: (
                    arg0: number,
                    arg1: number,
                    arg2: (arg0: { outputBuffer: { numberOfChannels: number; getChannelData: (arg0: unknown) => unknown } }) => void,
                    arg3: { method_1084: () => number } | undefined,
                    arg4: number,
                    arg5: boolean
                ) => { method_352: (arg0: number) => { method_1079: () => unknown } };

                // 854 obf: bootstrap._kao
                method_1102: (arg0: VoiceInstance) => boolean;
            },
            arg3: boolean
        ): boolean {
            method_7683();
            var40 = arg3;
            var14 = arg1;
            var15 = VoiceState.field_937;
            var16 = arg2;
            var52 = arg0;
            method_7696 = true;
            return true;
        },

        // 854 obf: bootstrap.cad._giw
        releaseResources(): void {
            var17 = undefined;
            var14 = AudioChannelConstants.field_444;
            var15 = VoiceState.field_936;
        },
        method_1049: method_7671,

        // 854 obf: bootstrap.cad._uug
        method_1055(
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
            return method_7672();
        },

        // 854 obf: bootstrap.cad._qhi
        method_1028(arg0: number, arg1?: number): void {
            if (arg1 !== undefined && arg1 > 0) {
                var27 = var26;
                var28 = arg0;
                var29 = var16!.method_1080() + arg1;
                var30 = var16!.method_1080();
            } else {
                var27 = -1;
                var28 = -1;
                var29 = -1;
                var30 = -1;
                var26 = arg0;
            }
        },

        // 854 obf: bootstrap.cad.start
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
            method_7676();
            if (var49 >= var51) {
                method_7674();
            }
        },

        // 854 obf: bootstrap.cad._uuj
        method_1085() {
            if (var15 >= VoiceState.LOADING) {
                return;
            }
            var15 = VoiceState.LOADING;
            for (let count = var49; count < var51; count++) {
                method_7676();
            }
        },

        // 854 obf: bootstrap.cad._uuk
        method_1060() {
            if (var73) {
                return;
            }
            var73 = true;
            var74 = var16!.method_1080();
            for (const nodes of var41) {
                var16!.method_1081(nodes, 0);
            }
        },

        // 854 obf: bootstrap.cad._uum
        method_1061() {
            if (!var73) {
                return;
            }
            var73 = false;
            const elapsed = var16!.method_1080() - var74;
            var65 += elapsed;
            for (let slot = 0; slot < var55.length; slot++) {
                if (var55[slot] !== undefined) {
                    var55[slot]! += elapsed;
                }
            }
            for (let index = 0; index < var41.length; index++) {
                const node = var41[index]!.method_352(AudioNodeType.field_445).method_1079();
                if (!node.buffer) {
                    continue;
                }
                if (node.endTime >= 0 && node.endTime <= var74) {
                    var41.splice(index--, 1);
                    continue;
                }
                const scheduled = node.scheduledStart ?? node.field_1129;
                const offset = ((node.bufferOffset ?? 0) as number) + Math.max(0, var74 - (scheduled as number)) * var39;
                const end = node.endTime < 0 ? -1 : node.endTime + elapsed;
                (var41[index] as
                    | {
                          method_352: (arg0: number) => {
                              method_1079: () => {
                                  buffer: unknown;
                                  endTime: unknown;
                                  scheduledStart: unknown;
                                  field_1129: unknown;
                                  bufferOffset: unknown;
                                  loopStart: unknown;
                                  loopEnd: unknown;
                              };
                          };
                      }
                    | {
                          // 854 obf: bootstrap._myo
                          method_352: (
                              arg0: number
                          ) =>
                              | { method_1079: () => { onended: (arg0: unknown) => unknown } }
                              | { method_1079: () => { field_1128: number } };
                      }
                    | undefined) = (
                    method_7691 as ((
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
                              // 854 obf: bootstrap._myo
                              method_352: (
                                  arg0: number
                              ) =>
                                  | { method_1079: () => { onended: (arg0: unknown) => unknown } }
                                  | { method_1079: () => { field_1128: number } };
                          }
                        | undefined) &
                        typeof method_7691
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
        method_1043: method_7673,

        method_1042(arg0: {
            // 854 obf: bootstrap._qhg
            method_1027: () =>
                | { method_1066: (arg0: number) => unknown }
                | {
                      method_1065: (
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
            if (var15 >= VoiceState.field_938) {
            }
            method_7683();
            var77 = arg0;
            var15 = VoiceState.field_938;
            return;
        },

        method_3() {
            if (var15 < VoiceState.field_938) {
            }
            var15 = VoiceState.RELEASING;
            return;
        },

        method_789(): boolean {
            return var15 === VoiceState.field_940;
        },

        method_1056: (): boolean => var15 === VoiceState.STOPPED,

        method_1054: () => var77,

        method_976: (): number => var75,

        // 854 obf: bootstrap.cad._uut
        method_1086(): boolean {
            const var1 = var76;
            var76 = false;
            return var1;
        },

        // 854 obf: bootstrap.cad._qin
        method_1048(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
            var78 = arg0;
            var79 = arg1;
            var80 = arg2;
            var81 = arg3;
        },

        method_1047() {
            if (var15 === VoiceState.RELEASING) {
                if (var16!.method_1094(var12)) {
                    method_7678();
                }
                return;
            }
            if (var73 || var15 >= VoiceState.STOPPED) {
                return;
            }
            method_7686();
            if (var15 >= VoiceState.LOADING) {
                if (var49 < (var59 ? var51 : var43)) {
                    method_7676();
                } else if (var15 < VoiceState.PLAYING) {
                    method_7674();
                }
            }
            method_7677();
        },

        method_1033(
            arg0:
                | ((
                      arg0: undefined,
                      arg1: undefined,
                      arg2: {
                          field_1122: undefined;
                          setPosition: unknown;
                          setVelocity: unknown;
                          method_1087: unknown;
                          field_1123: boolean;
                          field_1124: number;
                          field_1125: number;
                          field_1126: number;
                          method_1088: unknown;
                          method_1089: unknown;
                          field_1127: unknown;
                      }
                  ) => unknown)
                | undefined,
            arg1: {
                // 854 obf: bootstrap._uuu
                field_1122: unknown;
                // 854 obf: bootstrap.setPosition
                setPosition: unknown;
                // 854 obf: bootstrap.setVelocity
                setVelocity: unknown;
                // 854 obf: bootstrap._kag
                method_1087: unknown;
                // 854 obf: bootstrap._uuv
                field_1123: boolean;
                // 854 obf: bootstrap._uux
                field_1124: number;
                // 854 obf: bootstrap._uuz
                field_1125: number;
                // 854 obf: bootstrap._uvb
                field_1126: number;
                // 854 obf: bootstrap._jzt
                method_1088: unknown;
                // 854 obf: bootstrap._jzu
                method_1089: unknown;
                // 854 obf: bootstrap._kpd
                field_1127: unknown;
            }
        ): void {
            var33 = arg0;
            var34 = arg1;
        },
        method_293: method_7696,

        method_1090: (): number => var15,

        method_1091: (): number => var14,

        setPosition(arg0: unknown): void {
            var35 = arg0;
        },

        setVelocity(arg0: unknown): void {
            var36 = arg0;
        },

        method_1036(arg0: number, arg1: number): void {
            var37 = arg0;
            var38 = arg1;
        }
    } as VoiceInstance;

    return var12;
};
