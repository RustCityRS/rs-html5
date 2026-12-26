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

// 822 obf: bootstrap.bij.k
let method_4801: (
    arg0: number,
    arg1: number,
    arg2: number
) => {
    // 822 obf: bootstrap._ehr
    packet: Packet;
} | null;
// 822 obf: bootstrap.bij.n
let method_4802: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 822 obf: bootstrap.bij.d
let method_4803: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 822 obf: bootstrap.bij.j
let method_4804: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 822 obf: bootstrap.bij.i
let method_4805: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 822 obf: bootstrap.bij.g
let method_4806: (arg0: unknown) => void;
// 822 obf: bootstrap.bij.a
let method_4807: (
    arg0: { method_1741: () => string },
    arg1: {
        // 822 obf: bootstrap._noa
        field_3354: string;
    }
) => boolean;
// 822 obf: bootstrap.bij.c
let method_4808: (arg0: unknown, arg1: MiniMenuEntry) => void;

// 822 obf: bootstrap.bij.m
let field_5991: {
    // 822 obf: bootstrap._cke
    method_1809: () =>
        | { method_1608: () => { method_1630: () => unknown; method_347: (arg0: unknown) => unknown } }
        | { method_1855: () => number }
        | { method_1737: () => unknown };
    // 822 obf: bootstrap._coi
    field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    // 822 obf: bootstrap._clv
    field_2356: {
        method_2173: () =>
            | { method_2088: (arg0: { packet: unknown } | null) => void }
            | { method_2087: (arg0: unknown) => unknown }
            | { method_2087: (arg0: unknown) => { packet: unknown } }
            | { method_2088: (arg0: { packet: unknown }) => void };
    };
    // 822 obf: bootstrap._cnz
    field_3353: typeof MinimapOverlay;
    // 822 obf: bootstrap._cmv
    field_3261: { method_2970: (arg0: boolean) => void };
    // 822 obf: bootstrap._coy
    interfaceManager: typeof InterfaceManager;
    // 822 obf: bootstrap._cnc
    field_1592: {
        method_2998: (
            arg0: (
                arg0: { method_1741: () => unknown },
                arg1: {
                    // 822 obf: bootstrap._noa
                    field_3354: string;
                }
            ) => boolean,
            arg1: {
                // 822 obf: bootstrap._noa
                field_3354: string;
            }
        ) => { method_1737: () => unknown };
        method_1608: (arg0: unknown) => { method_347: (arg0: Float32Array) => void };
    };
    // 822 obf: bootstrap._og
    field_1654: { method_2999: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
};
// 822 obf: bootstrap.bij.h
const field_5992 = new Float32Array(3);

// 822 obf: bootstrap.bhj._nes._bcg
MiniMenuAction.field_1646.execute = (arg0): void => {
    const var1 = (
        field_5991.method_1809() as (
            | { method_1608: () => { method_1630: () => unknown; method_347: (arg0: unknown) => unknown } }
            | { method_1855: () => number }
            | { method_1737: () => unknown }
        ) & { method_1608: () => unknown }
    ).method_1608();
    if (var1 !== undefined) {
        if ((field_5991.method_1809() as (| { method_1608: () => { method_1630: () => unknown; method_347: (arg0: unknown) => unknown } } | { method_1855: () => number } | { method_1737: () => unknown }) & { method_1855: () => number }).method_1855() > 0 && Keyboard.method_804() && Keyboard.method_802()) {
            field_5991.field_3352.method_2180(
                (var1 as typeof var1 & { method_1630: () => unknown }).method_1630(),
                arg0.method_3000(),
                arg0.method_3005()
            );
        } else {
            const var2 = method_4801(arg0.method_3000(), arg0.method_3005(), arg0.method_3001());
            if (arg0.method_3001() === 1) {
                var2!.packet.method_119(-1);
                var2!.packet.method_119(-1);
                var2!.packet.method_118(0);
                var2!.packet.method_119(57);
                var2!.packet.method_119(0);
                var2!.packet.method_119(0);
                var2!.packet.method_119(89);
                (var1 as typeof var1 & { method_347: (arg0: Float32Array<ArrayBuffer>) => void }).method_347(field_5992);
                var2!.packet.method_118(field_5992[0]);
                var2!.packet.method_118(field_5992[1]);
                var2!.packet.method_119(63);
            }
            (
                field_5991.field_2356.method_2173() as (
                    | { method_2088: (arg0: { packet: unknown } | null) => void }
                    | { method_2087: (arg0: unknown) => unknown }
                    | { method_2087: (arg0: unknown) => { packet: unknown } }
                    | { method_2088: (arg0: { packet: unknown }) => void }
                ) & {
                    method_2088: (
                        arg0: {
                            // 822 obf: bootstrap._ehr
                            packet: Packet;
                        } | null
                    ) => void;
                }
            ).method_2088(var2);
        }
    }
};

// 822 obf: bootstrap.bij.k
method_4801 = (arg0: number, arg1: number, arg2: number) => {
    let var1: {
        // 822 obf: bootstrap._ehr
        packet: Packet;
    } | null = null;
    const var2 = field_5991.field_2356.method_2173();
    if (arg2 === 0) {
        var1 = (
            var2 as typeof var2 & {
                method_2087: (arg0: { field_1902: number; field_1903: number }) => {
                    // 822 obf: bootstrap._ehr
                    packet: Packet;
                } | null;
            }
        ).method_2087(ClientProt.field_1991);
    } else if (arg2 === 1) {
        var1 = (
            var2 as typeof var2 & {
                method_2087: (arg0: { field_1902: number; field_1903: number }) => {
                    // 822 obf: bootstrap._ehr
                    packet: Packet;
                } | null;
            }
        ).method_2087(ClientProt.field_1981);
    }

    var1!.packet.method_862(arg0);
    var1!.packet.method_853(Keyboard.method_804() ? 1 : 0);
    var1!.packet.method_864(arg1);
    field_5991.field_3353.method_2975(arg0 * MapConstants.field_1133, arg1 * MapConstants.field_1133, false);
    field_5991.field_3261.method_2970(false);
    return var1;
};

// 822 obf: bootstrap.bhj._cge._bcg
MiniMenuAction.field_3268.execute = (arg0: MiniMenuEntry): void => {
    method_4802(ClientProt.field_1941, arg0);
};

// 822 obf: bootstrap.bhj._cgf._bcg
MiniMenuAction.field_3269.execute = (arg0: MiniMenuEntry): void => {
    method_4802(ClientProt.field_1942, arg0);
};

// 822 obf: bootstrap.bhj._cgg._bcg
MiniMenuAction.field_3270.execute = (arg0: MiniMenuEntry): void => {
    method_4802(ClientProt.field_1943, arg0);
};

// 822 obf: bootstrap.bhj._cgi._bcg
MiniMenuAction.field_3271.execute = (arg0: MiniMenuEntry): void => {
    method_4802(ClientProt.field_1944, arg0);
};

// 822 obf: bootstrap.bhj._cgj._bcg
MiniMenuAction.field_3300.execute = (arg0: MiniMenuEntry): void => {
    method_4802(ClientProt.field_1945, arg0);
};

// 822 obf: bootstrap.bhj._cgl._bcg
MiniMenuAction.field_3301.execute = (arg0: MiniMenuEntry): void => {
    method_4802(ClientProt.field_1946, arg0);
};

// 822 obf: bootstrap.bhj._nel._bcg
MiniMenuAction.field_3267.execute = (arg0: MiniMenuEntry): void => {
    method_4802(ClientProt.field_1947, arg0);
};

// 822 obf: bootstrap.bij.n
method_4802 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5991.field_2356.method_2173();
    const var2 = (var1 as typeof var1 & { method_2087: (arg0: unknown) => unknown }).method_2087(arg0);
    if (arg0 === ClientProt.field_1947) {
        (var2 as { packet: { method_853: (arg0: number) => void } }).packet.method_853(Keyboard.method_804() ? 1 : 0);
        (var2 as { packet: { method_863: (arg0: unknown) => void } }).packet.method_863(field_5991.interfaceManager.method_2993());
        (var2 as { packet: { method_882: (arg0: unknown) => void } }).packet.method_882(field_5991.interfaceManager.method_2994());
        (var2 as { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(arg1.method_3000());
        (var2 as { packet: { method_863: (arg0: unknown) => void } }).packet.method_863(arg1.method_3005());
        (var2 as { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(field_5991.interfaceManager.method_2995());
        (var2 as { packet: { method_881: (arg0: unknown) => void } }).packet.method_881(arg1.method_3001());
    } else {
        (var2 as { packet: { method_854: (arg0: number) => void } }).packet.method_854(Keyboard.method_804() ? 1 : 0);
        (var2 as { packet: { method_863: (arg0: unknown) => void } }).packet.method_863(arg1.method_3005());
        (var2 as { packet: { method_882: (arg0: unknown) => void } }).packet.method_882(arg1.method_3001());
        (var2 as { packet: { method_863: (arg0: unknown) => void } }).packet.method_863(arg1.method_3000());
    }
    (
        field_5991.field_2356.method_2173() as (
            | { method_2088: (arg0: { packet: unknown } | null) => void }
            | { method_2087: (arg0: unknown) => unknown }
            | { method_2087: (arg0: unknown) => { packet: unknown } }
            | { method_2088: (arg0: { packet: unknown }) => void }
        ) & { method_2088: (arg0: unknown) => void }
    ).method_2088(var2);
    field_5991.field_3353.method_2975(arg1.method_3000() * MapConstants.field_1133, arg1.method_3005() * MapConstants.field_1133, false);
    field_5991.field_3261.method_2970(false);
};
// 822 obf: bootstrap.bhj._cfs._bcg
MiniMenuAction.field_3273.execute = MiniMenuAction.field_3310.execute = (arg0: MiniMenuEntry): void => {
    method_4803(ClientProt.field_1934, arg0);
};
// 822 obf: bootstrap.bhj._cfu._bcg
MiniMenuAction.field_3274.execute = MiniMenuAction.field_3311.execute = (arg0: MiniMenuEntry): void => {
    method_4803(ClientProt.field_1935, arg0);
};
// 822 obf: bootstrap.bhj._cfv._bcg
MiniMenuAction.field_3275.execute = MiniMenuAction.field_3312.execute = (arg0: MiniMenuEntry): void => {
    method_4803(ClientProt.field_1936, arg0);
};
// 822 obf: bootstrap.bhj._cfx._bcg
MiniMenuAction.field_3276.execute = MiniMenuAction.field_3313.execute = (arg0: MiniMenuEntry): void => {
    method_4803(ClientProt.field_1937, arg0);
};
// 822 obf: bootstrap.bhj._cfy._bcg
MiniMenuAction.field_3277.execute = MiniMenuAction.field_3314.execute = (arg0: MiniMenuEntry): void => {
    method_4803(ClientProt.field_1938, arg0);
};
// 822 obf: bootstrap.bhj._cga._bcg
MiniMenuAction.field_3302.execute = MiniMenuAction.field_3315.execute = (arg0: MiniMenuEntry): void => {
    method_4803(ClientProt.field_1939, arg0);
};

// 822 obf: bootstrap.bhj._nen._bcg
MiniMenuAction.field_3272.execute = (arg0: MiniMenuEntry): void => {
    method_4803(ClientProt.field_1940, arg0);
};

// 822 obf: bootstrap.bij.d
method_4803 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5991.field_2356.method_2173();
    const var2 = (var1 as typeof var1 & { method_2087: (arg0: unknown) => unknown }).method_2087(arg0);
    if (arg0 === ClientProt.field_1940) {
        (var2 as { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(field_5991.interfaceManager.method_2993());
        (var2 as { packet: { method_853: (arg0: number) => void } }).packet.method_853(Keyboard.method_804() ? 1 : 0);
        (var2 as { packet: { method_881: (arg0: unknown) => void } }).packet.method_881(field_5991.interfaceManager.method_2994());
        (var2 as { packet: { method_862: (arg0: unknown) => void } }).packet.method_862(arg1.method_3001());
        (var2 as { packet: { method_864: (arg0: unknown) => void } }).packet.method_864(field_5991.interfaceManager.method_2995());
    } else {
        (var2 as { packet: { method_855: (arg0: number) => void } }).packet.method_855(Keyboard.method_804() ? 1 : 0);
        (var2 as { packet: { method_862: (arg0: unknown) => void } }).packet.method_862(arg1.method_3001());
    }
    (
        field_5991.field_2356.method_2173() as (
            | { method_2088: (arg0: { packet: unknown } | null) => void }
            | { method_2087: (arg0: unknown) => unknown }
            | { method_2087: (arg0: unknown) => { packet: unknown } }
            | { method_2088: (arg0: { packet: unknown }) => void }
        ) & { method_2088: (arg0: unknown) => void }
    ).method_2088(var2);
    field_5991.field_3353.method_2975(arg1.method_3000() * MapConstants.field_1133, arg1.method_3005() * MapConstants.field_1133, false);
    field_5991.field_3261.method_2970(false);
};

// 822 obf: bootstrap.bhj._cgm._bcg
MiniMenuAction.field_3281.execute = (arg0: MiniMenuEntry): void => {
    method_4804(ClientProt.field_1927, arg0);
};

// 822 obf: bootstrap.bhj._cgn._bcg
MiniMenuAction.field_3282.execute = (arg0: MiniMenuEntry): void => {
    method_4804(ClientProt.field_1928, arg0);
};

// 822 obf: bootstrap.bhj._cgp._bcg
MiniMenuAction.field_3283.execute = (arg0: MiniMenuEntry): void => {
    method_4804(ClientProt.field_1929, arg0);
};

// 822 obf: bootstrap.bhj._cgr._bcg
MiniMenuAction.field_3284.execute = (arg0: MiniMenuEntry): void => {
    method_4804(ClientProt.field_1930, arg0);
};

// 822 obf: bootstrap.bhj._cgs._bcg
MiniMenuAction.field_3285.execute = (arg0: MiniMenuEntry): void => {
    method_4804(ClientProt.field_1931, arg0);
};

// 822 obf: bootstrap.bhj._cgt._bcg
MiniMenuAction.field_3303.execute = (arg0: MiniMenuEntry): void => {
    method_4804(ClientProt.field_1932, arg0);
};

// 822 obf: bootstrap.bhj._ner._bcg
MiniMenuAction.field_3280.execute = (arg0: MiniMenuEntry): void => {
    method_4804(ClientProt.field_1933, arg0);
};

// 822 obf: bootstrap.bij.j
method_4804 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5991.field_2356.method_2173();
    const var2 = (var1 as typeof var1 & { method_2087: (arg0: unknown) => unknown }).method_2087(arg0);
    if (arg0 === ClientProt.field_1933) {
        (var2 as { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(field_5991.interfaceManager.method_2993());
        (var2 as { packet: { method_855: (arg0: number) => void } }).packet.method_855(Keyboard.method_804() ? 1 : 0);
        (var2 as { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(arg1.method_3005());
        (var2 as { packet: { method_120: (arg0: unknown) => void } }).packet.method_120(field_5991.interfaceManager.method_2994());
        (var2 as { packet: { method_863: (arg0: unknown) => void } }).packet.method_863(arg1.method_3001());
        (var2 as { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(arg1.method_3000());
        (var2 as { packet: { method_862: (arg0: unknown) => void } }).packet.method_862(field_5991.interfaceManager.method_2995());
    } else {
        (var2 as { packet: { method_864: (arg0: unknown) => void } }).packet.method_864(arg1.method_3001());
        (var2 as { packet: { method_853: (arg0: number) => void } }).packet.method_853(Keyboard.method_804() ? 1 : 0);
        (var2 as { packet: { method_864: (arg0: unknown) => void } }).packet.method_864(arg1.method_3005());
        (var2 as { packet: { method_864: (arg0: unknown) => void } }).packet.method_864(arg1.method_3000());
    }
    (
        field_5991.field_2356.method_2173() as (
            | { method_2088: (arg0: { packet: unknown } | null) => void }
            | { method_2087: (arg0: unknown) => unknown }
            | { method_2087: (arg0: unknown) => { packet: unknown } }
            | { method_2088: (arg0: { packet: unknown }) => void }
        ) & { method_2088: (arg0: unknown) => void }
    ).method_2088(var2);
    field_5991.field_3353.method_2975(arg1.method_3000() * MapConstants.field_1133, arg1.method_3005() * MapConstants.field_1133, false);
    field_5991.field_3261.method_2970(false);
};

// 822 obf: bootstrap.bhj._nfa._bcg
MiniMenuAction.field_3288.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1948, arg0);
};

// 822 obf: bootstrap.bhj._nfc._bcg
MiniMenuAction.field_3289.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1949, arg0);
};

// 822 obf: bootstrap.bhj._nfd._bcg
MiniMenuAction.field_3290.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1950, arg0);
};

// 822 obf: bootstrap.bhj._nff._bcg
MiniMenuAction.field_3291.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1951, arg0);
};

// 822 obf: bootstrap.bhj._nfg._bcg
MiniMenuAction.field_3292.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1952, arg0);
};

// 822 obf: bootstrap.bhj._nfi._bcg
MiniMenuAction.field_3293.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1953, arg0);
};

// 822 obf: bootstrap.bhj._nfk._bcg
MiniMenuAction.field_3294.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1954, arg0);
};

// 822 obf: bootstrap.bhj._nfl._bcg
MiniMenuAction.field_3295.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1955, arg0);
};

// 822 obf: bootstrap.bhj._nfm._bcg
MiniMenuAction.field_3296.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1956, arg0);
};

// 822 obf: bootstrap.bhj._nfn._bcg
MiniMenuAction.field_3297.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1957, arg0);
};

// 822 obf: bootstrap.bhj._ngr._bcg
MiniMenuAction.field_3316.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1948, arg0);
};

// 822 obf: bootstrap.bhj._ngt._bcg
MiniMenuAction.field_3317.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1949, arg0);
};

// 822 obf: bootstrap.bhj._ngu._bcg
MiniMenuAction.field_3318.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1950, arg0);
};

// 822 obf: bootstrap.bhj._ngw._bcg
MiniMenuAction.field_3319.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1951, arg0);
};

// 822 obf: bootstrap.bhj._ngy._bcg
MiniMenuAction.field_3320.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1952, arg0);
};

// 822 obf: bootstrap.bhj._nha._bcg
MiniMenuAction.field_3321.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1953, arg0);
};

// 822 obf: bootstrap.bhj._nhc._bcg
MiniMenuAction.field_3322.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1954, arg0);
};

// 822 obf: bootstrap.bhj._nhd._bcg
MiniMenuAction.field_3323.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1955, arg0);
};

// 822 obf: bootstrap.bhj._nhf._bcg
MiniMenuAction.field_3324.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1956, arg0);
};

// 822 obf: bootstrap.bhj._nhg._bcg
MiniMenuAction.field_3325.execute = (arg0: MiniMenuEntry): void => {
    method_4805(ClientProt.field_1957, arg0);
};

// 822 obf: bootstrap.bij.i
method_4805 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5991.field_2356.method_2173();
    const var2 = (var1 as typeof var1 & { method_2087: (arg0: unknown) => unknown }).method_2087(arg0);
    (var2 as { packet: { method_119: (arg0: number) => void } }).packet.method_119(Keyboard.method_804() ? 1 : 0);
    (var2 as { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(arg1.method_3001());
    (
        field_5991.field_2356.method_2173() as (
            | { method_2088: (arg0: { packet: unknown } | null) => void }
            | { method_2087: (arg0: unknown) => unknown }
            | { method_2087: (arg0: unknown) => { packet: unknown } }
            | { method_2088: (arg0: { packet: unknown }) => void }
        ) & { method_2088: (arg0: unknown) => void }
    ).method_2088(var2);
};

// 822 obf: bootstrap.bhj._nep._bcg
MiniMenuAction.field_3278.execute = (arg0: MiniMenuEntry): void => {
    method_4806(arg0.method_3001());
};

// 822 obf: bootstrap.bhj._neq._bcg
MiniMenuAction.field_3279.execute = (arg0?: unknown): void => {
    method_4806(
        (
            field_5991.method_1809() as (
                | { method_1608: () => { method_1630: () => unknown; method_347: (arg0: unknown) => unknown } }
                | { method_1855: () => number }
                | { method_1737: () => unknown }
            ) & { method_1737: () => unknown }
        ).method_1737()
    );
};

// 822 obf: bootstrap.bij.g
method_4806 = (arg0: unknown): void => {
    const var1 = field_5991.field_2356.method_2173();
    const var2 = (var1 as typeof var1 & { method_2087: (arg0: { field_1902: number; field_1903: number }) => unknown }).method_2087(
        ClientProt.field_1958
    );
    (var2 as { packet: { method_862: (arg0: unknown) => void } }).packet.method_862(field_5991.interfaceManager.method_2995());
    (var2 as { packet: { method_854: (arg0: number) => void } }).packet.method_854(Keyboard.method_804() ? 1 : 0);
    (var2 as { packet: { method_863: (arg0: unknown) => void } }).packet.method_863(arg0);
    (var2 as { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(field_5991.interfaceManager.method_2993());
    (var2 as { packet: { method_120: (arg0: unknown) => void } }).packet.method_120(field_5991.interfaceManager.method_2994());
    (
        field_5991.field_2356.method_2173() as (
            | { method_2088: (arg0: { packet: unknown } | null) => void }
            | { method_2087: (arg0: unknown) => unknown }
            | { method_2087: (arg0: unknown) => { packet: unknown } }
            | { method_2088: (arg0: { packet: unknown }) => void }
        ) & { method_2088: (arg0: unknown) => void }
    ).method_2088(var2);
    if ((field_5991.method_1809() as (| { method_1608: () => { method_1630: () => unknown; method_347: (arg0: unknown) => unknown } } | { method_1855: () => number } | { method_1737: () => unknown }) & { method_1737: () => unknown }).method_1737() !== arg0) {
        const var3 = field_5991.field_1592.method_1608(arg0);
        var3.method_347(field_5992);
        field_5991.field_3353.method_2975(field_5992[0], field_5992[2], false);
        field_5991.field_3261.method_2970(false);
    }
};

// 822 obf: bootstrap.bij.e
// 822 obf: bootstrap.bij
export class MiniMenuActionsThreeDView {
    private constructor() {}

    // 822 obf: bootstrap.bij._bg
    // 822 obf: bootstrap.bij.b
    static method_1(arg0: {
        // 822 obf: bootstrap._cke
        method_1809: () =>
            | { method_1608: () => { method_1630: () => unknown; method_347: (arg0: unknown) => unknown } }
            | { method_1855: () => number }
            | { method_1737: () => unknown };
        // 822 obf: bootstrap._coi
        field_3352: { method_2180: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
        // 822 obf: bootstrap._clv
        field_2356: {
            method_2173: () =>
                | { method_2088: (arg0: { packet: unknown } | null) => void }
                | { method_2087: (arg0: unknown) => unknown }
                | { method_2087: (arg0: unknown) => { packet: unknown } }
                | { method_2088: (arg0: { packet: unknown }) => void };
        };
        // 822 obf: bootstrap._cnz
        field_3353: typeof MinimapOverlay;
        // 822 obf: bootstrap._cmv
        field_3261: { method_2970: (arg0: boolean) => void };
        // 822 obf: bootstrap._coy
        interfaceManager: typeof InterfaceManager;
        // 822 obf: bootstrap._cnc
        field_1592: {
            method_2998: (
                arg0: (
                    arg0: { method_1741: () => unknown },
                    arg1: {
                        // 822 obf: bootstrap._noa
                        field_3354: string;
                    }
                ) => boolean,
                arg1: {
                    // 822 obf: bootstrap._noa
                    field_3354: string;
                }
            ) => { method_1737: () => unknown };
            method_1608: (arg0: unknown) => { method_347: (arg0: Float32Array) => void };
        };
        // 822 obf: bootstrap._og
        field_1654: { method_2999: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    }): void {
        field_5991 = arg0;
    }

    // 822 obf: bootstrap.bij._nnx
    static readonly method_3002: (
        arg0: number,
        arg1: number,
        arg2: number
    ) => {
        // 822 obf: bootstrap._ehr
        packet: Packet;
    } | null = method_4801;

    // 822 obf: bootstrap.bij._nnz
    static method_3003(arg0: number, arg1: string): void {
        const var1 = field_5991.field_1592.method_2998(
            method_4807 as (
                arg0: { method_1741: () => unknown },
                arg1: {
                    // 822 obf: bootstrap._noa
                    field_3354: string;
                }
            ) => boolean,
            { field_3354: arg1 }
        );
        if (var1 !== null) {
            let var2: unknown;
            if (arg0 === 1) {
                var2 = ClientProt.field_1948;
            } else if (arg0 === 2) {
                var2 = ClientProt.field_1949;
            } else if (arg0 === 3) {
                var2 = ClientProt.field_1950;
            } else if (arg0 === 4) {
                var2 = ClientProt.field_1951;
            } else if (arg0 === 5) {
                var2 = ClientProt.field_1952;
            } else if (arg0 === 6) {
                var2 = ClientProt.field_1953;
            } else if (arg0 === 7) {
                var2 = ClientProt.field_1954;
            } else if (arg0 === 8) {
                var2 = ClientProt.field_1955;
            } else if (arg0 === 9) {
                var2 = ClientProt.field_1956;
            } else if (arg0 === 10) {
                var2 = ClientProt.field_1957;
            } else {
                throw new Error('1306 ');
            }
            const var3 = field_5991.field_2356.method_2173();
            const var4 = (var3 as typeof var3 & { method_2087: (arg0: unknown) => unknown }).method_2087(var2);
            (var4 as { packet: { method_119: (arg0: number) => void } }).packet.method_119(Keyboard.method_804() ? 1 : 0);
            (var4 as { packet: { method_118: (arg0: unknown) => void } }).packet.method_118(var1.method_1737());
            (
                field_5991.field_2356.method_2173() as (
                    | { method_2088: (arg0: { packet: unknown } | null) => void }
                    | { method_2087: (arg0: unknown) => unknown }
                    | { method_2087: (arg0: unknown) => { packet: unknown } }
                    | { method_2088: (arg0: { packet: unknown }) => void }
                ) & { method_2088: (arg0: unknown) => void }
            ).method_2088(var4);
        }
    }

    // 822 obf: bootstrap.bij._nos
    static method_3004(arg0: string): undefined {
        if (!field_5991.interfaceManager.method_2996() || (field_5991.interfaceManager.method_2997() & (TargetMask.field_1548 | TargetMask.field_2506)) === 0) {
            return;
        }
        const var1 = field_5991.field_1592.method_2998(
            method_4807 as (
                arg0: { method_1741: () => unknown },
                arg1: {
                    // 822 obf: bootstrap._noa
                    field_3354: string;
                }
            ) => boolean,
            { field_3354: arg0 }
        );
        if (var1 === null) {
            return;
        }
        if ((field_5991.method_1809() as (| { method_1608: () => { method_1630: () => unknown; method_347: (arg0: unknown) => unknown } } | { method_1855: () => number } | { method_1737: () => unknown }) & { method_1737: () => unknown }).method_1737() === var1.method_1737()) {
            if ((field_5991.interfaceManager.method_2997() & TargetMask.field_2506) === 0) {
                return;
            }
        } else if ((field_5991.interfaceManager.method_2997() & TargetMask.field_1548) === 0) {
            return;
        }

        method_4806(var1.method_1737());
    }
}

// 822 obf: bootstrap.bij.a
method_4807 = (arg0, arg1): boolean => {
    if (arg1.field_3354 === undefined) {
        throw new Error('1307 ');
    }
    const var1 = arg0.method_1741();
    return var1 !== undefined && arg1.field_3354 !== undefined && var1.toLowerCase() === arg1.field_3354.toLowerCase();
};

// 822 obf: bootstrap.bhj._nfx._bcg
MiniMenuAction.field_3305.execute = (arg0): void => {
    method_4808(ClientTriggerType.field_3330, arg0);
};

// 822 obf: bootstrap.bhj._nfz._bcg
MiniMenuAction.field_3306.execute = (arg0): void => {
    method_4808(ClientTriggerType.field_3331, arg0);
};

// 822 obf: bootstrap.bhj._ngb._bcg
MiniMenuAction.field_3307.execute = (arg0): void => {
    method_4808(ClientTriggerType.field_3332, arg0);
};

// 822 obf: bootstrap.bhj._ngd._bcg
MiniMenuAction.field_3308.execute = (arg0): void => {
    method_4808(ClientTriggerType.field_3333, arg0);
};

// 822 obf: bootstrap.bhj._ngf._bcg
MiniMenuAction.field_3309.execute = (arg0): void => {
    method_4808(ClientTriggerType.field_3334, arg0);
};

// 822 obf: bootstrap.bij.c
method_4808 = (arg0: unknown, arg1): void => {
    const var1 = arg1.method_3000();
    field_5991.field_1654.method_2999(arg0, arg1.method_3001(), var1);
};
