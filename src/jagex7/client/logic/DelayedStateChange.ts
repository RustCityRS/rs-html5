import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import type { ConfigProvider } from '../config/ConfigProvider';
import type { InterfaceManager } from '../interface/InterfaceManager';
import type { MinimapOverlay } from '../draw/MinimapOverlay';
import { LinkedList } from '../../datastructure/LinkedList';
import { ComponentType } from '../../game/runetek5/config/iftype/ComponentType';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ClientState } from '../ClientState';

// 783 obf: bootstrap.bzr.b
type DelayedStateChangeBInstance = DelayedStateChangeBInstanceImpl;
// 783 obf: bootstrap.bzr.Y
let method_4599: (arg0: number | undefined, arg1: number | undefined) => void;
// 783 obf: bootstrap.bzr.C
let method_4600: (arg0: {
    // 783 obf: bootstrap._kyw
    field_3196: unknown;
    // 783 obf: bootstrap.type
    type: number;
    // 783 obf: bootstrap._jac
    field_1779: number;
    // 783 obf: bootstrap.value
    value: number;
    // 783 obf: bootstrap._kyp
    field_3197: number;
    // 783 obf: bootstrap._kyr
    field_3198: number;
    // 783 obf: bootstrap._kys
    field_3199: boolean;
    // 783 obf: bootstrap._kyu
    field_3200: boolean;
}) => void;

// 783 obf: bootstrap.bzr.ad
const field_5706 = 1;
// 783 obf: bootstrap.bzr.o
const field_5707 = 2;
// 783 obf: bootstrap.bzr.V
const field_5708 = 3;
// 783 obf: bootstrap.bzr.ag
const field_5709 = 4;
// 783 obf: bootstrap.bzr.n
const field_5710 = 5;
// 783 obf: bootstrap.bzr.e
const field_5711 = 6;
// 783 obf: bootstrap.bzr.d
const field_5712 = 7;
// 783 obf: bootstrap.bzr.G
const field_5713 = 8;
// 783 obf: bootstrap.bzr.q
const field_5714 = 9;
// 783 obf: bootstrap.bzr.ah
const field_5715 = 10;
// 783 obf: bootstrap.bzr.k
const field_5716 = 11;
// 783 obf: bootstrap.bzr.h
const field_5717 = 12;
// 783 obf: bootstrap.bzr.c
const field_5718 = 13;
// 783 obf: bootstrap.bzr.P
const field_5719 = 14;
// 783 obf: bootstrap.bzr.s
const field_5720 = 15;
// 783 obf: bootstrap.bzr.M
const field_5721 = 16;
// 783 obf: bootstrap.bzr.a
const field_5722 = 17;
// 783 obf: bootstrap.bzr.m
const field_5723 = 18;
// 783 obf: bootstrap.bzr.f
const field_5724 = 19;
// 783 obf: bootstrap.bzr.i
const field_5725 = 20;
// 783 obf: bootstrap.bzr.Q
const field_5726 = 21;
// 783 obf: bootstrap.bzr.ab
const field_5727 = 500;
// 783 obf: bootstrap.bzr.af
let field_5728: {
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2620: () => ServerConnection;
    };
    // 783 obf: bootstrap._ie
    field_2052: typeof ConfigProvider;
    // 783 obf: bootstrap._bwm
    field_1693: { method_1913: () => { method_2312: (arg0: unknown, arg1: number) => void } | { method_1885: (arg0: unknown) => unknown } };
    // 783 obf: bootstrap._ckj
    field_1694: typeof InterfaceManager;
    // 783 obf: bootstrap._cmr
    field_3051: typeof MinimapOverlay;
};
// 783 obf: bootstrap.bzr.g
let field_5729 = 0;

// 783 obf: bootstrap.bzr.ac
let field_5731 = false;
// 783 obf: bootstrap.bzr.O
const field_5732 = new LinkedList();
// 783 obf: bootstrap.bzr.r
const field_5733 = new LinkedList();
// 783 obf: bootstrap.bzr.u
const field_5734 = new Array<(DelayedStateChangeBInstance | undefined)[]>(25);

// 783 obf: bootstrap.bzr.Y
method_4599 = (arg0: number | undefined, arg1: number | undefined): void => {
    if (arg1 !== ClientState.field_3068 && arg0 !== ClientState.field_3068) {
        field_5732.method_388();
        field_5733.method_388();
        for (let var1 = 0; var1 < field_5734.length; var1++) {
            (field_5734[var1] as (DelayedStateChangeBInstance | undefined)[] | Record<number, DelayedStateChangeBInstance | undefined>) =
                {};
        }
        field_5729 = 0;
        field_5731 = false;
    }
};

// 783 obf: bootstrap.bzr.C
method_4600 = (arg0): void => {
    let var1 = true;
    if (arg0.field_3196) {
        if (arg0.type === field_5706) {
            const var2: unknown = field_5728.field_2052.method_1884(VarDomainType.field_1817, arg0.field_1779);
            (
                field_5728.field_1693.method_1913() as (
                    { method_2312: (arg0: unknown, arg1: number) => void } | { method_1885: (arg0: unknown) => unknown }
                ) & {
                    method_2312: (arg0: unknown, arg1: number) => void;
                }
            ).method_2312(var2, arg0.value);
            field_5728.field_1694.method_2802(arg0.field_1779);
        } else if (arg0.type === field_5707) {
            const var3: unknown = field_5728.field_2052.method_1884(VarDomainType.field_1817, arg0.field_1779);
            (
                field_5728.field_1693.method_1913() as (
                    { method_2312: (arg0: unknown, arg1: number) => void } | { method_1885: (arg0: unknown) => unknown }
                ) & {
                    method_2312: (arg0: unknown, arg1: number) => void;
                }
            ).method_2312(var3, arg0.value);
            field_5728.field_1694.method_2803(arg0.field_1779);
        } else if (arg0.type === field_5708) {
            const var4 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var4 === null) {
                var1 = false;
            } else {
                var4.method_268(arg0.value);
            }
        } else if (arg0.type === field_5711) {
            const var5 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var5 === null) {
                var1 = false;
            } else {
                var5.method_230(arg0.value);
            }
        } else if (arg0.type === field_5712) {
            const var6 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var6 === null) {
                var1 = false;
            } else {
                var6.method_220(arg0.value);
            }
        } else if (arg0.type === field_5718) {
            const var7 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var7 === null) {
                var1 = false;
            } else {
                var7.method_271(arg0.value);
            }
        } else if (arg0.type === field_5719) {
            field_5728.field_3051.method_2596(arg0.value, arg0.field_3197, true);
        } else if (arg0.type === field_5709) {
            const var8 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var8 === null) {
                var1 = false;
            } else {
                var8.method_2823(arg0.value);
                if (arg0.field_3197 !== undefined) {
                    var8.method_2824(arg0.field_3197);
                }
                if (arg0.field_3198 !== undefined) {
                    var8.method_2825(arg0.field_3198);
                }
                var8.method_2826(undefined);
            }
        } else if (arg0.type === field_5710) {
            const var9 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var9 === null) {
                var1 = false;
            } else {
                var9.method_2827(arg0.value);
            }
        } else if (arg0.type === field_5713) {
            const var10 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var10 === null) {
                var1 = false;
            } else {
                const var11: number[] = var10.method_2828();
                var11[0] = arg0.value;
                var11[1] = arg0.field_3197;
                var10.method_2829(arg0.field_3198);
                if (var10.method_270() !== -1) {
                    if (var10.method_2830() > 0) {
                        var10.method_2829((var10.method_2831() * 32) / var10.method_2830());
                    } else if (var10.getDataWidth() > 0) {
                        var10.method_2829((var10.method_2831() * 32) / var10.getDataWidth());
                    }
                }
            }
        } else if (arg0.type === field_5715) {
            const var12 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var12 === null) {
                var1 = false;
            } else {
                const var13 = var12.method_2832();
                var13[0] = arg0.value;
                var13[1] = arg0.field_3197;
                const var14: number[] = var12.method_2828();
                var14[2] = arg0.field_3198;
            }
        } else if (arg0.type === field_5716) {
            const var15 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var15 === null) {
                var1 = false;
            } else {
                var15.method_204(0);
                var15.setCurrentX(arg0.value);
                var15.method_211(arg0.value);
                var15.method_206(0);
                var15.setCurrentY(arg0.field_3197);
                var15.method_212(arg0.field_3197);
            }
        } else if (arg0.type === field_5714) {
            const var16 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var16 === null) {
                var1 = false;
            } else {
                var16.method_2833(arg0.value);
                var16.method_2834(arg0.field_3197);
            }
        } else if (arg0.type === field_5717) {
            const var17 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var17 === null) {
                var1 = false;
            } else if (var17.method_199() === ComponentType.field_72) {
                let var18 = arg0.value;
                if (var18 > var17.method_282() - var17.getCurrentHeight()) {
                    var18 = var17.method_282() - var17.getCurrentHeight();
                }
                if (var18 < 0) {
                    var18 = 0;
                }
                if (var17.method_273() !== var18) {
                    var17.method_279(var18);
                }
            }
        } else if (arg0.type === field_5720) {
            const var19 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var19 === null) {
                var1 = false;
            } else if (var19.method_199() === ComponentType.field_74) {
                const var20 = arg0.value;
                var19.method_2835(var20);
            }
        } else if (arg0.type === field_5721) {
            const var21 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var21 === null) {
                var1 = false;
            } else if (var21.method_199() === ComponentType.field_75 || var21.method_199() === ComponentType.field_74) {
                const var22 = arg0.value;
                var21.method_2836(var22);
            }
        } else if (arg0.type === field_5723) {
            const var23 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var23 === null) {
                var1 = false;
            } else if (var23.method_199() === ComponentType.field_76) {
                const var24 = arg0.value;
                const var25 = arg0.field_3197;
                var23.method_2837(var24, var25);
            }
        } else if (arg0.type === field_5722) {
            const var26 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var26 === null) {
                var1 = false;
            } else if (var26.method_199() === ComponentType.field_76) {
                const var27 = arg0.value;
                const var28 = arg0.field_3197;
                var26.method_2838(var27, var28);
            }
        } else if (arg0.type === field_5724) {
            const var29 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var29 === null) {
                var1 = false;
            } else if (var29.method_199() === ComponentType.field_74) {
                const var30 = arg0.value;
                var29.method_2839(var30);
            }
        } else if (arg0.type === field_5726) {
            const var31 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var31 === null) {
                var1 = false;
            } else if (var31.method_199() === ComponentType.field_74) {
                const var32 = arg0.value;
                var31.method_2840(var32);
            }
        } else if (arg0.type === field_5725) {
            const var33 = field_5728.field_1694.method_2435().getStaticComponent(arg0.field_1779) as {
                // 783 obf: bootstrap._hhx
                method_268: (arg0: number) => void;

                // 783 obf: bootstrap._hfn
                method_230: (arg0: number) => void;

                // 783 obf: bootstrap._hex
                method_220: (arg0: number) => void;

                // 783 obf: bootstrap._hic
                method_271: (arg0: number) => void;

                // 783 obf: bootstrap._ugs
                method_2823: (arg0: number) => void;

                // 783 obf: bootstrap._ugq
                method_2824: (arg0: number) => void;

                // 783 obf: bootstrap._ugv
                method_2825: (arg0: number) => void;

                // 783 obf: bootstrap._uij
                method_2826: (arg0: number | undefined) => void;

                // 783 obf: bootstrap._uil
                method_2827: (arg0: number) => void;

                // 783 obf: bootstrap._ugz
                method_2828: () => number[];

                // 783 obf: bootstrap._uhc
                method_2829: (arg0: number) => void;

                // 783 obf: bootstrap._hia
                method_270: () => number;

                // 783 obf: bootstrap._uhh
                method_2830: () => number;

                // 783 obf: bootstrap._uha
                method_2831: () => number;

                // 783 obf: bootstrap._hec
                getDataWidth: () => number;

                // 783 obf: bootstrap._uio
                method_2832: () => number[];

                // 783 obf: bootstrap._hdn
                method_204: (arg0: number) => void;

                // 783 obf: bootstrap._hep
                setCurrentX: (arg0: number) => void;

                // 783 obf: bootstrap._hdy
                method_211: (arg0: number) => void;

                // 783 obf: bootstrap._hdp
                method_206: (arg0: number) => void;

                // 783 obf: bootstrap._her
                setCurrentY: (arg0: number) => void;

                // 783 obf: bootstrap._heb
                method_212: (arg0: number) => void;

                // 783 obf: bootstrap._jst
                method_2833: (arg0: number) => void;

                // 783 obf: bootstrap._jsv
                method_2834: (arg0: number) => void;

                // 783 obf: bootstrap._bfk
                method_199: () => number;

                // 783 obf: bootstrap._kar
                method_282: () => number;

                // 783 obf: bootstrap._heu
                getCurrentHeight: () => number;

                // 783 obf: bootstrap._hig
                method_273: () => number;

                // 783 obf: bootstrap._kan
                method_279: (arg0: number) => void;

                // 783 obf: bootstrap._mfg
                method_2835: (arg0: number) => void;

                // 783 obf: bootstrap._juc
                method_2836: (arg0: number) => void;

                // 783 obf: bootstrap._uhs
                method_2837: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._uhr
                method_2838: (arg0: number, arg1: number) => void;

                // 783 obf: bootstrap._mfj
                method_2839: (arg0: number) => void;

                // 783 obf: bootstrap._mgc
                method_2840: (arg0: number) => void;

                // 783 obf: bootstrap._jsr
                method_2841: (arg0: number) => void;
            };
            if (var33 === null) {
                var1 = false;
            } else {
                const var34 = arg0.value;
                var33.method_2841(var34);
            }
        }
    }
    if (var1) {
        if (arg0.field_3199) {
            (field_5733.unlink as ((arg0_2: typeof arg0) => void) & typeof field_5733.unlink)(arg0);
            arg0.field_3199 = false;
        }
        if (arg0.field_3200) {
            (field_5732.unlink as ((arg0_2: typeof arg0) => void) & typeof field_5732.unlink)(arg0);
            arg0.field_3200 = false;
        }
        field_5734[arg0.type][arg0.field_1779] = undefined;
    }
};
// 783 obf: bootstrap.bzr.t
let field_5735 = false;

// 783 obf: bootstrap.bzr.j
const method_4602 = (arg0: number, arg1: number) => {
    field_5735 = false;
    let var1 = field_5734[arg0][arg1];
    if (var1 === undefined) {
        var1 = new DelayedStateChangeBInstanceImpl(arg0, arg1);
        field_5734[arg0][arg1] = var1;
        field_5735 = true;
    }
    return var1;
};
// 783 obf: bootstrap.bzr.b
class DelayedStateChangeBInstanceImpl {
    // 783 obf: bootstrap.bzr.b.type
    type: number;
    // 783 obf: bootstrap.bzr.b._jac
    readonly field_1779: number;
    // 783 obf: bootstrap.bzr.b._kys
    field_3199: boolean;
    // 783 obf: bootstrap.bzr.b._kyu
    field_3200: boolean;
    // 783 obf: bootstrap.bzr.b.setTime
    setTime: number | undefined;
    // 783 obf: bootstrap.bzr.b._kyw
    field_3196: boolean;

    // 783 obf: bootstrap.bzr.b.<init>
    constructor(arg0: number, arg1: number) {
        this.type = arg0;
        this.field_1779 = arg1;
        this.field_3199 = false;
        this.field_3200 = false;
        this.setTime = undefined;
        this.field_3196 = false;
    }

    // 783 obf: bootstrap.bzr.b._kyx
    method_2842(): void;
    method_2842(this: DelayedStateChangeBInstance): void {
        this.setTime = Date.now() + field_5727;
        if (this.field_3199) {
            (field_5733.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5733.unlink)(this);
            this.field_3199 = false;
        }
        if (this.field_3200) {
            (field_5732.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5732.unlink)(this);
            this.field_3200 = false;
        }
        (field_5733.method_426 as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5733.method_426)(this);
        this.field_3199 = true;
    }

    // 783 obf: bootstrap.bzr.b._kza
    method_2843(): void;
    method_2843(this: DelayedStateChangeBInstance): void {
        this.field_3196 = true;
        if (this.setTime === undefined) {
            if (this.field_3199) {
                (field_5733.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5733.unlink)(this);
                this.field_3199 = false;
            }
            if (this.field_3200) {
                (field_5732.unlink as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5732.unlink)(this);
                this.field_3200 = false;
            }
            (field_5732.method_426 as ((arg0: DelayedStateChangeBInstance) => void) & typeof field_5732.method_426)(this);
            this.field_3200 = true;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.bzr.aa
// 783 obf: bootstrap.bzr
export class DelayedStateChange {
    private constructor() {}

    // 783 obf: bootstrap.bzr._kym
    static method_2804(): number {
        return field_5729;
    }

    // 783 obf: bootstrap.bzr._kyn
    static method_1909(): void {
        field_5729++;
        field_5731 = true;
    }

    // 783 obf: bootstrap.bzr._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2620: () => ServerConnection;
        };
        // 783 obf: bootstrap._ie
        field_2052: typeof ConfigProvider;
        // 783 obf: bootstrap._bwm
        field_1693: {
            method_1913: () => { method_2312: (arg0: unknown, arg1: number) => void } | { method_1885: (arg0: unknown) => unknown };
        };
        // 783 obf: bootstrap._ckj
        field_1694: typeof InterfaceManager;
        // 783 obf: bootstrap._cmr
        field_3051: typeof MinimapOverlay;
    }): void {
        field_5728 = arg0;
        method_4599(undefined, undefined);
    }

    // 783 obf: bootstrap.bzr._cag
    static method_2501: (arg0: number | undefined, arg1: number | undefined) => void = method_4599;

    // 783 obf: bootstrap.bzr._rq
    // 783 obf: bootstrap.bzr.E
    static method_698(): void {
        for (
            let var1 = field_5732.method_386() as {
                // 783 obf: bootstrap.setTime
                setTime: number;
                // 783 obf: bootstrap._kyw
                field_3196: unknown;
                // 783 obf: bootstrap.type
                type: number;
                // 783 obf: bootstrap._jac
                field_1779: number;
                // 783 obf: bootstrap.value
                value: number;
                // 783 obf: bootstrap._kyp
                field_3197: number;
                // 783 obf: bootstrap._kyr
                field_3198: number;
                // 783 obf: bootstrap._kys
                field_3199: boolean;
                // 783 obf: bootstrap._kyu
                field_3200: boolean;
            };
            var1 !== null;
            var1 = field_5732.method_387() as {
                // 783 obf: bootstrap.setTime
                setTime: number;
                // 783 obf: bootstrap._kyw
                field_3196: unknown;
                // 783 obf: bootstrap.type
                type: number;
                // 783 obf: bootstrap._jac
                field_1779: number;
                // 783 obf: bootstrap.value
                value: number;
                // 783 obf: bootstrap._kyp
                field_3197: number;
                // 783 obf: bootstrap._kyr
                field_3198: number;
                // 783 obf: bootstrap._kys
                field_3199: boolean;
                // 783 obf: bootstrap._kyu
                field_3200: boolean;
            }
        ) {
            method_4600(var1);
        }
        const var2 = Date.now();
        for (
            let var3 = field_5733.method_386() as {
                // 783 obf: bootstrap.setTime
                setTime: number;
                // 783 obf: bootstrap._kyw
                field_3196: unknown;
                // 783 obf: bootstrap.type
                type: number;
                // 783 obf: bootstrap._jac
                field_1779: number;
                // 783 obf: bootstrap.value
                value: number;
                // 783 obf: bootstrap._kyp
                field_3197: number;
                // 783 obf: bootstrap._kyr
                field_3198: number;
                // 783 obf: bootstrap._kys
                field_3199: boolean;
                // 783 obf: bootstrap._kyu
                field_3200: boolean;
            };
            var3 !== null;
            var3 = field_5733.method_387() as {
                // 783 obf: bootstrap.setTime
                setTime: number;
                // 783 obf: bootstrap._kyw
                field_3196: unknown;
                // 783 obf: bootstrap.type
                type: number;
                // 783 obf: bootstrap._jac
                field_1779: number;
                // 783 obf: bootstrap.value
                value: number;
                // 783 obf: bootstrap._kyp
                field_3197: number;
                // 783 obf: bootstrap._kyr
                field_3198: number;
                // 783 obf: bootstrap._kys
                field_3199: boolean;
                // 783 obf: bootstrap._kyu
                field_3200: boolean;
            }
        ) {
            if (var3.setTime <= var2) {
                method_4600(var3);
            }
        }
        if (field_5731) {
            const var4 = field_5728.field_2649.method_2620();
            if (var4 !== undefined) {
                const var5 = var4.method_2172(ClientProt.field_2437);
                var5.packet.method_458(field_5729);
                var4.method_2173(var5);
                field_5731 = false;
            }
        }
    }

    // 783 obf: bootstrap.bzr._kzc
    // 783 obf: bootstrap.bzr.T
    static method_1910(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._bev
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_4602(field_5706, arg1.getID()) as ReturnType<typeof method_4602> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr._kze
    // 783 obf: bootstrap.bzr.R
    static method_1911(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._gy
            method_2310: () => unknown;

            // 783 obf: bootstrap._hf
            method_2311: (arg0: unknown, arg1: unknown) => unknown;
        },
        arg2: unknown
    ): void {
        const var1 = method_4602(field_5706, (arg1.method_2310() as { getID: () => number }).getID()) as ReturnType<typeof method_4602> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_2843();
            if (field_5735) {
                var1.value = (
                    field_5728.field_1693.method_1913() as (
                        { method_2312: (arg0: unknown, arg1: number) => void } | { method_1885: (arg0: unknown) => unknown }
                    ) & {
                        method_1885: (arg0: unknown) => unknown;
                    }
                ).method_1885(arg1.method_2310());
            }
            var1.value = arg1.method_2311(var1.value, arg2);
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr._kzg
    // 783 obf: bootstrap.bzr.N
    static method_1912(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._bev
            getID: () => number;
        },
        arg2: unknown
    ): void {
        const var1 = method_4602(field_5707, arg1.getID()) as ReturnType<typeof method_4602> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr._kzh
    // 783 obf: bootstrap.bzr.L
    static method_2805(arg0: boolean, arg1: number, arg2: string): void {
        const var1 = method_4602(field_5708, arg1) as ReturnType<typeof method_4602> & {
            value: string;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr._kzi
    // 783 obf: bootstrap.bzr.K
    static method_2806(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4602(field_5711, arg1) as ReturnType<typeof method_4602> & {
            value: number;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr._kzj
    // 783 obf: bootstrap.bzr.J
    static method_2807(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_4602(field_5712, arg1) as ReturnType<typeof method_4602> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr._kzk
    static method_2808(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4602(field_5718, arg1) as ReturnType<typeof method_4602> & {
            value: number;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr._kzm
    static method_2597(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4602(field_5719, 0) as ReturnType<typeof method_4602> & {
            value: number;
            field_3197: number;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg1;
            var1.field_3197 = arg2;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.H
    // 783 obf: bootstrap.bzr._kzn
    static method_2809(arg0: boolean, arg1: number, arg2: number, arg3: unknown, arg4: number): void {
        const var1 = method_4602(field_5709, arg1) as ReturnType<typeof method_4602> & {
            value: unknown;
            field_3197: number;
            field_3198: number;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg3;
            var1.field_3197 = arg2;
            var1.field_3198 = arg4;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.F
    // 783 obf: bootstrap.bzr._kzp
    static method_2810(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4602(field_5717, arg1) as ReturnType<typeof method_4602> & {
            value: number;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.D
    // 783 obf: bootstrap.bzr._kzq
    static method_2811(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4602(field_5710, arg1) as ReturnType<typeof method_4602> & {
            value: number;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.B
    // 783 obf: bootstrap.bzr._kzs
    static method_2812(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_4602(field_5713, arg1) as ReturnType<typeof method_4602> & {
            value: unknown;
            field_3197: unknown;
            field_3198: unknown;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
            var1.field_3197 = arg3;
            var1.field_3198 = arg4;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.A
    // 783 obf: bootstrap.bzr._kzt
    static method_2813(arg0: boolean, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown): void {
        const var1 = method_4602(field_5715, arg1) as ReturnType<typeof method_4602> & {
            value: unknown;
            field_3197: unknown;
            field_3198: unknown;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
            var1.field_3197 = arg3;
            var1.field_3198 = arg4;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.z
    // 783 obf: bootstrap.bzr._kzv
    static method_2814(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_4602(field_5716, arg1) as ReturnType<typeof method_4602> & {
            value: number;
            field_3197: number;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
            var1.field_3197 = arg3;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.y
    // 783 obf: bootstrap.bzr._kzw
    static method_2815(arg0: boolean, arg1: number, arg2: number, arg3: number): void {
        const var1 = method_4602(field_5714, arg1) as ReturnType<typeof method_4602> & {
            value: number;
            field_3197: number;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
            var1.field_3197 = arg3;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.x
    // 783 obf: bootstrap.bzr._kzy
    static method_2816(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4602(field_5720, arg1) as ReturnType<typeof method_4602> & {
            value: number;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.v
    // 783 obf: bootstrap.bzr._kzz
    static method_2817(arg0: unknown, arg1: number, arg2: unknown): void {
        const var1 = method_4602(field_5724, arg1) as ReturnType<typeof method_4602> & {
            value: unknown;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.Z
    // 783 obf: bootstrap.bzr._lab
    static method_2818(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_4602(field_5723, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_4602> & {
            value: number;
            field_3197: number;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg3;
            var1.field_3197 = arg4;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.X
    // 783 obf: bootstrap.bzr._lac
    static method_2819(arg0: boolean, arg1: number, arg2: number, arg3: number, arg4: number): void {
        const var1 = method_4602(field_5722, (arg2 * Math.pow(2, 32)) | arg1) as ReturnType<typeof method_4602> & {
            value: number;
            field_3197: number;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg3;
            var1.field_3197 = arg4;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.W
    // 783 obf: bootstrap.bzr._lae
    static method_2820(arg0: boolean, arg1: number, arg2: number): void {
        const var1 = method_4602(field_5721, arg1) as ReturnType<typeof method_4602> & {
            value: number;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.U
    // 783 obf: bootstrap.bzr._laf
    static method_2821(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_4602(field_5726, arg1) as ReturnType<typeof method_4602> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
        } else {
            var1.method_2842();
        }
    }

    // 783 obf: bootstrap.bzr.S
    // 783 obf: bootstrap.bzr._lag
    static method_2822(arg0: boolean, arg1: number, arg2: boolean): void {
        const var1 = method_4602(field_5725, arg1) as ReturnType<typeof method_4602> & {
            value: boolean;
        };
        if (arg0) {
            var1.method_2843();
            var1.value = arg2;
        } else {
            var1.method_2842();
        }
    }
}
