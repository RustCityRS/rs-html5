import type { class_62 } from '../../unidentified/class_62';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { MapConstants } from '../../constants/MapConstants';
import { Priority } from '../../constants/Priority';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { LRUCache } from '../../datastructure/LRUCache';
import { LinkedList } from '../../datastructure/LinkedList';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';
import { TargetMask } from '../../game/runetek5/config/iftype/componentproperties/TargetMask';
import { EntityType } from '../../game/runetek5/scene/EntityType';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { RAWDecoder } from '../../image/RAWDecoder';
import { RGBAImage } from '../../image/RGBAImage';
import { ClientState } from '../ClientState';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { ComponentDrag } from '../interface/ComponentDrag';
import { Cross } from './Cross';
import { CrossType } from './CrossType';
import { MiniMenuAction } from './MiniMenuAction';
import { MiniMenuActionType } from './MiniMenuActionType';
import { MiniMenuActionsThreeDView } from './MiniMenuActionsThreeDView';
import { MiniMenuEntry } from './MiniMenuEntry';
import { MiniMenuGroup } from './MiniMenuGroup';
import { MiniMenuGroupRenderer } from './MiniMenuGroupRenderer';
import { MiniMenuInterfaceActions } from './MiniMenuInterfaceActions';
import { MiniMenuPriority } from './MiniMenuPriority';
import { MiniMenuRenderer } from './MiniMenuRenderer';

// 855 obf: bootstrap.bda.av
let method_4480: (
    arg0:
        | {
              // 855 obf: bootstrap._qlt
              method_1129: () => { execute: (arg0: unknown) => void; type: number };

              // 855 obf: bootstrap._qlv
              method_1132: () => number;
          }
        | undefined,
    arg1: {
        // 855 obf: bootstrap.x
        x: number;
        // 855 obf: bootstrap.y
        y: number;
    }
) => void;
// 855 obf: bootstrap.bda.E
let method_4481: (arg0: {
    // 855 obf: bootstrap.x
    x: number;
    // 855 obf: bootstrap.y
    y: number;
}) => void;
// 855 obf: bootstrap.bda.V
let method_4482: () => void;
// 855 obf: bootstrap.bda.Z
let method_4483: () => void;
// 855 obf: bootstrap.bda.an
let field_5217: LRUCache;
// 855 obf: bootstrap.bda.aa
let method_4484: (
    arg0: {
        // 855 obf: bootstrap._qmj
        method_1142: () => unknown[];

        // 855 obf: bootstrap._qmb
        method_1136: () => unknown;

        // 855 obf: bootstrap._qls
        method_1128: () => string;

        // 855 obf: bootstrap._qlr
        method_1127: () => unknown;

        // 855 obf: bootstrap._qmf
        method_1139: () => unknown;
    },
    arg1: unknown
) => number;
// 855 obf: bootstrap.bda.O
let method_4485: () => boolean;
// 855 obf: bootstrap.bda.au
let method_4486: () => void;
// 855 obf: bootstrap.bda.af
let method_4487: () => void;
// 855 obf: bootstrap.bda.k
let method_4488: (
    arg0: { method_1257: () => { getOnOp: () => unknown }; method_1296: (arg0: number) => string },
    arg1: number
) => string | null;
// 855 obf: bootstrap.bda.r
let method_4489: (
    arg0: {
        // 855 obf: bootstrap._wnt
        method_1334: () => number;
        // 855 obf: bootstrap.node
        node: { method_1335: () => number[] };

        // 855 obf: bootstrap._fue
        method_1336: () => { method_1337: () => number };
    },
    arg1: {
        // 855 obf: bootstrap._wnt
        method_1334: () => number;
        // 855 obf: bootstrap.node
        node: { method_1335: () => number[] };

        // 855 obf: bootstrap._fue
        method_1336: () => { method_1337: () => number };
    }
) => number;
// 855 obf: bootstrap.bda.B
let method_4490: (arg0: number, arg1: number, arg2: number) => void;
// 855 obf: bootstrap.bda.am
let method_4491: (
    arg0: {
        method_1328: () => { method_1329: (arg0: number, arg1: number) => unknown };
        method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: number
) => number;
// 855 obf: bootstrap.bda.aG
let method_4492: (
    arg0:
        | {
              // 855 obf: bootstrap._fue
              method_1336: () => { method_1338: () => { method_934: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 855 obf: bootstrap._wmr
              method_1339: (arg0: boolean) => string;

              // 855 obf: bootstrap._vnj
              method_1319: () => number;

              // 855 obf: bootstrap._vnk
              method_1340: () => number;

              // 855 obf: bootstrap._ipt
              method_1153: () => number;

              // 855 obf: bootstrap._vnn
              method_1341: () => unknown;

              // 855 obf: bootstrap._vnl
              method_1320: () => number;

              // 855 obf: bootstrap._vno
              method_1342: () => { method_1343: () => boolean; method_1344: () => number; getName: () => string };

              // 855 obf: bootstrap._lde
              method_1321: () => number;

              // 855 obf: bootstrap._vng
              method_1345: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 855 obf: bootstrap.bda.t
let method_4493: (
    arg0:
        | {
              // 855 obf: bootstrap._oil
              method_1346: () =>
                  | { method_1347: () => unknown; method_1348: () => string[]; method_1349: (arg0: number) => number }
                  | { method_1350: () => number };

              // 855 obf: bootstrap._ffa
              getDisplayName: () => string;

              // 855 obf: bootstrap._ois
              method_1344: () => unknown;

              // 855 obf: bootstrap._fue
              method_1336: () => { method_1338: () => { method_934: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 855 obf: bootstrap._ipt
              method_1153: () => number;

              // 855 obf: bootstrap._ojm
              method_1351: () => number;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => void;
// 855 obf: bootstrap.bda.M
let method_4494: (
    arg0:
        | {
              // 855 obf: bootstrap._dtk
              method_1352: () => { getName: () => string; method_1348: () => string[]; method_1349: (arg0: number) => number };

              // 855 obf: bootstrap._dtl
              method_1353: () => { method_358: () => number };

              // 855 obf: bootstrap._fue
              method_1336: () => { method_1338: () => { method_934: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 855 obf: bootstrap._dtm
              method_1354: () => { x: number; field_1636: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 855 obf: bootstrap.bda.U
let method_4495: (
    arg0:
        | {
              // 855 obf: bootstrap._fue
              method_1336: () => { method_1338: () => { method_934: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 855 obf: bootstrap._blg
              method_449: () => number;

              // 855 obf: bootstrap._iau
              method_1355: (arg0: number) => { field_1637: number };

              // 855 obf: bootstrap._iat
              method_1356: () => { field_1638: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => void;
// 855 obf: bootstrap.bda.q
let method_4496: (
    arg0: string | null,
    arg1: string,
    arg2: number,
    arg3: MiniMenuAction | -1 | undefined,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: boolean,
    arg9: boolean,
    arg10: number,
    arg11: boolean,
    arg12?: unknown[] | null,
    arg13?: boolean
) => void;
// 855 obf: bootstrap.bda.aX
let method_4497: (
    arg0: {
        method_1138: () => unknown;
        method_1127: () => unknown;
        method_1137: () => number;
        method_1131: () => number;
        method_1129: () => number;
        method_1140: (arg0: string) => void;
        method_1134: () => number;
        method_1145: () => unknown;
        method_1133: () => number;
    },
    arg1?: boolean
) => void;
// 855 obf: bootstrap.bda.aR
let method_4498: (arg0: MiniMenuGroup | undefined) => void;

// 855 obf: bootstrap.bda.aw
let field_5219: {
    // 855 obf: bootstrap.clientParameters
    clientParameters: { field_1633: { value: { id: number } } };
    // 855 obf: bootstrap._coj
    interfaceManager: {
        method_1286: () => unknown;
        method_1287: () => unknown;
        method_1288: () => boolean;
        method_1163: () => unknown;
        method_1249: () => void;
        method_1289: () => unknown;
        method_1290: () => unknown;
        method_1291: () => number;
        method_1292: (
            arg0:
                | {
                      method_1259: () => unknown;
                      getParam: (arg0: number, arg1: unknown) => unknown;
                      method_1248: () => unknown;
                      getStaticID: () => number;
                      method_1293: () => number;
                      method_1294: () => number;
                      method_1295: () => unknown;
                      method_1257: () => { getOnOp: unknown };
                      method_1296: (arg0: number) => string;
                  }
                | { method_1257: () => { getOnOp: unknown }; method_1296: (arg0: number) => string }
        ) => { method_1297: () => boolean } | { method_1298: () => unknown } | { method_1299: (arg0: number) => unknown };
        method_1164: () => number;
        method_1300: () => number;
        method_1301: (
            arg0: {
                method_1259: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_1248: () => unknown;
                getStaticID: () => number;
                method_1293: () => number;
                method_1294: () => number;
                method_1295: () => unknown;
                method_1257: () => { getOnOp: unknown };
                method_1296: (arg0: number) => string;
            },
            arg1: number
        ) => number;
        method_1302: (arg0: {
            method_1259: () => unknown;
            getParam: (arg0: number, arg1: unknown) => unknown;
            method_1248: () => unknown;
            getStaticID: () => number;
            method_1293: () => number;
            method_1294: () => number;
            method_1295: () => unknown;
            method_1257: () => { getOnOp: unknown };
            method_1296: (arg0: number) => string;
        }) => string;
        method_1303: () => number;
        method_1304: () => number;
        method_1246: () => {
            method_1247: (arg0: unknown, arg1: number) => { method_1145: unknown; getParentLayerID: unknown };
            getStaticComponent: (arg0: unknown) => unknown;
            method_1305: (arg0: unknown, arg1: boolean) => unknown;
        };
        method_1306: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
        method_1162: () => unknown;
        method_1161: () => unknown;
        getTargetParam: () => unknown;
    };
    // 855 obf: bootstrap._bwq
    field_1322: {
        method_1307: () =>
            | { method_1308: () => unknown; method_1309: () => unknown; method_1310: () => unknown; method_1311: () => unknown }
            | { method_1312: () => unknown; method_1313: () => unknown };
        getGraphicsDefaults: () => { method_1314: () => unknown };
    };
    // 855 obf: bootstrap._bi
    field_129: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_1107: unknown };

    // 855 obf: bootstrap._ckn
    method_1315: () => { method_1316: () => boolean };

    // 855 obf: bootstrap._cjx
    getMainState: () => number;
    // 855 obf: bootstrap._bj
    js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
    // 855 obf: bootstrap._il
    field_1634: typeof ConfigProvider;

    // 855 obf: bootstrap._cka
    method_1149: () =>
        | { method_1150: () => { method_1151: () => unknown } }
        | { method_1150: () => { method_1318: () => unknown } }
        | { method_1150: () => { method_1319: () => unknown; method_1320: () => unknown; method_1321: () => unknown } }
        | { method_1150: () => { method_1319: () => unknown } }
        | { method_1322: () => boolean };
    // 855 obf: bootstrap._ckv
    sceneManager: {
        method_1323: () => {
            method_1324: () => unknown;
            method_1325: () => unknown;
            method_1326: () => unknown;
            method_1327: (arg0: number, arg1: number, arg2: unknown[]) => void;
            method_1328: () => { method_1329: unknown };
            method_1330: () => { method_1331: unknown };
        };
    };
    // 855 obf: bootstrap._cof
    field_1635: { method_1332: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
};
// 855 obf: bootstrap.bda.o
const field_5220 = 500;
// 855 obf: bootstrap.bda.ay
const field_5221 = 400;
// 855 obf: bootstrap.bda.aL
let field_5222: string | undefined;

// 855 obf: bootstrap.bda.aK
let field_5223: string;

// 855 obf: bootstrap.bda.aJ
let field_5224: unknown;

// 855 obf: bootstrap.bda.aI
let field_5225: unknown;

// 855 obf: bootstrap.bda.aF
let field_5226: string | undefined;

// 855 obf: bootstrap.bda.aD
let field_5227: unknown;

// 855 obf: bootstrap.bda.aC
let field_5228: unknown;

// 855 obf: bootstrap.bda.aB
let field_5229: string | undefined;

// 855 obf: bootstrap.bda.aA
let field_5230: unknown;

// 855 obf: bootstrap.bda.ac
let field_5231 = false;

// 855 obf: bootstrap.bda.az
let field_5232 = false;
// 855 obf: bootstrap.bda.W
let field_5233:
    | {
          // 855 obf: bootstrap._npw
          field_1588: LinkedList;

          // 855 obf: bootstrap._nqa
          method_1175: () => number;
      }
    | undefined = undefined;
// 855 obf: bootstrap.bda.d
let field_5234: MiniMenuEntry;
// 855 obf: bootstrap.bda.aO
let field_5235 = 0;

// Candidate method: _bel = reset
// Candidate method: _bg = init

// 855 obf: bootstrap.bda.a5
// 855 obf: bootstrap.bda
export class MiniMenu {
    private constructor() {}

    // 855 obf: bootstrap.bda._ccv
    static field_1266: string = field_5222!;

    // 855 obf: bootstrap.bda._ccx
    static field_1135: unknown = field_5223;

    // 855 obf: bootstrap.bda._ccy
    static field_1639: unknown = field_5224;

    // 855 obf: bootstrap.bda._ccz
    static field_1267: unknown = field_5225;

    // 855 obf: bootstrap.bda._cda
    static field_1148: string = field_5226!;

    // 855 obf: bootstrap.bda._cdb
    static field_1270: unknown = field_5227;

    // 855 obf: bootstrap.bda._cdc
    static field_1112: unknown = field_5228;

    // 855 obf: bootstrap.bda._cdd
    static field_1265: string = field_5229!;

    // 855 obf: bootstrap.bda._cde
    static field_1271: unknown = field_5230;

    // 855 obf: bootstrap.bda.isOpen
    static isOpen(): boolean {
        return field_5231;
    }

    // 855 obf: bootstrap.bda._qd
    static method_1357(): number {
        return field_5235;
    }

    // 855 obf: bootstrap.bda._cdg
    static method_1358(): number {
        return field_5243;
    }

    // 855 obf: bootstrap.bda._cdi
    static method_1359(): number {
        return field_5246;
    }

    // 855 obf: bootstrap.bda._cdk
    static method_1360(arg0: number): void {
        field_5246 = arg0;
    }

    // 855 obf: bootstrap.bda._cdl
    static method_1361(): { method_1142: () => unknown; method_1144: () => string; method_1131: () => number } | undefined {
        return field_5255;
    }

    // 855 obf: bootstrap.bda._cdm
    static method_1362():
        | {
              method_1131: () => number;
              method_1129: () => number;
              method_1140: (arg0: string) => void;
              method_1134: () => number;
              method_1145: () => unknown;
              method_1133: () => number;
          }
        | undefined {
        return field_5257;
    }

    // 855 obf: bootstrap.bda._cdn
    static method_1363(): unknown[] {
        return field_5258;
    }

    // 855 obf: bootstrap.bda._cdo
    static method_1364(): unknown {
        return field_5265;
    }

    // 855 obf: bootstrap.bda._cdq
    static method_1365(arg0: boolean): void {
        if (arg0) {
            field_5267 = field_5265 as
                | {
                      // 855 obf: bootstrap._zf
                      method_1212: () => number;

                      // 855 obf: bootstrap._yo
                      method_1204: () => number;

                      // 855 obf: bootstrap._yt
                      method_1206: () => number;

                      // 855 obf: bootstrap._ym
                      method_1203: () => number;

                      // 855 obf: bootstrap._zk
                      method_1200: () => unknown;

                      // 855 obf: bootstrap._za
                      method_1210: () => number;

                      // 855 obf: bootstrap._zp
                      method_1216: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_1131: () => number;
                                    method_1129: () => number;
                                    method_1140: (arg0: string) => void;
                                    method_1134: () => number;
                                    method_1145: () => unknown;
                                    method_1133: () => number;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_1175: () => number;
                                    field_1588: { method_449: () => number; getFirst: () => unknown; getNext: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        } else {
            field_5267 = field_5266 as
                | {
                      // 855 obf: bootstrap._zf
                      method_1212: () => number;

                      // 855 obf: bootstrap._yo
                      method_1204: () => number;

                      // 855 obf: bootstrap._yt
                      method_1206: () => number;

                      // 855 obf: bootstrap._ym
                      method_1203: () => number;

                      // 855 obf: bootstrap._zk
                      method_1200: () => unknown;

                      // 855 obf: bootstrap._za
                      method_1210: () => number;

                      // 855 obf: bootstrap._zp
                      method_1216: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_1131: () => number;
                                    method_1129: () => number;
                                    method_1140: (arg0: string) => void;
                                    method_1134: () => number;
                                    method_1145: () => unknown;
                                    method_1133: () => number;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_1175: () => number;
                                    field_1588: { method_449: () => number; getFirst: () => unknown; getNext: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 855 obf: bootstrap.bda._cdr
    static method_1366(): void {
        const var1 = field_5267 === field_5265;
        field_5265 = (
            MiniMenuGroupRenderer as ((arg0: typeof field_5219) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
        )(field_5219);
        if (var1) {
            field_5267 = field_5265 as
                | {
                      // 855 obf: bootstrap._zf
                      method_1212: () => number;

                      // 855 obf: bootstrap._yo
                      method_1204: () => number;

                      // 855 obf: bootstrap._yt
                      method_1206: () => number;

                      // 855 obf: bootstrap._ym
                      method_1203: () => number;

                      // 855 obf: bootstrap._zk
                      method_1200: () => unknown;

                      // 855 obf: bootstrap._za
                      method_1210: () => number;

                      // 855 obf: bootstrap._zp
                      method_1216: (
                          arg0: number,
                          arg1: number,
                          arg2: number,
                          arg3: number,
                          arg4:
                              | unknown[]
                              | {
                                    method_1131: () => number;
                                    method_1129: () => number;
                                    method_1140: (arg0: string) => void;
                                    method_1134: () => number;
                                    method_1145: () => unknown;
                                    method_1133: () => number;
                                }[],
                          arg5: number,
                          arg6: boolean,
                          arg7?: number,
                          arg8?: number,
                          arg9?: number,
                          arg10?: number,
                          arg11?:
                              | {
                                    method_1175: () => number;
                                    field_1588: { method_449: () => number; getFirst: () => unknown; getNext: () => unknown };
                                }
                              | undefined,
                          arg12?: LinkedList,
                          arg13?: number
                      ) => void;
                  }
                | undefined;
        }
    }

    // 855 obf: bootstrap.bda._cds
    static field_1640: number;

    // 855 obf: bootstrap.bda._cdu
    static method_1367: (arg0: number, arg1: string, arg2: number, arg3: unknown) => void;

    // 855 obf: bootstrap.bda._cdw
    static method_1368: (arg0: string, arg1: number) => void;

    // 855 obf: bootstrap.bda._bg
    static method_1: (arg0: {
        // 855 obf: bootstrap.clientParameters
        clientParameters: { field_1633: { value: { id: number } } };
        // 855 obf: bootstrap._coj
        interfaceManager: {
            method_1286: () => unknown;
            method_1287: () => unknown;
            method_1288: () => boolean;
            method_1163: () => unknown;
            method_1249: () => void;
            method_1289: () => unknown;
            method_1290: () => unknown;
            method_1291: () => number;
            method_1292: (
                arg0:
                    | {
                          method_1259: () => unknown;
                          getParam: (arg0: number, arg1: unknown) => unknown;
                          method_1248: () => unknown;
                          getStaticID: () => number;
                          method_1293: () => number;
                          method_1294: () => number;
                          method_1295: () => unknown;
                          method_1257: () => { getOnOp: unknown };
                          method_1296: (arg0: number) => string;
                      }
                    | { method_1257: () => { getOnOp: unknown }; method_1296: (arg0: number) => string }
            ) => { method_1297: () => boolean } | { method_1298: () => unknown } | { method_1299: (arg0: number) => unknown };
            method_1164: () => number;
            method_1300: () => number;
            method_1301: (
                arg0: {
                    method_1259: () => unknown;
                    getParam: (arg0: number, arg1: unknown) => unknown;
                    method_1248: () => unknown;
                    getStaticID: () => number;
                    method_1293: () => number;
                    method_1294: () => number;
                    method_1295: () => unknown;
                    method_1257: () => { getOnOp: unknown };
                    method_1296: (arg0: number) => string;
                },
                arg1: number
            ) => number;
            method_1302: (arg0: {
                method_1259: () => unknown;
                getParam: (arg0: number, arg1: unknown) => unknown;
                method_1248: () => unknown;
                getStaticID: () => number;
                method_1293: () => number;
                method_1294: () => number;
                method_1295: () => unknown;
                method_1257: () => { getOnOp: unknown };
                method_1296: (arg0: number) => string;
            }) => string;
            method_1303: () => number;
            method_1304: () => number;
            method_1246: () => {
                method_1247: (arg0: unknown, arg1: number) => { method_1145: unknown; getParentLayerID: unknown };
                getStaticComponent: (arg0: unknown) => unknown;
                method_1305: (arg0: unknown, arg1: boolean) => unknown;
            };
            method_1306: (arg0: { getParentLayerID: () => unknown; getInterfaceID: () => unknown }, arg1: unknown) => unknown;
            method_1162: () => unknown;
            method_1161: () => unknown;
            getTargetParam: () => unknown;
        };
        // 855 obf: bootstrap._bwq
        field_1322: {
            method_1307: () =>
                | { method_1308: () => unknown; method_1309: () => unknown; method_1310: () => unknown; method_1311: () => unknown }
                | { method_1312: () => unknown; method_1313: () => unknown };
            getGraphicsDefaults: () => { method_1314: () => unknown };
        };
        // 855 obf: bootstrap._bi
        field_129: { getCanvasHeight: () => number; getCanvasWidth: () => number; field_1107: unknown };

        // 855 obf: bootstrap._ckn
        method_1315: () => { method_1316: () => boolean };

        // 855 obf: bootstrap._cjx
        getMainState: () => number;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: { getFile: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number) => unknown };
        // 855 obf: bootstrap._il
        field_1634: typeof ConfigProvider;

        // 855 obf: bootstrap._cka
        method_1149: () =>
            | { method_1150: () => { method_1151: () => unknown } }
            | { method_1150: () => { method_1318: () => unknown } }
            | { method_1150: () => { method_1319: () => unknown; method_1320: () => unknown; method_1321: () => unknown } }
            | { method_1150: () => { method_1319: () => unknown } }
            | { method_1322: () => boolean };
        // 855 obf: bootstrap._ckv
        sceneManager: {
            method_1323: () => {
                method_1324: () => unknown;
                method_1325: () => unknown;
                method_1326: () => unknown;
                method_1327: (arg0: number, arg1: number, arg2: unknown[]) => void;
                method_1328: () => { method_1329: unknown };
                method_1330: () => { method_1331: unknown };
            };
        };
        // 855 obf: bootstrap._cof
        field_1635: { method_1332: (arg0: number, arg1: number, arg2: unknown[]) => unknown };
    }) => void;

    // 855 obf: bootstrap.bda._cag
    static changeMainState: (arg0?: unknown, arg1?: unknown) => void;

    // 855 obf: bootstrap.bda._ceq
    static method_1219: (
        arg0: {
            // 855 obf: bootstrap.y
            y: number;
        },
        arg1: number,
        arg2: number
    ) => number;

    // 855 obf: bootstrap.bda._cet
    static method_1369: (
        arg0: {
            // 855 obf: bootstrap._npw
            field_1588: LinkedList;

            // 855 obf: bootstrap._nqa
            method_1175: () => number;
        },
        arg1: number
    ) => undefined;

    // 855 obf: bootstrap.bda._rw
    static method_124: () => void;

    // 855 obf: bootstrap.bda._cer
    static method_1370: (arg0: {
        // 855 obf: bootstrap.x
        x: number;
        // 855 obf: bootstrap.y
        y: number;
    }) => void;

    // 855 obf: bootstrap.bda._cev
    static method_1371: () => void;

    // 855 obf: bootstrap.bda._cex
    static method_1198: (arg0: {
        // 855 obf: bootstrap._qls
        method_1128: () => string;

        // 855 obf: bootstrap._qlr
        method_1127: () => unknown;

        // 855 obf: bootstrap._qmf
        method_1139: () => unknown;
    }) => string;

    // 855 obf: bootstrap.bda._cez
    static method_1199: (arg0: unknown) => {} | null;

    // 855 obf: bootstrap.bda._cfb
    static method_1372: () => boolean;

    // 855 obf: bootstrap.bda._cfc
    static method_1373: () => string;

    // 855 obf: bootstrap.bda._cfd
    static method_1131: () => number;

    // 855 obf: bootstrap.bda._bel
    static method_380: () => void;

    // 855 obf: bootstrap.bda._cfg
    static method_1374: (arg0: {
        // 855 obf: bootstrap._hoy
        method_1259: () => unknown;

        // 855 obf: bootstrap.getParam
        getParam: (arg0: number, arg1: unknown) => unknown;

        // 855 obf: bootstrap._hmx
        method_1248: () => unknown;

        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => number;

        // 855 obf: bootstrap._hni
        method_1294: () => number;

        // 855 obf: bootstrap._hne
        method_1295: () => unknown;

        // 855 obf: bootstrap._hoe
        method_1257: () => { getOnOp: () => unknown };

        // 855 obf: bootstrap._hmz
        method_1296: (arg0: number) => string;
    }) => void;

    // 855 obf: bootstrap.bda._cfi
    static method_1375: (arg0: {
        method_1151: () => unknown;
        method_1346: () =>
            | { method_1347: () => unknown; method_1348: () => string[]; method_1349: (arg0: number) => number }
            | { method_1350: () => number };
        getDisplayName: () => string;
        method_1344: () => unknown;
        method_1336: () => { method_1338: () => { method_934: (arg0: unknown, arg1: unknown) => unknown } };
        method_1153: () => number;
        method_1351: () => number;
    }) => void;

    // 855 obf: bootstrap.bda._cfk
    static method_1376: (
        arg0: { method_1377: () => string[]; method_358: () => number; method_1378: () => string; method_1379: () => number } | undefined
    ) => void;

    // 855 obf: bootstrap.bda._cfm
    static method_1380: (arg0: number, arg1: number, arg2: number, arg3: number) => undefined;

    // 855 obf: bootstrap.bda._cfn
    static method_1381: (arg0: number, arg1: number, arg2: number) => void;

    // 855 obf: bootstrap.bda._cgq
    static method_1382: (arg0: number) => void;

    // 855 obf: bootstrap.bda._cgs
    static method_1383: (arg0: unknown) => boolean;

    // 855 obf: bootstrap.bda._iu
    static mainDraw: () => undefined;

    // 855 obf: bootstrap.bda._cgt
    static method_1218: () => undefined;

    // 855 obf: bootstrap.bda._cgu
    static method_1384: (arg0: unknown, arg1: number) => boolean;
}

// 855 obf: bootstrap.bda.a3
let field_5236 = new Array<{
    method_1131: () => number;
    method_1129: () => number;
    method_1140: (arg0: string) => void;
    method_1134: () => number;
    method_1145: () => unknown;
    method_1133: () => number;
}>(field_5220);
// 855 obf: bootstrap.bda.aS
let field_5237 = 0;
// 855 obf: bootstrap.bda.a
const field_5238 = new Array<unknown>(field_5220);
// 855 obf: bootstrap.bda.g
let field_5239 = 0;
// 855 obf: bootstrap.bda.ao
const field_5240 = new Array<unknown>(field_5220);
// 855 obf: bootstrap.bda.c
let field_5241 = 0;
// 855 obf: bootstrap.bda.L
const field_5242 = new Array<unknown>(field_5220);
// 855 obf: bootstrap.bda.ai
let field_5243 = 0;

// 855 obf: bootstrap.bda.z
let field_5244: Record<number, (MiniMenuGroup | undefined)[]> = {};
// 855 obf: bootstrap.bda.s
const field_5245 = new LinkedList();
// 855 obf: bootstrap.bda.u
let field_5246 = -1;

// 855 obf: bootstrap.bda.y
let field_5247: number;
let field_5248: number;
let field_5249: number;
let field_5250: number;
// 855 obf: bootstrap.bda.G
let field_5251: number;
let field_5252: number;
let field_5253: number;
let field_5254: number;
// 855 obf: bootstrap.bda.aV
let field_5255:
    | {
          // 855 obf: bootstrap._qmj
          method_1142: () => unknown;

          // 855 obf: bootstrap._etf
          method_1144: () => string;

          // 855 obf: bootstrap._cfd
          method_1131: () => number;
      }
    | undefined = undefined;

// 855 obf: bootstrap.bda.a1
let field_5256:
    | {
          // 855 obf: bootstrap._qlt
          method_1129: () => number;
      }
    | undefined = undefined;
// 855 obf: bootstrap.bda.h
let field_5257:
    | {
          method_1131: () => number;
          method_1129: () => number;
          method_1140: (arg0: string) => void;
          method_1134: () => number;
          method_1145: () => unknown;
          method_1133: () => number;
      }
    | undefined = undefined;

// 855 obf: bootstrap.bda.aN
let field_5258 = new Array<null>(0);

// 855 obf: bootstrap.bda.ab
const field_5259 = 0;
// 855 obf: bootstrap.bda.aW
const field_5260 = 1;
// 855 obf: bootstrap.bda.aU
const field_5261 = 2;
// 855 obf: bootstrap.bda.m
let field_5262 = field_5259;
// 855 obf: bootstrap.bda.aP
let field_5263:
    | {
          // 855 obf: bootstrap._qmj
          method_1142: () => unknown;

          // 855 obf: bootstrap._etf
          method_1144: () => string;

          // 855 obf: bootstrap._cfd
          method_1131: () => number;
      }
    | undefined = undefined;
// 855 obf: bootstrap.bda.b
let field_5264: Cross;
// 855 obf: bootstrap.bda.at
let field_5265: unknown;

// 855 obf: bootstrap.bda.aZ
let field_5266: unknown;
// 855 obf: bootstrap.bda.ag
let field_5267:
    | {
          // 855 obf: bootstrap._zf
          method_1212: () => number;

          // 855 obf: bootstrap._yo
          method_1204: () => number;

          // 855 obf: bootstrap._yt
          method_1206: () => number;

          // 855 obf: bootstrap._ym
          method_1203: () => number;

          // 855 obf: bootstrap._zk
          method_1200: () => unknown;

          // 855 obf: bootstrap._za
          method_1210: () => number;

          // 855 obf: bootstrap._zp
          method_1216: (
              arg0: number,
              arg1: number,
              arg2: number,
              arg3: number,
              arg4:
                  | unknown[]
                  | {
                        method_1131: () => number;
                        method_1129: () => number;
                        method_1140: (arg0: string) => void;
                        method_1134: () => number;
                        method_1145: () => unknown;
                        method_1133: () => number;
                    }[],
              arg5: number,
              arg6: boolean,
              arg7?: number,
              arg8?: number,
              arg9?: number,
              arg10?: number,
              arg11?: { method_1175: () => number; field_1588: LinkedList } | undefined,
              arg12?: LinkedList,
              arg13?: number
          ) => void;
      }
    | undefined = undefined;

// 855 obf: bootstrap.bda.ar
const method_4499 = MiniMenu.method_1365;

// 855 obf: bootstrap.bda.A
const field_5268 = 0;
// 855 obf: bootstrap.bda.aq
const field_5269 = 8;
// 855 obf: bootstrap.bda._cds
MiniMenu.field_1640 = field_5269;
// 855 obf: bootstrap.bda.ae
const field_5270 = [
    MiniMenuAction.field_1363,
    MiniMenuAction.field_1364,
    MiniMenuAction.field_1365,
    MiniMenuAction.field_1366,
    MiniMenuAction.field_1367,
    MiniMenuAction.field_1368,
    MiniMenuAction.field_1369,
    MiniMenuAction.field_1370,
    MiniMenuAction.field_1371,
    MiniMenuAction.field_1372,
    MiniMenuAction.field_1393,
    MiniMenuAction.field_1394,
    MiniMenuAction.field_1395,
    MiniMenuAction.field_1396,
    MiniMenuAction.field_1397,
    MiniMenuAction.field_1398,
    MiniMenuAction.field_1399,
    MiniMenuAction.field_1400,
    MiniMenuAction.field_1401,
    MiniMenuAction.field_1402
];
// 855 obf: bootstrap.bda.ad
const field_5271 = new Array<string>(field_5269);
// 855 obf: bootstrap.bda.aY
const field_5272 = new Array<number>(field_5269);
// 855 obf: bootstrap.bda.Q
const field_5273 = new Array<unknown>(field_5269);

// 855 obf: bootstrap.bda._cdu
MiniMenu.method_1367 = (arg0: number, arg1: string, arg2: number, arg3: unknown): void => {
    field_5271[arg0 - 1] = arg1;
    field_5272[arg0 - 1] = arg2;
    field_5273[arg0 - 1] = arg3;
};
// 855 obf: bootstrap.bda.C
let field_5274: string;
// 855 obf: bootstrap.bda.i
let field_5275 = -1;

// 855 obf: bootstrap.bda._cdw
MiniMenu.method_1368 = (arg0: string, arg1: number): void => {
    field_5274 = arg0;
    field_5275 = arg1;
};
// 855 obf: bootstrap.bda.aQ
const field_5276 = mat4.create();
// 855 obf: bootstrap.bda.a2
const field_5277 = new Float32Array(4);
// 855 obf: bootstrap.bda.ah
const field_5278 = new Float32Array(4);
// 855 obf: bootstrap.bda.aT
const field_5279 = vec3.create();
// 855 obf: bootstrap.bda.P
const field_5280: unknown[] = [];

// 855 obf: bootstrap.bda._bg
MiniMenu.method_1 = (arg0): void => {
    field_5219 = arg0;
    (MiniMenuInterfaceActions.method_1 as ((arg0: typeof field_5219) => void) & typeof MiniMenuInterfaceActions.method_1)(field_5219);
    (MiniMenuActionsThreeDView.method_1 as ((arg0: typeof field_5219) => void) & typeof MiniMenuActionsThreeDView.method_1)(field_5219);
    field_5264 = new Cross();
    field_5266 = (MiniMenuRenderer as ((arg0: typeof field_5219) => MiniMenuRenderer) & typeof MiniMenuRenderer)(field_5219);
    field_5265 = (
        MiniMenuGroupRenderer as ((arg0: typeof field_5219) => ReturnType<typeof MiniMenuGroupRenderer>) & typeof MiniMenuGroupRenderer
    )(field_5219);
    method_4499(false);
    const var1 = field_5219.clientParameters.field_1633.value.id;
    MiniMenu.field_1266 = field_5222 = LocalisedText.field_1266[var1];
    MiniMenu.field_1135 = field_5223 = LocalisedText.field_1135[var1];
    MiniMenu.field_1639 = field_5224 = LocalisedText.field_1275[var1];
    MiniMenu.field_1267 = field_5225 = LocalisedText.field_1267[var1];
    MiniMenu.field_1148 = field_5226 = LocalisedText.field_1148[var1];
    MiniMenu.field_1270 = field_5227 = LocalisedText.field_1270[var1];
    MiniMenu.field_1112 = field_5228 = LocalisedText.field_1112[var1];
    MiniMenu.field_1265 = field_5229 = LocalisedText.field_1265[var1];
    MiniMenu.field_1271 = field_5230 = LocalisedText.field_1271[var1];
    field_5274 = LocalisedText.field_1268[var1];
    field_5234 = MiniMenuEntry({
        field_1404: '',
        field_1405: field_5223,
        field_1406: MiniMenuAction.field_1135,
        field_1407: -1,
        field_1408: -1,
        field_1409: -1,
        field_1410: 0,
        field_1411: 0,
        field_1412: true,
        otherLevel: false,
        field_1413: -1,
        field_1414: false,
        field_1415: null
    });
};
// 855 obf: bootstrap.bda.ax
const method_4500 = MiniMenu.method_1;

// 855 obf: bootstrap.bda._cag
MiniMenu.changeMainState = (arg0?: unknown, arg1?: unknown): void => {
    method_4487();
};
// 855 obf: bootstrap.bda.n
const method_4501 = MiniMenu.changeMainState;

// 855 obf: bootstrap.bda.aj
const method_4502 = (
    arg0: {
        // 855 obf: bootstrap.x
        x: number;
        // 855 obf: bootstrap.y
        y: number;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5?: number
): boolean => {
    let var1 = 0;
    if (arg5 !== undefined) {
        var1 = arg5;
    }
    return arg0.x >= arg1 - var1 && arg0.x <= arg1 + arg3 + var1 && arg0.y >= arg2 - var1 && arg0.y <= arg2 + arg4 + var1;
};

// 855 obf: bootstrap.bda.al
const method_4503 = (
    arg0: {
        // 855 obf: bootstrap.eventOccurred
        eventOccurred: (
            arg0: {
                // 855 obf: bootstrap.position
                position: unknown;
            },
            arg1: unknown,
            arg2: unknown
        ) => boolean;
    },
    arg1: {
        // 855 obf: bootstrap.position
        position: unknown;
    }
): boolean =>
    arg0 !== undefined && arg0.eventOccurred(arg1, field_5219.interfaceManager.method_1286(), field_5219.interfaceManager.method_1287());

// 855 obf: bootstrap.bda._ceq
MiniMenu.method_1219 = (arg0, arg1: number, arg2: number): number => {
    arg2 += field_5267!.method_1212();
    for (let var1 = 0; var1 < arg1; var1++) {
        if (arg0.y > arg2 - field_5267!.method_1204() && arg0.y < arg2 + field_5267!.method_1206()) {
            return arg1 - 1 - var1;
        }
        arg2 += field_5267!.method_1203();
    }
    return -1;
};
// 855 obf: bootstrap.bda.Y
const method_4504 = MiniMenu.method_1219;

// 855 obf: bootstrap.bda._rw
MiniMenu.method_124 = () => {
    field_5217.method_454(200);
    const var1 = field_5219.field_1322.method_1307();
    field_5264.method_124();
    field_5239 = 0;
    field_5241 = 0;
    field_5236.length = field_5235;
    let var2 = field_5235;
    for (let var3 = 0; var3 < var2; var3++) {
        const var4 = field_5236[var3];
        const var5 = var4.method_1129();
        if ((var5 as typeof var5 & { id: number }).id < 1e3) {
            field_5236.splice(var3, 1);
            var3--;
            var2--;
            if ((var5 as number | typeof MiniMenuAction.field_1375) === MiniMenuAction.field_1375 || (var5 as number | typeof MiniMenuAction.field_1341) === MiniMenuAction.field_1341 || (var5 as number | typeof MiniMenuAction.field_1346) === MiniMenuAction.field_1346 || (var5 as number | typeof MiniMenuAction.field_1354) === MiniMenuAction.field_1354 || (var5 as number | typeof MiniMenuAction.field_1352) === MiniMenuAction.field_1352 || (var5 as number | typeof MiniMenuAction.field_1353) === MiniMenuAction.field_1353 || (var5 as number | typeof MiniMenuAction.field_1374) === MiniMenuAction.field_1374) {
                field_5242[field_5241++] = var4;
            } else {
                field_5240[field_5239++] = var4;
            }
        }
    }
    field_5236.length = var2;
    field_5240.length = field_5239;
    field_5236.push.apply(
        field_5236,
        field_5240 as {
            method_1131: () => number;
            method_1129: () => number;
            method_1140: (arg0: string) => void;
            method_1134: () => number;
            method_1145: () => unknown;
            method_1133: () => number;
        }[]
    );
    field_5242.length = field_5241;
    field_5236.push.apply(
        field_5236,
        field_5242 as {
            method_1131: () => number;
            method_1129: () => number;
            method_1140: (arg0: string) => void;
            method_1134: () => number;
            method_1145: () => unknown;
            method_1133: () => number;
        }[]
    );
    const var6 = field_5236;
    if (field_5237 > 0) {
        field_5236 = field_5238 as {
            method_1131: () => number;
            method_1129: () => number;
            method_1140: (arg0: string) => void;
            method_1134: () => number;
            method_1145: () => unknown;
            method_1133: () => number;
        }[];
        field_5235 = field_5237;
    }
    if (field_5235 > 1) {
        const var7 = field_5255;
        (field_5255 as
            | {
                  // 855 obf: bootstrap._qmj
                  method_1142: () => unknown;

                  // 855 obf: bootstrap._etf
                  method_1144: () => string;

                  // 855 obf: bootstrap._cfd
                  method_1131: () => number;
              }
            | {
                  method_1131: () => number;
                  method_1129: () => number;
                  method_1140: (arg0: string) => void;
                  method_1134: () => number;
                  method_1145: () => unknown;
                  method_1133: () => number;
              }
            | undefined) = field_5236[field_5235 - 1];
        if (field_5258.length === 0 || (var7 !== undefined && !(var7 as typeof var7 & { method_1143: (arg0: unknown) => unknown }).method_1143(field_5255!.method_1142()))) {
            method_4486();
        }
        field_5256 = field_5236[field_5235 - 1];
        if (field_5235 > 2) {
            field_5257 = field_5236[field_5235 - 2];
        } else {
            field_5257 = undefined;
        }
    } else {
        field_5255 = undefined;
        field_5256 = undefined;
        field_5257 = undefined;
    }
    const var8 = field_5267!.method_1200();
    if (var8 === null) {
        return;
    }
    const var9 = (var8 as typeof var8 & { method_1177: () => unknown }).method_1177();
    if (!field_5231) {
        field_5232 =
            (field_5246 !== -1 && field_5235 >= field_5246) ||
            field_5267!.method_1203() * field_5235 + field_5267!.method_1210() > field_5219.field_129.getCanvasHeight();
    }
    let var10: unknown;
    const var11 = Mouse.method_223();
    if (var11 !== undefined) {
        var10 = var11.position;
    } else {
        var10 = Mouse.method_222();
    }
    if (field_5231) {
        if (
            (method_4503 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_4503)(
                (
                    var1 as typeof var1 & {
                        method_1308: () => {
                            // 855 obf: bootstrap.eventOccurred
                            eventOccurred: (
                                arg0: {
                                    // 855 obf: bootstrap.position
                                    position: unknown;
                                },
                                arg1: unknown,
                                arg2: unknown
                            ) => boolean;
                        };
                    }
                ).method_1308(),
                var11
            )
        ) {
            if (
                field_5233 !== undefined &&
                method_4502(
                    var10 as {
                        // 855 obf: bootstrap.x
                        x: number;
                        // 855 obf: bootstrap.y
                        y: number;
                    },
                    field_5251,
                    field_5252,
                    field_5253,
                    field_5254
                )
            ) {
                const var12 = method_4504(var10 as { y: number }, field_5233.method_1175(), field_5252);
                if (var12 !== -1) {
                    let var13 = field_5233.field_1588.method_449();
                    for (let var14 = field_5233.field_1588.getFirst(); var14 !== null; var14 = field_5233.field_1588.getNext()) {
                        if (var12 === --var13) {
                            (
                                method_4480 as ((
                                    arg0:
                                        | {
                                              // 855 obf: bootstrap._qlt
                                              method_1129: () => { execute: (arg0: unknown) => void; type: number };

                                              // 855 obf: bootstrap._qlv
                                              method_1132: () => number;
                                          }
                                        | undefined,
                                    arg1: typeof var10
                                ) => void) &
                                    typeof method_4480
                            )(
                                var14 as
                                    | {
                                          // 855 obf: bootstrap._qlt
                                          method_1129: () => { execute: (arg0: unknown) => void; type: number };

                                          // 855 obf: bootstrap._qlv
                                          method_1132: () => number;
                                      }
                                    | undefined,
                                var10
                            );
                        }
                    }
                }
                method_4482();
            } else if (
                method_4502(
                    var10 as {
                        // 855 obf: bootstrap.x
                        x: number;
                        // 855 obf: bootstrap.y
                        y: number;
                    },
                    field_5247,
                    field_5248,
                    field_5249,
                    field_5250
                )
            ) {
                if (!field_5232) {
                    const var15 = method_4504(var10 as { y: number }, field_5235, field_5248);
                    if (var15 !== -1) {
                        (
                            method_4480 as ((
                                arg0: {
                                    method_1131: () => number;
                                    method_1129: () => number;
                                    method_1140: (arg0: string) => void;
                                    method_1134: () => number;
                                    method_1145: () => unknown;
                                    method_1133: () => number;
                                },
                                arg1: typeof var10
                            ) => void) &
                                typeof method_4480
                        )(field_5236[var15], var10);
                    }
                    method_4482();
                } else {
                    const var16 = method_4504(var10 as { y: number }, field_5243, field_5248);
                    if (var16 !== -1) {
                        let var17 = field_5245.method_449();
                        for (
                            let var18 = field_5245.getFirst() as {
                                // 855 obf: bootstrap._npw
                                field_1588: LinkedList;

                                // 855 obf: bootstrap._nqa
                                method_1175: () => number;
                            };
                            var18 !== null;
                            var18 = field_5245.getNext() as {
                                // 855 obf: bootstrap._npw
                                field_1588: LinkedList;

                                // 855 obf: bootstrap._nqa
                                method_1175: () => number;
                            }
                        ) {
                            if (var16 === --var17) {
                                (
                                    method_4480 as ((
                                        arg0:
                                            | {
                                                  // 855 obf: bootstrap._qlt
                                                  method_1129: () => { execute: (arg0: unknown) => void; type: number };

                                                  // 855 obf: bootstrap._qlv
                                                  method_1132: () => number;
                                              }
                                            | undefined,
                                        arg1: typeof var10
                                    ) => void) &
                                        typeof method_4480
                                )(
                                    var18.field_1588.getFirst() as
                                        | {
                                              // 855 obf: bootstrap._qlt
                                              method_1129: () => { execute: (arg0: unknown) => void; type: number };

                                              // 855 obf: bootstrap._qlv
                                              method_1132: () => number;
                                          }
                                        | undefined,
                                    var10
                                );
                                method_4482();
                            }
                        }
                    }
                }
            }
        } else {
            let var19 = false;
            if (field_5233 !== undefined) {
                if (
                    !method_4502(
                        var10 as {
                            // 855 obf: bootstrap.x
                            x: number;
                            // 855 obf: bootstrap.y
                            y: number;
                        },
                        field_5251,
                        field_5252,
                        field_5253,
                        field_5254,
                        10
                    )
                ) {
                    method_4483();
                } else {
                    var19 = true;
                }
            }
            if (!var19) {
                if (
                    !method_4502(
                        var10 as {
                            // 855 obf: bootstrap.x
                            x: number;
                            // 855 obf: bootstrap.y
                            y: number;
                        },
                        field_5247,
                        field_5248,
                        field_5249,
                        field_5250,
                        10
                    )
                ) {
                    method_4482();
                } else if (field_5232) {
                    const var20 = method_4504(var10 as { y: number }, field_5243, field_5248);
                    const var21 = field_5248 + field_5267!.method_1212() + (field_5243 - var20) * field_5267!.method_1203();
                    let var22 = field_5245.method_449();
                    if (var20 !== -1) {
                        for (
                            let var23 = field_5245.getFirst() as {
                                // 855 obf: bootstrap._npw
                                field_1588: LinkedList;

                                // 855 obf: bootstrap._nqa
                                method_1175: () => number;
                            };
                            var23 !== null;
                            var23 = field_5245.getNext() as {
                                // 855 obf: bootstrap._npw
                                field_1588: LinkedList;

                                // 855 obf: bootstrap._nqa
                                method_1175: () => number;
                            }
                        ) {
                            if (var20 === --var22 && var23.method_1175() > 1) {
                                MiniMenu.method_1369(var23, var21);
                            }
                        }
                    }
                }
            }
        }
    } else {
        const var24 = (method_4503 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_4503)(
            (
                var1 as typeof var1 & {
                    method_1309: () => {
                        // 855 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 855 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_1309(),
            var11
        );
        const var25 = (method_4503 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_4503)(
            (
                var1 as typeof var1 & {
                    method_1310: () => {
                        // 855 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 855 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_1310(),
            var11
        );
        let var26 = (method_4503 as ((arg0: unknown, arg1: typeof var11) => boolean) & typeof method_4503)(
            (
                var1 as typeof var1 & {
                    method_1311: () => {
                        // 855 obf: bootstrap.eventOccurred
                        eventOccurred: (
                            arg0: {
                                // 855 obf: bootstrap.position
                                position: unknown;
                            },
                            arg1: unknown,
                            arg2: unknown
                        ) => boolean;
                    };
                }
            ).method_1311(),
            var11
        );
        if (var24 || var25) {
            if ((field_5219.method_1315().method_1316() && field_5235 > 2) || method_4485()) {
                var26 = true;
            }
        }
        const var27 = ComponentDrag.method_1247() !== null || field_5219.interfaceManager.method_1288();
        if (var26 && field_5235 > 0) {
            if (!var27) {
                method_4481(
                    var10 as {
                        // 855 obf: bootstrap.x
                        x: number;
                        // 855 obf: bootstrap.y
                        y: number;
                    }
                );
            } else {
                field_5262 = field_5261;
            }
        } else if (var25) {
            if (field_5257 !== undefined) {
                (method_4480 as ((arg0: typeof field_5257, arg1: typeof var10) => void) & typeof method_4480)(field_5257, var10);
            }
        } else if (var24) {
            if (field_5255 != undefined) {
                if (var27) {
                    field_5262 = field_5260;
                    field_5263 = field_5255;
                } else {
                    (method_4480 as ((arg0: typeof field_5255, arg1: typeof var10) => void) & typeof method_4480)(field_5255, var10);
                }
            } else if (field_5219.interfaceManager.method_1163()) {
                field_5219.interfaceManager.method_1249();
            }
        }

        if (!var27) {
            field_5262 = field_5259;
            field_5263 = undefined;
        }
    }
    field_5237 = 0;
    field_5236 = var6;
};

// 855 obf: bootstrap.bda._cer
MiniMenu.method_1370 = (arg0: {
    // 855 obf: bootstrap.x
    x: number;
    // 855 obf: bootstrap.y
    y: number;
}): void => {
    if (field_5262 === field_5260) {
        (method_4480 as ((arg0_2: typeof field_5263, arg1: typeof arg0) => void) & typeof method_4480)(field_5263, arg0);
    } else if (field_5262 === field_5261) {
        method_4481(arg0);
    }

    field_5262 = field_5259;
    field_5263 = undefined;
};
// 855 obf: bootstrap.bda.X
const method_4505 = MiniMenu.method_1370;

// 855 obf: bootstrap.bda.av
method_4480 = (
    arg0:
        | {
              // 855 obf: bootstrap._qlt
              method_1129: () => { execute: (arg0: unknown) => void; type: number };

              // 855 obf: bootstrap._qlv
              method_1132: () => number;
          }
        | undefined,
    arg1
) => {
    if (field_5219.getMainState() === ClientState.field_449) {
        return;
    }
    const var1 = arg0!.method_1129();
    if (var1.execute !== undefined) {
        var1.execute(arg0);
        if ((var1 === MiniMenuAction.field_1360 && arg0!.method_1132() !== MiniMenuActionType.field_1335) || var1 === MiniMenuAction.field_1376 || var1 === MiniMenuAction.field_1375) {
            field_5264.method_1171(arg1.x, arg1.y, CrossType.field_1586);
        } else if (var1 !== MiniMenuAction.field_1135 && var1.type !== MiniMenuActionType.field_1335 && var1.type !== MiniMenuActionType.field_1340 && arg0!.method_1132() !== MiniMenuActionType.field_1335) {
            field_5264.method_1171(arg1.x, arg1.y, CrossType.field_1587);
        }
    }
    if (var1 === MiniMenuAction.field_1361) {
        return;
    }
    if (field_5219.interfaceManager.method_1163()) {
        field_5219.interfaceManager.method_1249();
    }
};

// 855 obf: bootstrap.bda.E
method_4481 = (arg0) => {
    if (!field_5219.field_1322.getGraphicsDefaults().method_1314()) {
        if (field_5235 === 1) {
            return;
        }
    }
    const var1 = field_5267!.method_1200();
    if (var1 === null) {
        return;
    }
    let var2 = (
        FontRenderer.method_1190 as ((
            arg0: typeof field_5222,
            arg1: { method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_1190
    )(
        field_5222,
        var1 as { method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown } }
    );
    let var3: number;
    if (!field_5232) {
        for (let var4 = 0; var4 < field_5235; var4++) {
            const var5 = (
                method_4484 as ((
                    arg0: {
                        method_1131: () => number;
                        method_1129: () => number;
                        method_1140: (arg0: string) => void;
                        method_1134: () => number;
                        method_1145: () => unknown;
                        method_1133: () => number;
                    },
                    arg1: typeof var1
                ) => number) &
                    typeof method_4484
            )(field_5236[var4], var1);
            if (var5 > var2) {
                var2 = var5;
            }
        }
        var2 += 8;
        var3 = field_5267!.method_1203() * field_5235 + 21;
        field_5250 = field_5267!.method_1203() * field_5235 + field_5267!.method_1210();
    } else {
        for (let var6 = field_5245.getFirst(); var6 !== null; var6 = field_5245.getNext()) {
            const var7 = (var6 as typeof var6 & { field_1588: { getFirst: () => unknown } }).field_1588.getFirst();
            let var8 = (var7 as { method_1127: () => string }).method_1127();
            if (var8 === '') {
                var8 += (var6 as typeof var6 & { field_1588: { getFirst: () => { method_1144: () => string } } }).field_1588
                    .getFirst()
                    .method_1144();
            } else {
                var8 += '  >';
            }
            const var9 = (
                FontRenderer.method_1190 as ((
                    arg0: unknown,
                    arg1: {
                        method_1177: () => {
                            method_1185: (arg0: unknown) => unknown;
                            method_1186: (arg0: unknown, arg1: unknown) => unknown;
                        };
                    }
                ) => number) &
                    typeof FontRenderer.method_1190
            )(
                var8,
                var1 as {
                    method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown };
                }
            );
            if (var9 > var2) {
                var2 = var9;
            }
        }
        var2 += 8;
        var3 = field_5267!.method_1203() * field_5243 + 21;
        field_5250 = field_5267!.method_1203() * field_5243 + field_5267!.method_1210();
    }
    var2 += 10;
    let var10 = Math.floor(arg0.x - var2 / 2);
    if (var10 + var2 > field_5219.field_129.getCanvasWidth()) {
        var10 = field_5219.field_129.getCanvasWidth() - var2;
    }
    if (var10 < 0) {
        var10 = 0;
    }
    let var11 = arg0.y;
    if (var11 + var3 > field_5219.field_129.getCanvasHeight()) {
        var11 = field_5219.field_129.getCanvasHeight() - var3;
    }
    if (var11 < 0) {
        var11 = 0;
    }
    field_5247 = var10;
    field_5248 = var11;
    field_5249 = var2;
    field_5231 = true;
};

// 855 obf: bootstrap.bda._cet
Object.defineProperty(MiniMenu, 'method_1369', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: {
            // 855 obf: bootstrap._npw
            field_1588: LinkedList;

            // 855 obf: bootstrap._nqa
            method_1175: () => number;
        },
        arg1: number
    ) => {
        if (!field_5231) {
            return;
        }
        const var1 = field_5267!.method_1200();
        if (var1 === null) {
            return;
        }
        let var2 = (
            FontRenderer.method_1190 as ((
                arg0: typeof field_5222,
                arg1: {
                    method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown };
                }
            ) => number) &
                typeof FontRenderer.method_1190
        )(
            field_5222,
            var1 as {
                method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown };
            }
        );
        for (let var3 = arg0.field_1588.getFirst(); var3 !== null; var3 = arg0.field_1588.getNext()) {
            const var4 = method_4484(
                var3 as {
                    // 855 obf: bootstrap._qmj
                    method_1142: () => unknown[];

                    // 855 obf: bootstrap._qmb
                    method_1136: () => unknown;

                    // 855 obf: bootstrap._qls
                    method_1128: () => string;

                    // 855 obf: bootstrap._qlr
                    method_1127: () => unknown;

                    // 855 obf: bootstrap._qmf
                    method_1139: () => unknown;
                },
                var1
            );
            if (var4 > var2) {
                var2 = var4;
            }
        }
        var2 += 8;
        const var5 = field_5267!.method_1203() * arg0.method_1175() + 21;
        field_5254 = field_5267!.method_1203() * arg0.method_1175() + field_5267!.method_1210();
        let var6 = field_5247 + field_5249;
        if (var6 + var2 > field_5219.field_129.getCanvasWidth()) {
            var6 = field_5247 - var2;
        }
        if (var6 < 0) {
            var6 = 0;
        }
        let var7 = arg1 - field_5267!.method_1210();
        if (var7 + var5 > field_5219.field_129.getCanvasHeight()) {
            var7 = field_5219.field_129.getCanvasHeight() - var5;
        }
        if (var7 < 0) {
            var7 = 0;
        }
        field_5251 = var6;
        field_5252 = var7;
        field_5253 = var2;
        field_5233 = arg0;
    }
});

// 855 obf: bootstrap.bda._cev
MiniMenu.method_1371 = (): void => {
    method_4483();
    field_5231 = false;
    field_5255 = undefined;
    field_5257 = undefined;
};
// 855 obf: bootstrap.bda.V
method_4482 = MiniMenu.method_1371;

// 855 obf: bootstrap.bda.Z
method_4483 = () => {
    if (field_5233 === undefined) {
        return;
    }
    field_5233 = undefined;
};

// 855 obf: bootstrap.bda._cex
MiniMenu.method_1198 = (arg0): string => {
    let var1 = arg0.method_1128();
    if (arg0.method_1127() !== null && (arg0.method_1127() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_5224 as string, arg0.method_1127());
    }
    if (arg0.method_1139() !== null && (arg0.method_1139() as { length: number }).length > 0) {
        var1 = (var1.concat as ((arg0: string, arg1: unknown) => string) & typeof var1.concat)(field_5224 as string, arg0.method_1139());
    }
    return var1;
};
// 855 obf: bootstrap.bda.S
const method_4506 = MiniMenu.method_1198;
// 855 obf: bootstrap.bda.an
field_5217 = new LRUCache<{
    // 855 obf: bootstrap._cey
    field_1323: class_62 | undefined;
}>({
    // 855 obf: bootstrap.bda._qh
    cacheSize: 10,

    // 855 obf: bootstrap.bda._qk
    method_452(arg0: { field_1323: class_62 | undefined }): void {},

    // 855 obf: bootstrap.bda._ql
    method_451(arg0: { field_1323: class_62 | undefined }): void {
        arg0.field_1323!.method_93();
        arg0.field_1323 = undefined;
    }
});

// 855 obf: bootstrap.bda._cez
MiniMenu.method_1199 = (arg0: unknown) => {
    let var1 = field_5217.find(arg0 as number);
    if (var1 === null) {
        const var2 = field_5219.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, arg0, 0, Js5FetchPriority.field_324, Priority.HIGH);
        if (var2 === null || var2 === undefined) {
            return null;
        }
        const var3 = RAWDecoder.loadSprite(var2 as Packet);
        const var4 = RGBAImage.method_213(var3.getRGBA() as ArrayBuffer, var3.getWidth(), var3.getHeight(), 0);
        var1 = {
            field_1641: true,
            field_1323: var4,
            width: var3.getWidth(),
            height: var3.getHeight(),
            field_138: var3.method_133()
        };
        (field_5217.put as ((arg0_2: typeof var1, arg1: number, arg2: typeof arg0) => void) & typeof field_5217.put)(var1, 1, arg0);
    }
    return var1;
};
// 855 obf: bootstrap.bda.R
const method_4507 = MiniMenu.method_1199;

// 855 obf: bootstrap.bda.aa
method_4484 = (arg0, arg1: unknown): number => {
    const var1 = method_4506(arg0);
    let var2 = (
        FontRenderer.method_1190 as ((
            arg0: string,
            arg1: { method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown } }
        ) => number) &
            typeof FontRenderer.method_1190
    )(
        var1,
        arg1 as { method_1177: () => { method_1185: (arg0: unknown) => unknown; method_1186: (arg0: unknown, arg1: unknown) => unknown } }
    );
    const var3 = arg0.method_1142();
    if (var3 !== null) {
        for (let var4 = 0; var4 < var3.length; var4++) {
            const var5 = method_4507(var3[var4]) as {
                // 855 obf: bootstrap._bsg
                field_138: { left: number; field_156: number };
                // 855 obf: bootstrap.width
                width: number;
            } | null;
            if (var5 !== null) {
                var2 += var5.field_138.left + var5.width + var5.field_138.field_156;
            }
        }
    }
    if (arg0.method_1136()) {
        const var6 = HardCodedSprites.method_1125(
            HardCodedSprites.field_1324.otherLevel as {
                field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                field_330: number;
            }
        );
        if (var6 !== null && var6[0] !== undefined && var6[0] !== null) {
            var2 += (var6[0].width as number) + 4;
        }
    }
    return var2;
};

// 855 obf: bootstrap.bda._cfb
MiniMenu.method_1372 = (): boolean => {
    if (field_5256 === undefined) {
        return false;
    }
    if ((field_5256.method_1129() as number | typeof MiniMenuAction.field_1381) === MiniMenuAction.field_1381) {
        return true;
    }
    return false;
};
// 855 obf: bootstrap.bda.O
method_4485 = MiniMenu.method_1372;

// 855 obf: bootstrap.bda._cfc
MiniMenu.method_1373 = (): string => {
    let var1 = '';
    let var2 = 0;
    if (HardCodedSprites.method_1125(HardCodedSprites.field_1324.field_1331 as { field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null; field_330: number; }) !== null) {
        var2 = HardCodedSprites.method_1125(
            HardCodedSprites.field_1324.field_1331 as {
                field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                field_330: number;
            }
        )!.length;
    }
    if (field_5219.interfaceManager.method_1163() && field_5235 < 2) {
        var1 =
            (field_5219.interfaceManager.method_1289() as number) +
            (field_5224 as number) +
            (field_5219.interfaceManager.method_1290() as number) +
            ' -> ';
    } else if (field_5255 !== undefined) {
        var1 = field_5255.method_1144();
        const var3 = field_5255.method_1142();
        if (var3 !== null) {
            for (let var4 = 0; var4 < (var3 as typeof var3 & { length: number }).length; var4++) {
                var1 = (var1.concat as ((arg0: string, arg1: string, arg2: number, arg3: string) => string) & typeof var1.concat)(
                    field_5224 as string,
                    '<img=',
                    var2 + var4,
                    '>'
                );
            }
        }
    }

    if (field_5235 > 2) {
        var1 = var1 + '<col=ffffff> / ' + (field_5235 - 2) + field_5225;
    }
    return var1;
};
// 855 obf: bootstrap.bda.N
const method_4508 = MiniMenu.method_1373;

// 855 obf: bootstrap.bda.au
method_4486 = (): void => {
    field_5258.length = 0;
    if (field_5255 !== undefined && field_5255.method_1142() !== null) {
        const var1 = HardCodedSprites.method_1125(
            HardCodedSprites.field_1324.field_1331 as {
                field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
                field_330: number;
            }
        );
        if (var1 !== null) {
            field_5258 = (field_5258.concat as ((arg0: typeof var1) => null[]) & typeof field_5258.concat)(var1);
        }
        const var2 = field_5255.method_1142();
        let var3: {} | null;
        for (let var4 = 0; var4 < (var2 as { length: number }).length; var4++) {
            var3 = method_4507((var2 as unknown[])[var4]);
            if (var3 !== null) {
                (field_5258.push as ((arg0: typeof var3) => number) & typeof field_5258.push)(var3);
            }
        }
    }
};

// 855 obf: bootstrap.bda._cfd
MiniMenu.method_1131 = () => {
    if (ComponentDrag.method_1247() !== null) {
        return -1;
    }
    if (!field_5231) {
        if (field_5255 === undefined) {
            return -1;
        } else {
            return field_5255.method_1131();
        }
    } else {
        const var1 = Mouse.method_222();
        if (!field_5232) {
            const var2 = method_4504(var1, field_5235, field_5248);
            if (var2 !== -1) {
                return field_5236[var2].method_1131();
            }
        } else if (field_5233 !== undefined && method_4502(var1, field_5251, field_5252, field_5253, field_5254)) {
            const var3 = method_4504(var1, field_5233.method_1175(), field_5252);
            if (var3 !== -1) {
                let var4 = field_5233.method_1175();
                for (let var5 = field_5233.field_1588.getFirst(); var5 !== null; var5 = field_5233.field_1588.getNext()) {
                    if (var3 === --var4) {
                        return (var5 as typeof var5 & { method_1131: () => number }).method_1131();
                    }
                }
            }
        } else {
            const var6 = method_4504(var1, field_5243, field_5248);
            if (var6 !== -1 && method_4502(var1, field_5247, field_5248, field_5249, field_5250)) {
                let var7 = field_5245.method_449();
                for (let var8 = field_5245.getFirst(); var8 !== null; var8 = field_5245.getNext()) {
                    if (var6 === --var7) {
                        return (var8 as typeof var8 & { field_1588: { getFirst: () => { method_1131: () => number } } }).field_1588
                            .getFirst()
                            .method_1131();
                    }
                }
            }
        }

        return -1;
    }
};

// 855 obf: bootstrap.bda._bel
MiniMenu.method_380 = (): void => {
    field_5231 = false;
    field_5244 = {};
    field_5245.method_380();
    field_5243 = 0;
    field_5235 = 0;
    (field_5234 as typeof field_5234 & { field_791: unknown }).field_791 = undefined;
    (field_5234 as typeof field_5234 & { next: unknown }).next = undefined;
    (method_4497 as ((arg0: typeof field_5234) => void) & typeof method_4497)(field_5234);
    for (let var1 = 0; var1 < field_5280.length; var1++) {
        field_5280[var1] = undefined;
    }
};
// 855 obf: bootstrap.bda.af
method_4487 = MiniMenu.method_380;

// 855 obf: bootstrap.bda.a4
const method_4509 = (arg0: {
    // 855 obf: bootstrap._lcu
    method_1333: () => unknown[];
}) => {
    let var1: unknown[] | null = null;
    const var2 = arg0.method_1333();
    if (var2 !== null && var2.length > 0) {
        var1 = new Array<unknown>(0);

        for (let var3 = 0; var3 < var2.length; var3++) {
            const var4 = field_5219.field_1634.method_1317(Js5ConfigGroup_.field_355.field_330, var2[var3]) as {
                // 855 obf: bootstrap._bgs
                method_1385: () => unknown;
            };
            if (var4 === null) {
                continue;
            }
            var1.push(var4.method_1385());
        }
    }
    return var1;
};

// 855 obf: bootstrap.bda._cfg
MiniMenu.method_1374 = (arg0): void => {
    let var1: unknown[] | null = null;
    if ((arg0.method_1259() as number) > 0) {
        const var2 = field_5219.field_1634.method_1317(Js5ConfigGroup_.field_340.field_330, arg0.method_1259());
        if (var2 !== null) {
            var1 = method_4509(
                var2 as {
                    // 855 obf: bootstrap._lcu
                    method_1333: () => unknown[];
                }
            );
        }
    }
    if (field_5219.interfaceManager.method_1163()) {
        const var3 = field_5219.interfaceManager.method_1291();
        const var4 = var3 !== -1 ? field_5219.field_1634.method_1317(Js5ConfigGroup_.field_341.field_330, var3) : null;
        if ((field_5219.interfaceManager.method_1292(arg0) as ({ method_1297: () => boolean } | { method_1298: () => unknown } | { method_1299: (arg0: number) => unknown }) & { method_1297: () => unknown }).method_1297() && (field_5219.interfaceManager.method_1164() & TargetMask.field_1113) !== 0 && (var4 === null || arg0.getParam(var3, (var4 as typeof var4 & { method_1386: () => unknown }).method_1386()) !== (var4 as typeof var4 & { method_1386: () => unknown }).method_1386())) {
            (
                method_4496 as ((
                    arg0: string | null,
                    arg1: string,
                    arg2: number,
                    arg3: MiniMenuAction,
                    arg4: unknown,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: typeof var1
                ) => void) &
                    typeof method_4496
            )(
                field_5219.interfaceManager.method_1289() as string | null,
                field_5219.interfaceManager.method_1290() + ' -> ' + arg0.method_1248(),
                field_5219.interfaceManager.method_1300(),
                MiniMenuAction.field_1374,
                arg0.method_1259(),
                0,
                arg0.getStaticID(),
                arg0.method_1293(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1293(),
                false,
                var1
            );
        }
    }
    for (let var5 = 9; var5 >= 5; var5--) {
        const var6: string | null = method_4488(arg0, var5);
        if (var6 !== null) {
            (
                method_4496 as ((
                    arg0: string,
                    arg1: string,
                    arg2: number,
                    arg3: MiniMenuAction,
                    arg4: unknown,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: typeof var1
                ) => void) &
                    typeof method_4496
            )(
                var6,
                arg0.method_1248() as string,
                field_5219.interfaceManager.method_1301(arg0, var5),
                MiniMenuAction.field_1381,
                arg0.method_1259(),
                var5 + 1,
                arg0.getStaticID(),
                arg0.method_1293(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1293(),
                false,
                var1
            );
        }
    }
    const var7 = field_5219.interfaceManager.method_1302(arg0);
    if (var7 !== null) {
        (
            method_4496 as ((
                arg0: string,
                arg1: string,
                arg2: number,
                arg3: MiniMenuAction,
                arg4: unknown,
                arg5: number,
                arg6: number,
                arg7: number,
                arg8: boolean,
                arg9: boolean,
                arg10: number,
                arg11: boolean,
                arg12: typeof var1
            ) => void) &
                typeof method_4496
        )(
            var7,
            arg0.method_1248() as string,
            arg0.method_1294(),
            MiniMenuAction.field_1361,
            arg0.method_1259(),
            0,
            arg0.getStaticID(),
            arg0.method_1293(),
            true,
            false,
            arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1293(),
            false,
            var1
        );
    }
    for (let var8 = 4; var8 >= 0; var8--) {
        const var9: string | null = method_4488(arg0, var8);
        if (var9 !== null) {
            (
                method_4496 as ((
                    arg0: string,
                    arg1: string,
                    arg2: number,
                    arg3: MiniMenuAction,
                    arg4: unknown,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: typeof var1
                ) => void) &
                    typeof method_4496
            )(
                var9,
                arg0.method_1248() as string,
                field_5219.interfaceManager.method_1301(arg0, var8),
                MiniMenuAction.field_1373,
                arg0.method_1259(),
                var8 + 1,
                arg0.getStaticID(),
                arg0.method_1293(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1293(),
                false,
                var1
            );
        }
    }
    if ((field_5219.interfaceManager.method_1292(arg0) as ({ method_1297: () => boolean } | { method_1298: () => unknown } | { method_1299: (arg0: number) => unknown }) & { method_1298: () => unknown }).method_1298()) {
        if (arg0.method_1295() !== null) {
            (
                method_4496 as ((
                    arg0: string | null,
                    arg1: string,
                    arg2: number,
                    arg3: MiniMenuAction,
                    arg4: unknown,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: typeof var1
                ) => void) &
                    typeof method_4496
            )(
                arg0.method_1295() as string | null,
                '',
                -1,
                MiniMenuAction.field_1362,
                arg0.method_1259(),
                0,
                arg0.getStaticID(),
                arg0.method_1293(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1293(),
                false,
                var1
            );
        } else {
            (
                method_4496 as ((
                    arg0: typeof field_5226,
                    arg1: string,
                    arg2: number,
                    arg3: MiniMenuAction,
                    arg4: unknown,
                    arg5: number,
                    arg6: number,
                    arg7: number,
                    arg8: boolean,
                    arg9: boolean,
                    arg10: number,
                    arg11: boolean,
                    arg12: typeof var1
                ) => void) &
                    typeof method_4496
            )(
                field_5226,
                '',
                -1,
                MiniMenuAction.field_1362,
                arg0.method_1259(),
                0,
                arg0.getStaticID(),
                arg0.method_1293(),
                true,
                false,
                arg0.getStaticID() * Math.pow(2, 32) + arg0.method_1293(),
                false,
                var1
            );
        }
    }
};
// 855 obf: bootstrap.bda.K
const method_4510 = MiniMenu.method_1374;

// 855 obf: bootstrap.bda.k
method_4488 = (arg0, arg1: number) => {
    const var1 = arg0.method_1257();
    if (!(field_5219.interfaceManager.method_1292(arg0) as ({ method_1297: () => boolean } | { method_1298: () => unknown } | { method_1299: (arg0: number) => unknown }) & { method_1299: (arg0: number) => unknown }).method_1299(arg1) && var1 !== undefined && var1.getOnOp() === null) {
        return null;
    } else {
        return arg0.method_1296(arg1);
    }
};

// 855 obf: bootstrap.bda._cfi
MiniMenu.method_1375 = (arg0): void => {
    const var1 = (
        (
            field_5219.method_1149() as (
                | { method_1150: () => { method_1151: () => unknown } }
                | { method_1150: () => { method_1318: () => unknown } }
                | { method_1150: () => { method_1319: () => unknown; method_1320: () => unknown; method_1321: () => unknown } }
                | { method_1150: () => { method_1319: () => unknown } }
                | { method_1322: () => boolean }
            ) & { method_1150: () => { method_1151: () => unknown } }
        ).method_1150() as ({ method_1151: () => unknown } | { method_1318: () => unknown } | { method_1319: () => unknown }) & {
            method_1151: () => unknown;
        }
    ).method_1151();
    const var2 = arg0.method_1151();
    method_4493(arg0, var2, var1, true);
};
// 855 obf: bootstrap.bda.J
const method_4511 = MiniMenu.method_1375;

// 855 obf: bootstrap.bda._cfk
MiniMenu.method_1376 = (
    arg0: { method_1377: () => string[]; method_358: () => number; method_1378: () => string; method_1379: () => number } | undefined
): void => {
    const var1 = arg0!.method_1377();
    const var2 = arg0!.method_358();
    if (var1 !== undefined) {
        if (var1[4] !== undefined) {
            method_4496(
                var1[4],
                arg0!.method_1378(),
                -1,
                MiniMenuAction.field_1386,
                -1,
                var2,
                arg0!.method_1379(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[3] !== undefined) {
            method_4496(
                var1[3],
                arg0!.method_1378(),
                -1,
                MiniMenuAction.field_1385,
                -1,
                var2,
                arg0!.method_1379(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[2] !== undefined) {
            method_4496(
                var1[2],
                arg0!.method_1378(),
                -1,
                MiniMenuAction.field_1384,
                -1,
                var2,
                arg0!.method_1379(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[1] !== undefined) {
            method_4496(
                var1[1],
                arg0!.method_1378(),
                -1,
                MiniMenuAction.field_1383,
                -1,
                var2,
                arg0!.method_1379(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
        if (var1[0] !== undefined) {
            method_4496(
                var1[0],
                arg0!.method_1378(),
                -1,
                MiniMenuAction.field_1382,
                -1,
                var2,
                arg0!.method_1379(),
                0,
                true,
                false,
                var2,
                false,
                null
            );
        }
    }
};
// 855 obf: bootstrap.bda.I
const method_4512 = MiniMenu.method_1376;

// 855 obf: bootstrap.bda._cfm
MiniMenu.method_1380 = (arg0: number, arg1: number, arg2: number, arg3: number) => {
    const var1 = field_5219.sceneManager.method_1323();
    if (var1 === null) {
        return;
    }
    if (var1.method_1324()) {
        field_5280.length = 0;
        if (field_5219.field_1635.method_1332(arg0, arg1, field_5280)) {
            for (let var2 = 0; var2 < field_5280.length; var2++) {
                method_4512(
                    field_5280[var2] as
                        | { method_1377: () => string[]; method_358: () => number; method_1378: () => string; method_1379: () => number }
                        | undefined
                );
            }
        }
        return;
    }
    mat4.set(var1.method_1325() as number[] | Float32Array<ArrayBufferLike>, field_5276);
    mat4.method_326(var1.method_1326() as number[] | Float32Array<ArrayBufferLike>, field_5276, field_5276);
    const var3 = mat4.inverse(field_5276);
    if (var3 !== null) {
        field_5277[0] = (2 * arg0) / arg2 - 1;
        field_5277[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_5277[2] = -1;
        field_5277[3] = 1;
        mat4.method_336(field_5276, field_5277);
        field_5277[0] /= field_5277[3];
        field_5277[1] /= field_5277[3];
        field_5277[2] /= field_5277[3];
        field_5278[0] = (2 * arg0) / arg2 - 1;
        field_5278[1] = (2 * (arg3 - arg1)) / arg3 - 1;
        field_5278[2] = 1;
        field_5278[3] = 1;
        mat4.method_336(field_5276, field_5278);
        field_5278[0] /= field_5278[3];
        field_5278[1] /= field_5278[3];
        field_5278[2] /= field_5278[3];
    } else {
        return;
    }
    if (!field_5219.interfaceManager.method_1163() || (field_5219.interfaceManager.method_1164() & TargetMask.field_1114) !== 0) {
        const var4 = (
            method_4491 as ((arg0: typeof var1, arg1: typeof field_5277, arg2: typeof field_5278, arg3: number) => number) &
                typeof method_4491
        )(var1, field_5277, field_5278, 4);
        let var5 = -1;
        let var6 = -1;
        if (var4 > 0) {
            const var7 = field_5277[0] + (field_5278[0] - field_5277[0]) * var4;
            const var8 = field_5277[2] + (field_5278[2] - field_5277[2]) * var4;
            const var9 = (
                field_5219.method_1149() as (
                    | { method_1150: () => { method_1151: () => unknown } }
                    | { method_1150: () => { method_1318: () => unknown } }
                    | { method_1150: () => { method_1319: () => unknown; method_1320: () => unknown; method_1321: () => unknown } }
                    | { method_1150: () => { method_1319: () => unknown } }
                    | { method_1322: () => boolean }
                ) & { method_1150: () => unknown }
            ).method_1150();
            var5 = Math.floor(
                (var7 + (((var9 as { method_1318: () => number }).method_1318() - 1) * MapConstants.field_1418) / 2) /
                    MapConstants.field_1418
            );
            var6 = Math.floor(
                (var8 + (((var9 as { method_1318: () => number }).method_1318() - 1) * MapConstants.field_1418) / 2) /
                    MapConstants.field_1418
            );
        }
        if (var5 !== -1 && var6 !== -1) {
            if (field_5219.interfaceManager.method_1163() && (field_5219.interfaceManager.method_1164() & TargetMask.field_1114) !== 0) {
                const var10 = field_5219.interfaceManager;
                const var11 = var10.method_1246().method_1247(var10.method_1162(), var10.method_1161() as number);
                if (var11 === null) {
                    var10.method_1249();
                } else {
                    method_4496(
                        var10.method_1289() as string | null,
                        ' -> ',
                        var10.method_1300(),
                        MiniMenuAction.field_1375,
                        -1,
                        0,
                        var5,
                        var6,
                        true,
                        false,
                        (var5 << 16) | var6,
                        false,
                        null
                    );
                }
            } else {
                method_4490(var5, var6, MiniMenuActionType.field_326);
            }
        }
    }
    field_5280.length = 0;
    var1.method_1327(arg0, arg3 - arg1, field_5280);
    if (field_5280.length > 0) {
        (field_5280.sort as ((arg0: typeof method_4489) => unknown[]) & typeof field_5280.sort)(method_4489);
    }
    const var12 = (
        (
            field_5219.method_1149() as (
                | { method_1150: () => { method_1151: () => unknown } }
                | { method_1150: () => { method_1318: () => unknown } }
                | { method_1150: () => { method_1319: () => unknown; method_1320: () => unknown; method_1321: () => unknown } }
                | { method_1150: () => { method_1319: () => unknown } }
                | { method_1322: () => boolean }
            ) & { method_1150: () => { method_1151: () => unknown } }
        ).method_1150() as ({ method_1151: () => unknown } | { method_1318: () => unknown } | { method_1319: () => unknown }) & {
            method_1151: () => unknown;
        }
    ).method_1151();
    for (let var13 = 0; var13 < field_5280.length; var13++) {
        const var14 = field_5280[var13];
        const var15 = (var14 as { method_89: () => number }).method_89();
        const var16 = (var14 as { method_1151: () => unknown }).method_1151();
        if (var15 === EntityType.field_1109) {
            method_4493(
                var14 as
                    | {
                          // 855 obf: bootstrap._oil
                          method_1346: () =>
                              | { method_1347: () => unknown; method_1348: () => string[]; method_1349: (arg0: number) => number }
                              | { method_1350: () => number };

                          // 855 obf: bootstrap._ffa
                          getDisplayName: () => string;

                          // 855 obf: bootstrap._ois
                          method_1344: () => unknown;

                          // 855 obf: bootstrap._fue
                          method_1336: () => { method_1338: () => { method_934: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 855 obf: bootstrap._ipt
                          method_1153: () => number;

                          // 855 obf: bootstrap._ojm
                          method_1351: () => number;
                      }
                    | undefined,
                var16,
                var12,
                false
            );
        } else if (var15 === EntityType.field_1111) {
            method_4492(
                var14 as
                    | {
                          // 855 obf: bootstrap._fue
                          method_1336: () => { method_1338: () => { method_934: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 855 obf: bootstrap._wmr
                          method_1339: (arg0: boolean) => string;

                          // 855 obf: bootstrap._vnj
                          method_1319: () => number;

                          // 855 obf: bootstrap._vnk
                          method_1340: () => number;

                          // 855 obf: bootstrap._ipt
                          method_1153: () => number;

                          // 855 obf: bootstrap._vnn
                          method_1341: () => unknown;

                          // 855 obf: bootstrap._vnl
                          method_1320: () => number;

                          // 855 obf: bootstrap._vno
                          method_1342: () => { method_1343: () => boolean; method_1344: () => number; getName: () => string };

                          // 855 obf: bootstrap._lde
                          method_1321: () => number;

                          // 855 obf: bootstrap._vng
                          method_1345: () => unknown;
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_1108) {
            method_4495(
                var14 as
                    | {
                          // 855 obf: bootstrap._fue
                          method_1336: () => { method_1338: () => { method_934: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 855 obf: bootstrap._blg
                          method_449: () => number;

                          // 855 obf: bootstrap._iau
                          method_1355: (arg0: number) => { field_1637: number };

                          // 855 obf: bootstrap._iat
                          method_1356: () => { field_1638: number[] };
                      }
                    | undefined,
                var16,
                var12
            );
        } else if (var15 === EntityType.field_1110 || var15 === EntityType.field_1628) {
            method_4494(
                var14 as
                    | {
                          // 855 obf: bootstrap._dtk
                          method_1352: () => { getName: () => string; method_1348: () => string[]; method_1349: (arg0: number) => number };

                          // 855 obf: bootstrap._dtl
                          method_1353: () => { method_358: () => number };

                          // 855 obf: bootstrap._fue
                          method_1336: () => { method_1338: () => { method_934: (arg0: Float32Array, arg1: Float32Array) => unknown } };

                          // 855 obf: bootstrap._dtm
                          method_1354: () => { x: number; field_1636: number };
                      }
                    | undefined,
                var16,
                var12
            );
        }
    }
};
// 855 obf: bootstrap.bda.D
const method_4513 = MiniMenu.method_1380;

// 855 obf: bootstrap.bda.r
method_4489 = (arg0, arg1): number => {
    if (arg0.method_1334 !== undefined || arg1.method_1334 !== undefined) {
        const var1 = arg0.node.method_1335();
        const var2 = arg1.node.method_1335();
        if (Math.floor(var1[0] / MapConstants.field_1418) === Math.floor(var2[0] / MapConstants.field_1418) && Math.floor(var1[2] / MapConstants.field_1418) === Math.floor(var2[2] / MapConstants.field_1418)) {
            if (arg0.method_1334 === undefined) {
                return -1;
            }
            if (arg1.method_1334 === undefined) {
                return 1;
            }
            return arg0.method_1334() - arg1.method_1334();
        }
    }
    return arg0.method_1336().method_1337() - arg1.method_1336().method_1337();
};

// 855 obf: bootstrap.bda._cfn
MiniMenu.method_1381 = (arg0: number, arg1: number, arg2: number): void => {
    method_4496(field_5274, '', field_5275, MiniMenuAction.field_1360, -1, arg2, arg0, arg1, true, false, (arg0 << 16) | arg1, false, null);
};
// 855 obf: bootstrap.bda.B
method_4490 = MiniMenu.method_1381;
// 855 obf: bootstrap.bda.aE
const field_5281 = 0.001;
// 855 obf: bootstrap.bda.ap
const field_5282 = new Float32Array(3);
const field_5283 = new Float32Array(3);

// 855 obf: bootstrap.bda.am
method_4491 = (arg0, arg1: Float32Array, arg2: Float32Array, arg3: number): number => {
    const var1 = (
        vec3.method_325 as ((arg0: typeof arg2, arg1_2: typeof arg1, arg2_2: typeof field_5279) => number[]) & typeof vec3.method_325
    )(arg2, arg1, field_5279);
    const var2 = (
        (
            field_5219.method_1149() as (
                | { method_1150: () => { method_1151: () => unknown } }
                | { method_1150: () => { method_1318: () => unknown } }
                | { method_1150: () => { method_1319: () => unknown; method_1320: () => unknown; method_1321: () => unknown } }
                | { method_1150: () => { method_1319: () => unknown } }
                | { method_1322: () => boolean }
            ) & { method_1150: () => { method_1151: () => unknown } }
        ).method_1150() as ({ method_1151: () => unknown } | { method_1318: () => unknown } | { method_1319: () => unknown }) & {
            method_1151: () => number;
        }
    ).method_1151();
    const var3 = arg0.method_1328();
    const var4 = arg0.method_1330();
    for (let var5 = 0; var5 < 1 + field_5281 * arg3; var5 += field_5281 * arg3) {
        (vec3.scale as ((arg0: typeof var1, arg1: number, arg2: typeof field_5282) => number[]) & typeof vec3.scale)(
            var1,
            var5,
            field_5282
        );
        (vec3.add as ((arg0: typeof field_5282, arg1_2: typeof arg1, arg2: typeof field_5282) => unknown[]) & typeof vec3.add)(
            field_5282,
            arg1,
            field_5282
        );
        let var6 = var2;
        if ((var6 as number) < 3) {
            if (var3.method_1329(Math.floor(field_5282[0] / MapConstants.field_1418), Math.floor(field_5282[2] / MapConstants.field_1418))) {
                (var6 as number)++;
            }
        }
        const var7 = (
            var4.method_1331 as ((arg0: typeof var6, arg1: number, arg2: number, arg3: boolean) => number) & typeof var4.method_1331
        )(var6, field_5282[0], field_5282[2], true);
        if (var7 > field_5282[1]) {
            if (arg3 === 1) {
                return var5;
            } else {
                if (var5 > 0) {
                    var5 -= field_5281 * arg3;
                }
                return var5 + method_4491(arg0, field_5283, field_5282, arg3 - 1) * field_5281 * arg3;
            }
        }
        vec3.set(field_5282, field_5283);
    }
    return -1;
};

// 855 obf: bootstrap.bda.aG
method_4492 = (
    arg0:
        | {
              // 855 obf: bootstrap._fue
              method_1336: () => { method_1338: () => { method_934: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 855 obf: bootstrap._wmr
              method_1339: (arg0: boolean) => string;

              // 855 obf: bootstrap._vnj
              method_1319: () => number;

              // 855 obf: bootstrap._vnk
              method_1340: () => number;

              // 855 obf: bootstrap._ipt
              method_1153: () => number;

              // 855 obf: bootstrap._vnn
              method_1341: () => unknown;

              // 855 obf: bootstrap._vnl
              method_1320: () => number;

              // 855 obf: bootstrap._vno
              method_1342: () => { method_1343: () => boolean; method_1344: () => number; getName: () => string };

              // 855 obf: bootstrap._lde
              method_1321: () => number;

              // 855 obf: bootstrap._vng
              method_1345: () => unknown;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    if (field_5235 >= field_5221) {
        return;
    }
    const var1 = arg0!.method_1336().method_1338();
    if (var1 !== undefined && !var1.method_934(field_5277, field_5278)) {
        return;
    }
    const var2 = (
        field_5219.method_1149() as (
            | { method_1150: () => { method_1151: () => unknown } }
            | { method_1150: () => { method_1318: () => unknown } }
            | { method_1150: () => { method_1319: () => unknown; method_1320: () => unknown; method_1321: () => unknown } }
            | { method_1150: () => { method_1319: () => unknown } }
            | { method_1322: () => boolean }
        ) & { method_1150: () => unknown }
    ).method_1150();
    const var3 = (var2 as { method_1319: () => number }).method_1319();
    let var4 = arg0!.method_1339(true);
    const var5 = arg0!.method_1319();
    const var6 = arg0!.method_1340();
    if (arg0 === var2) {
        if (field_5219.interfaceManager.method_1163()) {
            if ((field_5219.interfaceManager.method_1164() & TargetMask.field_1112) !== 0) {
                method_4496(
                    field_5219.interfaceManager.method_1289() as string | null,
                    field_5219.interfaceManager.method_1290() + ' -> <col=ffffff>' + field_5228,
                    field_5219.interfaceManager.method_1300(),
                    MiniMenuAction.field_1353,
                    -1,
                    0,
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_1153(),
                    false,
                    null
                );
            }
        }
        return;
    }
    if (arg0!.method_1341() === 0) {
        let var7 = true;
        if ((var2 as { method_1320: () => number }).method_1320() !== -1 && arg0!.method_1320() !== -1) {
            if (Math.abs((var2 as { method_1320: () => number }).method_1320() - arg0!.method_1320()) > Math.min((var2 as { method_1320: () => number }).method_1320(), arg0!.method_1320())) {
                var7 = false;
            }
        }
        if (var5 >= var6) {
            var4 += (var7 ? method_4514(var5, var3) : '') + ' (' + field_5227 + var5 + ')';
        } else {
            var4 += (var7 ? method_4514(var5, var3) : '') + ' (' + field_5227 + var5 + '+' + (var6 - var5) + ')';
        }
    } else if (arg0!.method_1341() !== -1) {
        var4 += ' (' + field_5230 + arg0!.method_1341() + ')';
    }

    const var8 = arg0!.method_1342();
    let var9 = false;
    let var10 = 'ffffff';
    if (var8 !== undefined && var8 !== null && var8.method_1343()) {
        var9 = true;
        const var11 = var8.method_1344();
        var4 = var8.getName();
        var10 = 'ffff00';
        if (var11 !== 0) {
            const var12 = (
                (
                    field_5219.method_1149() as (
                        | { method_1150: () => { method_1151: () => unknown } }
                        | { method_1150: () => { method_1318: () => unknown } }
                        | { method_1150: () => { method_1319: () => unknown; method_1320: () => unknown; method_1321: () => unknown } }
                        | { method_1150: () => { method_1319: () => unknown } }
                        | { method_1322: () => boolean }
                    ) & { method_1150: () => { method_1319: () => unknown } }
                ).method_1150() as ({ method_1151: () => unknown } | { method_1318: () => unknown } | { method_1319: () => unknown }) & {
                    method_1319: () => unknown;
                }
            ).method_1319();
            var4 +=
                (method_4514 as ((arg0: number, arg1: typeof var12) => string) & typeof method_4514)(var11, var12) +
                ' (' +
                field_5227 +
                var11 +
                ')';
        }
    }
    if (arg1 !== arg2) {
        return;
    }
    if (field_5219.interfaceManager.method_1163()) {
        const var13 = field_5219.interfaceManager.method_1291();
        const var14 = var13 !== -1 ? field_5219.field_1634.method_1317(Js5ConfigGroup_.field_341.field_330, var13) : null;
        if ((field_5219.interfaceManager.method_1164() & TargetMask.field_1111) !== 0 && (var14 === null || (var14 as typeof var14 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var13, (var14 as typeof var14 & { method_1386: () => unknown }).method_1386()) !== (var14 as typeof var14 & { method_1386: () => unknown }).method_1386())) {
            method_4496(
                field_5219.interfaceManager.method_1289() as string | null,
                field_5219.interfaceManager.method_1290() + ' -> <col=' + var10 + '>' + var4,
                field_5219.interfaceManager.method_1300(),
                MiniMenuAction.field_1352,
                -1,
                arg0!.method_1153(),
                0,
                0,
                true,
                false,
                arg0!.method_1153(),
                false,
                null
            );
        }
    }
    const var15 = (
        field_5219.method_1149() as (
            | { method_1150: () => { method_1151: () => unknown } }
            | { method_1150: () => { method_1318: () => unknown } }
            | { method_1150: () => { method_1319: () => unknown; method_1320: () => unknown; method_1321: () => unknown } }
            | { method_1150: () => { method_1319: () => unknown } }
            | { method_1322: () => boolean }
        ) & { method_1322: () => unknown }
    ).method_1322();
    if (arg1 === arg2) {
        for (let var16 = field_5269 - 1; var16 >= 0; var16--) {
            if (field_5271[var16] !== undefined && field_5271[var16] !== null) {
                let var17 = 0;
                if (field_5271[var16] === field_5229) {
                    if (var15 && var5 > var3) {
                        var17 = 10;
                    }
                    if ((var2 as { method_1321: () => number }).method_1321() !== 0 && arg0!.method_1321() !== 0) {
                        if ((var2 as { method_1321: () => unknown }).method_1321() === arg0!.method_1321()) {
                            var17 = 10;
                        } else {
                            var17 = 0;
                        }
                    } else if (arg0!.method_1345()) {
                        var17 = 10;
                    }
                } else if (field_5273[var16]) {
                    var17 = 10;
                }

                method_4496(
                    field_5271[var16],
                    '<col=' + var10 + '>' + var4,
                    field_5272[var16],
                    field_5270[var16 + var17],
                    -1,
                    arg0!.method_1153(),
                    0,
                    0,
                    true,
                    false,
                    arg0!.method_1153(),
                    false,
                    null
                );
            }
        }
    } else if (!var9) {
        method_4496('<col=cccccc>' + var4, '', -1, -1, -1, arg0!.method_1153(), 0, 0, true, false, arg0!.method_1153(), false, null);
    }

    if (arg1 === arg2 && !var9) {
        for (let var18 = 0; var18 < field_5235; var18++) {
            if ((field_5236[var18].method_1129() as number | typeof MiniMenuAction.field_1360) === MiniMenuAction.field_1360) {
                field_5236[var18].method_1140('<col=ffffff>' + var4);
                break;
            }
        }
    }
};

// 855 obf: bootstrap.bda.H
const method_4514 = (arg0: number, arg1: number): string => {
    const var1 = arg1 - arg0;
    if (var1 < -9) {
        return '<col=0xff0000>';
    }
    if (var1 < -6) {
        return '<col=0xff3000>';
    }
    if (var1 < -3) {
        return '<col=0xff7000>';
    }
    if (var1 < 0) {
        return '<col=0xffb000>';
    }
    if (var1 > 9) {
        return '<col=0x00ff00>';
    }
    if (var1 > 6) {
        return '<col=0x40ff00>';
    }
    if (var1 > 3) {
        return '<col=0x80ff00>';
    }
    if (var1 > 0) {
        return '<col=0xc0ff00>';
    }
    return '<col=0xffff00>';
};

// 855 obf: bootstrap.bda.t
method_4493 = (
    arg0:
        | {
              // 855 obf: bootstrap._oil
              method_1346: () =>
                  | { method_1347: () => unknown; method_1348: () => string[]; method_1349: (arg0: number) => number }
                  | { method_1350: () => number };

              // 855 obf: bootstrap._ffa
              getDisplayName: () => string;

              // 855 obf: bootstrap._ois
              method_1344: () => unknown;

              // 855 obf: bootstrap._fue
              method_1336: () => { method_1338: () => { method_934: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 855 obf: bootstrap._ipt
              method_1153: () => number;

              // 855 obf: bootstrap._ojm
              method_1351: () => number;
          }
        | undefined,
    arg1: unknown,
    arg2: unknown,
    arg3: boolean
) => {
    let var1: typeof MiniMenuAction.field_1347 | undefined;

    if (field_5235 >= field_5221) {
        return;
    }
    const var2 = arg0!.method_1346();
    if (var2 === null || var2 === undefined) {
        return;
    }
    let var3 = arg0!.getDisplayName();
    if (!(var2 as typeof var2 & { method_1347: () => unknown }).method_1347()) {
        return;
    }
    const var4 = arg0!.method_1344();
    if (var4 !== 0) {
        const var5 = (
            (
                field_5219.method_1149() as (
                    | { method_1150: () => { method_1151: () => unknown } }
                    | { method_1150: () => { method_1318: () => unknown } }
                    | { method_1150: () => { method_1319: () => unknown; method_1320: () => unknown; method_1321: () => unknown } }
                    | { method_1150: () => { method_1319: () => unknown } }
                    | { method_1322: () => boolean }
                ) & { method_1150: () => { method_1319: () => unknown } }
            ).method_1150() as ({ method_1151: () => unknown } | { method_1318: () => unknown } | { method_1319: () => unknown }) & {
                method_1319: () => unknown;
            }
        ).method_1319();
        var3 +=
            (method_4514 as ((arg0: number, arg1: typeof var5) => string) & typeof method_4514)(var4 as number, var5) +
            ' (' +
            field_5227 +
            var4 +
            ')';
    }
    const var6 = (method_4509 as ((arg0: typeof var2) => unknown[] | null) & typeof method_4509)(var2);
    if (arg1 !== arg2) {
        return;
    }
    const var7 = arg0!.method_1336().method_1338();
    if (var7 !== undefined && !var7.method_934(field_5277, field_5278)) {
        return;
    }
    if (field_5219.interfaceManager.method_1163()) {
        const var8 = field_5219.interfaceManager.method_1291();
        const var9 = var8 !== -1 ? field_5219.field_1634.method_1317(Js5ConfigGroup_.field_341.field_330, var8) : null;
        if ((field_5219.interfaceManager.method_1164() & TargetMask.field_1109) !== 0 && (var9 === null || (var9 as typeof var9 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var8, (var9 as typeof var9 & { method_1386: () => unknown }).method_1386()) !== (var9 as typeof var9 & { method_1386: () => unknown }).method_1386())) {
            method_4496(
                field_5219.interfaceManager.method_1289() as string | null,
                field_5219.interfaceManager.method_1290() + ' -> <col=ffff00>' + var3,
                field_5219.interfaceManager.method_1300(),
                MiniMenuAction.field_1346,
                -1,
                arg0!.method_1153(),
                0,
                0,
                true,
                false,
                arg0!.method_1153(),
                false,
                var6,
                arg3
            );
        }
    } else {
        const var10 = (var2 as typeof var2 & { method_1348: () => unknown }).method_1348();
        if (var10 === null) {
            return;
        }
        const var11 = arg0!.method_1351();
        for (let var12 = (var10 as typeof var10 & { length: number }).length - 1; var12 >= 0; var12--) {
            if ((var10 as typeof var10 & unknown[])[var12] === undefined || (var10 as typeof var10 & unknown[])[var12] === null || (var11 & (1 << var12)) !== 0) {
                continue;
            }

            if (var12 === 0) {
                var1 = MiniMenuAction.field_1347;
            } else if (var12 === 1) {
                var1 = MiniMenuAction.field_1348;
            } else if (var12 === 2) {
                var1 = MiniMenuAction.field_1349;
            } else if (var12 === 3) {
                var1 = MiniMenuAction.field_1350;
            } else if (var12 === 4) {
                var1 = MiniMenuAction.field_1351;
            } else if (var12 === 5) {
                var1 = MiniMenuAction.field_1379;
            }

            if ((arg0!.method_1346() as (| { method_1347: () => unknown; method_1348: () => string[]; method_1349: (arg0: number) => number } | { method_1350: () => number }) & { method_1350: () => number }).method_1350() === 1 && ((var10 as typeof var10 & string[])[var12] === LocalisedText.field_1265[field_5219.clientParameters.field_1633.value.id] || (var10 as typeof var10 & string[])[var12] === LocalisedText.field_1264[field_5219.clientParameters.field_1633.value.id]) && (arg0!.method_1344() as number) > (((field_5219.method_1149() as (| { method_1150: () => { method_1151: () => unknown } } | { method_1150: () => { method_1318: () => unknown } } | { method_1150: () => { method_1319: () => unknown; method_1320: () => unknown; method_1321: () => unknown; }; } | { method_1150: () => { method_1319: () => unknown } } | { method_1322: () => boolean }) & { method_1150: () => { method_1319: () => unknown } }).method_1150() as ({ method_1151: () => unknown } | { method_1318: () => unknown } | { method_1319: () => unknown }) & { method_1319: () => number }).method_1319() as number)) {
                var1 = (var1 as { id: number; type: 4 } & { field_1403: { id: number; type: 4 } }).field_1403;
            }
            let var13 = (var2 as typeof var2 & { method_1349: (arg0: number) => number }).method_1349(var12);
            if (var13 === -1) {
                var13 = field_5219.interfaceManager.method_1303();
            }
            method_4496(
                (var10 as typeof var10 & (string | null)[])[var12],
                '<col=ffff00>' + var3,
                var13,
                var1,
                -1,
                arg0!.method_1153(),
                0,
                0,
                true,
                false,
                arg0!.method_1153(),
                false,
                var6,
                arg3
            );
        }
    }
};

// 855 obf: bootstrap.bda.M
method_4494 = (
    arg0:
        | {
              // 855 obf: bootstrap._dtk
              method_1352: () => { getName: () => string; method_1348: () => string[]; method_1349: (arg0: number) => number };

              // 855 obf: bootstrap._dtl
              method_1353: () => { method_358: () => number };

              // 855 obf: bootstrap._fue
              method_1336: () => { method_1338: () => { method_934: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 855 obf: bootstrap._dtm
              method_1354: () => { x: number; field_1636: number };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: typeof MiniMenuAction.field_1342 | undefined;

    const var2 = arg0!.method_1352();
    const var3 = arg0!.method_1353();
    if (arg1 !== arg2) {
        return;
    }
    const var4 = arg0!.method_1336().method_1338();
    if (var4 !== undefined && !var4.method_934(field_5277, field_5278)) {
        return;
    }
    const var5 = arg0!.method_1354();
    const var6 = (method_4509 as ((arg0: typeof var2) => unknown[] | null) & typeof method_4509)(var2);
    if (field_5219.interfaceManager.method_1163()) {
        const var7 = field_5219.interfaceManager.method_1291();
        const var8 = var7 !== -1 ? field_5219.field_1634.method_1317(Js5ConfigGroup_.field_341.field_330, var7) : null;
        if ((field_5219.interfaceManager.method_1164() & TargetMask.field_1110) !== 0 && (var8 === null || (var8 as typeof var8 & { getParam: (arg0: number, arg1: unknown) => unknown }).getParam(var7, (var8 as typeof var8 & { method_1386: () => unknown }).method_1386()) !== (var8 as typeof var8 & { method_1386: () => unknown }).method_1386())) {
            method_4496(
                field_5219.interfaceManager.method_1289() as string | null,
                field_5219.interfaceManager.method_1290() + ' -> <col=00ffff>' + var2.getName(),
                field_5219.interfaceManager.method_1300(),
                MiniMenuAction.field_1341,
                -1,
                var3.method_358(),
                var5.x,
                var5.field_1636,
                true,
                false,
                (var5.x << 16) | var5.field_1636,
                false,
                var6
            );
        }
    } else {
        const var9 = var2.method_1348();
        if (var9 === null) {
            return;
        }
        for (let var10 = var9.length - 1; var10 >= 0; var10--) {
            if (var9[var10] === undefined || var9[var10] === null) {
                continue;
            }

            if (var10 === 0) {
                var1 = MiniMenuAction.field_1342;
            } else if (var10 === 1) {
                var1 = MiniMenuAction.field_1343;
            } else if (var10 === 2) {
                var1 = MiniMenuAction.field_1344;
            } else if (var10 === 3) {
                var1 = MiniMenuAction.field_1345;
            } else if (var10 === 4) {
                var1 = MiniMenuAction.field_1377;
            } else if (var10 === 5) {
                var1 = MiniMenuAction.field_1378;
            }

            let var11 = var2.method_1349(var10);
            if (var11 === -1) {
                var11 = field_5219.interfaceManager.method_1303();
            }
            method_4496(
                var9[var10],
                '<col=00ffff>' + var2.getName(),
                var11,
                var1,
                -1,
                var3.method_358(),
                var5.x,
                var5.field_1636,
                true,
                false,
                (var5.x << 16) | var5.field_1636,
                false,
                var6
            );
        }
    }
};

// 855 obf: bootstrap.bda.U
method_4495 = (
    arg0:
        | {
              // 855 obf: bootstrap._fue
              method_1336: () => { method_1338: () => { method_934: (arg0: Float32Array, arg1: Float32Array) => unknown } };

              // 855 obf: bootstrap._blg
              method_449: () => number;

              // 855 obf: bootstrap._iau
              method_1355: (arg0: number) => { field_1637: number };

              // 855 obf: bootstrap._iat
              method_1356: () => { field_1638: number[] };
          }
        | undefined,
    arg1: unknown,
    arg2: unknown
) => {
    let var1: {
        // 855 obf: bootstrap.toString
        toString: (arg0: number) => string;
    };
    let var2: typeof MiniMenuAction.field_1355 | undefined;

    if (arg1 !== arg2) {
        return;
    }
    const var3 = arg0!.method_1336().method_1338();
    if (var3 !== undefined && !var3.method_934(field_5277, field_5278)) {
        return;
    }
    for (let var4 = arg0!.method_449() - 1; var4 >= 0; var4--) {
        const var5 = arg0!.method_1355(var4);
        const var6 = field_5219.field_1634.method_1317(Js5ConfigGroup_.field_340.field_330, var5.field_1637);
        if (var6 === null) {
            return;
        }
        const var7 = field_5219.field_1322.method_1307();

        if ((var6 as typeof var6 & { method_1387: () => unknown }).method_1387()) {
            var1 = (
                var6 as typeof var6 & {
                    method_1388: () => {
                        // 855 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_1388();
        } else if ((var6 as typeof var6 & { isMembers: () => unknown }).isMembers()) {
            var1 = (
                var7 as typeof var7 & {
                    method_1312: () => {
                        // 855 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_1312()!;
        } else {
            var1 = (
                var7 as typeof var7 & {
                    method_1313: () => {
                        // 855 obf: bootstrap.toString
                        toString: (arg0: number) => string;
                    };
                }
            ).method_1313()!;
        }

        const var8 = method_4509(
            var6 as {
                // 855 obf: bootstrap._lcu
                method_1333: () => unknown[];
            }
        );
        const var9 = field_5219.interfaceManager;
        if (arg1 === arg2) {
            const var10 = Math.floor(arg0!.method_1356().field_1638[0] / MapConstants.field_1418);
            const var11 = Math.floor(arg0!.method_1356().field_1638[2] / MapConstants.field_1418);
            if (var9.method_1163()) {
                let var12: {
                    // 855 obf: bootstrap._xv
                    method_1386: () => unknown;

                    // 855 obf: bootstrap.getDefaultInt
                    getDefaultInt: () => unknown;
                } | null = null;
                if (var9.method_1291() !== -1) {
                    var12 = field_5219.field_1634.method_1317(Js5ConfigGroup_.field_341.field_330, var9.getTargetParam()) as {
                        // 855 obf: bootstrap._xv
                        method_1386: () => unknown;

                        // 855 obf: bootstrap.getDefaultInt
                        getDefaultInt: () => unknown;
                    } | null;
                }
                if ((var9.method_1164() & TargetMask.field_1108) !== 0 && (var12 === null || (var6 as typeof var6 & { getParam: (arg0: unknown, arg1: unknown) => unknown }).getParam(var9.getTargetParam(), var12.method_1386()) !== var12.getDefaultInt())) {
                    method_4496(
                        var9.method_1289() as string | null,
                        var9.method_1290() +
                            ' -> <col=' +
                            var1.toString(16) +
                            '> ' +
                            (var6 as typeof var6 & { getName: () => string }).getName(),
                        var9.method_1300(),
                        MiniMenuAction.field_1354,
                        -1,
                        var5.field_1637,
                        var10,
                        var11,
                        true,
                        false,
                        var4,
                        false,
                        var8
                    );
                }
            }
            const var13 = (var6 as typeof var6 & { method_1389: () => unknown }).method_1389();
            for (let var14 = (var13 as { length: number }).length - 1; var14 >= 0; var14--) {
                if ((var13 as unknown[])[var14] !== null) {
                    let var15 = var9.method_1303();
                    if (var14 == 0) {
                        var2 = MiniMenuAction.field_1355;
                    } else if (var14 == 1) {
                        var2 = MiniMenuAction.field_1356;
                    } else if (var14 == 2) {
                        var2 = MiniMenuAction.field_1357;
                    } else if (var14 == 3) {
                        var2 = MiniMenuAction.field_1358;
                    } else if (var14 == 4) {
                        var2 = MiniMenuAction.field_1359;
                    } else if (var14 == 5) {
                        var2 = MiniMenuAction.field_1380;
                    }

                    const var16 = (var6 as typeof var6 & { method_1349: (arg0: number) => number }).method_1349(var14);
                    if (var16 !== -1) {
                        var15 = var16;
                    }
                    method_4496(
                        (var13 as (string | null)[])[var14],
                        '<col=' + var1.toString(16) + '>' + (var6 as typeof var6 & { getName: () => string }).getName(),
                        var15,
                        var2,
                        -1,
                        var5.field_1637,
                        var10,
                        var11,
                        true,
                        false,
                        var4,
                        false,
                        var8
                    );
                }
            }
        }
    }
};

// 855 obf: bootstrap.bda.q
method_4496 = (
    arg0: string | null,
    arg1: string,
    arg2: number,
    arg3: MiniMenuAction | -1 | undefined,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: boolean,
    arg9: boolean,
    arg10: number,
    arg11: boolean,
    arg12?: unknown[] | null,
    arg13?: boolean
) => {
    if (field_5231 || field_5235 >= field_5220) {
        return;
    }
    if (arg2 === -1) {
        arg2 = field_5219.interfaceManager.method_1304();
    }
    if (arg12 !== null && arg12 !== undefined) {
        for (let var1 = 0; var1 < arg12.length; var1++) {
            method_4507(arg12[var1]);
        }
    }
    const var2 = (
        MiniMenuEntry as ((arg0: {
            field_1405: string | null;
            field_1404: string;
            field_1406: MiniMenuAction | -1 | undefined;
            field_1407: number;
            field_1642: MiniMenuAction | -1 | undefined;
            field_1408: number;
            field_1409: number;
            field_1410: number;
            field_1411: number;
            field_1412: boolean;
            otherLevel: boolean;
            field_1413: number;
            field_1414: boolean;
            field_1415: unknown[] | null | undefined;
        }) => MiniMenuEntry) &
            typeof MiniMenuEntry
    )({
        field_1405: arg0,
        field_1404: arg1,
        field_1406: arg3,
        field_1407: arg2,
        field_1642: arg3,
        field_1408: arg4,
        field_1409: arg5,
        field_1410: arg6,
        field_1411: arg7,
        field_1412: arg8,
        otherLevel: arg9,
        field_1413: arg10,
        field_1414: arg11,
        field_1415: arg12
    });
    (method_4497 as ((arg0: typeof var2, arg1: typeof arg13) => void) & typeof method_4497)(var2, arg13);
};

// 855 obf: bootstrap.bda.aX
method_4497 = (arg0, arg1?: boolean): void => {
    if (arg1) {
        field_5238[field_5237++] = arg0;
    } else {
        field_5236[field_5235++] = arg0;
    }
    let var1: MiniMenuGroup | undefined = undefined;
    if (!arg0.method_1138() && arg0.method_1127() !== '') {
        const var2 = arg0.method_1137();
        const var3 = field_5244[var2];
        if (var3 !== undefined) {
            var1 = var3[arg0.method_1127() as number];
            if (var1 === undefined) {
                var3[arg0.method_1127() as number] = new MiniMenuGroup(arg0.method_1127());
                var1 = field_5244[var2][arg0.method_1127() as number];
            }
        } else {
            var1 = new MiniMenuGroup(arg0.method_1127());
            (field_5244[var2] as (MiniMenuGroup | undefined)[] | Record<number, MiniMenuGroup | undefined>) = {};
            field_5244[var2][arg0.method_1127() as number] = var1;
        }
    } else {
        var1 = new MiniMenuGroup(arg0.method_1127());
    }
    if ((var1!.method_872 as ((arg0_2: typeof arg0) => boolean) & typeof MiniMenuGroup.prototype.method_872)(arg0)) {
        method_4498(var1);
    }
};

// 855 obf: bootstrap.bda._cgq
MiniMenu.method_1382 = (arg0: number): void => {
    for (const var1 in field_5236) {
        const var2 = field_5236[var1];
        if ((var2.method_1129() as number & { type: number }).type === MiniMenuActionType.field_1335 && var2.method_1134() >> 16 === arg0) {
            (
                field_5236.splice as ((
                    arg0: string,
                    arg1: number
                ) => {
                    method_1131: () => number;
                    method_1129: () => number;
                    method_1140: (arg0: string) => void;
                    method_1134: () => number;
                    method_1145: () => unknown;
                    method_1133: () => number;
                }[]) &
                    typeof field_5236.splice
            )(var1, 1);
            field_5235--;
        }
    }
};

// 855 obf: bootstrap.bda.aR
method_4498 = (arg0: MiniMenuGroup | undefined): void => {
    let var1 = false;
    if ((arg0 as typeof arg0 & { field_791: unknown }).field_791 !== undefined) {
        (field_5245.unlink as ((arg0_2: typeof arg0) => void) & typeof field_5245.unlink)(arg0);
    }
    for (let var2 = field_5245.getFirst(); var2 !== null; var2 = field_5245.getNext()) {
        if (MiniMenuPriority.method_1172((arg0!.method_235() as number & { id: number }).id, (var2 as typeof var2 & { method_235: () => { id: number } }).method_235().id)) {
            (field_5245.method_447 as ((arg0_2: typeof arg0, arg1: typeof var2) => void) & typeof field_5245.method_447)(arg0, var2);
            var1 = true;
            break;
        }
    }
    if (!var1) {
        (field_5245.method_446 as ((arg0_2: typeof arg0) => void) & typeof field_5245.method_446)(arg0);
    }
    field_5243 = field_5245.method_449();
};

// 855 obf: bootstrap.bda._cgs
MiniMenu.method_1383 = (arg0: unknown): boolean => {
    for (let var1 = 0; var1 < field_5235; var1++) {
        const var2 = field_5236[var1];
        if ((var2.method_1129() as number & { type: number }).type === MiniMenuActionType.field_1109 && var2.method_1145() === arg0) {
            return true;
        }
    }
    return false;
};

// 855 obf: bootstrap.bda._iu
Object.defineProperty(MiniMenu, 'mainDraw', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: () => {
        (field_5264.mainDraw as ((arg0: unknown) => ReturnType<typeof field_5264.mainDraw>) & typeof field_5264.mainDraw)(
            field_5219.field_129.field_1107
        );
        if (!field_5231) {
            return;
        }
        if (field_5237 > 0) {
            field_5267!.method_1216(field_5247, field_5248, field_5249, field_5250, field_5238, field_5237, false);
        } else {
            field_5267!.method_1216(
                field_5247,
                field_5248,
                field_5249,
                field_5250,
                field_5236,
                field_5235,
                field_5232,
                field_5251,
                field_5252,
                field_5253,
                field_5254,
                field_5233,
                field_5245,
                field_5243
            );
        }
    }
});
// 855 obf: bootstrap.bda.T
const method_4515 = MiniMenu.mainDraw;

// 855 obf: bootstrap.bda._cgt
MiniMenu.method_1218 = () => {
    if (!field_5231) {
        return;
    }
    method_4482();
    let var1 = field_5247 + field_5249 / 2;
    if (field_5247 + field_5249 > field_5219.field_129.getCanvasWidth()) {
        var1 = field_5219.field_129.getCanvasWidth() - field_5249;
    }
    if (var1 < 0) {
        var1 = 0;
    }
    method_4481({ x: var1, y: field_5248 });
};
// 855 obf: bootstrap.bda.j
const method_4516 = MiniMenu.method_1218;

// 855 obf: bootstrap.bda._cgu
MiniMenu.method_1384 = (arg0: unknown, arg1: number): boolean => {
    const var1 = field_5219.interfaceManager.method_1246();
    if (!field_5231 || var1 === undefined) {
        return false;
    }
    const var2 = var1.method_1247(arg0, arg1);
    if (var2 === null) {
        return false;
    }
    if (arg1 !== -1 || (var2.method_1145 as () => number)() !== ComponentType.field_1617) {
        for (let var3 = 0; var3 < field_5235; var3++) {
            const var4:
                | {
                      // 855 obf: bootstrap._qlx
                      method_1133: () => number;

                      // 855 obf: bootstrap._qlz
                      method_1134: () => unknown;

                      // 855 obf: bootstrap._qlt
                      method_1129: () => { type: number };
                  }
                | {
                      method_1131: () => number;
                      method_1129: () => number;
                      method_1140: (arg0: string) => void;
                      method_1134: () => number;
                      method_1145: () => unknown;
                      method_1133: () => number;
                  } = field_5236[var3];
            if (var4.method_1133() === arg1 && var4.method_1134() === (var2.getParentLayerID as () => number)() && (var4.method_1129() as number & { type: number }).type === MiniMenuActionType.field_1335) {
                return true;
            }
        }
    } else {
        for (let var5 = 0; var5 < field_5235; var5++) {
            const var6:
                | {
                      // 855 obf: bootstrap._qlx
                      method_1133: () => number;

                      // 855 obf: bootstrap._qlz
                      method_1134: () => unknown;

                      // 855 obf: bootstrap._qlt
                      method_1129: () => { type: number };
                  }
                | {
                      method_1131: () => number;
                      method_1129: () => number;
                      method_1140: (arg0: string) => void;
                      method_1134: () => number;
                      method_1145: () => unknown;
                      method_1133: () => number;
                  } = field_5236[var5];
            if ((var6.method_1129() as number & { type: number }).type === MiniMenuActionType.field_1335) {
                let var7 = var1.getStaticComponent(var6.method_1134());
                while (var7 !== null && var7 !== undefined) {
                    if ((var7 as typeof var7 & { getParentLayerID: () => unknown }).getParentLayerID() === (var2.getParentLayerID as () => unknown)()) {
                        return true;
                    }
                    const var8 = var1.method_1305((var7 as typeof var7 & { getInterfaceID: () => unknown }).getInterfaceID(), false);
                    var7 = field_5219.interfaceManager.method_1306(
                        var7 as { getParentLayerID: () => unknown; getInterfaceID: () => unknown },
                        var8
                    );
                }
            }
        }
    }
    return false;
};
