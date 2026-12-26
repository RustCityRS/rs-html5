import type { AudioBuss } from './AudioBuss';
import { Packet } from '../../bytepacking/Packet';
import { AudioChannelConstants } from './AudioChannelConstants';
import { AudioNodeType } from './AudioNodeType';
import { PlaybackState } from './PlaybackState';
import { VoiceState } from './VoiceState';

// 858 obf: bootstrap.dr
export interface VoiceInstance {
    // 858 obf: bootstrap.dr._bf
    method_7: (
        arg0: number,
        arg1: number,
        arg2: {
            // 858 obf: bootstrap._jzw
            method_730: (arg0: { method_731: (arg0: number) => { getNode: unknown } } | undefined) => unknown;

            // 858 obf: bootstrap._kba
            method_712: () => number;

            // 858 obf: bootstrap._jzv
            method_732: (arg0: unknown, arg1: number) => void;

            // 858 obf: bootstrap._jzy
            method_733: (arg0: { method_731: (arg0: number) => { getNode: unknown } } | undefined) => boolean;

            // 858 obf: bootstrap._jzz
            method_734: (arg0: { method_731: (arg0: number) => { getNode: unknown } } | undefined) => boolean;

            // 858 obf: bootstrap.decodeAudioData
            decodeAudioData: (
                arg0: VoiceInstance,
                arg1: boolean | ArrayBuffer,
                arg2:
                    | ArrayBuffer
                    | ((arg0: {
                          // 858 obf: bootstrap.length
                          length: number;
                          // 858 obf: bootstrap.sampleRate
                          sampleRate: number;
                          // 858 obf: bootstrap.duration
                          duration: number;
                          // 858 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;

                          // 858 obf: bootstrap.getChannelData
                          getChannelData: (arg0: number) => unknown;
                      }) => void),
                arg3:
                    | ((arg0: {
                          // 858 obf: bootstrap.length
                          length: number;
                          // 858 obf: bootstrap.sampleRate
                          sampleRate: number;
                          // 858 obf: bootstrap.duration
                          duration: number;
                          // 858 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;

                          // 858 obf: bootstrap.getChannelData
                          getChannelData: (arg0: number) => unknown;
                      }) => void)
                    | (() => void),
                arg4?: () => void
            ) => void;

            // 858 obf: bootstrap._kaf
            method_755: (arg0: { method_731: (arg0: number) => { getNode: unknown } } | undefined, arg1: number) => void;

            // 858 obf: bootstrap._kaw
            method_756: (arg0: { method_731: (arg0: number) => { getNode: () => unknown } } | undefined) => number;

            // 858 obf: bootstrap._kax
            method_757: (arg0: VoiceInstance) => unknown;

            // 858 obf: bootstrap._kak
            method_758: (arg0: undefined, arg1: undefined) => void;

            // 858 obf: bootstrap._kal
            method_759: (arg0: undefined, arg1: undefined) => void;

            // 858 obf: bootstrap._kao
            method_760: (arg0: undefined) => void;

            // 858 obf: bootstrap._kas
            method_761: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void;
            // 858 obf: bootstrap._kau
            method_749: unknown;
            // 858 obf: bootstrap._kai
            method_750: unknown;
            // 858 obf: bootstrap._kaj
            method_751: unknown;

            // 858 obf: bootstrap._jzp
            method_762: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: boolean,
                arg5: number,
                arg6: number,
                arg7: { method_725: () => number } | undefined,
                arg8: number,
                arg9: {
                    field_804: undefined;
                    setPosition: unknown;
                    setVelocity: unknown;
                    method_749: unknown;
                    field_805: boolean;
                    field_806: number;
                    field_807: number;
                    field_808: number;
                    method_750: unknown;
                    method_751: unknown;
                    field_809: unknown;
                },
                arg10: number,
                arg11: boolean,
                arg12: number,
                arg13: number,
                arg14: number
            ) => unknown;

            // 858 obf: bootstrap._jzm
            method_763: (
                arg0: unknown,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: boolean,
                arg5: number,
                arg6: number,
                arg7: { method_725: () => number } | undefined,
                arg8: number,
                arg9: boolean,
                arg10: number
            ) => unknown;

            // 858 obf: bootstrap._jzr
            method_764: (
                arg0: number,
                arg1: number,
                arg2: (arg0: { outputBuffer: { numberOfChannels: number; getChannelData: (arg0: unknown) => unknown } }) => void,
                arg3: { method_725: () => number } | undefined,
                arg4: number,
                arg5: boolean
            ) => { method_731: (arg0: number) => { getNode: () => unknown } };

            // 858 obf: bootstrap._kbc
            method_765: (arg0: VoiceInstance) => boolean;
        },
        arg3: boolean
    ) => boolean;

    // 858 obf: bootstrap.dr._gho
    releaseResources: () => void;

    // 858 obf: bootstrap.dr._qhs
    method_735: () => boolean;

    // 858 obf: bootstrap.dr._usn
    method_736: (
        arg0: ArrayBuffer | null | undefined,
        arg1: ((arg0: number) => ArrayBuffer | null | undefined) | undefined,
        arg2: AudioBuss,
        arg3: number,
        arg4: boolean,
        arg5: boolean,
        arg6: number,
        arg7: number
    ) => boolean | undefined;

    // 858 obf: bootstrap.dr._qgn
    method_737: (arg0: number, arg1?: number) => void;

    // 858 obf: bootstrap.dr.start
    start: () => void;

    // 858 obf: bootstrap.dr._usq
    method_738: () => void;

    // 858 obf: bootstrap.dr._usr
    method_739: () => void;

    // 858 obf: bootstrap.dr._usu
    method_740: () => void;

    // 858 obf: bootstrap.dr._qhm
    method_741: () => void;

    // 858 obf: bootstrap.dr._qhk
    method_742: (arg0: {
        // 858 obf: bootstrap._qgm
        method_743: () =>
            | { method_766: (arg0: number) => unknown }
            | {
                  method_767: (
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

    // 858 obf: bootstrap.dr._cxc
    destruct: () => void;

    // 858 obf: bootstrap.dr._hu
    method_587: () => boolean;

    // 858 obf: bootstrap.dr._usx
    method_744: () => boolean;

    // 858 obf: bootstrap.dr._usy
    method_745: () => { method_743: () => { method_766: unknown } | { method_767: unknown } } | undefined;

    // 858 obf: bootstrap.dr._dpn
    getPriority: () => number;

    // 858 obf: bootstrap.dr._usz
    method_746: () => boolean;

    // 858 obf: bootstrap.dr._qhr
    method_747: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 858 obf: bootstrap.dr._bvf
    updateData: () => void;

    // 858 obf: bootstrap.dr._qgv
    method_748: (
        arg0:
            | ((
                  arg0: undefined,
                  arg1: undefined,
                  arg2: {
                      field_804: undefined;
                      setPosition: unknown;
                      setVelocity: unknown;
                      method_749: unknown;
                      field_805: boolean;
                      field_806: number;
                      field_807: number;
                      field_808: number;
                      method_750: unknown;
                      method_751: unknown;
                      field_809: unknown;
                  }
              ) => unknown)
            | undefined,
        arg1: {
            field_804: undefined;
            setPosition: unknown;
            setVelocity: unknown;
            method_749: unknown;
            field_805: boolean;
            field_806: number;
            field_807: number;
            field_808: number;
            method_750: unknown;
            method_751: unknown;
            field_809: unknown;
        }
    ) => void;

    // 858 obf: bootstrap.dr._ofv
    hasResourceAllocator: () => VoiceInstanceFlag;

    // 858 obf: bootstrap.dr._utn
    method_752: () => number;

    // 858 obf: bootstrap.dr._utp
    method_753: () => number;

    // 858 obf: bootstrap.dr.setPosition
    setPosition: (arg0: unknown) => void;

    // 858 obf: bootstrap.dr.setVelocity
    setVelocity: (arg0: unknown) => void;

    // 858 obf: bootstrap.dr._qha
    method_754: (arg0: number, arg1: number) => void;
}

// 858 mapped synthetic type
type VoiceInstanceFlag = boolean | (() => VoiceInstanceFlag);

// 858 obf: bootstrap.dr.a
// 858 obf: bootstrap.dr
export const VoiceInstance = () => {
    let method_6366: () => void;
    let method_6368: () => void;
    let method_6375: () => void;
    let method_6380: (arg0: unknown) => void;
    let method_6383: (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: { method_725: () => number } | undefined,
        arg7: number,
        arg8: number
    ) =>
        | {
              // 858 obf: bootstrap._mym
              method_731: (
                  arg0: number
              ) => { getNode: () => { onended: (arg0: unknown) => unknown } } | { getNode: () => { field_810: number } };
          }
        | undefined;
    let method_6384: (
        arg0: number,
        arg1: number,
        arg2: (arg0: {
            // 858 obf: bootstrap.outputBuffer
            outputBuffer: { numberOfChannels: number; getChannelData: (arg0: number) => unknown };
        }) => void,
        arg3: { method_725: () => number } | undefined,
        arg4: number
    ) => void;
    let method_6385: (arg0: number, arg1: number, arg2: number) => number;
    let method_6386: (
        arg0: {
            // 858 obf: bootstrap.length
            length: number;
            // 858 obf: bootstrap.sampleRate
            sampleRate: number;
            // 858 obf: bootstrap.duration
            duration: number;
            // 858 obf: bootstrap.numberOfChannels
            numberOfChannels: number;

            // 858 obf: bootstrap.getChannelData
            getChannelData: (arg0: number) => unknown;
        },
        arg1: number | undefined,
        arg2?: boolean,
        arg3?: boolean
    ) => void;
    let method_6387: () => void;
    let method_6391: () => boolean;

    let method_6388: VoiceInstanceFlag;

    const var13 = true;
    method_6388 = false;
    let var14: number = AudioChannelConstants.UNASSIGNED;
    let var15: number = VoiceState.field_802;
    let var16:
        | {
              // 858 obf: bootstrap._jzw
              method_730: (arg0: { method_731: (arg0: number) => { getNode: unknown } } | undefined) => unknown;

              // 858 obf: bootstrap._kba
              method_712: () => number;

              // 858 obf: bootstrap._jzv
              method_732: (arg0: unknown, arg1: number) => void;

              // 858 obf: bootstrap._jzy
              method_733: (arg0: { method_731: (arg0: number) => { getNode: unknown } } | undefined) => boolean;

              // 858 obf: bootstrap._jzz
              method_734: (arg0: { method_731: (arg0: number) => { getNode: unknown } } | undefined) => boolean;

              // 858 obf: bootstrap.decodeAudioData
              decodeAudioData: (
                  arg0: VoiceInstance,
                  arg1: boolean | ArrayBuffer,
                  arg2:
                      | ArrayBuffer
                      | ((arg0: {
                            // 858 obf: bootstrap.length
                            length: number;
                            // 858 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 858 obf: bootstrap.duration
                            duration: number;
                            // 858 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 858 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }) => void),
                  arg3:
                      | ((arg0: {
                            // 858 obf: bootstrap.length
                            length: number;
                            // 858 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 858 obf: bootstrap.duration
                            duration: number;
                            // 858 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 858 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }) => void)
                      | (() => void),
                  arg4?: () => void
              ) => void;

              // 858 obf: bootstrap._kaf
              method_755: (arg0: { method_731: (arg0: number) => { getNode: unknown } } | undefined, arg1: number) => void;

              // 858 obf: bootstrap._kaw
              method_756: (arg0: { method_731: (arg0: number) => { getNode: () => unknown } } | undefined) => number;

              // 858 obf: bootstrap._kax
              method_757: (arg0: VoiceInstance) => unknown;

              // 858 obf: bootstrap._kak
              method_758: (arg0: undefined, arg1: undefined) => void;

              // 858 obf: bootstrap._kal
              method_759: (arg0: undefined, arg1: undefined) => void;

              // 858 obf: bootstrap._kao
              method_760: (arg0: undefined) => void;

              // 858 obf: bootstrap._kas
              method_761: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void;
              // 858 obf: bootstrap._kau
              method_749: unknown;
              // 858 obf: bootstrap._kai
              method_750: unknown;
              // 858 obf: bootstrap._kaj
              method_751: unknown;

              // 858 obf: bootstrap._jzp
              method_762: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: number,
                  arg6: number,
                  arg7: { method_725: () => number } | undefined,
                  arg8: number,
                  arg9: {
                      field_804: undefined;
                      setPosition: unknown;
                      setVelocity: unknown;
                      method_749: unknown;
                      field_805: boolean;
                      field_806: number;
                      field_807: number;
                      field_808: number;
                      method_750: unknown;
                      method_751: unknown;
                      field_809: unknown;
                  },
                  arg10: number,
                  arg11: boolean,
                  arg12: number,
                  arg13: number,
                  arg14: number
              ) => unknown;

              // 858 obf: bootstrap._jzm
              method_763: (
                  arg0: unknown,
                  arg1: number,
                  arg2: number,
                  arg3: number,
                  arg4: boolean,
                  arg5: number,
                  arg6: number,
                  arg7: { method_725: () => number } | undefined,
                  arg8: number,
                  arg9: boolean,
                  arg10: number
              ) => unknown;

              // 858 obf: bootstrap._jzr
              method_764: (
                  arg0: number,
                  arg1: number,
                  arg2: (arg0: { outputBuffer: { numberOfChannels: number; getChannelData: (arg0: unknown) => unknown } }) => void,
                  arg3: { method_725: () => number } | undefined,
                  arg4: number,
                  arg5: boolean
              ) => { method_731: (arg0: number) => { getNode: () => unknown } };

              // 858 obf: bootstrap._kbc
              method_765: (arg0: VoiceInstance) => boolean;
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
              // 858 obf: bootstrap._ogk
              method_725: () => number;
          }
        | undefined;
    let var32: boolean;
    let var33:
        | ((
              arg0: undefined,
              arg1: undefined,
              arg2: {
                  field_804: undefined;
                  setPosition: unknown;
                  setVelocity: unknown;
                  method_749: unknown;
                  field_805: boolean;
                  field_806: number;
                  field_807: number;
                  field_808: number;
                  method_750: unknown;
                  method_751: unknown;
                  field_809: unknown;
              }
          ) => unknown)
        | undefined;
    let var34: {
        // 858 obf: bootstrap._utb
        field_804: unknown;
        // 858 obf: bootstrap.setPosition
        setPosition: unknown;
        // 858 obf: bootstrap.setVelocity
        setVelocity: unknown;
        // 858 obf: bootstrap._kau
        method_749: unknown;
        // 858 obf: bootstrap._utc
        field_805: boolean;
        // 858 obf: bootstrap._utd
        field_806: number;
        // 858 obf: bootstrap._ute
        field_807: number;
        // 858 obf: bootstrap._utg
        field_808: number;
        // 858 obf: bootstrap._kai
        method_750: unknown;
        // 858 obf: bootstrap._kaj
        method_751: unknown;
        // 858 obf: bootstrap._kpo
        field_809: unknown;
    };
    let var35: unknown;
    let var36: unknown;
    let var37: number;
    let var38: number;
    let var39: number;
    let var40: boolean;
    let var41: (
        | {
              method_731: (arg0: number) => {
                  getNode: () => {
                      buffer: unknown;
                      endTime: number;
                      scheduledStart: unknown;
                      field_811: unknown;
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
              // 858 obf: bootstrap._qgm
              method_743: () =>
                  | { method_766: (arg0: number) => unknown }
                  | {
                        method_767: (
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

    const method_6363 = (): boolean => {
        for (let var1 = 0; var1 < var41.length; var1++) {
            const var2 = var41[var1];
            if (var16!.method_730(var2)) {
                return true;
            }
        }
        return var26 > 0.01 && var41.length > 0;
    };

    const method_6364 = () => {
        let var1: ArrayBuffer | null | undefined;
        if (var17 !== undefined) {
            var1 = var17;
        } else if (var18 !== undefined) {
            var19 = 0;
            var1 = var18(var19);
        }

        if (var1 !== undefined && var1 !== null) {
            const var2 = new Packet(undefined, var1);
            if (var2.g1() !== 74 || var2.g1() != 65 || var2.g1() !== 71 || var2.g1() !== 65) {
                throw new Error('1682 ');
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

    const method_6365 = () => {
        if (var15 >= VoiceState.STOPPED || var15 < VoiceState.ALLOCATED) {
            return;
        }
        var15 = VoiceState.STOPPED;
        for (let var1 = 0; var1 < var41.length; var1++) {
            const var2:
                | {
                      method_731: (arg0: number) => {
                          getNode: () => {
                              buffer: unknown;
                              endTime: unknown;
                              scheduledStart: unknown;
                              field_811: unknown;
                              bufferOffset: unknown;
                              loopStart: unknown;
                              loopEnd: unknown;
                          };
                      };
                  }
                | undefined = var41[var1];
            const var3 = var16!.method_733(var2);
            const var4 = var16!.method_734(var2);
            if (var3 === true) {
                continue;
            }
            if (var4 === true) {
                var16!.method_732(var2, 0);
            } else {
                var16!.method_732(var2, 0);
            }
        }
        for (let var5 = 0; var5 < var41.length; var5++) {
            const var6:
                | {
                      method_731: (arg0: number) => {
                          getNode: () => {
                              buffer: unknown;
                              endTime: unknown;
                              scheduledStart: unknown;
                              field_811: unknown;
                              bufferOffset: unknown;
                              loopStart: unknown;
                              loopEnd: unknown;
                          };
                      };
                  }
                | undefined = var41[var5];
            const var7 = var16!.method_733(var6);
            if (var7 === true) {
                var41.splice(var5, 1);
                --var5;
                continue;
            }
        }
    };

    method_6366 = () => {
        if (!method_6391()) {
            return;
        }
        var15 = VoiceState.PLAYING;
        for (let channel = 0; channel < var20; channel++) {
            var63[channel] = 0;
        }
        if (var59 && var60) {
            method_6384(1, var20, method_6367, var31, var26);
            return;
        }
        const singleLoop = var43 === 1 && var71;
        var65 = var16!.method_712();
        for (let slot = 0; slot < var53!.length; slot++) {
            const buffer = var53![slot];
            const loopStart = method_6385(var23, var21, buffer.sampleRate) / buffer.sampleRate;
            const loopEnd = method_6385(var24, var21, buffer.sampleRate) / buffer.sampleRate;
            const duration = buffer.duration / var39;
            const end = var72 < 0 ? -1 : var65 + duration * (singleLoop ? var72 : 1);
            (
                var41.push as ((
                    arg0:
                        | {
                              // 858 obf: bootstrap._mym
                              method_731: (
                                  arg0: number
                              ) => { getNode: () => { onended: (arg0: unknown) => unknown } } | { getNode: () => { field_810: number } };
                          }
                        | undefined
                ) => number) &
                    typeof var41.push
            )(method_6383(buffer, var65, end, loopStart, loopEnd, 0, var31, var26, var39));
            var55[slot] = var65;
            var54[slot] = duration;
            var65 += duration;
        }
    };

    const method_6367 = (arg0: {
        // 858 obf: bootstrap.outputBuffer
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

    method_6368 = () => {
        let var1: boolean;

        let var2: ArrayBuffer | null | undefined = undefined;
        let var3: number | undefined = undefined;

        if (method_6391() === false) {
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
                        const var6 = var77!.method_743();
                        if ((var6 as typeof var6 & { method_766: unknown }).method_766 === undefined || (var6 as typeof var6 & { method_766: (arg0: number) => unknown }).method_766(var57) === undefined) {
                            (
                                var16!.decodeAudioData as (
                                    arg0: typeof var12,
                                    arg1: boolean,
                                    arg2: typeof var2,
                                    arg3: (arg0: {
                                        // 858 obf: bootstrap.length
                                        length: number;
                                        // 858 obf: bootstrap.sampleRate
                                        sampleRate: number;
                                        // 858 obf: bootstrap.duration
                                        duration: number;
                                        // 858 obf: bootstrap.numberOfChannels
                                        numberOfChannels: number;

                                        // 858 obf: bootstrap.getChannelData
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
                                        pausedPackets.push(() => method_6386(arg0, var3, false, var1));
                                    } else {
                                        method_6386(arg0, var3, true);
                                    }
                                },
                                false ? {} : method_6387
                            );
                        } else {
                            (method_6386 as ((arg0: unknown, arg1: number, arg2: boolean, arg3: boolean) => void) & typeof method_6386)(
                                (
                                    var77!.method_743() as (
                                        | { method_766: (arg0: number) => unknown }
                                        | {
                                              method_767: (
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
                                        method_766: (arg0: number) => {
                                            // 858 obf: bootstrap.length
                                            length: number;
                                            // 858 obf: bootstrap.sampleRate
                                            sampleRate: number;
                                            // 858 obf: bootstrap.duration
                                            duration: number;
                                            // 858 obf: bootstrap.numberOfChannels
                                            numberOfChannels: number;

                                            // 858 obf: bootstrap.getChannelData
                                            getChannelData: (arg0: number) => unknown;
                                        };
                                    }
                                ).method_766(var57),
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
                            // 858 obf: bootstrap.length
                            length: number;
                            // 858 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 858 obf: bootstrap.duration
                            duration: number;
                            // 858 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 858 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }) => void,
                        arg3: (() => void) | {}
                    ) => void
                )(
                    var12,
                    var2,
                    (arg0): void => {
                        method_6386(arg0, var3);
                    },
                    false ? {} : method_6387
                );
                ++var56;
                const var8_2 = var59 ? var51 : var43;
                if (var56 >= var8_2) {
                    var56 = 0;
                }
            }
        }
    };

    const method_6369 = () => {
        if (var73) {
            return;
        }
        const var1 = var16!.method_712();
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
                const var14 = var16!.method_733(var13);
                if (var14 === true) {
                    var41.splice(var12, 1);
                    --var12;
                    continue;
                }
                var16!.method_755(var13, var26);
                if (var32 === true) {
                    method_6380(var13);
                }
            }
            if (var15 == VoiceState.PLAYING) {
                const var15_2 = var43 <= 1 && var71 === true;
                if (var15_2) {
                    if (var72 > 0 && var5 + var8 * var72 < var1) {
                        var15 = VoiceState.field_803;
                    }
                } else if ((var71 === false || (var69 >= var72 && var72 >= 0)) && var50 >= var43 && var65 <= var1) {
                    var15 = VoiceState.field_803;
                }
            }
        }
    };

    const method_6370 = (): void => {
        method_6375();
        var15 = VoiceState.AVAILABLE;
    };

    method_6375 = (): void => {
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
            // 858 obf: bootstrap._utb
            field_804: unknown;
            // 858 obf: bootstrap.setPosition
            setPosition: unknown;
            // 858 obf: bootstrap.setVelocity
            setVelocity: unknown;
            // 858 obf: bootstrap._kau
            method_749: unknown;
            // 858 obf: bootstrap._utc
            field_805: boolean;
            // 858 obf: bootstrap._utd
            field_806: number;
            // 858 obf: bootstrap._ute
            field_807: number;
            // 858 obf: bootstrap._utg
            field_808: number;
            // 858 obf: bootstrap._kai
            method_750: unknown;
            // 858 obf: bootstrap._kaj
            method_751: unknown;
            // 858 obf: bootstrap._kpo
            field_809: unknown;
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

    const method_6378 = (): void => {
        if (var15 >= VoiceState.AVAILABLE && var31 != undefined) {
            const var1 = var31.method_725();
            let var2 = var1;
            let var3 = var26;
            for (let var4 = 0; var4 < var41.length; var4++) {
                const var5 = var16!.method_756(var41[var4]);
                if (var5 > var3) {
                    var3 = var5;
                }
            }
            var2 *= var3;
            if (!method_6363() && var15 === VoiceState.PLAYING && !(var59 && var50 < var43)) {
                var2 = -1;
            }
            if (var75 != var2) {
                var75 = var2;
                var76 = true;
            }
        }
    };

    method_6380 = (arg0: unknown) => {
        if (var32 === false) {
            return;
        }
        if (var33 === undefined) {
            (var16!.method_758 as (arg0_2: typeof arg0, arg1: typeof var35) => void)(arg0, var35);
            (var16!.method_759 as (arg0_2: typeof arg0, arg1: typeof var36) => void)(arg0, var36);
            (var16!.method_760 as (arg0_2: typeof arg0) => void)(arg0);
            (var16!.method_761 as (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: number) => void)(arg0, var37, var38, 0.9);
        } else {
            var34.field_804 = arg0;
            var34.setPosition = var16!.method_758;
            var34.setVelocity = var16!.method_759;
            var34.method_749 = var16!.method_749;
            var34.field_805 = var78;
            var34.field_806 = var79;
            var34.field_807 = var80;
            var34.field_808 = var81;
            var34.method_750 = var16!.method_750;
            var34.method_751 = var16!.method_751;
            (
                var33 as ((arg0: typeof var35, arg1: typeof var36, arg2: typeof var34) => ReturnType<NonNullable<typeof var33>>) &
                    typeof var33
            )(var35, var36, var34);
            (var16!.method_760 as (arg0_2: typeof arg0) => void)(arg0);
            (var16!.method_761 as (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: number) => void)(arg0, 1, 1e4, 0);
        }
    };

    const method_6382 = (arg0: {
        // 858 mapped synthetic member
        target: { field_810: number };
    }): void => {
        arg0.target.field_810 = PlaybackState.FINISHED_STATE;
    };

    method_6383 = (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: { method_725: () => number } | undefined,
        arg7: number,
        arg8: number
    ) => {
        let var1:
            | {
                  // 858 obf: bootstrap._mym
                  method_731: (
                      arg0: number
                  ) => { getNode: () => { onended: (arg0: unknown) => unknown } } | { getNode: () => { field_810: number } };
              }
            | undefined = undefined;
        const var2 = var71 === true && var43 <= 1;
        if (var33 !== undefined && var34 !== undefined && var34.field_809 !== undefined) {
            var1 = (
                var16!.method_762 as (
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
                      // 858 obf: bootstrap._mym
                      method_731: (
                          arg0: number
                      ) => { getNode: () => { onended: (arg0: unknown) => unknown } } | { getNode: () => { field_810: number } };
                  }
                | undefined;
        } else {
            var1 = var16!.method_763(arg0, arg1, arg2, arg5, var2, var2 ? arg3 : -1, var2 ? arg4 : -1, arg6, arg7, var32, arg8) as
                | {
                      // 858 obf: bootstrap._mym
                      method_731: (
                          arg0: number
                      ) => { getNode: () => { onended: (arg0: unknown) => unknown } } | { getNode: () => { field_810: number } };
                  }
                | undefined;
        }
        if (var1 !== undefined) {
            (
                var1.method_731(AudioNodeType.SOURCE).getNode() as ({ onended: (arg0: unknown) => unknown } | { field_810: number }) & {
                    onended: (arg0: {
                        // 858 mapped synthetic member
                        target: { field_810: number };
                    }) => void;
                }
            ).onended = method_6382;
            (
                var1.method_731(AudioNodeType.SOURCE).getNode() as ({ onended: (arg0: unknown) => unknown } | { field_810: number }) & {
                    field_810: number;
                }
            ).field_810 = PlaybackState.PLAYING_STATE;
            return var1;
        }
    };

    method_6384 = (
        arg0: number,
        arg1: number,
        arg2: (arg0: {
            // 858 obf: bootstrap.outputBuffer
            outputBuffer: { numberOfChannels: number; getChannelData: (arg0: number) => unknown };
        }) => void,
        arg3: { method_725: () => number } | undefined,
        arg4: number
    ): void => {
        const var1 = var16!.method_764(arg0, arg1, arg2, arg3, arg4, var32);
        (
            var1.method_731(AudioNodeType.SOURCE).getNode() as {
                method_768: (arg0: {
                    // 858 mapped synthetic member
                    target: { field_810: number };
                }) => void;
            }
        ).method_768 = method_6382;
        (var1.method_731(AudioNodeType.SOURCE).getNode() as { field_810: number }).field_810 = PlaybackState.PLAYING_STATE;
        (var41.push as ((arg0: typeof var1) => number) & typeof var41.push)(var1);
    };

    method_6385 = (arg0: number, arg1: number, arg2: number): number => Math.max(Math.floor((arg2 / arg1) * arg0), 0);

    method_6386 = (arg0, arg1: number | undefined, arg2?: boolean, arg3?: boolean) => {
        if (var73) {
            return;
        }
        const var1 = arg2 ? var16!.method_765(var12) : arg3;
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
        const var10 = method_6385(var23, var21, arg0.sampleRate);
        let var11 = method_6385(var24, var21, arg0.sampleRate);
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
        const var13 = var77!.method_743();
        if ((var13 as typeof var13 & { method_767: unknown }).method_767 !== undefined) {
            (
                var13 as typeof var13 & {
                    method_767: (
                        arg0: number,
                        arg1: {
                            // 858 obf: bootstrap.length
                            length: number;
                            // 858 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 858 obf: bootstrap.duration
                            duration: number;
                            // 858 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 858 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }
                    ) => void;
                }
            ).method_767(var50, arg0);
        }
        if (var59 && var15 === VoiceState.PLAYING && !var60) {
            var65 = Math.max(var65, var16!.method_712());
            const duration = (arg0.duration - var9) / var39;
            var54[arg1!] = duration;
            var55[arg1!] = var65;
            var5_2 = var65 + (var4 ? (var6 - var9) / var39 : duration);
            (
                var41.push as ((
                    arg0:
                        | {
                              // 858 obf: bootstrap._mym
                              method_731: (
                                  arg0: number
                              ) => { getNode: () => { onended: (arg0: unknown) => unknown } } | { getNode: () => { field_810: number } };
                          }
                        | undefined
                ) => number) &
                    typeof var41.push
            )(method_6383(arg0, var65, var5_2, var9, var6, var9, var31, var26, var39));
            var65 += duration;
        }
        if (var4 === true) {
            ++var69;
        }
        ++var49;
        ++var50;
    };

    method_6387 = (): void => {
        method_6365();
    };

    method_6388 = (): VoiceInstanceFlag => {
        return method_6388;
    };

    method_6391 = (): boolean => {
        if (var15 === VoiceState.field_802 || var15 === VoiceState.AVAILABLE) {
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
        // 858 obf: bootstrap.dr._bf
        method_7(
            arg0: number,
            arg1: number,
            arg2: {
                // 858 obf: bootstrap._jzw
                method_730: (arg0: { method_731: (arg0: number) => { getNode: unknown } } | undefined) => unknown;

                // 858 obf: bootstrap._kba
                method_712: () => number;

                // 858 obf: bootstrap._jzv
                method_732: (arg0: unknown, arg1: number) => void;

                // 858 obf: bootstrap._jzy
                method_733: (arg0: { method_731: (arg0: number) => { getNode: unknown } } | undefined) => boolean;

                // 858 obf: bootstrap._jzz
                method_734: (arg0: { method_731: (arg0: number) => { getNode: unknown } } | undefined) => boolean;

                // 858 obf: bootstrap.decodeAudioData
                decodeAudioData: (
                    arg0: VoiceInstance,
                    arg1: boolean | ArrayBuffer,
                    arg2:
                        | ArrayBuffer
                        | ((arg0: {
                              // 858 obf: bootstrap.length
                              length: number;
                              // 858 obf: bootstrap.sampleRate
                              sampleRate: number;
                              // 858 obf: bootstrap.duration
                              duration: number;
                              // 858 obf: bootstrap.numberOfChannels
                              numberOfChannels: number;

                              // 858 obf: bootstrap.getChannelData
                              getChannelData: (arg0: number) => unknown;
                          }) => void),
                    arg3:
                        | ((arg0: {
                              // 858 obf: bootstrap.length
                              length: number;
                              // 858 obf: bootstrap.sampleRate
                              sampleRate: number;
                              // 858 obf: bootstrap.duration
                              duration: number;
                              // 858 obf: bootstrap.numberOfChannels
                              numberOfChannels: number;

                              // 858 obf: bootstrap.getChannelData
                              getChannelData: (arg0: number) => unknown;
                          }) => void)
                        | (() => void),
                    arg4?: () => void
                ) => void;

                // 858 obf: bootstrap._kaf
                method_755: (arg0: { method_731: (arg0: number) => { getNode: unknown } } | undefined, arg1: number) => void;

                // 858 obf: bootstrap._kaw
                method_756: (arg0: { method_731: (arg0: number) => { getNode: () => unknown } } | undefined) => number;

                // 858 obf: bootstrap._kax
                method_757: (arg0: VoiceInstance) => unknown;

                // 858 obf: bootstrap._kak
                method_758: (arg0: undefined, arg1: undefined) => void;

                // 858 obf: bootstrap._kal
                method_759: (arg0: undefined, arg1: undefined) => void;

                // 858 obf: bootstrap._kao
                method_760: (arg0: undefined) => void;

                // 858 obf: bootstrap._kas
                method_761: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void;
                // 858 obf: bootstrap._kau
                method_749: unknown;
                // 858 obf: bootstrap._kai
                method_750: unknown;
                // 858 obf: bootstrap._kaj
                method_751: unknown;

                // 858 obf: bootstrap._jzp
                method_762: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: boolean,
                    arg5: number,
                    arg6: number,
                    arg7: { method_725: () => number } | undefined,
                    arg8: number,
                    arg9: {
                        field_804: undefined;
                        setPosition: unknown;
                        setVelocity: unknown;
                        method_749: unknown;
                        field_805: boolean;
                        field_806: number;
                        field_807: number;
                        field_808: number;
                        method_750: unknown;
                        method_751: unknown;
                        field_809: unknown;
                    },
                    arg10: number,
                    arg11: boolean,
                    arg12: number,
                    arg13: number,
                    arg14: number
                ) => unknown;

                // 858 obf: bootstrap._jzm
                method_763: (
                    arg0: unknown,
                    arg1: number,
                    arg2: number,
                    arg3: number,
                    arg4: boolean,
                    arg5: number,
                    arg6: number,
                    arg7: { method_725: () => number } | undefined,
                    arg8: number,
                    arg9: boolean,
                    arg10: number
                ) => unknown;

                // 858 obf: bootstrap._jzr
                method_764: (
                    arg0: number,
                    arg1: number,
                    arg2: (arg0: { outputBuffer: { numberOfChannels: number; getChannelData: (arg0: unknown) => unknown } }) => void,
                    arg3: { method_725: () => number } | undefined,
                    arg4: number,
                    arg5: boolean
                ) => { method_731: (arg0: number) => { getNode: () => unknown } };

                // 858 obf: bootstrap._kbc
                method_765: (arg0: VoiceInstance) => boolean;
            },
            arg3: boolean
        ): boolean {
            method_6375();
            var40 = arg3;
            var14 = arg1;
            var15 = VoiceState.AVAILABLE;
            var16 = arg2;
            var52 = arg0;
            method_6388 = true;
            return true;
        },

        // 858 obf: bootstrap.dr._gho
        releaseResources(): void {
            var17 = undefined;
            var14 = AudioChannelConstants.UNASSIGNED;
            var15 = VoiceState.field_802;
        },
        method_735: method_6363,

        // 858 obf: bootstrap.dr._usn
        method_736(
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
            return method_6364();
        },

        // 858 obf: bootstrap.dr._qgn
        method_737(arg0: number, arg1?: number): void {
            if (arg1 !== undefined && arg1 > 0) {
                var27 = var26;
                var28 = arg0;
                var29 = var16!.method_712() + arg1;
                var30 = var16!.method_712();
            } else {
                var27 = -1;
                var28 = -1;
                var29 = -1;
                var30 = -1;
                var26 = arg0;
            }
        },

        // 858 obf: bootstrap.dr.start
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
            method_6368();
            if (var49 >= var51) {
                method_6366();
            }
        },

        // 858 obf: bootstrap.dr._usq
        method_738() {
            if (var15 >= VoiceState.LOADING) {
                return;
            }
            var15 = VoiceState.LOADING;
            for (let count = var49; count < var51; count++) {
                method_6368();
            }
        },

        // 858 obf: bootstrap.dr._usr
        method_739() {
            if (var73) {
                return;
            }
            var73 = true;
            var74 = var16!.method_712();
            for (const nodes of var41) {
                var16!.method_732(nodes, 0);
            }
        },

        // 858 obf: bootstrap.dr._usu
        method_740() {
            if (!var73) {
                return;
            }
            var73 = false;
            const elapsed = var16!.method_712() - var74;
            var65 += elapsed;
            for (let slot = 0; slot < var55.length; slot++) {
                if (var55[slot] !== undefined) {
                    var55[slot]! += elapsed;
                }
            }
            for (let index = 0; index < var41.length; index++) {
                const node = var41[index]!.method_731(AudioNodeType.SOURCE).getNode();
                if (!node.buffer) {
                    continue;
                }
                if (node.endTime >= 0 && node.endTime <= var74) {
                    var41.splice(index--, 1);
                    continue;
                }
                const scheduled = node.scheduledStart ?? node.field_811;
                const offset = ((node.bufferOffset ?? 0) as number) + Math.max(0, var74 - (scheduled as number)) * var39;
                const end = node.endTime < 0 ? -1 : node.endTime + elapsed;
                (var41[index] as
                    | {
                          method_731: (arg0: number) => {
                              getNode: () => {
                                  buffer: unknown;
                                  endTime: unknown;
                                  scheduledStart: unknown;
                                  field_811: unknown;
                                  bufferOffset: unknown;
                                  loopStart: unknown;
                                  loopEnd: unknown;
                              };
                          };
                      }
                    | {
                          // 858 obf: bootstrap._mym
                          method_731: (
                              arg0: number
                          ) => { getNode: () => { onended: (arg0: unknown) => unknown } } | { getNode: () => { field_810: number } };
                      }
                    | undefined) = (
                    method_6383 as ((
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
                              // 858 obf: bootstrap._mym
                              method_731: (
                                  arg0: number
                              ) => { getNode: () => { onended: (arg0: unknown) => unknown } } | { getNode: () => { field_810: number } };
                          }
                        | undefined) &
                        typeof method_6383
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
        method_741: method_6365,

        method_742(arg0: {
            // 858 obf: bootstrap._qgm
            method_743: () =>
                | { method_766: (arg0: number) => unknown }
                | {
                      method_767: (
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
            if (var15 >= VoiceState.ALLOCATED) {
            }
            method_6375();
            var77 = arg0;
            var15 = VoiceState.ALLOCATED;
            return;
        },

        destruct() {
            if (var15 < VoiceState.ALLOCATED) {
            }
            var15 = VoiceState.RELEASING;
            return;
        },

        method_587(): boolean {
            return var15 === VoiceState.field_803;
        },

        method_744: (): boolean => var15 === VoiceState.STOPPED,

        method_745: () => var77,

        getPriority: (): number => var75,

        // 858 obf: bootstrap.dr._usz
        method_746(): boolean {
            const var1 = var76;
            var76 = false;
            return var1;
        },

        // 858 obf: bootstrap.dr._qhr
        method_747(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
            var78 = arg0;
            var79 = arg1;
            var80 = arg2;
            var81 = arg3;
        },

        updateData() {
            if (var15 === VoiceState.RELEASING) {
                if (var16!.method_757(var12)) {
                    method_6370();
                }
                return;
            }
            if (var73 || var15 >= VoiceState.STOPPED) {
                return;
            }
            method_6378();
            if (var15 >= VoiceState.LOADING) {
                if (var49 < (var59 ? var51 : var43)) {
                    method_6368();
                } else if (var15 < VoiceState.PLAYING) {
                    method_6366();
                }
            }
            method_6369();
        },

        method_748(
            arg0:
                | ((
                      arg0: undefined,
                      arg1: undefined,
                      arg2: {
                          field_804: undefined;
                          setPosition: unknown;
                          setVelocity: unknown;
                          method_749: unknown;
                          field_805: boolean;
                          field_806: number;
                          field_807: number;
                          field_808: number;
                          method_750: unknown;
                          method_751: unknown;
                          field_809: unknown;
                      }
                  ) => unknown)
                | undefined,
            arg1: {
                // 858 obf: bootstrap._utb
                field_804: unknown;
                // 858 obf: bootstrap.setPosition
                setPosition: unknown;
                // 858 obf: bootstrap.setVelocity
                setVelocity: unknown;
                // 858 obf: bootstrap._kau
                method_749: unknown;
                // 858 obf: bootstrap._utc
                field_805: boolean;
                // 858 obf: bootstrap._utd
                field_806: number;
                // 858 obf: bootstrap._ute
                field_807: number;
                // 858 obf: bootstrap._utg
                field_808: number;
                // 858 obf: bootstrap._kai
                method_750: unknown;
                // 858 obf: bootstrap._kaj
                method_751: unknown;
                // 858 obf: bootstrap._kpo
                field_809: unknown;
            }
        ): void {
            var33 = arg0;
            var34 = arg1;
        },
        hasResourceAllocator: method_6388,

        method_752: (): number => var15,

        method_753: (): number => var14,

        setPosition(arg0: unknown): void {
            var35 = arg0;
        },

        setVelocity(arg0: unknown): void {
            var36 = arg0;
        },

        method_754(arg0: number, arg1: number): void {
            var37 = arg0;
            var38 = arg1;
        }
    } as VoiceInstance;

    return var12;
};
