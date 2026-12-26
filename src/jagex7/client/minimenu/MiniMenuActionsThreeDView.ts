import type { InterfaceManager } from '../interface/InterfaceManager';
import type { MinimapOverlay } from '../draw/MinimapOverlay';
import type { Packet } from '../../bytepacking/Packet';
import type { MiniMenuEntry } from './MiniMenuEntry';
import { MapConstants } from '../../constants/MapConstants';
import { TargetMask } from '../../game/runetek5/config/iftype/componentproperties/TargetMask';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { MiniMenuAction } from './MiniMenuAction';

// 783 obf: bootstrap.lp.m
let method_4566: (
    arg0: number,
    arg1: number,
    arg2: number
) => {
    // 783 obf: bootstrap._eci
    packet: Packet;
} | null;
// 783 obf: bootstrap.lp.j
let method_4567: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 783 obf: bootstrap.lp.d
let method_4568: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 783 obf: bootstrap.lp.i
let method_4569: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 783 obf: bootstrap.lp.h
let method_4570: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 783 obf: bootstrap.lp.f
let method_4571: (arg0: unknown) => void;
// 783 obf: bootstrap.lp.a
let method_4572: (
    arg0: { method_2377: () => string },
    arg1: {
        // 783 obf: bootstrap._myt
        field_3052: string;
    }
) => boolean;
// 783 obf: bootstrap.lp.c
let method_4573: (arg0: unknown, arg1: MiniMenuEntry) => void;

// 783 obf: bootstrap.lp.k
let field_5625: {
    // 783 obf: bootstrap._cjd
    method_1744: () =>
        | { method_1748: () => { method_1628: () => unknown; method_745: (arg0: unknown) => unknown } }
        | { method_2249: () => number }
        | { method_2373: () => unknown };
    // 783 obf: bootstrap._cmw
    field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    // 783 obf: bootstrap._clb
    field_2649: {
        method_2258: () =>
            | { method_2173: (arg0: { packet: unknown } | null) => void }
            | { method_2172: (arg0: unknown) => unknown }
            | { method_2172: (arg0: unknown) => { packet: unknown } }
            | { method_2173: (arg0: { packet: unknown }) => void };
    };
    // 783 obf: bootstrap._cmr
    field_3051: typeof MinimapOverlay;
    // 783 obf: bootstrap._cmp
    field_2236: { method_2597: (arg0: boolean) => void };
    // 783 obf: bootstrap._ckj
    field_1694: typeof InterfaceManager;
    // 783 obf: bootstrap._clx
    field_2702: {
        method_2502: (
            arg0: (
                arg0: { method_2377: () => unknown },
                arg1: {
                    // 783 obf: bootstrap._myt
                    field_3052: string;
                }
            ) => boolean,
            arg1: {
                // 783 obf: bootstrap._myt
                field_3052: string;
            }
        ) => { method_2373: () => unknown };
        method_1748: (arg0: unknown) => { method_745: (arg0: Float32Array) => void };
    };
    // 783 obf: bootstrap._of
    field_2840: { method_2603: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
};
// 783 obf: bootstrap.lp.g
const field_5626 = new Float32Array(3);

// 783 obf: bootstrap.bgl._mqg._bbq
(
    MiniMenuAction.field_1740 as { id: number } & {
        execute: (arg0: { method_2604: () => number; method_2609: () => unknown; method_2605: () => number }) => void;
    }
).execute = (arg0): void => {
    const var1 = (
        field_5625.method_1744() as (
            | { method_1748: () => { method_1628: () => unknown; method_745: (arg0: unknown) => unknown } }
            | { method_2249: () => number }
            | { method_2373: () => unknown }
        ) & { method_1748: () => unknown }
    ).method_1748();
    if (var1 !== undefined) {
        if ((field_5625.method_1744() as (| { method_1748: () => { method_1628: () => unknown; method_745: (arg0: unknown) => unknown } } | { method_2249: () => number } | { method_2373: () => unknown }) & { method_2249: () => number }).method_2249() > 0 && Keyboard.method_322() && Keyboard.method_320()) {
            field_5625.field_3050.method_2262(
                (var1 as typeof var1 & { method_1628: () => unknown }).method_1628(),
                arg0.method_2604(),
                arg0.method_2609()
            );
        } else {
            const var2 = (
                method_4566 as ((
                    arg0: number,
                    arg1: unknown,
                    arg2: number
                ) => {
                    // 783 obf: bootstrap._eci
                    packet: Packet;
                } | null) &
                    typeof method_4566
            )(arg0.method_2604(), arg0.method_2609(), arg0.method_2605());
            if (arg0.method_2605() === 1) {
                var2!.packet.method_454(-1);
                var2!.packet.method_454(-1);
                var2!.packet.method_456(0);
                var2!.packet.method_454(57);
                var2!.packet.method_454(0);
                var2!.packet.method_454(0);
                var2!.packet.method_454(89);
                (var1 as typeof var1 & { method_745: (arg0: Float32Array<ArrayBuffer>) => void }).method_745(field_5626);
                var2!.packet.method_456(field_5626[0]);
                var2!.packet.method_456(field_5626[1]);
                var2!.packet.method_454(63);
            }
            (
                field_5625.field_2649.method_2258() as (
                    | { method_2173: (arg0: { packet: unknown } | null) => void }
                    | { method_2172: (arg0: unknown) => unknown }
                    | { method_2172: (arg0: unknown) => { packet: unknown } }
                    | { method_2173: (arg0: { packet: unknown }) => void }
                ) & {
                    method_2173: (
                        arg0: {
                            // 783 obf: bootstrap._eci
                            packet: Packet;
                        } | null
                    ) => void;
                }
            ).method_2173(var2);
        }
    }
};

// 783 obf: bootstrap.lp.m
method_4566 = (arg0: number, arg1: number, arg2: number) => {
    let var1: {
        // 783 obf: bootstrap._eci
        packet: Packet;
    } | null = null;
    const var2 = field_5625.field_2649.method_2258();
    if (arg2 === 0) {
        var1 = (
            var2 as typeof var2 & {
                method_2172: (arg0: { field_2066: number; field_2067: number }) => {
                    // 783 obf: bootstrap._eci
                    packet: Packet;
                } | null;
            }
        ).method_2172(ClientProt.field_2456);
    } else if (arg2 === 1) {
        var1 = (
            var2 as typeof var2 & {
                method_2172: (arg0: { field_2066: number; field_2067: number }) => {
                    // 783 obf: bootstrap._eci
                    packet: Packet;
                } | null;
            }
        ).method_2172(ClientProt.field_2448);
    }

    var1!.packet.method_496(Keyboard.method_322() ? 1 : 0);
    var1!.packet.method_504(arg0);
    var1!.packet.method_456(arg1);
    field_5625.field_3051.method_2596(arg0 * MapConstants.field_1586, arg1 * MapConstants.field_1586, false);
    field_5625.field_2236.method_2597(false);
    return var1;
};

// 783 obf: bootstrap.bgl._cfw._bbq
(MiniMenuAction.field_2752 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4567(ClientProt.field_2408, arg0);
};

// 783 obf: bootstrap.bgl._cfx._bbq
(MiniMenuAction.field_2753 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4567(ClientProt.field_2409, arg0);
};

// 783 obf: bootstrap.bgl._cfy._bbq
(MiniMenuAction.field_2754 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4567(ClientProt.field_2410, arg0);
};

// 783 obf: bootstrap.bgl._cga._bbq
(MiniMenuAction.field_2755 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4567(ClientProt.field_2411, arg0);
};

// 783 obf: bootstrap.bgl._cgc._bbq
(MiniMenuAction.field_2784 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4567(ClientProt.field_2412, arg0);
};

// 783 obf: bootstrap.bgl._cge._bbq
(MiniMenuAction.field_2785 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4567(ClientProt.field_2413, arg0);
};

// 783 obf: bootstrap.bgl._mpy._bbq
(MiniMenuAction.field_2751 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4567(ClientProt.field_2414, arg0);
};

// 783 obf: bootstrap.lp.j
method_4567 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5625.field_2649.method_2258();
    const var2 = (var1 as typeof var1 & { method_2172: (arg0: unknown) => unknown }).method_2172(arg0);
    if (arg0 === ClientProt.field_2414) {
        (var2 as { packet: { method_504: (arg0: unknown) => void } }).packet.method_504(arg1.method_2609());
        (var2 as { packet: { method_504: (arg0: unknown) => void } }).packet.method_504(field_5625.field_1694.method_2598());
        (var2 as { packet: { method_506: (arg0: unknown) => void } }).packet.method_506(field_5625.field_1694.method_2599());
        (var2 as { packet: { method_458: (arg0: unknown) => void } }).packet.method_458(arg1.method_2605());
        (var2 as { packet: { method_523: (arg0: unknown) => void } }).packet.method_523(field_5625.field_1694.method_2600());
        (var2 as { packet: { method_506: (arg0: unknown) => void } }).packet.method_506(arg1.method_2604());
        (var2 as { packet: { method_454: (arg0: number) => void } }).packet.method_454(Keyboard.method_322() ? 1 : 0);
    } else {
        (var2 as { packet: { method_456: (arg0: unknown) => void } }).packet.method_456(arg1.method_2604());
        (var2 as { packet: { method_522: (arg0: unknown) => void } }).packet.method_522(arg1.method_2605());
        (var2 as { packet: { method_496: (arg0: number) => void } }).packet.method_496(Keyboard.method_322() ? 1 : 0);
        (var2 as { packet: { method_456: (arg0: unknown) => void } }).packet.method_456(arg1.method_2609());
    }
    (
        field_5625.field_2649.method_2258() as (
            | { method_2173: (arg0: { packet: unknown } | null) => void }
            | { method_2172: (arg0: unknown) => unknown }
            | { method_2172: (arg0: unknown) => { packet: unknown } }
            | { method_2173: (arg0: { packet: unknown }) => void }
        ) & { method_2173: (arg0: unknown) => void }
    ).method_2173(var2);
    field_5625.field_3051.method_2596(arg1.method_2604() * MapConstants.field_1586, arg1.method_2609() * MapConstants.field_1586, false);
    field_5625.field_2236.method_2597(false);
};
// 783 obf: bootstrap.bgl._cfm._bbq
(MiniMenuAction.field_2757 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_2794 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4568(ClientProt.field_2401, arg0);
};
// 783 obf: bootstrap.bgl._cfn._bbq
(MiniMenuAction.field_2758 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_2795 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4568(ClientProt.field_2402, arg0);
};
// 783 obf: bootstrap.bgl._cfp._bbq
(MiniMenuAction.field_2759 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_2796 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4568(ClientProt.field_2403, arg0);
};
// 783 obf: bootstrap.bgl._cfr._bbq
(MiniMenuAction.field_2760 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_2797 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4568(ClientProt.field_2404, arg0);
};
// 783 obf: bootstrap.bgl._cfs._bbq
(MiniMenuAction.field_2761 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_2798 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4568(ClientProt.field_2405, arg0);
};
// 783 obf: bootstrap.bgl._cft._bbq
(MiniMenuAction.field_2786 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_2799 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4568(ClientProt.field_2406, arg0);
};

// 783 obf: bootstrap.bgl._mqa._bbq
(MiniMenuAction.field_2756 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4568(ClientProt.field_2407, arg0);
};

// 783 obf: bootstrap.lp.d
method_4568 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5625.field_2649.method_2258();
    const var2 = (var1 as typeof var1 & { method_2172: (arg0: unknown) => unknown }).method_2172(arg0);
    if (arg0 === ClientProt.field_2407) {
        (var2 as { packet: { method_505: (arg0: unknown) => void } }).packet.method_505(field_5625.field_1694.method_2598());
        (var2 as { packet: { method_495: (arg0: number) => void } }).packet.method_495(Keyboard.method_322() ? 1 : 0);
        (var2 as { packet: { method_523: (arg0: unknown) => void } }).packet.method_523(field_5625.field_1694.method_2600());
        (var2 as { packet: { method_506: (arg0: unknown) => void } }).packet.method_506(arg1.method_2605());
        (var2 as { packet: { method_505: (arg0: unknown) => void } }).packet.method_505(field_5625.field_1694.method_2599());
    } else {
        (var2 as { packet: { method_505: (arg0: unknown) => void } }).packet.method_505(arg1.method_2605());
        (var2 as { packet: { method_454: (arg0: number) => void } }).packet.method_454(Keyboard.method_322() ? 1 : 0);
    }
    (
        field_5625.field_2649.method_2258() as (
            | { method_2173: (arg0: { packet: unknown } | null) => void }
            | { method_2172: (arg0: unknown) => unknown }
            | { method_2172: (arg0: unknown) => { packet: unknown } }
            | { method_2173: (arg0: { packet: unknown }) => void }
        ) & { method_2173: (arg0: unknown) => void }
    ).method_2173(var2);
    field_5625.field_3051.method_2596(arg1.method_2604() * MapConstants.field_1586, arg1.method_2609() * MapConstants.field_1586, false);
    field_5625.field_2236.method_2597(false);
};

// 783 obf: bootstrap.bgl._cgg._bbq
(MiniMenuAction.field_2765 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4569(ClientProt.field_2394, arg0);
};

// 783 obf: bootstrap.bgl._cgi._bbq
(MiniMenuAction.field_2766 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4569(ClientProt.field_2395, arg0);
};

// 783 obf: bootstrap.bgl._cgk._bbq
(MiniMenuAction.field_2767 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4569(ClientProt.field_2396, arg0);
};

// 783 obf: bootstrap.bgl._cgl._bbq
(MiniMenuAction.field_2768 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4569(ClientProt.field_2397, arg0);
};

// 783 obf: bootstrap.bgl._cgn._bbq
(MiniMenuAction.field_2769 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4569(ClientProt.field_2398, arg0);
};

// 783 obf: bootstrap.bgl._cgo._bbq
(MiniMenuAction.field_2787 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4569(ClientProt.field_2399, arg0);
};

// 783 obf: bootstrap.bgl._mqe._bbq
(MiniMenuAction.field_2764 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4569(ClientProt.field_2400, arg0);
};

// 783 obf: bootstrap.lp.i
method_4569 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5625.field_2649.method_2258();
    const var2 = (var1 as typeof var1 & { method_2172: (arg0: unknown) => unknown }).method_2172(arg0);
    if (arg0 === ClientProt.field_2400) {
        (var2 as { packet: { method_505: (arg0: unknown) => void } }).packet.method_505(field_5625.field_1694.method_2599());
        (var2 as { packet: { method_505: (arg0: unknown) => void } }).packet.method_505(arg1.method_2609());
        (var2 as { packet: { method_505: (arg0: unknown) => void } }).packet.method_505(arg1.method_2604());
        (var2 as { packet: { method_497: (arg0: number) => void } }).packet.method_497(Keyboard.method_322() ? 1 : 0);
        (var2 as { packet: { method_505: (arg0: unknown) => void } }).packet.method_505(field_5625.field_1694.method_2598());
        (var2 as { packet: { method_523: (arg0: unknown) => void } }).packet.method_523(field_5625.field_1694.method_2600());
        (var2 as { packet: { method_506: (arg0: unknown) => void } }).packet.method_506(arg1.method_2605());
    } else {
        (var2 as { packet: { method_497: (arg0: number) => void } }).packet.method_497(Keyboard.method_322() ? 1 : 0);
        (var2 as { packet: { method_505: (arg0: unknown) => void } }).packet.method_505(arg1.method_2605());
        (var2 as { packet: { method_456: (arg0: unknown) => void } }).packet.method_456(arg1.method_2604());
        (var2 as { packet: { method_456: (arg0: unknown) => void } }).packet.method_456(arg1.method_2609());
    }
    (
        field_5625.field_2649.method_2258() as (
            | { method_2173: (arg0: { packet: unknown } | null) => void }
            | { method_2172: (arg0: unknown) => unknown }
            | { method_2172: (arg0: unknown) => { packet: unknown } }
            | { method_2173: (arg0: { packet: unknown }) => void }
        ) & { method_2173: (arg0: unknown) => void }
    ).method_2173(var2);
    field_5625.field_3051.method_2596(arg1.method_2604() * MapConstants.field_1586, arg1.method_2609() * MapConstants.field_1586, false);
    field_5625.field_2236.method_2597(false);
};

// 783 obf: bootstrap.bgl._mql._bbq
(MiniMenuAction.field_2772 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2415, arg0);
};

// 783 obf: bootstrap.bgl._mqm._bbq
(MiniMenuAction.field_2773 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2416, arg0);
};

// 783 obf: bootstrap.bgl._mqn._bbq
(MiniMenuAction.field_2774 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2417, arg0);
};

// 783 obf: bootstrap.bgl._mqo._bbq
(MiniMenuAction.field_2775 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2418, arg0);
};

// 783 obf: bootstrap.bgl._mqp._bbq
(MiniMenuAction.field_2776 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2419, arg0);
};

// 783 obf: bootstrap.bgl._mqr._bbq
(MiniMenuAction.field_2777 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2420, arg0);
};

// 783 obf: bootstrap.bgl._mqt._bbq
(MiniMenuAction.field_2778 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2421, arg0);
};

// 783 obf: bootstrap.bgl._mqu._bbq
(MiniMenuAction.field_2779 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2422, arg0);
};

// 783 obf: bootstrap.bgl._mqv._bbq
(MiniMenuAction.field_2780 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2423, arg0);
};

// 783 obf: bootstrap.bgl._mqw._bbq
(MiniMenuAction.field_2781 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2424, arg0);
};

// 783 obf: bootstrap.bgl._mrr._bbq
(MiniMenuAction.field_2800 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2415, arg0);
};

// 783 obf: bootstrap.bgl._mrs._bbq
(MiniMenuAction.field_2801 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2416, arg0);
};

// 783 obf: bootstrap.bgl._mru._bbq
(MiniMenuAction.field_2802 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2417, arg0);
};

// 783 obf: bootstrap.bgl._mrw._bbq
(MiniMenuAction.field_2803 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2418, arg0);
};

// 783 obf: bootstrap.bgl._mrx._bbq
(MiniMenuAction.field_2804 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2419, arg0);
};

// 783 obf: bootstrap.bgl._mrz._bbq
(MiniMenuAction.field_2805 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2420, arg0);
};

// 783 obf: bootstrap.bgl._msa._bbq
(MiniMenuAction.field_2806 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2421, arg0);
};

// 783 obf: bootstrap.bgl._msb._bbq
(MiniMenuAction.field_2807 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2422, arg0);
};

// 783 obf: bootstrap.bgl._msc._bbq
(MiniMenuAction.field_2808 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2423, arg0);
};

// 783 obf: bootstrap.bgl._msd._bbq
(MiniMenuAction.field_2809 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4570(ClientProt.field_2424, arg0);
};

// 783 obf: bootstrap.lp.h
method_4570 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5625.field_2649.method_2258();
    const var2 = (var1 as typeof var1 & { method_2172: (arg0: unknown) => unknown }).method_2172(arg0);
    (var2 as { packet: { method_504: (arg0: unknown) => void } }).packet.method_504(arg1.method_2605());
    (var2 as { packet: { method_495: (arg0: number) => void } }).packet.method_495(Keyboard.method_322() ? 1 : 0);
    (
        field_5625.field_2649.method_2258() as (
            | { method_2173: (arg0: { packet: unknown } | null) => void }
            | { method_2172: (arg0: unknown) => unknown }
            | { method_2172: (arg0: unknown) => { packet: unknown } }
            | { method_2173: (arg0: { packet: unknown }) => void }
        ) & { method_2173: (arg0: unknown) => void }
    ).method_2173(var2);
};

// 783 obf: bootstrap.bgl._mqc._bbq
(MiniMenuAction.field_2762 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4571(arg0.method_2605());
};

// 783 obf: bootstrap.bgl._mqd._bbq
(MiniMenuAction.field_2763 as { id: number; type: 8 } & { execute: (arg0?: unknown) => void }).execute = (arg0?: unknown): void => {
    method_4571(
        (
            field_5625.method_1744() as (
                | { method_1748: () => { method_1628: () => unknown; method_745: (arg0: unknown) => unknown } }
                | { method_2249: () => number }
                | { method_2373: () => unknown }
            ) & { method_2373: () => unknown }
        ).method_2373()
    );
};

// 783 obf: bootstrap.lp.f
method_4571 = (arg0: unknown): void => {
    const var1 = field_5625.field_2649.method_2258();
    const var2 = (var1 as typeof var1 & { method_2172: (arg0: { field_2066: number; field_2067: number }) => unknown }).method_2172(
        ClientProt.field_2425
    );
    (var2 as { packet: { method_456: (arg0: unknown) => void } }).packet.method_456(field_5625.field_1694.method_2598());
    (var2 as { packet: { method_495: (arg0: number) => void } }).packet.method_495(Keyboard.method_322() ? 1 : 0);
    (var2 as { packet: { method_505: (arg0: unknown) => void } }).packet.method_505(arg0);
    (var2 as { packet: { method_504: (arg0: unknown) => void } }).packet.method_504(field_5625.field_1694.method_2599());
    (var2 as { packet: { method_524: (arg0: unknown) => void } }).packet.method_524(field_5625.field_1694.method_2600());
    (
        field_5625.field_2649.method_2258() as (
            | { method_2173: (arg0: { packet: unknown } | null) => void }
            | { method_2172: (arg0: unknown) => unknown }
            | { method_2172: (arg0: unknown) => { packet: unknown } }
            | { method_2173: (arg0: { packet: unknown }) => void }
        ) & { method_2173: (arg0: unknown) => void }
    ).method_2173(var2);
    if ((field_5625.method_1744() as (| { method_1748: () => { method_1628: () => unknown; method_745: (arg0: unknown) => unknown } } | { method_2249: () => number } | { method_2373: () => unknown }) & { method_2373: () => unknown }).method_2373() !== arg0) {
        const var3 = field_5625.field_2702.method_1748(arg0);
        var3.method_745(field_5626);
        field_5625.field_3051.method_2596(field_5626[0], field_5626[2], false);
        field_5625.field_2236.method_2597(false);
    }
};

// 783 obf: bootstrap.lp.e
// 783 obf: bootstrap.lp
export class MiniMenuActionsThreeDView {
    private constructor() {}

    // 783 obf: bootstrap.lp._bg
    // 783 obf: bootstrap.lp.b
    static method_1(arg0: {
        // 783 obf: bootstrap._cjd
        method_1744: () =>
            | { method_1748: () => { method_1628: () => unknown; method_745: (arg0: unknown) => unknown } }
            | { method_2249: () => number }
            | { method_2373: () => unknown };
        // 783 obf: bootstrap._cmw
        field_3050: { method_2262: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
        // 783 obf: bootstrap._clb
        field_2649: {
            method_2258: () =>
                | { method_2173: (arg0: { packet: unknown } | null) => void }
                | { method_2172: (arg0: unknown) => unknown }
                | { method_2172: (arg0: unknown) => { packet: unknown } }
                | { method_2173: (arg0: { packet: unknown }) => void };
        };
        // 783 obf: bootstrap._cmr
        field_3051: typeof MinimapOverlay;
        // 783 obf: bootstrap._cmp
        field_2236: { method_2597: (arg0: boolean) => void };
        // 783 obf: bootstrap._ckj
        field_1694: typeof InterfaceManager;
        // 783 obf: bootstrap._clx
        field_2702: {
            method_2502: (
                arg0: (
                    arg0: { method_2377: () => unknown },
                    arg1: {
                        // 783 obf: bootstrap._myt
                        field_3052: string;
                    }
                ) => boolean,
                arg1: {
                    // 783 obf: bootstrap._myt
                    field_3052: string;
                }
            ) => { method_2373: () => unknown };
            method_1748: (arg0: unknown) => { method_745: (arg0: Float32Array) => void };
        };
        // 783 obf: bootstrap._of
        field_2840: { method_2603: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    }): void {
        field_5625 = arg0;
    }

    // 783 obf: bootstrap.lp._myq
    static readonly method_2606: (
        arg0: number,
        arg1: number,
        arg2: number
    ) => {
        // 783 obf: bootstrap._eci
        packet: Packet;
    } | null = method_4566;

    // 783 obf: bootstrap.lp._mys
    static method_2607(arg0: number, arg1: string): void {
        const var1 = field_5625.field_2702.method_2502(
            method_4572 as (
                arg0: { method_2377: () => unknown },
                arg1: {
                    // 783 obf: bootstrap._myt
                    field_3052: string;
                }
            ) => boolean,
            { field_3052: arg1 }
        );
        if (var1 !== null) {
            let var2: unknown;
            if (arg0 === 1) {
                var2 = ClientProt.field_2415;
            } else if (arg0 === 2) {
                var2 = ClientProt.field_2416;
            } else if (arg0 === 3) {
                var2 = ClientProt.field_2417;
            } else if (arg0 === 4) {
                var2 = ClientProt.field_2418;
            } else if (arg0 === 5) {
                var2 = ClientProt.field_2419;
            } else if (arg0 === 6) {
                var2 = ClientProt.field_2420;
            } else if (arg0 === 7) {
                var2 = ClientProt.field_2421;
            } else if (arg0 === 8) {
                var2 = ClientProt.field_2422;
            } else if (arg0 === 9) {
                var2 = ClientProt.field_2423;
            } else if (arg0 === 10) {
                var2 = ClientProt.field_2424;
            } else {
                throw new Error('1457 ');
            }
            const var3 = field_5625.field_2649.method_2258();
            const var4 = (var3 as typeof var3 & { method_2172: (arg0: unknown) => unknown }).method_2172(var2);
            (var4 as { packet: { method_504: (arg0: unknown) => void } }).packet.method_504(var1.method_2373());
            (var4 as { packet: { method_495: (arg0: number) => void } }).packet.method_495(Keyboard.method_322() ? 1 : 0);
            (
                field_5625.field_2649.method_2258() as (
                    | { method_2173: (arg0: { packet: unknown } | null) => void }
                    | { method_2172: (arg0: unknown) => unknown }
                    | { method_2172: (arg0: unknown) => { packet: unknown } }
                    | { method_2173: (arg0: { packet: unknown }) => void }
                ) & { method_2173: (arg0: unknown) => void }
            ).method_2173(var4);
        }
    }

    // 783 obf: bootstrap.lp._mzm
    static method_2608(arg0: string): undefined {
        if (!field_5625.field_1694.method_2601() || (field_5625.field_1694.method_2602() & (TargetMask.field_1812 | TargetMask.field_2022)) === 0) {
            return;
        }
        const var1 = field_5625.field_2702.method_2502(
            method_4572 as (
                arg0: { method_2377: () => unknown },
                arg1: {
                    // 783 obf: bootstrap._myt
                    field_3052: string;
                }
            ) => boolean,
            { field_3052: arg0 }
        );
        if (var1 === null) {
            return;
        }
        if ((field_5625.method_1744() as (| { method_1748: () => { method_1628: () => unknown; method_745: (arg0: unknown) => unknown } } | { method_2249: () => number } | { method_2373: () => unknown }) & { method_2373: () => unknown }).method_2373() === var1.method_2373()) {
            if ((field_5625.field_1694.method_2602() & TargetMask.field_2022) === 0) {
                return;
            }
        } else if ((field_5625.field_1694.method_2602() & TargetMask.field_1812) === 0) {
            return;
        }

        method_4571(var1.method_2373());
    }
}

// 783 obf: bootstrap.lp.a
method_4572 = (arg0, arg1): boolean => {
    if (arg1.field_3052 === undefined) {
        throw new Error('1458 ');
    }
    const var1 = arg0.method_2377();
    return var1 !== undefined && arg1.field_3052 !== undefined && var1.toLowerCase() === arg1.field_3052.toLowerCase();
};

// 783 obf: bootstrap.bgl._mrd._bbq
(
    MiniMenuAction.field_2789 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4573(ClientTriggerType.field_3020, arg0);
};

// 783 obf: bootstrap.bgl._mre._bbq
(
    MiniMenuAction.field_2790 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4573(ClientTriggerType.field_3021, arg0);
};

// 783 obf: bootstrap.bgl._mrf._bbq
(
    MiniMenuAction.field_2791 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4573(ClientTriggerType.field_3022, arg0);
};

// 783 obf: bootstrap.bgl._mrg._bbq
(
    MiniMenuAction.field_2792 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4573(ClientTriggerType.field_3023, arg0);
};

// 783 obf: bootstrap.bgl._mri._bbq
(
    MiniMenuAction.field_2793 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4573(ClientTriggerType.field_3024, arg0);
};

// 783 obf: bootstrap.lp.c
method_4573 = (arg0: unknown, arg1): void => {
    const var1 = arg1.method_2604();
    field_5625.field_2840.method_2603(arg0, arg1.method_2605(), var1);
};
