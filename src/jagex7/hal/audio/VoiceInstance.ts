import type { AudioBuss } from './AudioBuss';
import { Packet } from '../../bytepacking/Packet';
import { AudioChannelConstants } from './AudioChannelConstants';
import { AudioNodeType } from './AudioNodeType';
import { VoiceState } from './VoiceState';

// 789 obf: bootstrap.bew
export interface VoiceInstance {
    // 789 obf: bootstrap.bew._bi
    method_27: (
        arg0: number,
        arg1: number,
        arg2: {
            // 789 obf: bootstrap._jrn
            method_1265: (arg0: { method_1130: (arg0: number) => { method_1266: unknown } } | undefined) => unknown;

            // 789 obf: bootstrap._jsu
            method_1070: () => number;

            // 789 obf: bootstrap._jrl
            method_1267: (arg0: unknown, arg1: number) => void;

            // 789 obf: bootstrap._jrp
            method_1268: (arg0: { method_1130: (arg0: number) => { method_1266: unknown } } | undefined) => boolean;

            // 789 obf: bootstrap._jrr
            method_1269: (arg0: { method_1130: (arg0: number) => { method_1266: unknown } } | undefined) => boolean;

            // 789 obf: bootstrap.decodeAudioData
            decodeAudioData: (
                arg0: {
                    method_27: (arg0: number, arg1: number, arg2: unknown, arg3: boolean) => boolean;
                    releaseResources: () => void;
                    method_1230: () => boolean;
                    method_1236: (
                        arg0: ArrayBuffer,
                        arg1: unknown,
                        arg2: { method_1084: () => unknown },
                        arg3: number,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: number,
                        arg7: number
                    ) => boolean | undefined;
                    method_1209: (arg0: number, arg1?: number) => void;
                    start: () => undefined;
                    method_1270: () => undefined;
                    method_1241: () => undefined;
                    method_1242: () => undefined;
                    method_1225: () => undefined;
                    method_1224: (arg0: { method_1208: () => unknown }) => undefined;
                    method_29: () => undefined;
                    method_1237: () => boolean;
                    method_1238: () => boolean;
                    method_1235: () => { method_1208: unknown } | undefined;
                    method_1223: () => number;
                    method_1271: () => boolean;
                    method_1229: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;
                    method_1086: () => undefined;
                    method_1214: (
                        arg0: unknown,
                        arg1: {
                            field_1312: undefined;
                            setPosition: unknown;
                            setVelocity: unknown;
                            method_1272: unknown;
                            field_1313: boolean;
                            field_1314: number;
                            field_1315: number;
                            field_1316: number;
                            method_1273: unknown;
                            method_1274: unknown;
                            field_1317: unknown;
                        }
                    ) => void;
                    method_158: () => VoiceInstanceFlag;
                    method_1275: () => number;
                    method_1276: () => number;
                    setPosition: (arg0: unknown) => void;
                    setVelocity: (arg0: unknown) => void;
                    method_1217: (arg0: number, arg1: number) => void;
                },
                arg1: boolean | { slice: (arg0: number, arg1: number) => unknown },
                arg2:
                    | { slice: (arg0: number, arg1: number) => unknown }
                    | ((arg0: {
                          // 789 obf: bootstrap.length
                          length: number;
                          // 789 obf: bootstrap.sampleRate
                          sampleRate: number;
                          // 789 obf: bootstrap.duration
                          duration: number;
                          // 789 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;

                          // 789 obf: bootstrap.getChannelData
                          getChannelData: (arg0: number) => unknown;
                      }) => void),
                arg3:
                    | ((arg0: {
                          // 789 obf: bootstrap.length
                          length: number;
                          // 789 obf: bootstrap.sampleRate
                          sampleRate: number;
                          // 789 obf: bootstrap.duration
                          duration: number;
                          // 789 obf: bootstrap.numberOfChannels
                          numberOfChannels: number;

                          // 789 obf: bootstrap.getChannelData
                          getChannelData: (arg0: number) => unknown;
                      }) => void)
                    | (() => void),
                arg4?: () => void
            ) => void;

            // 789 obf: bootstrap._jsa
            method_1277: (arg0: { method_1130: (arg0: number) => { method_1266: unknown } } | undefined, arg1: number) => void;

            // 789 obf: bootstrap._jsq
            method_1278: (arg0: { method_1130: (arg0: number) => { method_1266: () => unknown } } | undefined) => number;

            // 789 obf: bootstrap._jsr
            method_1279: (arg0: {
                method_27: (arg0: number, arg1: number, arg2: unknown, arg3: boolean) => boolean;
                releaseResources: () => void;
                method_1230: () => boolean;
                method_1236: (
                    arg0: ArrayBuffer,
                    arg1: unknown,
                    arg2: { method_1084: () => unknown },
                    arg3: number,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: number,
                    arg7: number
                ) => boolean | undefined;
                method_1209: (arg0: number, arg1?: number) => void;
                start: () => undefined;
                method_1270: () => undefined;
                method_1241: () => undefined;
                method_1242: () => undefined;
                method_1225: () => undefined;
                method_1224: (arg0: { method_1208: () => unknown }) => undefined;
                method_29: () => undefined;
                method_1237: () => boolean;
                method_1238: () => boolean;
                method_1235: () => { method_1208: unknown } | undefined;
                method_1223: () => number;
                method_1271: () => boolean;
                method_1229: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;
                method_1086: () => undefined;
                method_1214: (
                    arg0: unknown,
                    arg1: {
                        field_1312: undefined;
                        setPosition: unknown;
                        setVelocity: unknown;
                        method_1272: unknown;
                        field_1313: boolean;
                        field_1314: number;
                        field_1315: number;
                        field_1316: number;
                        method_1273: unknown;
                        method_1274: unknown;
                        field_1317: unknown;
                    }
                ) => void;
                method_158: () => VoiceInstanceFlag;
                method_1275: () => number;
                method_1276: () => number;
                setPosition: (arg0: unknown) => void;
                setVelocity: (arg0: unknown) => void;
                method_1217: (arg0: number, arg1: number) => void;
            }) => unknown;

            // 789 obf: bootstrap._jsf
            method_1280: (arg0: undefined, arg1: undefined) => void;

            // 789 obf: bootstrap._jsh
            method_1281: (arg0: undefined, arg1: undefined) => void;

            // 789 obf: bootstrap._jsk
            method_1282: (arg0: undefined) => void;

            // 789 obf: bootstrap._jsm
            method_1283: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void;
            // 789 obf: bootstrap._jso
            method_1272: unknown;
            // 789 obf: bootstrap._jsc
            method_1273: unknown;
            // 789 obf: bootstrap._jse
            method_1274: unknown;

            // 789 obf: bootstrap._jrh
            method_1284: (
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
                    field_1312: undefined;
                    setPosition: unknown;
                    setVelocity: unknown;
                    method_1272: unknown;
                    field_1313: boolean;
                    field_1314: number;
                    field_1315: number;
                    field_1316: number;
                    method_1273: unknown;
                    method_1274: unknown;
                    field_1317: unknown;
                },
                arg10: number,
                arg11: boolean,
                arg12: number,
                arg13: number,
                arg14: number
            ) => unknown;

            // 789 obf: bootstrap._jrd
            method_1285: (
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

            // 789 obf: bootstrap._jri
            method_1286: (
                arg0: number,
                arg1: number,
                arg2: (arg0: { outputBuffer: { numberOfChannels: number; getChannelData: (arg0: unknown) => unknown } }) => void,
                arg3: { method_1084: () => number } | undefined,
                arg4: number,
                arg5: boolean
            ) => unknown;

            // 789 obf: bootstrap._jsw
            method_1287: (arg0: {
                method_27: (arg0: number, arg1: number, arg2: unknown, arg3: boolean) => boolean;
                releaseResources: () => void;
                method_1230: () => boolean;
                method_1236: (
                    arg0: ArrayBuffer,
                    arg1: unknown,
                    arg2: { method_1084: () => unknown },
                    arg3: number,
                    arg4: boolean,
                    arg5: boolean,
                    arg6: number,
                    arg7: number
                ) => boolean | undefined;
                method_1209: (arg0: number, arg1?: number) => void;
                start: () => undefined;
                method_1270: () => undefined;
                method_1241: () => undefined;
                method_1242: () => undefined;
                method_1225: () => undefined;
                method_1224: (arg0: { method_1208: () => unknown }) => undefined;
                method_29: () => undefined;
                method_1237: () => boolean;
                method_1238: () => boolean;
                method_1235: () => { method_1208: unknown } | undefined;
                method_1223: () => number;
                method_1271: () => boolean;
                method_1229: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;
                method_1086: () => undefined;
                method_1214: (
                    arg0: unknown,
                    arg1: {
                        field_1312: undefined;
                        setPosition: unknown;
                        setVelocity: unknown;
                        method_1272: unknown;
                        field_1313: boolean;
                        field_1314: number;
                        field_1315: number;
                        field_1316: number;
                        method_1273: unknown;
                        method_1274: unknown;
                        field_1317: unknown;
                    }
                ) => void;
                method_158: () => VoiceInstanceFlag;
                method_1275: () => number;
                method_1276: () => number;
                setPosition: (arg0: unknown) => void;
                setVelocity: (arg0: unknown) => void;
                method_1217: (arg0: number, arg1: number) => void;
            }) => boolean;
        },
        arg3: boolean
    ) => boolean;

    // 789 obf: bootstrap.bew._gga
    releaseResources: () => void;

    // 789 obf: bootstrap.bew._pra
    method_1230: () => boolean;

    // 789 obf: bootstrap.bew._tso
    method_1236: (
        arg0: ArrayBuffer,
        arg1: unknown,
        arg2: AudioBuss,
        arg3: number,
        arg4: boolean,
        arg5: boolean,
        arg6: number,
        arg7: number
    ) => boolean | undefined;

    // 789 obf: bootstrap.bew._ppv
    method_1209: (arg0: number, arg1?: number) => void;

    // 789 obf: bootstrap.bew.start
    start: () => void;

    // 789 obf: bootstrap.bew._tsq
    method_1270: () => void;

    // 789 obf: bootstrap.bew._tss
    method_1241: () => void;

    // 789 obf: bootstrap.bew._tsv
    method_1242: () => void;

    // 789 obf: bootstrap.bew._pqs
    method_1225: () => void;

    // 789 obf: bootstrap.bew._pqr
    method_1224: (arg0: {
        // 789 obf: bootstrap._ppu
        method_1208: () =>
            | { method_1247: (arg0: number) => unknown }
            | {
                  method_1246: (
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

    // 789 obf: bootstrap.bew._cvr
    method_29: () => void;

    // 789 obf: bootstrap.bew._ia
    method_1237: () => boolean;

    // 789 obf: bootstrap.bew._tsx
    method_1238: () => boolean;

    // 789 obf: bootstrap.bew._tsz
    method_1235: () => { method_1208: () => { method_1247: unknown } | { method_1246: unknown } } | undefined;

    // 789 obf: bootstrap.bew._dpz
    method_1223: () => number;

    // 789 obf: bootstrap.bew._tta
    method_1271: () => boolean;

    // 789 obf: bootstrap.bew._pqz
    method_1229: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;

    // 789 obf: bootstrap.bew._buh
    method_1086: () => void;

    // 789 obf: bootstrap.bew._pqb
    method_1214: (
        arg0:
            | ((
                  arg0: undefined,
                  arg1: undefined,
                  arg2: {
                      field_1312: undefined;
                      setPosition: unknown;
                      setVelocity: unknown;
                      method_1272: unknown;
                      field_1313: boolean;
                      field_1314: number;
                      field_1315: number;
                      field_1316: number;
                      method_1273: unknown;
                      method_1274: unknown;
                      field_1317: unknown;
                  }
              ) => unknown)
            | undefined,
        arg1: {
            field_1312: undefined;
            setPosition: unknown;
            setVelocity: unknown;
            method_1272: unknown;
            field_1313: boolean;
            field_1314: number;
            field_1315: number;
            field_1316: number;
            method_1273: unknown;
            method_1274: unknown;
            field_1317: unknown;
        }
    ) => void;

    // 789 obf: bootstrap.bew._nsx
    method_158: () => VoiceInstanceFlag;

    // 789 obf: bootstrap.bew._ttl
    method_1275: () => number;

    // 789 obf: bootstrap.bew._ttm
    method_1276: () => number;

    // 789 obf: bootstrap.bew.setPosition
    setPosition: (arg0: unknown) => void;

    // 789 obf: bootstrap.bew.setVelocity
    setVelocity: (arg0: unknown) => void;

    // 789 obf: bootstrap.bew._pqh
    method_1217: (arg0: number, arg1: number) => void;
}

// 789 mapped synthetic type
type VoiceInstanceFlag = boolean | (() => VoiceInstanceFlag);

// 789 obf: bootstrap.bew.a
// 789 obf: bootstrap.bew
export const VoiceInstance = () => {
    let method_7594: () => void;
    let method_7596: () => void;
    let method_7603: () => void;
    let method_7608: (arg0: unknown) => void;
    let method_7610: (
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: AudioBuss | undefined,
        arg7: number,
        arg8: number
    ) => {} | null | undefined;
    let method_7611: (
        arg0: number,
        arg1: number,
        arg2: (arg0: {
            // 789 obf: bootstrap.outputBuffer
            outputBuffer: { numberOfChannels: number; getChannelData: (arg0: number) => unknown };
        }) => void,
        arg3: AudioBuss | undefined,
        arg4: number
    ) => void;
    let method_7612: (arg0: number, arg1: number, arg2: number) => number;
    let method_7613: (
        arg0: {
            // 789 obf: bootstrap.length
            length: number;
            // 789 obf: bootstrap.sampleRate
            sampleRate: number;
            // 789 obf: bootstrap.duration
            duration: number;
            // 789 obf: bootstrap.numberOfChannels
            numberOfChannels: number;

            // 789 obf: bootstrap.getChannelData
            getChannelData: (arg0: number) => unknown;
        },
        arg1: number | undefined,
        arg2?: boolean,
        arg3?: boolean
    ) => void;
    let method_7614: () => void;
    let method_7618: () => boolean;

    let method_7615: VoiceInstanceFlag;

    const var13 = true;
    method_7615 = false;
    let var14: number = AudioChannelConstants.field_1138;
    let var15: number = VoiceState.field_1159;
    let var16:
        | {
              // 789 obf: bootstrap._jrn
              method_1265: (arg0: { method_1130: (arg0: number) => { method_1266: unknown } } | undefined) => unknown;

              // 789 obf: bootstrap._jsu
              method_1070: () => number;

              // 789 obf: bootstrap._jrl
              method_1267: (arg0: unknown, arg1: number) => void;

              // 789 obf: bootstrap._jrp
              method_1268: (arg0: { method_1130: (arg0: number) => { method_1266: unknown } } | undefined) => boolean;

              // 789 obf: bootstrap._jrr
              method_1269: (arg0: { method_1130: (arg0: number) => { method_1266: unknown } } | undefined) => boolean;

              // 789 obf: bootstrap.decodeAudioData
              decodeAudioData: (
                  arg0: {
                      method_27: (arg0: number, arg1: number, arg2: unknown, arg3: boolean) => boolean;
                      releaseResources: () => void;
                      method_1230: () => boolean;
                      method_1236: (
                          arg0: ArrayBuffer,
                          arg1: unknown,
                          arg2: { method_1084: () => unknown },
                          arg3: number,
                          arg4: boolean,
                          arg5: boolean,
                          arg6: number,
                          arg7: number
                      ) => boolean | undefined;
                      method_1209: (arg0: number, arg1?: number) => void;
                      start: () => undefined;
                      method_1270: () => undefined;
                      method_1241: () => undefined;
                      method_1242: () => undefined;
                      method_1225: () => undefined;
                      method_1224: (arg0: { method_1208: () => unknown }) => undefined;
                      method_29: () => undefined;
                      method_1237: () => boolean;
                      method_1238: () => boolean;
                      method_1235: () => { method_1208: unknown } | undefined;
                      method_1223: () => number;
                      method_1271: () => boolean;
                      method_1229: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;
                      method_1086: () => undefined;
                      method_1214: (
                          arg0: unknown,
                          arg1: {
                              field_1312: undefined;
                              setPosition: unknown;
                              setVelocity: unknown;
                              method_1272: unknown;
                              field_1313: boolean;
                              field_1314: number;
                              field_1315: number;
                              field_1316: number;
                              method_1273: unknown;
                              method_1274: unknown;
                              field_1317: unknown;
                          }
                      ) => void;
                      method_158: () => VoiceInstanceFlag;
                      method_1275: () => number;
                      method_1276: () => number;
                      setPosition: (arg0: unknown) => void;
                      setVelocity: (arg0: unknown) => void;
                      method_1217: (arg0: number, arg1: number) => void;
                  },
                  arg1: boolean | { slice: (arg0: number, arg1: number) => unknown },
                  arg2:
                      | { slice: (arg0: number, arg1: number) => unknown }
                      | ((arg0: {
                            // 789 obf: bootstrap.length
                            length: number;
                            // 789 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 789 obf: bootstrap.duration
                            duration: number;
                            // 789 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 789 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }) => void),
                  arg3:
                      | ((arg0: {
                            // 789 obf: bootstrap.length
                            length: number;
                            // 789 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 789 obf: bootstrap.duration
                            duration: number;
                            // 789 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 789 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }) => void)
                      | (() => void),
                  arg4?: () => void
              ) => void;

              // 789 obf: bootstrap._jsa
              method_1277: (arg0: { method_1130: (arg0: number) => { method_1266: unknown } } | undefined, arg1: number) => void;

              // 789 obf: bootstrap._jsq
              method_1278: (arg0: { method_1130: (arg0: number) => { method_1266: () => unknown } } | undefined) => number;

              // 789 obf: bootstrap._jsr
              method_1279: (arg0: {
                  method_27: (arg0: number, arg1: number, arg2: unknown, arg3: boolean) => boolean;
                  releaseResources: () => void;
                  method_1230: () => boolean;
                  method_1236: (
                      arg0: ArrayBuffer,
                      arg1: unknown,
                      arg2: { method_1084: () => unknown },
                      arg3: number,
                      arg4: boolean,
                      arg5: boolean,
                      arg6: number,
                      arg7: number
                  ) => boolean | undefined;
                  method_1209: (arg0: number, arg1?: number) => void;
                  start: () => undefined;
                  method_1270: () => undefined;
                  method_1241: () => undefined;
                  method_1242: () => undefined;
                  method_1225: () => undefined;
                  method_1224: (arg0: { method_1208: () => unknown }) => undefined;
                  method_29: () => undefined;
                  method_1237: () => boolean;
                  method_1238: () => boolean;
                  method_1235: () => { method_1208: unknown } | undefined;
                  method_1223: () => number;
                  method_1271: () => boolean;
                  method_1229: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;
                  method_1086: () => undefined;
                  method_1214: (
                      arg0: unknown,
                      arg1: {
                          field_1312: undefined;
                          setPosition: unknown;
                          setVelocity: unknown;
                          method_1272: unknown;
                          field_1313: boolean;
                          field_1314: number;
                          field_1315: number;
                          field_1316: number;
                          method_1273: unknown;
                          method_1274: unknown;
                          field_1317: unknown;
                      }
                  ) => void;
                  method_158: () => VoiceInstanceFlag;
                  method_1275: () => number;
                  method_1276: () => number;
                  setPosition: (arg0: unknown) => void;
                  setVelocity: (arg0: unknown) => void;
                  method_1217: (arg0: number, arg1: number) => void;
              }) => unknown;

              // 789 obf: bootstrap._jsf
              method_1280: (arg0: undefined, arg1: undefined) => void;

              // 789 obf: bootstrap._jsh
              method_1281: (arg0: undefined, arg1: undefined) => void;

              // 789 obf: bootstrap._jsk
              method_1282: (arg0: undefined) => void;

              // 789 obf: bootstrap._jsm
              method_1283: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void;
              // 789 obf: bootstrap._jso
              method_1272: unknown;
              // 789 obf: bootstrap._jsc
              method_1273: unknown;
              // 789 obf: bootstrap._jse
              method_1274: unknown;

              // 789 obf: bootstrap._jrh
              method_1284: (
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
                      field_1312: undefined;
                      setPosition: unknown;
                      setVelocity: unknown;
                      method_1272: unknown;
                      field_1313: boolean;
                      field_1314: number;
                      field_1315: number;
                      field_1316: number;
                      method_1273: unknown;
                      method_1274: unknown;
                      field_1317: unknown;
                  },
                  arg10: number,
                  arg11: boolean,
                  arg12: number,
                  arg13: number,
                  arg14: number
              ) => unknown;

              // 789 obf: bootstrap._jrd
              method_1285: (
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

              // 789 obf: bootstrap._jri
              method_1286: (
                  arg0: number,
                  arg1: number,
                  arg2: (arg0: { outputBuffer: { numberOfChannels: number; getChannelData: (arg0: unknown) => unknown } }) => void,
                  arg3: { method_1084: () => number } | undefined,
                  arg4: number,
                  arg5: boolean
              ) => unknown;

              // 789 obf: bootstrap._jsw
              method_1287: (arg0: {
                  method_27: (arg0: number, arg1: number, arg2: unknown, arg3: boolean) => boolean;
                  releaseResources: () => void;
                  method_1230: () => boolean;
                  method_1236: (
                      arg0: ArrayBuffer,
                      arg1: unknown,
                      arg2: { method_1084: () => unknown },
                      arg3: number,
                      arg4: boolean,
                      arg5: boolean,
                      arg6: number,
                      arg7: number
                  ) => boolean | undefined;
                  method_1209: (arg0: number, arg1?: number) => void;
                  start: () => undefined;
                  method_1270: () => undefined;
                  method_1241: () => undefined;
                  method_1242: () => undefined;
                  method_1225: () => undefined;
                  method_1224: (arg0: { method_1208: () => unknown }) => undefined;
                  method_29: () => undefined;
                  method_1237: () => boolean;
                  method_1238: () => boolean;
                  method_1235: () => { method_1208: unknown } | undefined;
                  method_1223: () => number;
                  method_1271: () => boolean;
                  method_1229: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;
                  method_1086: () => undefined;
                  method_1214: (
                      arg0: unknown,
                      arg1: {
                          field_1312: undefined;
                          setPosition: unknown;
                          setVelocity: unknown;
                          method_1272: unknown;
                          field_1313: boolean;
                          field_1314: number;
                          field_1315: number;
                          field_1316: number;
                          method_1273: unknown;
                          method_1274: unknown;
                          field_1317: unknown;
                      }
                  ) => void;
                  method_158: () => VoiceInstanceFlag;
                  method_1275: () => number;
                  method_1276: () => number;
                  setPosition: (arg0: unknown) => void;
                  setVelocity: (arg0: unknown) => void;
                  method_1217: (arg0: number, arg1: number) => void;
              }) => boolean;
          }
        | undefined = undefined;
    let var17: ArrayBuffer | undefined;
    let var18: ((arg0: number) => unknown) | undefined;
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
    let var31: AudioBuss | undefined;
    let var32: boolean;
    let var33:
        | ((
              arg0: undefined,
              arg1: undefined,
              arg2: {
                  field_1312: undefined;
                  setPosition: unknown;
                  setVelocity: unknown;
                  method_1272: unknown;
                  field_1313: boolean;
                  field_1314: number;
                  field_1315: number;
                  field_1316: number;
                  method_1273: unknown;
                  method_1274: unknown;
                  field_1317: unknown;
              }
          ) => unknown)
        | undefined;
    let var34: {
        // 789 obf: bootstrap._ttc
        field_1312: unknown;
        // 789 obf: bootstrap.setPosition
        setPosition: unknown;
        // 789 obf: bootstrap.setVelocity
        setVelocity: unknown;
        // 789 obf: bootstrap._jso
        method_1272: unknown;
        // 789 obf: bootstrap._tte
        field_1313: boolean;
        // 789 obf: bootstrap._ttf
        field_1314: number;
        // 789 obf: bootstrap._tth
        field_1315: number;
        // 789 obf: bootstrap._tti
        field_1316: number;
        // 789 obf: bootstrap._jsc
        method_1273: unknown;
        // 789 obf: bootstrap._jse
        method_1274: unknown;
        // 789 obf: bootstrap._khi
        field_1317: unknown;
    };
    let var35: unknown;
    let var36: unknown;
    let var37: number;
    let var38: number;
    let var39: number;
    let var40: boolean;
    let var41: (
        | {
              method_1130: (arg0: number) => {
                  method_1266: () => {
                      buffer: unknown;
                      endTime: unknown;
                      scheduledStart: unknown;
                      field_1318: unknown;
                      bufferOffset: unknown;
                      loopStart: unknown;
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
              // 789 obf: bootstrap._ppu
              method_1208: () =>
                  | { method_1247: (arg0: number) => unknown }
                  | {
                        method_1246: (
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

    const method_7591 = (): boolean => {
        for (let var1 = 0; var1 < var41.length; var1++) {
            const var2 = var41[var1];
            if (var16!.method_1265(var2)) {
                return true;
            }
        }
        return var26 > 0.01 && var41.length > 0;
    };

    const method_7592 = () => {
        let var1: ArrayBuffer | undefined;
        if (var17 !== undefined) {
            var1 = var17;
        } else if (var18 !== undefined) {
            var19 = 0;
            var1 = var18(var19) as ArrayBuffer | undefined;
        }

        if (var1 !== undefined && var1 !== null) {
            const var2 = new Packet(undefined, var1);
            if (var2.g1() !== 74 || var2.g1() != 65 || var2.g1() !== 71 || var2.g1() !== 65) {
                throw new Error('1222 ');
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

    const method_7593 = () => {
        if (var15 === VoiceState.STOPPED || var15 < VoiceState.field_1311) {
            return;
        }
        var15 = VoiceState.STOPPED;
        for (let var1 = 0; var1 < var41.length; var1++) {
            const var2:
                | {
                      method_1130: (arg0: number) => {
                          method_1266: () => {
                              buffer: unknown;
                              endTime: unknown;
                              scheduledStart: unknown;
                              field_1318: unknown;
                              bufferOffset: unknown;
                              loopStart: unknown;
                              loopEnd: unknown;
                          };
                      };
                  }
                | undefined = var41[var1];
            const var3 = var16!.method_1268(var2);
            const var4 = var16!.method_1269(var2);
            if (var3 === true) {
                continue;
            }
            if (var4 === true) {
                var16!.method_1267(var2, 0);
            } else {
                var16!.method_1267(var2, 0);
            }
        }
        for (let var5 = 0; var5 < var41.length; var5++) {
            const var6:
                | {
                      method_1130: (arg0: number) => {
                          method_1266: () => {
                              buffer: unknown;
                              endTime: unknown;
                              scheduledStart: unknown;
                              field_1318: unknown;
                              bufferOffset: unknown;
                              loopStart: unknown;
                              loopEnd: unknown;
                          };
                      };
                  }
                | undefined = var41[var5];
            const var7 = var16!.method_1268(var6);
            if (var7 === true) {
                var41.splice(var5, 1);
                --var5;
                continue;
            }
        }
    };

    method_7594 = () => {
        if (!method_7618()) {
            return;
        }
        var15 = VoiceState.PLAYING;
        for (let channel = 0; channel < var20; channel++) {
            var63[channel] = 0;
        }
        if (var59 && var60) {
            method_7611(1, var20, method_7595, var31, var26);
            return;
        }
        const singleLoop = var43 === 1 && var71;
        var65 = var16!.method_1070();
        for (let slot = 0; slot < var53!.length; slot++) {
            const buffer = var53![slot];
            const loopStart = method_7612(var23, var21, buffer.sampleRate) / buffer.sampleRate;
            const loopEnd = method_7612(var24, var21, buffer.sampleRate) / buffer.sampleRate;
            const duration = buffer.duration / var39;
            const end = var72 < 0 ? -1 : var65 + duration * (singleLoop ? var72 : 1);
            (var41.push as ((arg0: {} | null | undefined) => number) & typeof var41.push)(
                method_7610(buffer, var65, end, loopStart, loopEnd, 0, var31, var26, var39)
            );
            var55[slot] = var65;
            var54[slot] = duration;
            var65 += duration;
        }
    };

    const method_7595 = (arg0: {
        // 789 obf: bootstrap.outputBuffer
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

    method_7596 = () => {
        let var1: boolean;

        let var2:
            | {
                  // 789 obf: bootstrap.slice
                  slice: (arg0: number, arg1: number) => unknown;
              }
            | undefined;
        let var3: number | undefined = undefined;

        if (method_7618() === false) {
            return;
        }
        if (var59 == true) {
            if (var49 < var51 && var47 < var51) {
                let var4 = var71 === false || (var71 === true && (var70 < var72 || var72 < 0));
                if ((var4 && var48 < var43) || (var43 > 1 && var71 === true && var67 >= 0)) {
                    if (var18 !== undefined) {
                        var2 = var18(var46[var19]) as {
                            // 789 obf: bootstrap.slice
                            slice: (arg0: number, arg1: number) => unknown;
                        };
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
                            var2 = var2.slice(var45[0], var45[0] + var44[0]) as {
                                // 789 obf: bootstrap.slice
                                slice: (arg0: number, arg1: number) => unknown;
                            };
                        } else {
                            var2 = var2.slice(0, var44[var19]) as {
                                // 789 obf: bootstrap.slice
                                slice: (arg0: number, arg1: number) => unknown;
                            };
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
                        const var6 = var77!.method_1208();
                        if ((var6 as typeof var6 & { method_1247: unknown }).method_1247 === undefined || (var6 as typeof var6 & { method_1247: (arg0: number) => unknown }).method_1247(var57) === undefined) {
                            (
                                var16!.decodeAudioData as (
                                    arg0: typeof var12,
                                    arg1: boolean,
                                    arg2: typeof var2,
                                    arg3: (arg0: {
                                        // 789 obf: bootstrap.length
                                        length: number;
                                        // 789 obf: bootstrap.sampleRate
                                        sampleRate: number;
                                        // 789 obf: bootstrap.duration
                                        duration: number;
                                        // 789 obf: bootstrap.numberOfChannels
                                        numberOfChannels: number;

                                        // 789 obf: bootstrap.getChannelData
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
                                        pausedPackets.push(() => method_7613(arg0, var3, false, var1));
                                    } else {
                                        method_7613(arg0, var3, true);
                                    }
                                },
                                false ? {} : method_7614
                            );
                        } else {
                            (method_7613 as ((arg0: unknown, arg1: number, arg2: boolean, arg3: boolean) => void) & typeof method_7613)(
                                (
                                    var77!.method_1208() as (
                                        | { method_1247: (arg0: number) => unknown }
                                        | {
                                              method_1246: (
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
                                        method_1247: (arg0: number) => {
                                            // 789 obf: bootstrap.length
                                            length: number;
                                            // 789 obf: bootstrap.sampleRate
                                            sampleRate: number;
                                            // 789 obf: bootstrap.duration
                                            duration: number;
                                            // 789 obf: bootstrap.numberOfChannels
                                            numberOfChannels: number;

                                            // 789 obf: bootstrap.getChannelData
                                            getChannelData: (arg0: number) => unknown;
                                        };
                                    }
                                ).method_1247(var57),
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
                            // 789 obf: bootstrap.length
                            length: number;
                            // 789 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 789 obf: bootstrap.duration
                            duration: number;
                            // 789 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 789 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }) => void,
                        arg3: (() => void) | {}
                    ) => void
                )(
                    var12,
                    var2,
                    (arg0): void => {
                        method_7613(arg0, var3);
                    },
                    false ? {} : method_7614
                );
                ++var56;
                const var8_2 = var59 ? var51 : var43;
                if (var56 >= var8_2) {
                    var56 = 0;
                }
            }
        }
    };

    const method_7597 = () => {
        if (var73) {
            return;
        }
        const var1 = var16!.method_1070();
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
                const var14 = var16!.method_1268(var13);
                if (var14 === true) {
                    var41.splice(var12, 1);
                    --var12;
                    continue;
                }
                var16!.method_1277(var13, var26);
                if (var32 === true) {
                    method_7608(var13);
                }
            }
            if (var15 == VoiceState.PLAYING) {
                const var15_2 = var43 <= 1 && var71 === true;
                if (var15_2) {
                    if (var72 > 0 && var5 + var8 * var72 < var1) {
                        var15 = VoiceState.field_1303;
                    }
                } else if ((var71 === false || (var69 >= var72 && var72 >= 0)) && var50 >= var43 && var65 <= var1) {
                    var15 = VoiceState.field_1303;
                }
            }
        }
    };

    const method_7598 = (): void => {
        method_7603();
        var15 = VoiceState.field_1310;
    };

    method_7603 = (): void => {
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
            // 789 obf: bootstrap._ttc
            field_1312: unknown;
            // 789 obf: bootstrap.setPosition
            setPosition: unknown;
            // 789 obf: bootstrap.setVelocity
            setVelocity: unknown;
            // 789 obf: bootstrap._jso
            method_1272: unknown;
            // 789 obf: bootstrap._tte
            field_1313: boolean;
            // 789 obf: bootstrap._ttf
            field_1314: number;
            // 789 obf: bootstrap._tth
            field_1315: number;
            // 789 obf: bootstrap._tti
            field_1316: number;
            // 789 obf: bootstrap._jsc
            method_1273: unknown;
            // 789 obf: bootstrap._jse
            method_1274: unknown;
            // 789 obf: bootstrap._khi
            field_1317: unknown;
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

    const method_7606 = (): void => {
        if (var15 >= VoiceState.field_1310 && var31 != undefined) {
            const var1 = var31.method_1084();
            let var2 = var1;
            let var3 = var26;
            for (let var4 = 0; var4 < var41.length; var4++) {
                const var5 = var16!.method_1278(var41[var4]);
                if (var5 > var3) {
                    var3 = var5;
                }
            }
            var2 *= var3;
            if (!method_7591() && var15 === VoiceState.PLAYING && !(var59 && var50 < var43)) {
                var2 = -1;
            }
            if (var75 != var2) {
                var75 = var2;
                var76 = true;
            }
        }
    };

    method_7608 = (arg0: unknown) => {
        if (var32 === false) {
            return;
        }
        if (var33 === undefined) {
            (var16!.method_1280 as (arg0_2: typeof arg0, arg1: typeof var35) => void)(arg0, var35);
            (var16!.method_1281 as (arg0_2: typeof arg0, arg1: typeof var36) => void)(arg0, var36);
            (var16!.method_1282 as (arg0_2: typeof arg0) => void)(arg0);
            (var16!.method_1283 as (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: number) => void)(arg0, var37, var38, 0.9);
        } else {
            var34.field_1312 = arg0;
            var34.setPosition = var16!.method_1280;
            var34.setVelocity = var16!.method_1281;
            var34.method_1272 = var16!.method_1272;
            var34.field_1313 = var78;
            var34.field_1314 = var79;
            var34.field_1315 = var80;
            var34.field_1316 = var81;
            var34.method_1273 = var16!.method_1273;
            var34.method_1274 = var16!.method_1274;
            (
                var33 as ((arg0: typeof var35, arg1: typeof var36, arg2: typeof var34) => ReturnType<NonNullable<typeof var33>>) &
                    typeof var33
            )(var35, var36, var34);
            (var16!.method_1282 as (arg0_2: typeof arg0) => void)(arg0);
            (var16!.method_1283 as (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: number) => void)(arg0, 1, 1e4, 0);
        }
    };

    method_7610 = (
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
        let var1 = undefined;
        const var2 = var71 === true && var43 <= 1;
        if (var33 !== undefined && var34 !== undefined && var34.field_1317 !== undefined) {
            var1 = (
                var16!.method_1284 as (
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
            )(arg0, arg1, arg2, arg5, var2, var2 ? arg3 : -1, var2 ? arg4 : -1, arg6, arg7, var34, arg8, var78, var79, var80, var81);
        } else {
            var1 = var16!.method_1285(arg0, arg1, arg2, arg5, var2, var2 ? arg3 : -1, var2 ? arg4 : -1, arg6, arg7, var32, arg8);
        }
        if (var1 !== undefined) {
            return var1;
        }
    };

    method_7611 = (
        arg0: number,
        arg1: number,
        arg2: (arg0: {
            // 789 obf: bootstrap.outputBuffer
            outputBuffer: { numberOfChannels: number; getChannelData: (arg0: number) => unknown };
        }) => void,
        arg3: { method_1084: () => number } | undefined,
        arg4: number
    ): void => {
        const var1 = var16!.method_1286(arg0, arg1, arg2, arg3, arg4, var32);
        (var41.push as ((arg0: typeof var1) => number) & typeof var41.push)(var1);
    };

    method_7612 = (arg0: number, arg1: number, arg2: number): number => Math.max(Math.floor((arg2 / arg1) * arg0), 0);

    method_7613 = (arg0, arg1: number | undefined, arg2?: boolean, arg3?: boolean) => {
        if (var73) {
            return;
        }
        const var1 = arg2 ? (var16!.method_1287 as (arg0: typeof var12) => boolean)(var12) : arg3;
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
        const var10 = method_7612(var23, var21, arg0.sampleRate);
        let var11 = method_7612(var24, var21, arg0.sampleRate);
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
        const var13 = var77!.method_1208();
        if ((var13 as typeof var13 & { method_1246: unknown }).method_1246 !== undefined) {
            (
                var13 as typeof var13 & {
                    method_1246: (
                        arg0: number,
                        arg1: {
                            // 789 obf: bootstrap.length
                            length: number;
                            // 789 obf: bootstrap.sampleRate
                            sampleRate: number;
                            // 789 obf: bootstrap.duration
                            duration: number;
                            // 789 obf: bootstrap.numberOfChannels
                            numberOfChannels: number;

                            // 789 obf: bootstrap.getChannelData
                            getChannelData: (arg0: number) => unknown;
                        }
                    ) => void;
                }
            ).method_1246(var50, arg0);
        }
        if (var59 && var15 === VoiceState.PLAYING && !var60) {
            var65 = Math.max(var65, var16!.method_1070());
            const duration = (arg0.duration - var9) / var39;
            var54[arg1!] = duration;
            var55[arg1!] = var65;
            var5_2 = var65 + (var4 ? (var6 - var9) / var39 : duration);
            (var41.push as ((arg0: {} | null | undefined) => number) & typeof var41.push)(
                method_7610(arg0, var65, var5_2, var9, var6, var9, var31, var26, var39)
            );
            var65 += duration;
        }
        if (var4 === true) {
            ++var69;
        }
        ++var49;
        ++var50;
    };

    method_7614 = (): void => {
        method_7593();
    };

    method_7615 = (): VoiceInstanceFlag => {
        return method_7615;
    };

    method_7618 = (): boolean => {
        if (var15 === VoiceState.field_1159 || var15 === VoiceState.field_1310) {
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
        // 789 obf: bootstrap.bew._bi
        method_27(
            arg0: number,
            arg1: number,
            arg2: {
                // 789 obf: bootstrap._jrn
                method_1265: (arg0: { method_1130: (arg0: number) => { method_1266: unknown } } | undefined) => unknown;

                // 789 obf: bootstrap._jsu
                method_1070: () => number;

                // 789 obf: bootstrap._jrl
                method_1267: (arg0: unknown, arg1: number) => void;

                // 789 obf: bootstrap._jrp
                method_1268: (arg0: { method_1130: (arg0: number) => { method_1266: unknown } } | undefined) => boolean;

                // 789 obf: bootstrap._jrr
                method_1269: (arg0: { method_1130: (arg0: number) => { method_1266: unknown } } | undefined) => boolean;

                // 789 obf: bootstrap.decodeAudioData
                decodeAudioData: (
                    arg0: {
                        method_27: (arg0: number, arg1: number, arg2: unknown, arg3: boolean) => boolean;
                        releaseResources: () => void;
                        method_1230: () => boolean;
                        method_1236: (
                            arg0: ArrayBuffer,
                            arg1: unknown,
                            arg2: { method_1084: () => unknown },
                            arg3: number,
                            arg4: boolean,
                            arg5: boolean,
                            arg6: number,
                            arg7: number
                        ) => boolean | undefined;
                        method_1209: (arg0: number, arg1?: number) => void;
                        start: () => undefined;
                        method_1270: () => undefined;
                        method_1241: () => undefined;
                        method_1242: () => undefined;
                        method_1225: () => undefined;
                        method_1224: (arg0: { method_1208: () => unknown }) => undefined;
                        method_29: () => undefined;
                        method_1237: () => boolean;
                        method_1238: () => boolean;
                        method_1235: () => { method_1208: unknown } | undefined;
                        method_1223: () => number;
                        method_1271: () => boolean;
                        method_1229: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;
                        method_1086: () => undefined;
                        method_1214: (
                            arg0: unknown,
                            arg1: {
                                field_1312: undefined;
                                setPosition: unknown;
                                setVelocity: unknown;
                                method_1272: unknown;
                                field_1313: boolean;
                                field_1314: number;
                                field_1315: number;
                                field_1316: number;
                                method_1273: unknown;
                                method_1274: unknown;
                                field_1317: unknown;
                            }
                        ) => void;
                        method_158: () => VoiceInstanceFlag;
                        method_1275: () => number;
                        method_1276: () => number;
                        setPosition: (arg0: unknown) => void;
                        setVelocity: (arg0: unknown) => void;
                        method_1217: (arg0: number, arg1: number) => void;
                    },
                    arg1: boolean | { slice: (arg0: number, arg1: number) => unknown },
                    arg2:
                        | { slice: (arg0: number, arg1: number) => unknown }
                        | ((arg0: {
                              // 789 obf: bootstrap.length
                              length: number;
                              // 789 obf: bootstrap.sampleRate
                              sampleRate: number;
                              // 789 obf: bootstrap.duration
                              duration: number;
                              // 789 obf: bootstrap.numberOfChannels
                              numberOfChannels: number;

                              // 789 obf: bootstrap.getChannelData
                              getChannelData: (arg0: number) => unknown;
                          }) => void),
                    arg3:
                        | ((arg0: {
                              // 789 obf: bootstrap.length
                              length: number;
                              // 789 obf: bootstrap.sampleRate
                              sampleRate: number;
                              // 789 obf: bootstrap.duration
                              duration: number;
                              // 789 obf: bootstrap.numberOfChannels
                              numberOfChannels: number;

                              // 789 obf: bootstrap.getChannelData
                              getChannelData: (arg0: number) => unknown;
                          }) => void)
                        | (() => void),
                    arg4?: () => void
                ) => void;

                // 789 obf: bootstrap._jsa
                method_1277: (arg0: { method_1130: (arg0: number) => { method_1266: unknown } } | undefined, arg1: number) => void;

                // 789 obf: bootstrap._jsq
                method_1278: (arg0: { method_1130: (arg0: number) => { method_1266: () => unknown } } | undefined) => number;

                // 789 obf: bootstrap._jsr
                method_1279: (arg0: {
                    method_27: (arg0: number, arg1: number, arg2: unknown, arg3: boolean) => boolean;
                    releaseResources: () => void;
                    method_1230: () => boolean;
                    method_1236: (
                        arg0: ArrayBuffer,
                        arg1: unknown,
                        arg2: { method_1084: () => unknown },
                        arg3: number,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: number,
                        arg7: number
                    ) => boolean | undefined;
                    method_1209: (arg0: number, arg1?: number) => void;
                    start: () => undefined;
                    method_1270: () => undefined;
                    method_1241: () => undefined;
                    method_1242: () => undefined;
                    method_1225: () => undefined;
                    method_1224: (arg0: { method_1208: () => unknown }) => undefined;
                    method_29: () => undefined;
                    method_1237: () => boolean;
                    method_1238: () => boolean;
                    method_1235: () => { method_1208: unknown } | undefined;
                    method_1223: () => number;
                    method_1271: () => boolean;
                    method_1229: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;
                    method_1086: () => undefined;
                    method_1214: (
                        arg0: unknown,
                        arg1: {
                            field_1312: undefined;
                            setPosition: unknown;
                            setVelocity: unknown;
                            method_1272: unknown;
                            field_1313: boolean;
                            field_1314: number;
                            field_1315: number;
                            field_1316: number;
                            method_1273: unknown;
                            method_1274: unknown;
                            field_1317: unknown;
                        }
                    ) => void;
                    method_158: () => VoiceInstanceFlag;
                    method_1275: () => number;
                    method_1276: () => number;
                    setPosition: (arg0: unknown) => void;
                    setVelocity: (arg0: unknown) => void;
                    method_1217: (arg0: number, arg1: number) => void;
                }) => unknown;

                // 789 obf: bootstrap._jsf
                method_1280: (arg0: undefined, arg1: undefined) => void;

                // 789 obf: bootstrap._jsh
                method_1281: (arg0: undefined, arg1: undefined) => void;

                // 789 obf: bootstrap._jsk
                method_1282: (arg0: undefined) => void;

                // 789 obf: bootstrap._jsm
                method_1283: (arg0: undefined, arg1: number, arg2: number, arg3: number) => void;
                // 789 obf: bootstrap._jso
                method_1272: unknown;
                // 789 obf: bootstrap._jsc
                method_1273: unknown;
                // 789 obf: bootstrap._jse
                method_1274: unknown;

                // 789 obf: bootstrap._jrh
                method_1284: (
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
                        field_1312: undefined;
                        setPosition: unknown;
                        setVelocity: unknown;
                        method_1272: unknown;
                        field_1313: boolean;
                        field_1314: number;
                        field_1315: number;
                        field_1316: number;
                        method_1273: unknown;
                        method_1274: unknown;
                        field_1317: unknown;
                    },
                    arg10: number,
                    arg11: boolean,
                    arg12: number,
                    arg13: number,
                    arg14: number
                ) => unknown;

                // 789 obf: bootstrap._jrd
                method_1285: (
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

                // 789 obf: bootstrap._jri
                method_1286: (
                    arg0: number,
                    arg1: number,
                    arg2: (arg0: { outputBuffer: { numberOfChannels: number; getChannelData: (arg0: unknown) => unknown } }) => void,
                    arg3: { method_1084: () => number } | undefined,
                    arg4: number,
                    arg5: boolean
                ) => unknown;

                // 789 obf: bootstrap._jsw
                method_1287: (arg0: {
                    method_27: (arg0: number, arg1: number, arg2: unknown, arg3: boolean) => boolean;
                    releaseResources: () => void;
                    method_1230: () => boolean;
                    method_1236: (
                        arg0: ArrayBuffer,
                        arg1: unknown,
                        arg2: { method_1084: () => unknown },
                        arg3: number,
                        arg4: boolean,
                        arg5: boolean,
                        arg6: number,
                        arg7: number
                    ) => boolean | undefined;
                    method_1209: (arg0: number, arg1?: number) => void;
                    start: () => undefined;
                    method_1270: () => undefined;
                    method_1241: () => undefined;
                    method_1242: () => undefined;
                    method_1225: () => undefined;
                    method_1224: (arg0: { method_1208: () => unknown }) => undefined;
                    method_29: () => undefined;
                    method_1237: () => boolean;
                    method_1238: () => boolean;
                    method_1235: () => { method_1208: unknown } | undefined;
                    method_1223: () => number;
                    method_1271: () => boolean;
                    method_1229: (arg0: boolean, arg1: number, arg2: number, arg3: number) => void;
                    method_1086: () => undefined;
                    method_1214: (
                        arg0: unknown,
                        arg1: {
                            field_1312: undefined;
                            setPosition: unknown;
                            setVelocity: unknown;
                            method_1272: unknown;
                            field_1313: boolean;
                            field_1314: number;
                            field_1315: number;
                            field_1316: number;
                            method_1273: unknown;
                            method_1274: unknown;
                            field_1317: unknown;
                        }
                    ) => void;
                    method_158: () => VoiceInstanceFlag;
                    method_1275: () => number;
                    method_1276: () => number;
                    setPosition: (arg0: unknown) => void;
                    setVelocity: (arg0: unknown) => void;
                    method_1217: (arg0: number, arg1: number) => void;
                }) => boolean;
            },
            arg3: boolean
        ): boolean {
            method_7603();
            var40 = arg3;
            var14 = arg1;
            var15 = VoiceState.field_1310;
            var16 = arg2;
            var52 = arg0;
            method_7615 = true;
            return true;
        },

        // 789 obf: bootstrap.bew._gga
        releaseResources(): void {
            var17 = undefined;
            var14 = AudioChannelConstants.field_1138;
            var15 = VoiceState.field_1159;
        },
        method_1230: method_7591,

        // 789 obf: bootstrap.bew._tso
        method_1236(
            arg0: ArrayBuffer,
            arg1: ((arg0: number) => unknown) | undefined,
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
            return method_7592();
        },

        // 789 obf: bootstrap.bew._ppv
        method_1209(arg0: number, arg1?: number): void {
            if (arg1 !== undefined && arg1 > 0) {
                var27 = var26;
                var28 = arg0;
                var29 = var16!.method_1070() + arg1;
                var30 = var16!.method_1070();
            } else {
                var27 = -1;
                var28 = -1;
                var29 = -1;
                var30 = -1;
                var26 = arg0;
            }
        },

        // 789 obf: bootstrap.bew.start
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
            method_7596();
            if (var49 >= var51) {
                method_7594();
            }
        },

        // 789 obf: bootstrap.bew._tsq
        method_1270() {
            if (var15 >= VoiceState.LOADING) {
                return;
            }
            var15 = VoiceState.LOADING;
            for (let count = var49; count < var51; count++) {
                method_7596();
            }
        },

        // 789 obf: bootstrap.bew._tss
        method_1241() {
            if (var73) {
                return;
            }
            var73 = true;
            var74 = var16!.method_1070();
            for (const nodes of var41) {
                var16!.method_1267(nodes, 0);
            }
        },

        // 789 obf: bootstrap.bew._tsv
        method_1242() {
            if (!var73) {
                return;
            }
            var73 = false;
            const elapsed = var16!.method_1070() - var74;
            var65 += elapsed;
            for (let slot = 0; slot < var55.length; slot++) {
                if (var55[slot] !== undefined) {
                    var55[slot]! += elapsed;
                }
            }
            for (let index = 0; index < var41.length; index++) {
                const node = var41[index]!.method_1130(AudioNodeType.field_1139).method_1266();
                if (!node.buffer) {
                    continue;
                }
                if ((node.endTime as number) >= 0 && (node.endTime as number) <= var74) {
                    var41.splice(index--, 1);
                    continue;
                }
                const scheduled = node.scheduledStart ?? node.field_1318;
                const offset = ((node.bufferOffset ?? 0) as number) + Math.max(0, var74 - (scheduled as number)) * var39;
                const end = (node.endTime as number) < 0 ? -1 : (node.endTime as number) + elapsed;
                var41[index] = (
                    method_7610 as ((
                        arg0: {},
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: unknown,
                        arg5: number,
                        arg6: typeof var31,
                        arg7: number,
                        arg8: number
                    ) => {} | null | undefined) &
                        typeof method_7610
                )(
                    node.buffer,
                    Math.max(var74, scheduled as number) + elapsed,
                    end,
                    node.loopStart as number,
                    node.loopEnd,
                    offset,
                    var31,
                    var26,
                    var39
                ) as
                    | {
                          method_1130: (arg0: number) => {
                              method_1266: () => {
                                  buffer: unknown;
                                  endTime: unknown;
                                  scheduledStart: unknown;
                                  field_1318: unknown;
                                  bufferOffset: unknown;
                                  loopStart: unknown;
                                  loopEnd: unknown;
                              };
                          };
                      }
                    | undefined;
            }
            for (const decode of pausedPackets.splice(0)) {
                decode();
            }
        },
        method_1225: method_7593,

        method_1224(arg0: {
            // 789 obf: bootstrap._ppu
            method_1208: () =>
                | { method_1247: (arg0: number) => unknown }
                | {
                      method_1246: (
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
            if (var15 >= VoiceState.field_1311) {
            }
            method_7603();
            var77 = arg0;
            var15 = VoiceState.field_1311;
            return;
        },

        method_29() {
            if (var15 < VoiceState.field_1311) {
            }
            var15 = VoiceState.RELEASING;
            return;
        },

        method_1237(): boolean {
            return var15 === VoiceState.field_1303;
        },

        method_1238: (): boolean => var15 === VoiceState.STOPPED,

        method_1235: () => var77,

        method_1223: (): number => var75,

        // 789 obf: bootstrap.bew._tta
        method_1271(): boolean {
            const var1 = var76;
            var76 = false;
            return var1;
        },

        // 789 obf: bootstrap.bew._pqz
        method_1229(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
            var78 = arg0;
            var79 = arg1;
            var80 = arg2;
            var81 = arg3;
        },

        method_1086() {
            if (var15 === VoiceState.RELEASING) {
                if ((var16!.method_1279 as (arg0: typeof var12) => unknown)(var12)) {
                    method_7598();
                }
                return;
            }
            if (var73 || var15 >= VoiceState.STOPPED) {
                return;
            }
            method_7606();
            if (var15 >= VoiceState.LOADING) {
                if (var49 < (var59 ? var51 : var43)) {
                    method_7596();
                } else if (var15 < VoiceState.PLAYING) {
                    method_7594();
                }
            }
            method_7597();
        },

        method_1214(
            arg0:
                | ((
                      arg0: undefined,
                      arg1: undefined,
                      arg2: {
                          field_1312: undefined;
                          setPosition: unknown;
                          setVelocity: unknown;
                          method_1272: unknown;
                          field_1313: boolean;
                          field_1314: number;
                          field_1315: number;
                          field_1316: number;
                          method_1273: unknown;
                          method_1274: unknown;
                          field_1317: unknown;
                      }
                  ) => unknown)
                | undefined,
            arg1: {
                // 789 obf: bootstrap._ttc
                field_1312: unknown;
                // 789 obf: bootstrap.setPosition
                setPosition: unknown;
                // 789 obf: bootstrap.setVelocity
                setVelocity: unknown;
                // 789 obf: bootstrap._jso
                method_1272: unknown;
                // 789 obf: bootstrap._tte
                field_1313: boolean;
                // 789 obf: bootstrap._ttf
                field_1314: number;
                // 789 obf: bootstrap._tth
                field_1315: number;
                // 789 obf: bootstrap._tti
                field_1316: number;
                // 789 obf: bootstrap._jsc
                method_1273: unknown;
                // 789 obf: bootstrap._jse
                method_1274: unknown;
                // 789 obf: bootstrap._khi
                field_1317: unknown;
            }
        ): void {
            var33 = arg0;
            var34 = arg1;
        },
        method_158: method_7615,

        method_1275: (): number => var15,

        method_1276: (): number => var14,

        setPosition(arg0: unknown): void {
            var35 = arg0;
        },

        setVelocity(arg0: unknown): void {
            var36 = arg0;
        },

        method_1217(arg0: number, arg1: number): void {
            var37 = arg0;
            var38 = arg1;
        }
    } as VoiceInstance;

    return var12;
};
