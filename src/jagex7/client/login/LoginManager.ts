import type { class_61 } from '../../unidentified/class_61';
import type { class_69 } from '../../unidentified/class_69';
import type { ChatHistory } from '../chat/ChatHistory';
import type { ClientWatch } from '../logic/anticheat/ClientWatch';
import type { MainLogicManager } from '../logic/MainLogicManager';
import type { AccountCreationManager } from './AccountCreationManager';
import { Packet, type Int64Parts } from '../../bytepacking/Packet';
import { ModeWhere } from '../../constants/ModeWhere';
import { Isaac } from '../../encryption/Isaac';
import { GameShell } from '../../framework/baseapp/GameShell';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { PublicKeys } from '../../game/runetek5/network/PublicKeys';
import { TcpConnectionMessage } from '../../game/runetek5/network/TcpConnectionMessage';
import { LoginProt } from '../../game/runetek5/network/protocol/LoginProt';
import { class_66 } from '../../unidentified/class_66';
import { class_64 } from '../../unidentified/class_64';
import { class_142 } from '../../unidentified/class_142';
import { class_68 } from '../../unidentified/class_68';
import { class_2 } from '../../unidentified/class_2';
import { ClientState } from '../ClientState';
import { DelayedStateChange } from '../logic/DelayedStateChange';
import { JavascriptFunction } from '../web/JavascriptFunction';

// 780 obf: bootstrap.bcm.s
let method_4703: () => void;
// 780 obf: bootstrap.bcm.m
let method_4704: (arg0: boolean) => void;
// 780 obf: bootstrap.bcm.Z
let method_4705: (arg0: boolean) => void;
// 780 obf: bootstrap.bcm.aI
let method_4706: (
    arg0: number,
    arg1: {
        // 780 obf: bootstrap._dwr
        method_2928: () => void;

        // 780 obf: bootstrap._dwc
        method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

        // 780 obf: bootstrap._dwe
        method_1556: () => unknown;

        // 780 obf: bootstrap._dwy
        method_2931: () => void;

        // 780 obf: bootstrap._dww
        method_1558: (arg0: {
            packet: {
                method_288: (arg0: unknown) => void;
                getPos: () => unknown;
                method_290: (arg0: unknown) => void;
                method_286: (arg0: unknown) => void;
                method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                setPos: (arg0: number) => void;
                method_297: (arg0: unknown) => void;
                method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
            };
        }) => void;

        // 780 obf: bootstrap._dwx
        method_2930: () => void;

        // 780 obf: bootstrap._dwi
        method_2925: () => number;

        // 780 obf: bootstrap._dwk
        method_2926: (arg0: number) => unknown;

        // 780 obf: bootstrap._dwd
        method_2923: (arg0: unknown, arg1: unknown) => void;
        // 780 obf: bootstrap._kxq
        field_3670: number;

        // 780 obf: bootstrap._dwu
        method_1557: (arg0: { field_1535: number; field_1477: number }) => unknown;

        // 780 obf: bootstrap.setTimeout
        setTimeout: (arg0: number) => void;
    },
    arg2: string,
    arg3: string,
    arg4: boolean,
    arg5: boolean,
    arg6: boolean,
    arg7: Int64Parts
) => void;
// 780 obf: bootstrap.bcm.ay
let method_4707: () => void;
// 780 obf: bootstrap.bcm.z
let method_4708: () => Packet;
// 780 obf: bootstrap.bcm.aH
let method_4709: () => Packet;
// 780 obf: bootstrap.bcm.aw
let method_4710: () => boolean;
// 780 obf: bootstrap.bcm.d
let method_4711: (arg0: {
    // 780 obf: bootstrap._isr
    method_290: (arg0: unknown) => void;
}) => void;

// 780 obf: bootstrap.bcm.ap
let field_5963: {
    // 780 obf: bootstrap.clientParameters
    clientParameters: {
        field_3658: { value: unknown };
        field_2010: { value: { id: number } };
        field_2011: { value: number };
        field_2008: { value: { id: number } };
        field_2007: { value: string };
        field_3659: { value: unknown };
        field_3660: { value: unknown };
        field_3661: { value: string };
        field_3662: { value: unknown };
        field_3663: { value: unknown };
        field_3664: { value: unknown };
        field_3665: { value: unknown };
        field_3666: { value: unknown };
        field_2006: { value: unknown };
    };
    // 780 obf: bootstrap._ckw
    field_3667: {
        method_3318: () => unknown;
        method_3319: () => void;
        method_3320: () =>
            | { method_3308: () => unknown }
            | { method_3311: () => unknown }
            | { getWorldID: () => unknown }
            | { method_779: (arg0: unknown) => unknown };
        method_3321: () => { method_3308: () => unknown } | { method_3311: () => unknown };
        method_3322: () => unknown;
        method_3323: (arg0: {
            // 780 obf: bootstrap._nwa
            getWorldID: () => unknown;
        }) => void;
        method_3324: () => unknown;
        method_3325: () => void;
    };
    // 780 obf: bootstrap._clm
    field_2013: { method_3326: () => void; method_3200: () => unknown; method_2633: () => unknown };

    // 780 obf: bootstrap._cjo
    method_3327: (arg0: number) => void;
    // 780 obf: bootstrap._cld
    field_3529: typeof AccountCreationManager;

    // 780 obf: bootstrap._cjm
    getMainState: () => number;
    // 780 obf: bootstrap._cmj
    field_3514: typeof ClientWatch;
    // 780 obf: bootstrap._bk
    field_266: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

    // 780 obf: bootstrap._cjx
    method_2625: () => { field_1305: { getValue: () => unknown } } | { method_1324: () => unknown };

    // 780 obf: bootstrap._cjl
    method_3330: () => {
        method_3180: (arg0: {
            method_288: (arg0: unknown) => unknown;
            getPos: () => unknown;
            method_290: (arg0: unknown) => unknown;
            method_286: (arg0: unknown) => unknown;
            method_299: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            setPos: (arg0: unknown) => unknown;
            method_297: (arg0: unknown) => unknown;
            method_291: (arg0: unknown) => unknown;
            method_326: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
        }) => void;
    };

    // 780 obf: bootstrap._cjz
    method_3331: () => { serialize: () => unknown };
    // 780 obf: bootstrap._ib
    field_1427: {
        method_2262: () => { method_2194: (arg0: Packet | undefined) => { id: number; value: unknown }; list: (arg0: number) => unknown };
    };
    // 780 obf: bootstrap._bwp
    field_1459: { method_3232: () => { method_3332: () => { method_2932: unknown } }; method_1480: () => number };

    // 780 obf: bootstrap._cjq
    method_1523: () => { method_3052: (arg0: boolean) => void };
    // 780 obf: bootstrap._cmm
    field_1460: {
        method_3230: (
            arg0: {
                g1: () => number;
                method_69: () => unknown;
                method_327: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                method_315: (arg0?: boolean) => unknown;
                method_305: () => Int64Parts;
                g4: () => number;
                setPos: (arg0: number) => void;
                method_317: (arg0: unknown) => unknown;
                method_318: (arg0: unknown, arg1: number, arg2: number) => void;
                getPos: () => number;
                method_303: () => unknown;
                method_70: () => unknown;
                method_304: () => void;
            },
            arg1: number
        ) => void;
    };
    // 780 obf: bootstrap._cnh
    field_1689: typeof MainLogicManager;

    // 780 obf: bootstrap._cjr
    method_3333: (arg0: {
        method_3258: (arg0: number) => void;
        method_3260: (arg0: number) => void;
        method_3261: (arg0: boolean) => void;
        method_3266: (arg0: boolean) => void;
        method_3268: (arg0: boolean) => void;
        method_3289: (arg0: unknown) => void;
        method_3276: (arg0: boolean) => void;
        method_3263: (arg0: unknown) => void;
        method_3300: (arg0: unknown) => void;
        method_3280: (arg0: Int64Parts) => void;
        method_3278: (arg0: boolean) => void;
        method_3286: (arg0: number) => void;
        method_3288: (arg0: number) => void;
        method_3270: (arg0: unknown) => void;
        method_3272: (arg0: unknown) => void;
        method_3293: (arg0: unknown) => void;
        method_3294: (arg0: number) => void;
        method_3274: (arg0: number) => void;
        method_3282: (arg0: unknown) => void;
        method_3284: (arg0: unknown) => void;
        method_3265: (arg0: boolean) => void;
        method_2991: (arg0: unknown) => void;
        method_3299: (arg0: number) => void;
        method_3297: (arg0: number) => void;
        method_2680: () => number;
        method_3146: () => boolean;
        method_3267: () => unknown;
        method_3275: () => boolean;
    }) => void;

    // 780 obf: bootstrap._cjv
    method_3334: (arg0: { method_3313: (arg0: boolean) => void; method_3317: (arg0: boolean) => void }) => void;
    // 780 obf: bootstrap._clq
    field_3136: typeof ChatHistory;
    // 780 obf: bootstrap._cly
    field_3668: typeof class_69;
    // 780 obf: bootstrap._clv
    field_3669: typeof class_61;
    // 780 obf: bootstrap._bo
    js5ResourceProvider: { method_537: (arg0: unknown) => unknown };
};
// 780 obf: bootstrap.bcm.aQ
const field_5964 = 100;
// 780 obf: bootstrap.bcm.V
const field_5965 = 200;
// 780 obf: bootstrap.bcm.Y
let field_5966 = -1;
// 780 obf: bootstrap.bcm.q
let field_5967: {
    // 780 obf: bootstrap._dwr
    method_2928: () => void;

    // 780 obf: bootstrap._dwc
    method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

    // 780 obf: bootstrap._dwe
    method_1556: () => unknown;

    // 780 obf: bootstrap._dwy
    method_2931: () => void;

    // 780 obf: bootstrap._dww
    method_1558: (arg0: {
        packet: {
            method_288: (arg0: unknown) => void;
            getPos: () => unknown;
            method_290: (arg0: unknown) => void;
            method_286: (arg0: unknown) => void;
            method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
            setPos: (arg0: number) => void;
            method_297: (arg0: unknown) => void;
            method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
            method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
        };
    }) => void;

    // 780 obf: bootstrap._dwx
    method_2930: () => void;

    // 780 obf: bootstrap._dwi
    method_2925: () => number;

    // 780 obf: bootstrap._dwk
    method_2926: (arg0: number) => unknown;

    // 780 obf: bootstrap._dwd
    method_2923: (arg0: unknown, arg1: unknown) => void;
    // 780 obf: bootstrap._kxq
    field_3670: number;

    // 780 obf: bootstrap._dwu
    method_1557: (arg0: { field_1535: number; field_1477: number }) => unknown;

    // 780 obf: bootstrap.setTimeout
    setTimeout: (arg0: number) => void;
} | null = null;
// 780 obf: bootstrap.bcm.R
let field_5968 = false;
// 780 obf: bootstrap.bcm.av
let field_5969: number[] | null = null;
// 780 obf: bootstrap.bcm.aT
let field_5970 = '';
let field_5971 = '';
// 780 obf: bootstrap.bcm.f
let field_5972 = 0;
// 780 obf: bootstrap.bcm.an
let field_5973 = 0;
// 780 obf: bootstrap.bcm.U
let field_5974: number;
// 780 obf: bootstrap.bcm.am
let field_5975: number;
// 780 obf: bootstrap.bcm.aM
let field_5976: number;
// 780 obf: bootstrap.bcm.aj
let field_5977 = 0;
// 780 obf: bootstrap.bcm.ae
let field_5978 = 0;

// 780 obf: bootstrap.bcm.au
let field_5979 = false;
// 780 obf: bootstrap.bcm.T
const field_5980 = 4;
// 780 obf: bootstrap.bcm.ao
const field_5981 = 0;
// 780 obf: bootstrap.bcm.N
const field_5982 = 10;
// 780 obf: bootstrap.bcm.i
const field_5983 = 15;
// 780 obf: bootstrap.bcm.aF
const field_5984 = 30;
// 780 obf: bootstrap.bcm.P
const field_5985 = 40;
// 780 obf: bootstrap.bcm.a
const field_5986 = 50;
// 780 obf: bootstrap.bcm.az
const field_5987 = 60;
// 780 obf: bootstrap.bcm.A
const field_5988 = 70;
// 780 obf: bootstrap.bcm.u
const field_5989 = 80;
// 780 obf: bootstrap.bcm.aS
const field_5990 = 90;
// 780 obf: bootstrap.bcm.S
const field_5991 = 92;
// 780 obf: bootstrap.bcm.h
const field_5992 = 94;
// 780 obf: bootstrap.bcm.aJ
const field_5993 = 96;
// 780 obf: bootstrap.bcm.x
const field_5994 = 100;
// 780 obf: bootstrap.bcm.p
const field_5995 = 110;
// 780 obf: bootstrap.bcm.at
const field_5996 = 120;
// 780 obf: bootstrap.bcm.O
const field_5997 = 130;
// 780 obf: bootstrap.bcm.aa
const field_5998 = 140;
// 780 obf: bootstrap.bcm.aP
const field_5999 = 150;
// 780 obf: bootstrap.bcm.C
const field_6000 = 160;
// 780 obf: bootstrap.bcm.B
const field_6001 = 170;
// 780 obf: bootstrap.bcm.ah
const field_6002 = 180;
// 780 obf: bootstrap.bcm.ad
const field_6003 = 190;
// 780 obf: bootstrap.bcm.aU
const field_6004 = 200;
// 780 obf: bootstrap.bcm.aO
const field_6005 = 210;
// 780 obf: bootstrap.bcm.G
const field_6006 = 220;
// 780 obf: bootstrap.bcm.aE
const field_6007 = 230;
// 780 obf: bootstrap.bcm.E
const field_6008 = 240;
// 780 obf: bootstrap.bcm.aq
const field_6009 = 250;
// 780 obf: bootstrap.bcm.k
const field_6010 = 260;
// 780 obf: bootstrap.bcm.L
let field_6011 = field_5981;
// 780 obf: bootstrap.bcm.af
const field_6012 = 1e3;
// 780 obf: bootstrap.bcm.W
let field_6013 = false;
// 780 obf: bootstrap.bcm.X
let field_6014 = -1;
// 780 obf: bootstrap.bcm.ax
let field_6015 = {
    // 780 obf: bootstrap.bcm._hlo
    high: -1,
    // 780 obf: bootstrap.bcm._hlp
    low: 0
};
// 780 obf: bootstrap.bcm.aL
let field_6016: number;
// 780 obf: bootstrap.bcm.aK
let field_6017:
    | {
          // 780 obf: bootstrap.buffer
          buffer: unknown;
      }
    | undefined = undefined;

// 780 obf: bootstrap.bcm.ar
let field_6018 = {
    // 780 obf: bootstrap.bcm._hlo
    high: 0,
    // 780 obf: bootstrap.bcm._hlp
    low: 0
};
// 780 obf: bootstrap.bcm.H
const field_6019 = {
    // 780 obf: bootstrap.bcm._hlo
    high: 0,
    // 780 obf: bootstrap.bcm._hlp
    low: Math.floor(Math.random() * 99999999)
};
// 780 obf: bootstrap.bcm.Q
let field_6020: number = class_142.field_3595;

// 780 obf: bootstrap.bcm.ac
let field_6021 = 0;

// 780 obf: bootstrap.bcm.b
let field_6022 = -1;

// 780 obf: bootstrap.bcm.r
let field_6023 = -1;

// 780 obf: bootstrap.bcm.ag
let field_6024 = 0;

// 780 obf: bootstrap.bcm.aG
let field_6025 = false;

// 780 obf: bootstrap.bcm.D
let field_6026: number;
// 780 obf: bootstrap.bcm.al
let field_6027: unknown;
// 780 obf: bootstrap.bcm.M
let field_6028: Packet | undefined = undefined;
// 780 obf: bootstrap.bcm.J
let field_6029: number = class_142.field_3595;

// 780 obf: bootstrap.bcm.aD
let field_6030: number = class_142.field_3595;

// 780 obf: bootstrap.bcm.ak
let field_6031 = -1;

// 780 obf: bootstrap.bcm.c
let field_6032 = -1;

// 780 obf: bootstrap.bcm.K
const method_4712 = (): boolean => {
    return field_6011 !== field_5981;
};

// 780 obf: bootstrap.bcm.aC
const method_4713 = (): boolean => {
    if (method_4712()) {
        return false;
    }
    if (field_5963.field_3529.method_3328().id > 0) {
        return false;
    }
    if (field_5963.getMainState() === ClientState.field_3078 && !field_5979) {
        return false;
    }
    return true;
};

// 780 obf: bootstrap.bcm.I
const method_4714 = (): void => {
    field_6011 = field_5981;
    field_6020 = class_142.field_3595;
    field_6029 = class_142.field_3595;
};

// 780 obf: bootstrap.bcm.aB
const method_4715 = (): void => {
    if (field_6017 !== undefined) {
        const var1 = new Int32Array(field_6017.buffer as Iterable<number>);
        field_6015.high = var1[0];
        field_6015.low = var1[1];
        field_6018.high = var1[2];
        field_6018.low = var1[3];
    }
};

// 780 obf: bootstrap.bcm.e
const method_4716 = (): void => {
    field_6015.high = -1;
    field_6015.low = 0;
    field_6018.high = 0;
    field_6018.low = 0;
    field_6014 = -1;
};

// 780 obf: bootstrap.bcm.s
method_4703 = () => {
    field_5979 = true;
    if (!method_4713()) {
        field_5979 = false;
        return;
    }
    method_4705(field_5979);
};

// 780 obf: bootstrap.bcm.m
method_4704 = (arg0: boolean): void => {
    method_4714();
    if (arg0) {
        field_5963.method_3327(ClientState.field_696);
        (field_5963.field_2013.method_2633() as { method_2928: () => void }).method_2928();
        method_4706(
            field_5964,
            field_5963.field_2013.method_3200() as {
                // 780 obf: bootstrap._dwr
                method_2928: () => void;

                // 780 obf: bootstrap._dwc
                method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 780 obf: bootstrap._dwe
                method_1556: () => unknown;

                // 780 obf: bootstrap._dwy
                method_2931: () => void;

                // 780 obf: bootstrap._dww
                method_1558: (arg0: {
                    packet: {
                        method_288: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_290: (arg0: unknown) => void;
                        method_286: (arg0: unknown) => void;
                        method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_297: (arg0: unknown) => void;
                        method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 780 obf: bootstrap._dwx
                method_2930: () => void;

                // 780 obf: bootstrap._dwi
                method_2925: () => number;

                // 780 obf: bootstrap._dwk
                method_2926: (arg0: number) => unknown;

                // 780 obf: bootstrap._dwd
                method_2923: (arg0: unknown, arg1: unknown) => void;
                // 780 obf: bootstrap._kxq
                field_3670: number;

                // 780 obf: bootstrap._dwu
                method_1557: (arg0: { field_1535: number; field_1477: number }) => unknown;

                // 780 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            field_5970,
            field_5971,
            false,
            false,
            false,
            field_6015
        );
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex) {}
    } else {
        field_5963.method_3327(ClientState.LOGINSCREEN);
        try {
            (globalThis as typeof globalThis & { loggedout: () => void }).loggedout();
        } catch ($ex_2) {}
    }
};

// 780 obf: bootstrap.bcm.Z
method_4705 = (arg0: boolean) => {
    if (field_6017 !== undefined) {
        method_4715();
        method_4706(
            field_5965,
            field_5963.field_2013.method_2633() as {
                // 780 obf: bootstrap._dwr
                method_2928: () => void;

                // 780 obf: bootstrap._dwc
                method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 780 obf: bootstrap._dwe
                method_1556: () => unknown;

                // 780 obf: bootstrap._dwy
                method_2931: () => void;

                // 780 obf: bootstrap._dww
                method_1558: (arg0: {
                    packet: {
                        method_288: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_290: (arg0: unknown) => void;
                        method_286: (arg0: unknown) => void;
                        method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_297: (arg0: unknown) => void;
                        method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 780 obf: bootstrap._dwx
                method_2930: () => void;

                // 780 obf: bootstrap._dwi
                method_2925: () => number;

                // 780 obf: bootstrap._dwk
                method_2926: (arg0: number) => unknown;

                // 780 obf: bootstrap._dwd
                method_2923: (arg0: unknown, arg1: unknown) => void;
                // 780 obf: bootstrap._kxq
                field_3670: number;

                // 780 obf: bootstrap._dwu
                method_1557: (arg0: { field_1535: number; field_1477: number }) => unknown;

                // 780 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg0,
            false,
            true,
            field_6015
        );
        return;
    }
    if (field_6014 !== -1) {
        method_4706(
            field_5965,
            field_5963.field_2013.method_2633() as {
                // 780 obf: bootstrap._dwr
                method_2928: () => void;

                // 780 obf: bootstrap._dwc
                method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 780 obf: bootstrap._dwe
                method_1556: () => unknown;

                // 780 obf: bootstrap._dwy
                method_2931: () => void;

                // 780 obf: bootstrap._dww
                method_1558: (arg0: {
                    packet: {
                        method_288: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_290: (arg0: unknown) => void;
                        method_286: (arg0: unknown) => void;
                        method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_297: (arg0: unknown) => void;
                        method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 780 obf: bootstrap._dwx
                method_2930: () => void;

                // 780 obf: bootstrap._dwi
                method_2925: () => number;

                // 780 obf: bootstrap._dwk
                method_2926: (arg0: number) => unknown;

                // 780 obf: bootstrap._dwd
                method_2923: (arg0: unknown, arg1: unknown) => void;
                // 780 obf: bootstrap._kxq
                field_3670: number;

                // 780 obf: bootstrap._dwu
                method_1557: (arg0: { field_1535: number; field_1477: number }) => unknown;

                // 780 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            arg0,
            field_6015.high === -1,
            true,
            field_6015
        );
        return;
    }
    method_4716();
    method_4706(
        field_5965,
        field_5963.field_2013.method_2633() as {
            // 780 obf: bootstrap._dwr
            method_2928: () => void;

            // 780 obf: bootstrap._dwc
            method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

            // 780 obf: bootstrap._dwe
            method_1556: () => unknown;

            // 780 obf: bootstrap._dwy
            method_2931: () => void;

            // 780 obf: bootstrap._dww
            method_1558: (arg0: {
                packet: {
                    method_288: (arg0: unknown) => void;
                    getPos: () => unknown;
                    method_290: (arg0: unknown) => void;
                    method_286: (arg0: unknown) => void;
                    method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                    setPos: (arg0: number) => void;
                    method_297: (arg0: unknown) => void;
                    method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                    method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                };
            }) => void;

            // 780 obf: bootstrap._dwx
            method_2930: () => void;

            // 780 obf: bootstrap._dwi
            method_2925: () => number;

            // 780 obf: bootstrap._dwk
            method_2926: (arg0: number) => unknown;

            // 780 obf: bootstrap._dwd
            method_2923: (arg0: unknown, arg1: unknown) => void;
            // 780 obf: bootstrap._kxq
            field_3670: number;

            // 780 obf: bootstrap._dwu
            method_1557: (arg0: { field_1535: number; field_1477: number }) => unknown;

            // 780 obf: bootstrap.setTimeout
            setTimeout: (arg0: number) => void;
        },
        field_5970,
        field_5971,
        arg0,
        false,
        false,
        field_6015
    );
};

// 780 obf: bootstrap.bcm.aI
method_4706 = (arg0: number, arg1, arg2: string, arg3: string, arg4: boolean, arg5: boolean, arg6: boolean, arg7) => {
    field_5966 = arg0;
    field_5967 = arg1;
    field_5970 = arg2;
    field_5971 = arg3;
    field_5979 = arg4;
    field_6013 = arg5;
    if (!arg6) {
        (field_6014 as typeof field_6014 & { high: number }).high = -1;
        (field_6014 as typeof field_6014 & { low: number }).low = 0;
    }
    field_5968 = arg6;
    field_6015 = arg7;
    if (!field_5968 && (field_5970 === '' || field_5971 === '')) {
        method_4719(class_142.field_3602);
        method_4707();
        return;
    }
    field_5967.method_2928();
    method_4719(class_142.field_3596);
    field_6011 = field_5982;
    field_5972 = 0;
    field_5973 = 0;
};

// 780 obf: bootstrap.bcm.ab
const method_4719 = (arg0: number): void => {
    if (field_5966 === field_5964) {
        field_6029 = arg0;
    } else {
        field_6020 = arg0;
    }
};

// 780 obf: bootstrap.bcm.ay
method_4707 = (): void => {
    field_5979 = false;
};

// 780 obf: bootstrap.bcm.aR
// 780 obf: bootstrap.bcm
export class LoginManager {
    private constructor() {}

    // 780 obf: bootstrap.bcm._kvv
    static method_3335(): number {
        return field_5978;
    }

    // 780 obf: bootstrap.bcm._kvx
    static method_3336(): boolean {
        return field_6017 !== undefined;
    }

    // 780 obf: bootstrap.bcm._kvz
    static method_3337(): number {
        return field_6020;
    }

    // 780 obf: bootstrap.bcm._kwa
    static method_3338(): number {
        return field_6021;
    }

    // 780 obf: bootstrap.bcm._kwc
    static method_3339(): number {
        return field_6022;
    }

    // 780 obf: bootstrap.bcm._kwd
    static method_3340(): number {
        return field_6023;
    }

    // 780 obf: bootstrap.bcm._kwe
    static method_3341(): number {
        return field_6024;
    }

    // 780 obf: bootstrap.bcm._kwg
    static method_3342(): boolean {
        return field_6025;
    }

    // 780 obf: bootstrap.bcm._kwh
    static method_3343(): number {
        return field_6029;
    }

    // 780 obf: bootstrap.bcm._kwi
    static method_3344(): number {
        return field_6030;
    }

    // 780 obf: bootstrap.bcm._kwk
    static method_3345(arg0: number): void {
        field_6030 = arg0;
    }

    // 780 obf: bootstrap.bcm._kwl
    static method_3346(): number {
        return field_6031;
    }

    // 780 obf: bootstrap.bcm._kwn
    static method_3347(arg0: number): void {
        field_6031 = arg0;
    }

    // 780 obf: bootstrap.bcm._kwp
    static method_3348(): number {
        return field_6032;
    }

    // 780 obf: bootstrap.bcm._kwr
    static method_3349(arg0: number): void {
        field_6032 = arg0;
    }

    // 780 obf: bootstrap.bcm._bi
    static method_7(arg0: {
        // 780 obf: bootstrap.clientParameters
        clientParameters: {
            field_3658: { value: unknown };
            field_2010: { value: { id: number } };
            field_2011: { value: unknown };
            field_2008: { value: { id: number } };
            field_2007: { value: string };
            field_3659: { value: unknown };
            field_3660: { value: unknown };
            field_3661: { value: string };
            field_3662: { value: unknown };
            field_3663: { value: unknown };
            field_3664: { value: unknown };
            field_3665: { value: unknown };
            field_3666: { value: unknown };
            field_2006: { value: unknown };
        };
        // 780 obf: bootstrap._ckw
        field_3667: {
            method_3318: () => unknown;
            method_3319: () => void;
            method_3320: () =>
                | { method_3308: () => unknown }
                | { method_3311: () => unknown }
                | { getWorldID: () => unknown }
                | { method_779: (arg0: unknown) => unknown };
            method_3321: () => { method_3308: () => unknown } | { method_3311: () => unknown };
            method_3322: () => unknown;
            method_3323: (arg0: {
                // 780 obf: bootstrap._nwa
                getWorldID: () => unknown;
            }) => void;
            method_3324: () => unknown;
            method_3325: () => void;
        };
        // 780 obf: bootstrap._clm
        field_2013: { method_3326: () => void; method_3200: () => unknown; method_2633: () => unknown };

        // 780 obf: bootstrap._cjo
        method_3327: (arg0: number) => void;
        // 780 obf: bootstrap._cld
        field_3529: typeof AccountCreationManager;

        // 780 obf: bootstrap._cjm
        getMainState: () => number;
        // 780 obf: bootstrap._cmj
        field_3514: typeof ClientWatch;
        // 780 obf: bootstrap._bk
        field_266: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

        // 780 obf: bootstrap._cjx
        method_2625: () => { field_1305: { getValue: () => unknown } } | { method_1324: () => unknown };

        // 780 obf: bootstrap._cjl
        method_3330: () => {
            method_3180: (arg0: {
                method_288: (arg0: unknown) => unknown;
                getPos: () => unknown;
                method_290: (arg0: unknown) => unknown;
                method_286: (arg0: unknown) => unknown;
                method_299: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                setPos: (arg0: unknown) => unknown;
                method_297: (arg0: unknown) => unknown;
                method_291: (arg0: unknown) => unknown;
                method_326: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
            }) => void;
        };

        // 780 obf: bootstrap._cjz
        method_3331: () => { serialize: () => unknown };
        // 780 obf: bootstrap._ib
        field_1427: {
            method_2262: () => {
                method_2194: (arg0: Packet | undefined) => { id: unknown; value: unknown };
                list: (arg0: number) => unknown;
            };
        };
        // 780 obf: bootstrap._bwp
        field_1459: { method_3232: () => { method_3332: () => { method_2932: unknown } }; method_1480: () => number };

        // 780 obf: bootstrap._cjq
        method_1523: () => { method_3052: (arg0: boolean) => void };
        // 780 obf: bootstrap._cmm
        field_1460: {
            method_3230: (
                arg0: {
                    g1: () => number;
                    method_69: () => unknown;
                    method_327: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    method_315: (arg0?: boolean) => unknown;
                    method_305: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_317: (arg0: unknown) => unknown;
                    method_318: (arg0: unknown, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_303: () => unknown;
                    method_70: () => unknown;
                    method_304: () => void;
                },
                arg1: number
            ) => void;
        };
        // 780 obf: bootstrap._cnh
        field_1689: typeof MainLogicManager;

        // 780 obf: bootstrap._cjr
        method_3333: (arg0: {
            method_3258: (arg0: number) => void;
            method_3260: (arg0: number) => void;
            method_3261: (arg0: boolean) => void;
            method_3266: (arg0: boolean) => void;
            method_3268: (arg0: boolean) => void;
            method_3289: (arg0: unknown) => void;
            method_3276: (arg0: boolean) => void;
            method_3263: (arg0: unknown) => void;
            method_3300: (arg0: unknown) => void;
            method_3280: (arg0: Int64Parts) => void;
            method_3278: (arg0: boolean) => void;
            method_3286: (arg0: number) => void;
            method_3288: (arg0: number) => void;
            method_3270: (arg0: unknown) => void;
            method_3272: (arg0: unknown) => void;
            method_3293: (arg0: unknown) => void;
            method_3294: (arg0: number) => void;
            method_3274: (arg0: number) => void;
            method_3282: (arg0: unknown) => void;
            method_3284: (arg0: unknown) => void;
            method_3265: (arg0: boolean) => void;
            method_2991: (arg0: unknown) => void;
            method_3299: (arg0: number) => void;
            method_3297: (arg0: number) => void;
            method_2680: () => number;
            method_3146: () => boolean;
            method_3267: () => unknown;
            method_3275: () => boolean;
        }) => void;

        // 780 obf: bootstrap._cjv
        method_3334: (arg0: { method_3313: (arg0: boolean) => void; method_3317: (arg0: boolean) => void }) => void;
        // 780 obf: bootstrap._clq
        field_3136: typeof ChatHistory;
        // 780 obf: bootstrap._cly
        field_3668: typeof class_69;
        // 780 obf: bootstrap._clv
        field_3669: typeof class_61;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: { method_537: (arg0: unknown) => unknown };
    }): void {
        field_5963 = arg0 as {
            // 780 obf: bootstrap.clientParameters
            clientParameters: {
                field_3658: { value: unknown };
                field_2010: { value: { id: number } };
                field_2011: { value: number };
                field_2008: { value: { id: number } };
                field_2007: { value: string };
                field_3659: { value: unknown };
                field_3660: { value: unknown };
                field_3661: { value: string };
                field_3662: { value: unknown };
                field_3663: { value: unknown };
                field_3664: { value: unknown };
                field_3665: { value: unknown };
                field_3666: { value: unknown };
                field_2006: { value: unknown };
            };
            // 780 obf: bootstrap._ckw
            field_3667: {
                method_3318: () => unknown;
                method_3319: () => void;
                method_3320: () =>
                    | { method_3308: () => unknown }
                    | { method_3311: () => unknown }
                    | { getWorldID: () => unknown }
                    | { method_779: (arg0: unknown) => unknown };
                method_3321: () => { method_3308: () => unknown } | { method_3311: () => unknown };
                method_3322: () => unknown;
                method_3323: (arg0: {
                    // 780 obf: bootstrap._nwa
                    getWorldID: () => unknown;
                }) => void;
                method_3324: () => unknown;
                method_3325: () => void;
            };
            // 780 obf: bootstrap._clm
            field_2013: { method_3326: () => void; method_3200: () => unknown; method_2633: () => unknown };

            // 780 obf: bootstrap._cjo
            method_3327: (arg0: number) => void;
            // 780 obf: bootstrap._cld
            field_3529: typeof AccountCreationManager;

            // 780 obf: bootstrap._cjm
            getMainState: () => number;
            // 780 obf: bootstrap._cmj
            field_3514: typeof ClientWatch;
            // 780 obf: bootstrap._bk
            field_266: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

            // 780 obf: bootstrap._cjx
            method_2625: () => { field_1305: { getValue: () => unknown } } | { method_1324: () => unknown };

            // 780 obf: bootstrap._cjl
            method_3330: () => {
                method_3180: (arg0: {
                    method_288: (arg0: unknown) => unknown;
                    getPos: () => unknown;
                    method_290: (arg0: unknown) => unknown;
                    method_286: (arg0: unknown) => unknown;
                    method_299: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                    setPos: (arg0: unknown) => unknown;
                    method_297: (arg0: unknown) => unknown;
                    method_291: (arg0: unknown) => unknown;
                    method_326: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                }) => void;
            };

            // 780 obf: bootstrap._cjz
            method_3331: () => { serialize: () => unknown };
            // 780 obf: bootstrap._ib
            field_1427: {
                method_2262: () => {
                    method_2194: (arg0: Packet | undefined) => { id: number; value: unknown };
                    list: (arg0: number) => unknown;
                };
            };
            // 780 obf: bootstrap._bwp
            field_1459: { method_3232: () => { method_3332: () => { method_2932: unknown } }; method_1480: () => number };

            // 780 obf: bootstrap._cjq
            method_1523: () => { method_3052: (arg0: boolean) => void };
            // 780 obf: bootstrap._cmm
            field_1460: {
                method_3230: (
                    arg0: {
                        g1: () => number;
                        method_69: () => unknown;
                        method_327: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        method_315: (arg0?: boolean) => unknown;
                        method_305: () => Int64Parts;
                        g4: () => number;
                        setPos: (arg0: number) => void;
                        method_317: (arg0: unknown) => unknown;
                        method_318: (arg0: unknown, arg1: number, arg2: number) => void;
                        getPos: () => number;
                        method_303: () => unknown;
                        method_70: () => unknown;
                        method_304: () => void;
                    },
                    arg1: number
                ) => void;
            };
            // 780 obf: bootstrap._cnh
            field_1689: typeof MainLogicManager;

            // 780 obf: bootstrap._cjr
            method_3333: (arg0: {
                method_3258: (arg0: number) => void;
                method_3260: (arg0: number) => void;
                method_3261: (arg0: boolean) => void;
                method_3266: (arg0: boolean) => void;
                method_3268: (arg0: boolean) => void;
                method_3289: (arg0: unknown) => void;
                method_3276: (arg0: boolean) => void;
                method_3263: (arg0: unknown) => void;
                method_3300: (arg0: unknown) => void;
                method_3280: (arg0: Int64Parts) => void;
                method_3278: (arg0: boolean) => void;
                method_3286: (arg0: number) => void;
                method_3288: (arg0: number) => void;
                method_3270: (arg0: unknown) => void;
                method_3272: (arg0: unknown) => void;
                method_3293: (arg0: unknown) => void;
                method_3294: (arg0: number) => void;
                method_3274: (arg0: number) => void;
                method_3282: (arg0: unknown) => void;
                method_3284: (arg0: unknown) => void;
                method_3265: (arg0: boolean) => void;
                method_2991: (arg0: unknown) => void;
                method_3299: (arg0: number) => void;
                method_3297: (arg0: number) => void;
                method_2680: () => number;
                method_3146: () => boolean;
                method_3267: () => unknown;
                method_3275: () => boolean;
            }) => void;

            // 780 obf: bootstrap._cjv
            method_3334: (arg0: { method_3313: (arg0: boolean) => void; method_3317: (arg0: boolean) => void }) => void;
            // 780 obf: bootstrap._clq
            field_3136: typeof ChatHistory;
            // 780 obf: bootstrap._cly
            field_3668: typeof class_69;
            // 780 obf: bootstrap._clv
            field_3669: typeof class_61;
            // 780 obf: bootstrap._bo
            js5ResourceProvider: { method_537: (arg0: unknown) => unknown };
        };
        field_6017 = field_5963.clientParameters.field_3658.value as
            | {
                  // 780 obf: bootstrap.buffer
                  buffer: unknown;
              }
            | undefined;
    }

    // 780 obf: bootstrap.bcm._can
    static method_1549(arg0: number, arg1: number): void {
        if (arg1 === ClientState.field_3079) {
            if (arg0 === ClientState.field_3078) {
                method_4703();
            } else if (arg0 === ClientState.field_3081) {
                (globalThis as typeof globalThis & { method_3345: (arg0: unknown) => void }).method_3345(
                    (globalThis as typeof globalThis & { method_3337: () => unknown }).method_3337()
                );
                (globalThis as typeof globalThis & { method_3349: (arg0: unknown) => void }).method_3349(
                    (globalThis as typeof globalThis & { method_3340: () => unknown }).method_3340()
                );
                (globalThis as typeof globalThis & { method_3347: (arg0: unknown) => void }).method_3347(
                    (globalThis as typeof globalThis & { method_3339: () => unknown }).method_3339()
                );
                if (field_5963.field_3667.method_3318()) {
                    field_5963.field_3667.method_3319();
                    field_5963.field_2013.method_3326();
                    field_5963.method_3327(ClientState.field_3080);
                } else {
                    method_4704(field_6025);
                }
            } else {
                method_4704(field_6025);
            }
        } else if (arg1 === ClientState.field_3081) {
            method_4703();
        }
    }

    // 780 obf: bootstrap.bcm._kwt
    static readonly method_3350: () => boolean = method_4712;

    // 780 obf: bootstrap.bcm._kww
    static readonly method_3351: () => void = method_4714;

    // 780 obf: bootstrap.bcm._kwy
    static method_3352(): void {
        if (field_6011 !== field_5981) {
            field_5967!.method_2928();
            method_4714();
            method_4707();
        }
    }

    // 780 obf: bootstrap.bcm._kxa
    static method_3353(arg0: string, arg1: string): void {
        if (!method_4713()) {
            return;
        }
        method_4716();
        method_4706(
            field_5964,
            field_5963.field_2013.method_3200() as {
                // 780 obf: bootstrap._dwr
                method_2928: () => void;

                // 780 obf: bootstrap._dwc
                method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 780 obf: bootstrap._dwe
                method_1556: () => unknown;

                // 780 obf: bootstrap._dwy
                method_2931: () => void;

                // 780 obf: bootstrap._dww
                method_1558: (arg0: {
                    packet: {
                        method_288: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_290: (arg0: unknown) => void;
                        method_286: (arg0: unknown) => void;
                        method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_297: (arg0: unknown) => void;
                        method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 780 obf: bootstrap._dwx
                method_2930: () => void;

                // 780 obf: bootstrap._dwi
                method_2925: () => number;

                // 780 obf: bootstrap._dwk
                method_2926: (arg0: number) => unknown;

                // 780 obf: bootstrap._dwd
                method_2923: (arg0: unknown, arg1: unknown) => void;
                // 780 obf: bootstrap._kxq
                field_3670: number;

                // 780 obf: bootstrap._dwu
                method_1557: (arg0: { field_1535: number; field_1477: number }) => unknown;

                // 780 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            false,
            false,
            false,
            field_6015
        );
    }

    // 780 obf: bootstrap.bcm._kxc
    static method_3354(arg0: Int64Parts): void {
        if (!method_4713()) {
            return;
        }
        if ((arg0 as typeof arg0 | number) !== field_6014) {
            field_6015.high = -1;
            field_6015.low = 0;
        }
        (field_6014 as number | Int64Parts) = arg0;
        method_4715();
        method_4706(
            field_5964,
            field_5963.field_2013.method_3200() as {
                // 780 obf: bootstrap._dwr
                method_2928: () => void;

                // 780 obf: bootstrap._dwc
                method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 780 obf: bootstrap._dwe
                method_1556: () => unknown;

                // 780 obf: bootstrap._dwy
                method_2931: () => void;

                // 780 obf: bootstrap._dww
                method_1558: (arg0: {
                    packet: {
                        method_288: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_290: (arg0: unknown) => void;
                        method_286: (arg0: unknown) => void;
                        method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_297: (arg0: unknown) => void;
                        method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 780 obf: bootstrap._dwx
                method_2930: () => void;

                // 780 obf: bootstrap._dwi
                method_2925: () => number;

                // 780 obf: bootstrap._dwk
                method_2926: (arg0: number) => unknown;

                // 780 obf: bootstrap._dwd
                method_2923: (arg0: unknown, arg1: unknown) => void;
                // 780 obf: bootstrap._kxq
                field_3670: number;

                // 780 obf: bootstrap._dwu
                method_1557: (arg0: { field_1535: number; field_1477: number }) => unknown;

                // 780 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            false,
            field_6015.high === -1,
            true,
            field_6015
        );
    }

    // 780 obf: bootstrap.bcm._kxd
    static method_3355(): void {
        if (!method_4713()) {
            return;
        }
        field_6021 = 0;
        field_6023 = -1;
        field_6022 = -1;
        field_6025 = true;
        method_4705(false);
    }

    // 780 obf: bootstrap.bcm._kxe
    static readonly method_3356: () => void = method_4703;

    // 780 obf: bootstrap.bcm._kxg
    // 780 obf: bootstrap.bcm.o
    static method_3357(arg0: string, arg1: string): void {
        if (!method_4713()) {
            return;
        }
        method_4716();
        (field_5963.field_2013.method_2633() as { method_2928: () => void }).method_2928();
        field_6021 = 0;
        field_6023 = -1;
        field_6022 = -1;
        field_6025 = false;
        method_4706(
            field_5965,
            field_5963.field_2013.method_2633() as {
                // 780 obf: bootstrap._dwr
                method_2928: () => void;

                // 780 obf: bootstrap._dwc
                method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 780 obf: bootstrap._dwe
                method_1556: () => unknown;

                // 780 obf: bootstrap._dwy
                method_2931: () => void;

                // 780 obf: bootstrap._dww
                method_1558: (arg0: {
                    packet: {
                        method_288: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_290: (arg0: unknown) => void;
                        method_286: (arg0: unknown) => void;
                        method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_297: (arg0: unknown) => void;
                        method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 780 obf: bootstrap._dwx
                method_2930: () => void;

                // 780 obf: bootstrap._dwi
                method_2925: () => number;

                // 780 obf: bootstrap._dwk
                method_2926: (arg0: number) => unknown;

                // 780 obf: bootstrap._dwd
                method_2923: (arg0: unknown, arg1: unknown) => void;
                // 780 obf: bootstrap._kxq
                field_3670: number;

                // 780 obf: bootstrap._dwu
                method_1557: (arg0: { field_1535: number; field_1477: number }) => unknown;

                // 780 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            arg0,
            arg1,
            false,
            false,
            false,
            field_6015
        );
    }

    // 780 obf: bootstrap.bcm._kxi
    // 780 obf: bootstrap.bcm.n
    static method_3358(arg0: Int64Parts): void {
        if (!method_4713()) {
            return;
        }
        (field_5963.field_2013.method_2633() as { method_2928: () => void }).method_2928();
        field_6021 = 0;
        field_6023 = -1;
        field_6022 = -1;
        if ((arg0 as typeof arg0 | number) !== field_6014) {
            field_6015.high = -1;
            field_6015.low = 0;
        }
        (field_6014 as number | Int64Parts) = arg0;
        method_4715();
        method_4706(
            field_5965,
            field_5963.field_2013.method_2633() as {
                // 780 obf: bootstrap._dwr
                method_2928: () => void;

                // 780 obf: bootstrap._dwc
                method_2922: (arg0: unknown, arg1: unknown, arg2: unknown) => void;

                // 780 obf: bootstrap._dwe
                method_1556: () => unknown;

                // 780 obf: bootstrap._dwy
                method_2931: () => void;

                // 780 obf: bootstrap._dww
                method_1558: (arg0: {
                    packet: {
                        method_288: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_290: (arg0: unknown) => void;
                        method_286: (arg0: unknown) => void;
                        method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_297: (arg0: unknown) => void;
                        method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }) => void;

                // 780 obf: bootstrap._dwx
                method_2930: () => void;

                // 780 obf: bootstrap._dwi
                method_2925: () => number;

                // 780 obf: bootstrap._dwk
                method_2926: (arg0: number) => unknown;

                // 780 obf: bootstrap._dwd
                method_2923: (arg0: unknown, arg1: unknown) => void;
                // 780 obf: bootstrap._kxq
                field_3670: number;

                // 780 obf: bootstrap._dwu
                method_1557: (arg0: { field_1535: number; field_1477: number }) => unknown;

                // 780 obf: bootstrap.setTimeout
                setTimeout: (arg0: number) => void;
            },
            '',
            '',
            false,
            field_6015.high === -1,
            true,
            field_6015
        );
    }

    // 780 obf: bootstrap.bcm._kxk
    static readonly method_3359: (arg0: boolean) => void = method_4704;

    // 780 obf: bootstrap.bcm._kxm
    // 780 obf: bootstrap.bcm.j
    static method_3360(): void {
        if (field_6011 !== field_5994) {
            return;
        }
        field_6011 = field_5995;
    }

    // 780 obf: bootstrap.bcm._rn
    // 780 obf: bootstrap.bcm.aN
    static method_567(): void {
        let var1:
            | ReturnType<typeof TcpConnectionMessage.createClientMessage>
            | {
                  // 780 obf: bootstrap._ecy
                  packet: Packet;
              };

        let var2: {
            // 780 obf: bootstrap._itl
            g1: () => number;

            // 780 obf: bootstrap._ito
            method_69: () => number;

            // 780 obf: bootstrap._ivj
            method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

            // 780 obf: bootstrap._iur
            method_315: (arg0?: boolean) => string;

            // 780 obf: bootstrap._itx
            method_305: () => Int64Parts;

            // 780 obf: bootstrap._itu
            g4: () => number;

            // 780 obf: bootstrap._isi
            setPos: (arg0: number) => void;

            // 780 obf: bootstrap._iut
            method_317: (arg0: unknown) => string;

            // 780 obf: bootstrap._iuu
            method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

            // 780 obf: bootstrap._isj
            getPos: () => number;

            // 780 obf: bootstrap._its
            method_303: () => number;

            // 780 obf: bootstrap._itm
            method_70: () => number;

            // 780 obf: bootstrap._itw
            method_304: () => void;
        };

        let var3: {
            // 780 obf: bootstrap._dwn
            field_1535: unknown;
            // 780 obf: bootstrap._dwm
            field_1477: unknown;
        };
        let var4: number;

        if (field_6011 === field_5981 || field_6011 === field_5994) {
            return;
        }
        let var5: number;
        if (field_5973 === 0 && field_6011 < field_5990) {
            var5 = 10 * GameShell.field_698;
        } else {
            var5 = 40 * GameShell.field_698;
        }
        if (field_6013 && field_6011 >= field_5987) {
            var5 = 120 * GameShell.field_698;
        }
        if (field_5966 !== field_5965 || (field_6011 !== field_6004 && field_6020 !== class_142.field_3641)) {
            field_5972++;
        }
        if (field_5972 > var5) {
            field_5967!.method_2928();
            if (field_5973 < field_5980 - 1) {
                field_5972 = 0;
                field_5973++;
                field_6011 = field_5982;
            } else {
                field_6011 = field_5981;
                method_4719(class_142.field_3598);
                method_4707();
                method_4704(false);
                return;
            }
        }
        if (field_6011 === field_5982) {
            if (field_5966 === field_5965) {
                field_5967!.method_2922(
                    (
                        field_5963.field_3667.method_3320() as (
                            | { method_3308: () => unknown }
                            | { method_3311: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_779: (arg0: unknown) => unknown }
                        ) & { method_3308: () => unknown }
                    ).method_3308(),
                    (
                        field_5963.field_3667.method_3320() as (
                            | { method_3308: () => unknown }
                            | { method_3311: () => unknown }
                            | { getWorldID: () => unknown }
                            | { method_779: (arg0: unknown) => unknown }
                        ) & { method_3311: () => unknown }
                    ).method_3311(),
                    (
                        GameShell.method_470() as {
                            method_406: () => unknown;
                            method_408: () => unknown;
                            method_410: () => unknown;
                            method_414: () => unknown;
                            method_418: () => unknown;
                        } & { method_416: () => unknown }
                    ).method_416()
                );
            } else {
                field_5967!.method_2922(
                    (
                        field_5963.field_3667.method_3321() as ({ method_3308: () => unknown } | { method_3311: () => unknown }) & {
                            method_3308: () => unknown;
                        }
                    ).method_3308(),
                    (
                        field_5963.field_3667.method_3321() as ({ method_3308: () => unknown } | { method_3311: () => unknown }) & {
                            method_3311: () => unknown;
                        }
                    ).method_3311(),
                    (
                        GameShell.method_470() as {
                            method_406: () => unknown;
                            method_408: () => unknown;
                            method_410: () => unknown;
                            method_414: () => unknown;
                            method_418: () => unknown;
                        } & { method_416: () => unknown }
                    ).method_416()
                );
            }
            field_6011 = field_5983;
        }
        if (field_6011 === field_5983) {
            if (!field_5967!.method_1556()) {
                return;
            }
            field_5967!.method_2931();

            if (field_6013) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_3591.field_1535,
                    LoginProt.field_3591.field_1477,
                    undefined
                );
                var1.packet.method_288(0);
                const var6 = var1.packet.getPos();
                var1.packet.method_290(GameShell.method_453());
                var1.packet.method_290(GameShell.method_454());
                if (field_5966 === field_5965) {
                    var1.packet.method_286(field_5979 ? 1 : 0);
                }
                const var7: Packet = method_4708();
                var7.method_286(field_6014);
                var7.method_288(Math.floor(Math.random() * 99999999));
                var7.method_286(field_5963.clientParameters.field_2010.value.id);
                var7.method_290(field_5963.clientParameters.field_2011.value);
                for (let var8 = 0; var8 < 6; var8++) {
                    var7.method_290(Math.floor(Math.random() * 99999999));
                }
                var7.method_291(field_6019);
                var7.method_286(field_5963.clientParameters.field_2008.value.id);
                var7.method_286(Math.floor(Math.random() * 99999999));
                var7.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);

                var1.packet.method_299(var7.getData(), 0, var7.getPos());
                const var9 = var1.packet.getPos() - var6;
                var1.packet.setPos(var6 - 2);
                var1.packet.method_288(var9);
                var1.packet.setPos(var6 + var9);
            } else {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_3584.field_1535,
                    LoginProt.field_3584.field_1477,
                    undefined
                );
            }
            field_5967!.method_1558(
                var1 as typeof var1 & {
                    packet: {
                        method_288: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_290: (arg0: unknown) => void;
                        method_286: (arg0: unknown) => void;
                        method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_297: (arg0: unknown) => void;
                        method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_5967!.method_2930();
            field_6011 = field_5984;
        }
        if (field_6011 === field_5984) {
            if (field_5967!.method_2925() < 1) {
                return;
            }
            var2 = field_5967!.method_2926(1) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            const var10 = var2.g1();
            if (var10 !== 0) {
                field_6011 = field_5981;
                method_4719(var10);
                field_5967!.method_2928();
                method_4707();
                return;
            }
            if (field_6013) {
                field_6011 = field_5985;
            } else {
                field_6011 = field_5989;
            }
        }
        if (field_6011 === field_5985) {
            if (field_5967!.method_2925() < 2) {
                return;
            }
            var2 = field_5967!.method_2926(2) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            field_6016 = var2.method_69();
            field_6011 = field_5986;
        }
        if (field_6011 === field_5986) {
            if (field_5967!.method_2925() < field_6016) {
                return;
            }
            var2 = field_5967!.method_2926(field_6016) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            var2.method_327(field_5969, 0, field_6016);
            const var11 = var2.method_315(true);
            JavascriptFunction.method_1550(JavascriptFunction.field_1724, [var11]);
            field_6011 = field_5987;
        }
        if (field_6011 === field_5987) {
            if (field_5967!.method_2925() < 1) {
                return;
            }
            var2 = field_5967!.method_2926(1) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            if (var2.g1() === 1) {
                field_6011 = field_5988;
            }
        }
        if (field_6011 === field_5988) {
            if (field_5967!.method_2925() < 16) {
                return;
            }
            var2 = field_5967!.method_2926(16) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            var2.method_327(field_5969, 0, 16);
            field_6015 = var2.method_305();
            field_6018 = var2.method_305();
            if (field_6015.high < 0) {
                field_6011 = field_5981;
                method_4719(class_142.field_3634);
                method_4707();
                return;
            }
            field_6011 = field_5989;
        }
        if (field_6011 === field_5989) {
            field_5967!.method_2931();

            if (field_5966 == field_5965) {
                if (!method_4710()) {
                    return;
                }
                if (field_6013) {
                    var3 = LoginProt.field_1724;
                } else {
                    var3 = LoginProt.field_3586;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_1535, var3.field_1477, undefined);
                var1.packet.method_288(0);
                const var12 = var1.packet.getPos();

                if (!field_6013) {
                    var1.packet.method_290(GameShell.method_453());
                    var1.packet.method_290(GameShell.method_454());
                    var1.packet.method_286(field_5979 ? 1 : 0);
                    var4 = var1.packet.getPos();
                    const var13: Packet = method_4709();

                    var1.packet.method_299(var13.getData(), 0, var13.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_286(field_6015.high === -1 ? 1 : 0);
                    if (field_6015.high === -1) {
                        var1.packet.method_297(field_5970);
                    } else {
                        var1.packet.method_291(field_6015);
                    }
                } else {
                    var4 = var12;
                }
                var1.packet.method_286(field_5963.field_3514.method_3329() ? 3 : 2);
                (var1 as typeof var1 & { packet: { method_288: (arg0: unknown) => void } }).packet.method_288(
                    field_5963.field_266.getCanvasWidth()
                );
                (var1 as typeof var1 & { packet: { method_288: (arg0: unknown) => void } }).packet.method_288(
                    field_5963.field_266.getCanvasHeight()
                );
                (var1 as typeof var1 & { packet: { method_286: (arg0: unknown) => void } }).packet.method_286(
                    (
                        field_5963.method_2625() as ({ field_1305: { getValue: () => unknown } } | { method_1324: () => unknown }) & {
                            field_1305: { getValue: () => unknown };
                        }
                    ).field_1305.getValue()
                );
                field_5963.method_3330().method_3180(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_288: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_290: (arg0: unknown) => unknown;
                                method_286: (arg0: unknown) => unknown;
                                method_299: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_297: (arg0: unknown) => unknown;
                                method_291: (arg0: unknown) => unknown;
                                method_326: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var14 = field_5963.clientParameters.field_2007.value;
                if (var14 === undefined) {
                    var14 = '';
                }
                var1.packet.method_297(var14);
                var1.packet.method_290(field_5963.clientParameters.field_2011.value);
                const var15: Packet = (
                    field_5963.method_2625() as ({ field_1305: { getValue: () => unknown } } | { method_1324: () => unknown }) & {
                        method_1324: () => Packet;
                    }
                ).method_1324() as Packet;
                var1.packet.method_286(var15.getPos());
                var1.packet.method_299(var15.getData(), 0, var15.getPos());
                field_5963.field_3514.method_3176(true);
                const var16: Packet = field_5963.method_3331().serialize() as Packet;
                var1.packet.method_299(var16.getData(), 0, var16.getPos());
                var1.packet.method_290(DelayedStateChange.method_3233());
                (var1 as typeof var1 & { packet: { method_291: (arg0: { low: unknown; high: unknown }) => void } }).packet.method_291({
                    low: field_5963.clientParameters.field_3659.value,
                    high: field_5963.clientParameters.field_3660.value
                });
                let var17 = field_5963.clientParameters.field_3661.value;
                if (var17 === undefined) {
                    var17 = '';
                }
                var1.packet.method_297(var17);
                const var18 = field_5963.clientParameters.field_3662.value;
                var1.packet.method_286(var18 === undefined ? 0 : 1);
                if (var18 !== undefined) {
                    (var1 as typeof var1 & { packet: { method_297: (arg0: {} | null) => void } }).packet.method_297(var18);
                }
                var1.packet.method_286(0);
                var1.packet.method_286(1);
                var1.packet.method_286(field_5963.clientParameters.field_3663.value ? 1 : 0);
                var1.packet.method_286(0);
                (var1 as typeof var1 & { packet: { method_290: (arg0: unknown) => void } }).packet.method_290(
                    field_5963.clientParameters.field_3664.value
                );
                (var1 as typeof var1 & { packet: { method_297: (arg0: unknown) => void } }).packet.method_297(
                    field_5963.clientParameters.field_3665.value
                );
                const var19 = field_5963.field_3667.method_3320();
                const var20 = field_5963.field_3667.method_3322() as {
                    // 780 obf: bootstrap._nwa
                    getWorldID: () => unknown;
                };
                var1.packet.method_286(
                    var20 === null || var20.getWorldID() !== (var19 as typeof var19 & { getWorldID: () => unknown }).getWorldID() ? 1 : 0
                );
                method_4711(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 780 obf: bootstrap._isr
                                method_290: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_326: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_326(field_5969, var4, var1.packet.getPos());
                const var21 = var1.packet.getPos() - var12;
                var1.packet.setPos(1);
                var1.packet.method_288(var21);
                var1.packet.setPos(3 + var21);
            } else {
                if (!method_4710()) {
                    return;
                }
                if (field_6013) {
                    var3 = LoginProt.field_1724;
                } else {
                    var3 = LoginProt.field_3587;
                }
                var1 = TcpConnectionMessage.createClientMessage(var3.field_1535, var3.field_1477, undefined);
                var1.packet.method_288(0);
                const var22 = var1.packet.getPos();

                if (!field_6013) {
                    var1.packet.method_290(GameShell.method_453());
                    var1.packet.method_290(GameShell.method_454());
                    var4 = var1.packet.getPos();
                    const var23: Packet = method_4709();

                    var1.packet.method_299(var23.getData(), 0, var23.getPos());
                    var4 = var1.packet.getPos();
                    var1.packet.method_286(field_6015.high === -1 ? 1 : 0);
                    if (field_6015.high === -1) {
                        var1.packet.method_297(field_5970);
                    } else {
                        var1.packet.method_291(field_6015);
                    }
                } else {
                    var4 = var22;
                }
                var1.packet.method_286(field_5963.clientParameters.field_2008.value.id);
                var1.packet.method_286(field_5963.clientParameters.field_2010.value.id);
                field_5963.method_3330().method_3180(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                method_288: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_290: (arg0: unknown) => unknown;
                                method_286: (arg0: unknown) => unknown;
                                method_299: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_297: (arg0: unknown) => unknown;
                                method_291: (arg0: unknown) => unknown;
                                method_326: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            };
                        }
                    ).packet
                );
                let var24 = field_5963.clientParameters.field_2007.value;
                if (var24 === undefined) {
                    var24 = '';
                }
                var1.packet.method_297(var24);
                const var25: Packet = (
                    field_5963.method_2625() as ({ field_1305: { getValue: () => unknown } } | { method_1324: () => unknown }) & {
                        method_1324: () => Packet;
                    }
                ).method_1324() as Packet;
                var1.packet.method_286(var25.getPos());
                var1.packet.method_299(var25.getData(), 0, var25.getPos());
                field_5963.field_3514.method_3176(true);
                const var26: Packet = field_5963.method_3331().serialize() as Packet;
                var1.packet.method_299(var26.getData(), 0, var26.getPos());
                var1.packet.method_290(DelayedStateChange.method_3233());
                let var27 = field_5963.clientParameters.field_3661.value;
                if (var27 === undefined) {
                    var27 = '';
                }
                var1.packet.method_297(var27);
                var1.packet.method_290(field_5963.clientParameters.field_2011.value);
                (var1 as typeof var1 & { packet: { method_290: (arg0: unknown) => void } }).packet.method_290(
                    field_5963.clientParameters.field_3664.value
                );
                (var1 as typeof var1 & { packet: { method_297: (arg0: unknown) => void } }).packet.method_297(
                    field_5963.clientParameters.field_3665.value
                );
                method_4711(
                    (
                        var1 as typeof var1 & {
                            packet: {
                                // 780 obf: bootstrap._isr
                                method_290: (arg0: unknown) => void;
                            };
                        }
                    ).packet
                );
                (
                    var1 as typeof var1 & { packet: { method_326: (arg0: number[] | null, arg1: number, arg2: unknown) => void } }
                ).packet.method_326(field_5969, var4, var1.packet.getPos());
                const var28 = var1.packet.getPos() - var22;
                var1.packet.setPos(1);
                var1.packet.method_288(var28);
                var1.packet.setPos(3 + var28);
            }
            field_5967!.method_1558(
                var1 as typeof var1 & {
                    packet: {
                        method_288: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_290: (arg0: unknown) => void;
                        method_286: (arg0: unknown) => void;
                        method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_297: (arg0: unknown) => void;
                        method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_5967!.method_2930();
            const var29 = (Isaac as ((arg0: { field_3592: number[] | null }) => Isaac) & typeof Isaac)({
                field_3592: field_5969
            });
            for (let var30 = 0; var30 < 4; var30++) {
                field_5969![var30] += 50;
            }
            const var31 = (Isaac as ((arg0: { field_3592: number[] | null }) => Isaac) & typeof Isaac)({
                field_3592: field_5969
            });
            field_5967!.method_2923(var29, var31);
            field_5969 = null;
            field_6011 = field_5990;
        }
        if (field_6011 === field_5990) {
            if (field_5967!.method_2925() < 1) {
                return;
            }
            var2 = field_5967!.method_2926(1) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            field_6026 = var2.g1();
            field_6011 = field_5993;
        }
        if (field_6011 === field_5993) {
            if (field_6026 === class_142.field_3620) {
                field_6011 = field_5996;
            } else if (field_6026 === class_142.field_3628 || field_6026 === class_142.field_3644) {
                field_5976 = field_6026;
                field_6011 = field_6002;
            } else if (field_6026 === class_142.field_3600) {
                field_6011 = field_5994;
                method_4719(field_6026);
                return;
            } else if (field_6026 === class_142.field_3651) {
                field_5976 = field_6026;
                field_6011 = field_6005;
            } else if (field_6026 === class_142.field_3601) {
                if (field_5966 === field_5965) {
                    if (field_5963.getMainState() === ClientState.field_3079) {
                        field_5963.method_3327(ClientState.field_3080);
                    }
                    field_6011 = field_6008;
                } else {
                    field_6011 = field_5997;
                }
            } else if (field_6026 === class_142.field_3614) {
                field_5967!.field_3670 = -2;
                field_6011 = field_6003;
            } else if (field_6026 === class_142.field_3622 && field_5973 < field_5980 - 1) {
                field_5972 = 0;
                field_5973++;
                field_6011 = field_5982;
                field_5967!.method_2928();
                return;
            } else if (field_6026 === class_142.field_3641) {
                field_6011 = field_6004;
                method_4719(field_6026);
                return;
            } else if (field_5966 === field_5964 && field_6026 === class_142.field_3648 && field_5963.getMainState() !== ClientState.field_3078) {
                if (field_6029 !== class_142.field_3651) {
                    method_4719(field_6026);
                }
                return;
            } else if (field_5968 && !field_6013 && field_6014 != -1 && field_6026 === class_142.field_3634) {
                field_6013 = true;
                field_5972 = 0;
                field_6011 = field_5982;
                field_5967!.method_2928();
                return;
            } else {
                field_6011 = field_5981;
                method_4719(field_6026);
                field_5967!.method_2928();
                method_4707();
                return;
            }
        }
        if (field_6011 === field_5995) {
            field_5967!.method_2931();
            var1 = field_5967!.method_1557(LoginProt.field_3588) as {
                // 780 obf: bootstrap._ecy
                packet: Packet;
            };
            field_5967!.method_1558(
                var1 as typeof var1 & {
                    packet: {
                        method_288: (arg0: unknown) => void;
                        getPos: () => unknown;
                        method_290: (arg0: unknown) => void;
                        method_286: (arg0: unknown) => void;
                        method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                        setPos: (arg0: number) => void;
                        method_297: (arg0: unknown) => void;
                        method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                        method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    };
                }
            );
            field_5967!.method_2930();
            field_6011 = field_5990;
            return;
        }
        if (field_6011 === field_5996) {
            if (field_5967!.method_2925() < 1) {
                return;
            }
            var2 = field_5967!.method_2926(1) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            const var32 = var2.g1();
            field_6021 = var32 * GameShell.field_698;
            field_6011 = field_5981;
            method_4719(class_142.field_3620);
            field_5967!.method_2928();
            method_4707();
            return;
        }
        if (field_6011 === field_6004) {
            if (field_5967!.method_2925() < 2) {
                return;
            }
            var2 = field_5967!.method_2926(2) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            field_6024 = var2.method_69();
            field_6011 = field_5990;
            return;
        }
        if (field_6011 === field_6007) {
            if (field_5967!.method_2925() < 4) {
                return;
            }
            var2 = field_5967!.method_2926(4) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            field_5978 = var2.g4();
            var2.setPos(0);
            field_6011 = field_5981;
            method_4719(class_142.field_3652);
            field_5967!.method_2928();
            method_4707();
            return;
        }
        if (field_6011 === field_6002) {
            if (field_5976 === class_142.field_3628) {
                if (field_5967!.method_2925() < 1) {
                    return;
                }
                var2 = field_5967!.method_2926(1) as {
                    // 780 obf: bootstrap._itl
                    g1: () => number;

                    // 780 obf: bootstrap._ito
                    method_69: () => number;

                    // 780 obf: bootstrap._ivj
                    method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 780 obf: bootstrap._iur
                    method_315: (arg0?: boolean) => string;

                    // 780 obf: bootstrap._itx
                    method_305: () => Int64Parts;

                    // 780 obf: bootstrap._itu
                    g4: () => number;

                    // 780 obf: bootstrap._isi
                    setPos: (arg0: number) => void;

                    // 780 obf: bootstrap._iut
                    method_317: (arg0: unknown) => string;

                    // 780 obf: bootstrap._iuu
                    method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 780 obf: bootstrap._isj
                    getPos: () => number;

                    // 780 obf: bootstrap._its
                    method_303: () => number;

                    // 780 obf: bootstrap._itm
                    method_70: () => number;

                    // 780 obf: bootstrap._itw
                    method_304: () => void;
                };
                field_6023 = var2.g1();
            } else if (field_5976 === class_142.field_3644) {
                if (field_5967!.method_2925() < 3) {
                    return;
                }
                var2 = field_5967!.method_2926(3) as {
                    // 780 obf: bootstrap._itl
                    g1: () => number;

                    // 780 obf: bootstrap._ito
                    method_69: () => number;

                    // 780 obf: bootstrap._ivj
                    method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 780 obf: bootstrap._iur
                    method_315: (arg0?: boolean) => string;

                    // 780 obf: bootstrap._itx
                    method_305: () => Int64Parts;

                    // 780 obf: bootstrap._itu
                    g4: () => number;

                    // 780 obf: bootstrap._isi
                    setPos: (arg0: number) => void;

                    // 780 obf: bootstrap._iut
                    method_317: (arg0: unknown) => string;

                    // 780 obf: bootstrap._iuu
                    method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 780 obf: bootstrap._isj
                    getPos: () => number;

                    // 780 obf: bootstrap._its
                    method_303: () => number;

                    // 780 obf: bootstrap._itm
                    method_70: () => number;

                    // 780 obf: bootstrap._itw
                    method_304: () => void;
                };
                field_6023 = var2.g1();
                field_6022 = var2.method_69();
            } else {
                {
                    throw new Error();
                }
            }

            field_6011 = field_5981;
            method_4719(field_5976);
            field_5967!.method_2928();
            method_4707();
            return;
        }
        if (field_6011 === field_6005) {
            if (field_5967!.method_2925() < 2) {
                return;
            }
            var2 = field_5967!.method_2926(2) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            field_5975 = var2.method_69();
            field_6011 = field_6006;
            return;
        }
        if (field_6011 === field_6006) {
            if (field_5967!.method_2925() < field_5975) {
                return;
            }
            var2 = field_5967!.method_2926(field_5975) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            const var33 = var2.method_317(field_5975);
            try {
                (window as typeof window & { openjs: (url: string) => void }).openjs(var33);
            } catch ($ex) {}
            method_4719(field_5976);
            if (field_5966 === field_5964 && field_5963.getMainState() !== ClientState.field_3078) {
                field_6011 = field_5990;
            } else {
                field_6011 = field_5981;
                field_5967!.method_2928();
                method_4707();
            }
            return;
        }
        if (field_6011 === field_6008) {
            if (field_5967!.method_2925() < 2) {
                return;
            }
            var2 = field_5967!.method_2926(2) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            field_5967!.field_3670 = var2.method_69();
            field_6011 = field_6009;
        }
        if (field_6011 === field_6009) {
            if (field_5967!.method_2925() < field_5967!.field_3670) {
                return;
            }
            var2 = field_5967!.method_2926(field_5967!.field_3670) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            field_6028 = new Packet(field_5967!.field_3670);
            var2.method_318(field_6028.getData(), 0, field_5967!.field_3670);
            field_6011 = field_6010;
        }
        if (field_6011 === field_6010) {
            field_6028!.setPos(0);
            const var34 = field_6028!.g1() === 1;
            const var35 = field_5963.field_1427.method_2262();
            const var36 = field_5963.field_1459.method_3232().method_3332();
            while (field_6028!.getPos() < field_6028!.getSize()) {
                const var37 = var35.method_2194(field_6028);
                if (var37 === null) {
                    return;
                }
                const var38 = var35.list(var37.id);
                (var36.method_2932 as (arg0: unknown, arg1: unknown) => void)(var38, var37.value);
            }
            field_6028 = undefined;
            if (var34) {
                var1 = TcpConnectionMessage.createClientMessage(
                    LoginProt.field_3588.field_1535,
                    LoginProt.field_3588.field_1477,
                    undefined
                );
                field_5967!.method_1558(
                    var1 as typeof var1 & {
                        packet: {
                            method_288: (arg0: unknown) => void;
                            getPos: () => unknown;
                            method_290: (arg0: unknown) => void;
                            method_286: (arg0: unknown) => void;
                            method_299: (arg0: unknown, arg1: number, arg2: unknown) => void;
                            setPos: (arg0: number) => void;
                            method_297: (arg0: unknown) => void;
                            method_291: (arg0: Int64Parts | { low: unknown; high: unknown }) => void;
                            method_326: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                        };
                    }
                );
                field_5967!.method_2930();
                field_6011 = field_5997;
            } else {
                field_6011 = field_6008;
                return;
            }
        }
        if (field_6011 === field_5997) {
            if (field_5967!.method_2925() < 1) {
                return;
            }
            var2 = field_5967!.method_2926(1) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            field_5974 = var2.g1();
            field_6011 = field_5998;
            return;
        }
        if (field_6011 === field_6003) {
            if (field_5967!.field_3670 === -2) {
                if (field_5967!.method_2925() < 2) {
                    return;
                }
                var2 = field_5967!.method_2926(2) as {
                    // 780 obf: bootstrap._itl
                    g1: () => number;

                    // 780 obf: bootstrap._ito
                    method_69: () => number;

                    // 780 obf: bootstrap._ivj
                    method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                    // 780 obf: bootstrap._iur
                    method_315: (arg0?: boolean) => string;

                    // 780 obf: bootstrap._itx
                    method_305: () => Int64Parts;

                    // 780 obf: bootstrap._itu
                    g4: () => number;

                    // 780 obf: bootstrap._isi
                    setPos: (arg0: number) => void;

                    // 780 obf: bootstrap._iut
                    method_317: (arg0: unknown) => string;

                    // 780 obf: bootstrap._iuu
                    method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                    // 780 obf: bootstrap._isj
                    getPos: () => number;

                    // 780 obf: bootstrap._its
                    method_303: () => number;

                    // 780 obf: bootstrap._itm
                    method_70: () => number;

                    // 780 obf: bootstrap._itw
                    method_304: () => void;
                };
                var2.setPos(0);
                field_5967!.field_3670 = var2.method_69();
            }
            if (field_5967!.method_2925() < field_5967!.field_3670) {
                return;
            }
            var2 = field_5967!.method_2926(field_5967!.field_3670) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            field_6011 = field_5981;
            method_4719(class_142.field_3614);
            field_5979 = false;
            field_5963.method_3327(ClientState.field_3078);
            field_5963.method_1523().method_3052(true);
            var2.setPos(0);
            field_5963.field_1460.method_3230(
                var2 as {
                    g1: () => number;
                    method_69: () => unknown;
                    method_327: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                    method_315: (arg0?: boolean) => unknown;
                    method_305: () => Int64Parts;
                    g4: () => number;
                    setPos: (arg0: number) => void;
                    method_317: (arg0: unknown) => unknown;
                    method_318: (arg0: unknown, arg1: number, arg2: number) => void;
                    getPos: () => number;
                    method_303: () => unknown;
                    method_70: () => unknown;
                    method_304: () => void;
                },
                field_5967!.field_3670
            );
            if (var2.getPos() !== field_5967!.field_3670) {
                {
                    throw new Error();
                }
            }
            field_5963.field_1689.method_2644().method_2401(field_5963);
            return;
        }
        if (field_6011 === field_5998) {
            if (field_5967!.method_2925() < field_5974) {
                return;
            }
            var2 = field_5967!.method_2926(field_5974) as {
                // 780 obf: bootstrap._itl
                g1: () => number;

                // 780 obf: bootstrap._ito
                method_69: () => number;

                // 780 obf: bootstrap._ivj
                method_327: (arg0: number[] | null, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._iur
                method_315: (arg0?: boolean) => string;

                // 780 obf: bootstrap._itx
                method_305: () => Int64Parts;

                // 780 obf: bootstrap._itu
                g4: () => number;

                // 780 obf: bootstrap._isi
                setPos: (arg0: number) => void;

                // 780 obf: bootstrap._iut
                method_317: (arg0: unknown) => string;

                // 780 obf: bootstrap._iuu
                method_318: (arg0: ArrayBuffer | undefined, arg1: number, arg2: number) => void;

                // 780 obf: bootstrap._isj
                getPos: () => number;

                // 780 obf: bootstrap._its
                method_303: () => number;

                // 780 obf: bootstrap._itm
                method_70: () => number;

                // 780 obf: bootstrap._itw
                method_304: () => void;
            };
            const var39 = (
                class_64 as ((arg0: {
                    field_1457: {
                        // 780 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_3658: { value: unknown };
                            field_2010: { value: { id: number } };
                            field_2011: { value: number };
                            field_2008: { value: { id: number } };
                            field_2007: { value: string };
                            field_3659: { value: unknown };
                            field_3660: { value: unknown };
                            field_3661: { value: string };
                            field_3662: { value: unknown };
                            field_3663: { value: unknown };
                            field_3664: { value: unknown };
                            field_3665: { value: unknown };
                            field_3666: { value: unknown };
                            field_2006: { value: unknown };
                        };
                        // 780 obf: bootstrap._ckw
                        field_3667: {
                            method_3318: () => unknown;
                            method_3319: () => void;
                            method_3320: () =>
                                | { method_3308: () => unknown }
                                | { method_3311: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_779: (arg0: unknown) => unknown };
                            method_3321: () => { method_3308: () => unknown } | { method_3311: () => unknown };
                            method_3322: () => unknown;
                            method_3323: (arg0: {
                                // 780 obf: bootstrap._nwa
                                getWorldID: () => unknown;
                            }) => void;
                            method_3324: () => unknown;
                            method_3325: () => void;
                        };
                        // 780 obf: bootstrap._clm
                        field_2013: { method_3326: () => void; method_3200: () => unknown; method_2633: () => unknown };

                        // 780 obf: bootstrap._cjo
                        method_3327: (arg0: number) => void;
                        // 780 obf: bootstrap._cld
                        field_3529: typeof AccountCreationManager;

                        // 780 obf: bootstrap._cjm
                        getMainState: () => number;
                        // 780 obf: bootstrap._cmj
                        field_3514: typeof ClientWatch;
                        // 780 obf: bootstrap._bk
                        field_266: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 780 obf: bootstrap._cjx
                        method_2625: () => { field_1305: { getValue: () => unknown } } | { method_1324: () => unknown };

                        // 780 obf: bootstrap._cjl
                        method_3330: () => {
                            method_3180: (arg0: {
                                method_288: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_290: (arg0: unknown) => unknown;
                                method_286: (arg0: unknown) => unknown;
                                method_299: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_297: (arg0: unknown) => unknown;
                                method_291: (arg0: unknown) => unknown;
                                method_326: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 780 obf: bootstrap._cjz
                        method_3331: () => { serialize: () => unknown };
                        // 780 obf: bootstrap._ib
                        field_1427: {
                            method_2262: () => {
                                method_2194: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 780 obf: bootstrap._bwp
                        field_1459: { method_3232: () => { method_3332: () => { method_2932: unknown } }; method_1480: () => number };

                        // 780 obf: bootstrap._cjq
                        method_1523: () => { method_3052: (arg0: boolean) => void };
                        // 780 obf: bootstrap._cmm
                        field_1460: {
                            method_3230: (
                                arg0: {
                                    g1: () => number;
                                    method_69: () => unknown;
                                    method_327: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_315: (arg0?: boolean) => unknown;
                                    method_305: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_317: (arg0: unknown) => unknown;
                                    method_318: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_303: () => unknown;
                                    method_70: () => unknown;
                                    method_304: () => void;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 780 obf: bootstrap._cnh
                        field_1689: typeof MainLogicManager;

                        // 780 obf: bootstrap._cjr
                        method_3333: (arg0: {
                            method_3258: (arg0: number) => void;
                            method_3260: (arg0: number) => void;
                            method_3261: (arg0: boolean) => void;
                            method_3266: (arg0: boolean) => void;
                            method_3268: (arg0: boolean) => void;
                            method_3289: (arg0: unknown) => void;
                            method_3276: (arg0: boolean) => void;
                            method_3263: (arg0: unknown) => void;
                            method_3300: (arg0: unknown) => void;
                            method_3280: (arg0: Int64Parts) => void;
                            method_3278: (arg0: boolean) => void;
                            method_3286: (arg0: number) => void;
                            method_3288: (arg0: number) => void;
                            method_3270: (arg0: unknown) => void;
                            method_3272: (arg0: unknown) => void;
                            method_3293: (arg0: unknown) => void;
                            method_3294: (arg0: number) => void;
                            method_3274: (arg0: number) => void;
                            method_3282: (arg0: unknown) => void;
                            method_3284: (arg0: unknown) => void;
                            method_3265: (arg0: boolean) => void;
                            method_2991: (arg0: unknown) => void;
                            method_3299: (arg0: number) => void;
                            method_3297: (arg0: number) => void;
                            method_2680: () => number;
                            method_3146: () => boolean;
                            method_3267: () => unknown;
                            method_3275: () => boolean;
                        }) => void;

                        // 780 obf: bootstrap._cjv
                        method_3334: (arg0: { method_3313: (arg0: boolean) => void; method_3317: (arg0: boolean) => void }) => void;
                        // 780 obf: bootstrap._clq
                        field_3136: typeof ChatHistory;
                        // 780 obf: bootstrap._cly
                        field_3668: typeof class_69;
                        // 780 obf: bootstrap._clv
                        field_3669: typeof class_61;
                        // 780 obf: bootstrap._bo
                        js5ResourceProvider: { method_537: (arg0: unknown) => unknown };
                    };
                }) => class_64) &
                    typeof class_64
            )({
                field_1457: field_5963
            });
            (field_5963.method_3333 as ((arg0: typeof var39) => void) & typeof field_5963.method_3333)(var39);
            const var40 = (
                class_2 as ((arg0: {
                    field_1457: {
                        // 780 obf: bootstrap.clientParameters
                        clientParameters: {
                            field_3658: { value: unknown };
                            field_2010: { value: { id: number } };
                            field_2011: { value: number };
                            field_2008: { value: { id: number } };
                            field_2007: { value: string };
                            field_3659: { value: unknown };
                            field_3660: { value: unknown };
                            field_3661: { value: string };
                            field_3662: { value: unknown };
                            field_3663: { value: unknown };
                            field_3664: { value: unknown };
                            field_3665: { value: unknown };
                            field_3666: { value: unknown };
                            field_2006: { value: unknown };
                        };
                        // 780 obf: bootstrap._ckw
                        field_3667: {
                            method_3318: () => unknown;
                            method_3319: () => void;
                            method_3320: () =>
                                | { method_3308: () => unknown }
                                | { method_3311: () => unknown }
                                | { getWorldID: () => unknown }
                                | { method_779: (arg0: unknown) => unknown };
                            method_3321: () => { method_3308: () => unknown } | { method_3311: () => unknown };
                            method_3322: () => unknown;
                            method_3323: (arg0: {
                                // 780 obf: bootstrap._nwa
                                getWorldID: () => unknown;
                            }) => void;
                            method_3324: () => unknown;
                            method_3325: () => void;
                        };
                        // 780 obf: bootstrap._clm
                        field_2013: { method_3326: () => void; method_3200: () => unknown; method_2633: () => unknown };

                        // 780 obf: bootstrap._cjo
                        method_3327: (arg0: number) => void;
                        // 780 obf: bootstrap._cld
                        field_3529: typeof AccountCreationManager;

                        // 780 obf: bootstrap._cjm
                        getMainState: () => number;
                        // 780 obf: bootstrap._cmj
                        field_3514: typeof ClientWatch;
                        // 780 obf: bootstrap._bk
                        field_266: { getCanvasWidth: () => unknown; getCanvasHeight: () => unknown };

                        // 780 obf: bootstrap._cjx
                        method_2625: () => { field_1305: { getValue: () => unknown } } | { method_1324: () => unknown };

                        // 780 obf: bootstrap._cjl
                        method_3330: () => {
                            method_3180: (arg0: {
                                method_288: (arg0: unknown) => unknown;
                                getPos: () => unknown;
                                method_290: (arg0: unknown) => unknown;
                                method_286: (arg0: unknown) => unknown;
                                method_299: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                                setPos: (arg0: unknown) => unknown;
                                method_297: (arg0: unknown) => unknown;
                                method_291: (arg0: unknown) => unknown;
                                method_326: (arg0: unknown, arg1: unknown, arg2: unknown) => unknown;
                            }) => void;
                        };

                        // 780 obf: bootstrap._cjz
                        method_3331: () => { serialize: () => unknown };
                        // 780 obf: bootstrap._ib
                        field_1427: {
                            method_2262: () => {
                                method_2194: (arg0: Packet | undefined) => { id: number; value: unknown };
                                list: (arg0: number) => unknown;
                            };
                        };
                        // 780 obf: bootstrap._bwp
                        field_1459: { method_3232: () => { method_3332: () => { method_2932: unknown } }; method_1480: () => number };

                        // 780 obf: bootstrap._cjq
                        method_1523: () => { method_3052: (arg0: boolean) => void };
                        // 780 obf: bootstrap._cmm
                        field_1460: {
                            method_3230: (
                                arg0: {
                                    g1: () => number;
                                    method_69: () => unknown;
                                    method_327: (arg0: unknown[] | null, arg1: number, arg2: unknown) => void;
                                    method_315: (arg0?: boolean) => unknown;
                                    method_305: () => Int64Parts;
                                    g4: () => number;
                                    setPos: (arg0: number) => void;
                                    method_317: (arg0: unknown) => unknown;
                                    method_318: (arg0: unknown, arg1: number, arg2: number) => void;
                                    getPos: () => number;
                                    method_303: () => unknown;
                                    method_70: () => unknown;
                                    method_304: () => void;
                                },
                                arg1: number
                            ) => void;
                        };
                        // 780 obf: bootstrap._cnh
                        field_1689: typeof MainLogicManager;

                        // 780 obf: bootstrap._cjr
                        method_3333: (arg0: {
                            method_3258: (arg0: number) => void;
                            method_3260: (arg0: number) => void;
                            method_3261: (arg0: boolean) => void;
                            method_3266: (arg0: boolean) => void;
                            method_3268: (arg0: boolean) => void;
                            method_3289: (arg0: unknown) => void;
                            method_3276: (arg0: boolean) => void;
                            method_3263: (arg0: unknown) => void;
                            method_3300: (arg0: unknown) => void;
                            method_3280: (arg0: Int64Parts) => void;
                            method_3278: (arg0: boolean) => void;
                            method_3286: (arg0: number) => void;
                            method_3288: (arg0: number) => void;
                            method_3270: (arg0: unknown) => void;
                            method_3272: (arg0: unknown) => void;
                            method_3293: (arg0: unknown) => void;
                            method_3294: (arg0: number) => void;
                            method_3274: (arg0: number) => void;
                            method_3282: (arg0: unknown) => void;
                            method_3284: (arg0: unknown) => void;
                            method_3265: (arg0: boolean) => void;
                            method_2991: (arg0: unknown) => void;
                            method_3299: (arg0: number) => void;
                            method_3297: (arg0: number) => void;
                            method_2680: () => number;
                            method_3146: () => boolean;
                            method_3267: () => unknown;
                            method_3275: () => boolean;
                        }) => void;

                        // 780 obf: bootstrap._cjv
                        method_3334: (arg0: { method_3313: (arg0: boolean) => void; method_3317: (arg0: boolean) => void }) => void;
                        // 780 obf: bootstrap._clq
                        field_3136: typeof ChatHistory;
                        // 780 obf: bootstrap._cly
                        field_3668: typeof class_69;
                        // 780 obf: bootstrap._clv
                        field_3669: typeof class_61;
                        // 780 obf: bootstrap._bo
                        js5ResourceProvider: { method_537: (arg0: unknown) => unknown };
                    };
                }) => class_2) &
                    typeof class_2
            )({
                field_1457: field_5963
            });
            if (field_5966 === field_5965) {
                var39.method_3258(var2.g1());
                var39.method_3260(var2.g1());
                var39.method_3261(var2.g1() === 1);
                var39.method_3266(var2.g1() === 1);
                var39.method_3268(var2.g1() === 1);
                var40.method_3313(var2.g1() === 1);
                var39.method_3289(var2.method_69());
                var39.method_3276(var2.g1() === 1);
                var39.method_3263(var2.method_303());
                var40.method_3317(var2.g1() === 1);
                field_5963.clientParameters.field_3666.value = var2.method_315();
            } else {
                var39.method_3258(var2.g1());
                var39.method_3260(var2.g1());
                var39.method_3261(var2.g1() === 1);
                var39.method_3263(var2.method_303());
                var39.method_3300(var2.method_70());
                var39.method_3266(var2.g1() === 1);
                var39.method_3268(var2.g1() === 1);
                const var41 = var2.method_305();
                var39.method_3280(var41);
                var2.method_304();
                const var42 = var2.g1();
                var39.method_3276((var42 & 1) != 0);
                var39.method_3278((var42 & 2) != 0);
                var39.method_3286(var2.g4());
                var39.method_3288(var2.g4());
                var39.method_3270(var2.method_69());
                var39.method_3272(var2.method_69());
                var39.method_3293(var2.method_69());
                var39.method_3294(var2.g4());
                var39.method_3274(var2.g1());
                var39.method_3282(var2.method_69());
                var39.method_3284(var2.method_69());
                var39.method_3265(var2.g1() === 1);
                var39.method_2991(var2.method_315(true));
                var39.method_3299(var2.g1());
                var39.method_3297(var2.g4());
                let var43 = var2.method_69();
                if (var43 === 65535) {
                    var43 = -1;
                }
                const var44 = var2.method_315(true);
                const var45 = field_5963.clientParameters.field_2006.value;
                const var46: {
                    // 780 obf: bootstrap._nwa
                    getWorldID: () => number;
                } = class_68({
                    worldId: var43,
                    field_3655: var44,
                    method_3307: false
                });
                field_5963.field_3667.method_3323(var46);
                if (var45 !== ModeWhere.field_548 && (var45 !== ModeWhere.field_552 || var39.method_2680() < 2)) {
                    if ((field_5963.field_3667.method_3320() as (| { method_3308: () => unknown } | { method_3311: () => unknown } | { getWorldID: () => unknown } | { method_779: (arg0: unknown) => unknown }) & { method_779: (arg0: unknown) => unknown }).method_779(field_5963.field_3667.method_3324())) {
                        field_5963.field_3667.method_3325();
                    }
                }
            }
            field_5963.method_3334(var40);
            if ((var39.method_3146() && !var39.method_3267()) || var39.method_3275()) {
                try {
                    (globalThis as typeof globalThis & { zap: () => void }).zap();
                } catch ($ex_2) {}
            } else {
                try {
                    (globalThis as typeof globalThis & { unzap: () => void }).unzap();
                } catch ($ex_3) {}
            }
            if (field_5963.clientParameters.field_2006.value === ModeWhere.field_555) {
                JavascriptFunction.method_1550(JavascriptFunction.field_1716);
            }
            field_5967!.setTimeout(0);
            field_5977 = field_5963.field_1459.method_1480();
            field_5963.field_3136.method_179();
            field_5963.field_3668.method_179();
            field_5963.field_3669.method_179();
            field_5963.field_1689.method_2643().method_2398(true);
            if (field_5966 === field_5965) {
                field_6011 = field_5981;
                method_4719(class_142.field_3601);
                field_5963.method_3327(ClientState.field_3078);
                return;
            } else {
                field_6011 = field_5981;
                method_4719(class_142.field_3601);
                field_5963.method_3327(ClientState.field_3076);
                return;
            }
        }
    }
}

// 780 obf: bootstrap.bcm.z
method_4708 = () => {
    const var1 = new Packet(518);
    field_5969 = new Array<number>(4);
    field_5969[0] = Math.floor(Math.random() * 99999999);
    field_5969[1] = Math.floor(Math.random() * 99999999);
    field_5969[2] = Math.floor(Math.random() * 99999999);
    field_5969[3] = Math.floor(Math.random() * 99999999);
    var1.method_286(10);
    var1.method_290(field_5969[0]);
    var1.method_290(field_5969[1]);
    var1.method_290(field_5969[2]);
    var1.method_290(field_5969[3]);
    return var1;
};

// 780 obf: bootstrap.bcm.aH
method_4709 = () => {
    const var1 = method_4708();
    var1.method_290(0);
    var1.method_290(0);
    var1.method_297(field_5971);
    var1.method_291(field_6018);
    var1.method_291(field_6019);
    var1.rsaEncrypt(PublicKeys.LOGIN_RSAE, PublicKeys.LOGIN_RSAM);
    return var1;
};

// 780 obf: bootstrap.bcm.aw
method_4710 = (): boolean => {
    let var1 = true;
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_872) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_873) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.JS5_CONFIG) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_874) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_875) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_876) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.JS5_SPRITES) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_877) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_879) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_880) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_882) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_883) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_884) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_885) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_886) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_887) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_888) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_889) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_892) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_893) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_894) === null) {
        var1 = false;
    }
    if (field_5963.js5ResourceProvider.method_537(Js5Archive.field_895) === null) {
        var1 = false;
    }
    return var1;
};

// 780 obf: bootstrap.bcm.d
method_4711 = (arg0): void => {
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_872) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_873) as { method_493: () => unknown }).method_493());
    arg0.method_290(
        (
            field_5963.js5ResourceProvider.method_537(Js5Archive.JS5_CONFIG) as {
                method_493: () => unknown;
            }
        ).method_493()
    );
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_874) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_875) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_876) as { method_493: () => unknown }).method_493());
    arg0.method_290(
        (
            field_5963.js5ResourceProvider.method_537(Js5Archive.JS5_SPRITES) as {
                method_493: () => unknown;
            }
        ).method_493()
    );
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_877) as { method_493: () => unknown }).method_493());
    arg0.method_290(0);
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_879) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_880) as { method_493: () => unknown }).method_493());
    if (!class_66.field_3531) {
        arg0.method_290(0);
    }
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_882) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_883) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_884) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_885) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_886) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_887) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_888) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_889) as { method_493: () => unknown }).method_493());
    arg0.method_290(0);
    arg0.method_290(0);
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_892) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_893) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_894) as { method_493: () => unknown }).method_493());
    arg0.method_290((field_5963.js5ResourceProvider.method_537(Js5Archive.field_895) as { method_493: () => unknown }).method_493());
    arg0.method_290(0);
    arg0.method_290(0);
    arg0.method_290(0);
    arg0.method_290(0);
    arg0.method_290(0);
    arg0.method_290(0);
};
