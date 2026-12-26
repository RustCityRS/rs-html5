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

// 789 obf: bootstrap.jl.e
let method_4658: (
    arg0: number,
    arg1: number,
    arg2: number
) => {
    // 789 obf: bootstrap._efg
    packet: Packet;
} | null;
// 789 obf: bootstrap.jl.j
let method_4659: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 789 obf: bootstrap.jl.c
let method_4660: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 789 obf: bootstrap.jl.i
let method_4661: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 789 obf: bootstrap.jl.h
let method_4662: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 789 obf: bootstrap.jl.f
let method_4663: (arg0: unknown) => void;
// 789 obf: bootstrap.jl.a
let method_4664: (
    arg0: { method_1716: () => string },
    arg1: {
        // 789 obf: bootstrap._ngp
        field_3251: string;
    }
) => boolean;
// 789 obf: bootstrap.jl.b
let method_4665: (arg0: unknown, arg1: MiniMenuEntry) => void;

// 789 obf: bootstrap.jl.k
let field_5832: {
    // 789 obf: bootstrap._ckb
    method_1784: () =>
        | { method_1629: () => { method_1393: () => unknown; method_573: (arg0: unknown) => unknown } }
        | { method_1825: () => number }
        | { method_1712: () => unknown };
    // 789 obf: bootstrap._cnw
    field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    // 789 obf: bootstrap._clq
    field_2370: {
        method_2228: () =>
            | { method_2083: (arg0: { packet: unknown } | null) => void }
            | { method_2082: (arg0: unknown) => unknown }
            | { method_2082: (arg0: unknown) => { packet: unknown } }
            | { method_2083: (arg0: { packet: unknown }) => void };
    };
    // 789 obf: bootstrap._cnm
    field_2372: typeof MinimapOverlay;
    // 789 obf: bootstrap._cmm
    field_3250: { method_2097: (arg0: boolean) => void };
    // 789 obf: bootstrap._coj
    interfaceManager: typeof InterfaceManager;
    // 789 obf: bootstrap._cms
    field_1663: {
        method_2798: (
            arg0: (
                arg0: { method_1716: () => unknown },
                arg1: {
                    // 789 obf: bootstrap._ngp
                    field_3251: string;
                }
            ) => boolean,
            arg1: {
                // 789 obf: bootstrap._ngp
                field_3251: string;
            }
        ) => { method_1712: () => unknown };
        method_1629: (arg0: unknown) => { method_573: (arg0: Float32Array) => void };
    };
    // 789 obf: bootstrap._oe
    field_1707: { method_1898: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
};
// 789 obf: bootstrap.jl.g
const field_5833 = new Float32Array(3);

// 789 obf: bootstrap.hf._mya._bbn
(
    MiniMenuAction.field_1424 as { id: number } & {
        execute: (arg0: { method_2799: () => number; method_2804: () => unknown; method_2800: () => number }) => void;
    }
).execute = (arg0): void => {
    const var1 = (
        field_5832.method_1784() as (
            | { method_1629: () => { method_1393: () => unknown; method_573: (arg0: unknown) => unknown } }
            | { method_1825: () => number }
            | { method_1712: () => unknown }
        ) & { method_1629: () => unknown }
    ).method_1629();
    if (var1 !== undefined) {
        if ((field_5832.method_1784() as (| { method_1629: () => { method_1393: () => unknown; method_573: (arg0: unknown) => unknown } } | { method_1825: () => number } | { method_1712: () => unknown }) & { method_1825: () => number }).method_1825() > 0 && Keyboard.method_939() && Keyboard.method_937()) {
            field_5832.field_3249.method_2794(
                (var1 as typeof var1 & { method_1393: () => unknown }).method_1393(),
                arg0.method_2799(),
                arg0.method_2804()
            );
        } else {
            const var2 = (
                method_4658 as ((
                    arg0: number,
                    arg1: unknown,
                    arg2: number
                ) => {
                    // 789 obf: bootstrap._efg
                    packet: Packet;
                } | null) &
                    typeof method_4658
            )(arg0.method_2799(), arg0.method_2804(), arg0.method_2800());
            if (arg0.method_2800() === 1) {
                var2!.packet.method_187(-1);
                var2!.packet.method_187(-1);
                var2!.packet.method_186(0);
                var2!.packet.method_187(57);
                var2!.packet.method_187(0);
                var2!.packet.method_187(0);
                var2!.packet.method_187(89);
                (var1 as typeof var1 & { method_573: (arg0: Float32Array<ArrayBuffer>) => void }).method_573(field_5833);
                var2!.packet.method_186(field_5833[0]);
                var2!.packet.method_186(field_5833[1]);
                var2!.packet.method_187(63);
            }
            (
                field_5832.field_2370.method_2228() as (
                    | { method_2083: (arg0: { packet: unknown } | null) => void }
                    | { method_2082: (arg0: unknown) => unknown }
                    | { method_2082: (arg0: unknown) => { packet: unknown } }
                    | { method_2083: (arg0: { packet: unknown }) => void }
                ) & {
                    method_2083: (
                        arg0: {
                            // 789 obf: bootstrap._efg
                            packet: Packet;
                        } | null
                    ) => void;
                }
            ).method_2083(var2);
        }
    }
};

// 789 obf: bootstrap.jl.e
method_4658 = (arg0: number, arg1: number, arg2: number) => {
    let var1: {
        // 789 obf: bootstrap._efg
        packet: Packet;
    } | null = null;
    const var2 = field_5832.field_2370.method_2228();
    if (arg2 === 0) {
        var1 = (
            var2 as typeof var2 & {
                method_2082: (arg0: { field_2251: number; field_2252: number }) => {
                    // 789 obf: bootstrap._efg
                    packet: Packet;
                } | null;
            }
        ).method_2082(ClientProt.field_2340);
    } else if (arg2 === 1) {
        var1 = (
            var2 as typeof var2 & {
                method_2082: (arg0: { field_2251: number; field_2252: number }) => {
                    // 789 obf: bootstrap._efg
                    packet: Packet;
                } | null;
            }
        ).method_2082(ClientProt.field_2330);
    }

    var1!.packet.method_319(Keyboard.method_939() ? 1 : 0);
    var1!.packet.method_186(arg1);
    var1!.packet.method_186(arg0);
    field_5832.field_2372.method_2087(arg0 * MapConstants.field_101, arg1 * MapConstants.field_101, false);
    field_5832.field_3250.method_2097(false);
    return var1;
};

// 789 obf: bootstrap.hf._cgl._bbn
(MiniMenuAction.field_3190 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4659(ClientProt.field_2290, arg0);
};

// 789 obf: bootstrap.hf._cgn._bbn
(MiniMenuAction.field_3191 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4659(ClientProt.field_2291, arg0);
};

// 789 obf: bootstrap.hf._cgp._bbn
(MiniMenuAction.field_3192 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4659(ClientProt.field_2292, arg0);
};

// 789 obf: bootstrap.hf._cgq._bbn
(MiniMenuAction.field_3193 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4659(ClientProt.field_2293, arg0);
};

// 789 obf: bootstrap.hf._cgs._bbn
(MiniMenuAction.field_3222 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4659(ClientProt.field_2294, arg0);
};

// 789 obf: bootstrap.hf._cgt._bbn
(MiniMenuAction.field_3223 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4659(ClientProt.field_2295, arg0);
};

// 789 obf: bootstrap.hf._mxt._bbn
(MiniMenuAction.field_3189 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4659(ClientProt.field_2296, arg0);
};

// 789 obf: bootstrap.jl.j
method_4659 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5832.field_2370.method_2228();
    const var2 = (var1 as typeof var1 & { method_2082: (arg0: unknown) => unknown }).method_2082(arg0);
    if (arg0 === ClientProt.field_2296) {
        (var2 as { packet: { method_329: (arg0: unknown) => void } }).packet.method_329(arg1.method_2804());
        (var2 as { packet: { method_329: (arg0: unknown) => void } }).packet.method_329(field_5832.interfaceManager.method_2795());
        (var2 as { packet: { method_329: (arg0: unknown) => void } }).packet.method_329(arg1.method_2799());
        (var2 as { packet: { method_347: (arg0: unknown) => void } }).packet.method_347(field_5832.interfaceManager.method_2796());
        (var2 as { packet: { method_346: (arg0: unknown) => void } }).packet.method_346(arg1.method_2800());
        (var2 as { packet: { method_320: (arg0: number) => void } }).packet.method_320(Keyboard.method_939() ? 1 : 0);
        (var2 as { packet: { method_328: (arg0: unknown) => void } }).packet.method_328(field_5832.interfaceManager.method_2797());
    } else {
        (var2 as { packet: { method_186: (arg0: unknown) => void } }).packet.method_186(arg1.method_2799());
        (var2 as { packet: { method_347: (arg0: unknown) => void } }).packet.method_347(arg1.method_2800());
        (var2 as { packet: { method_187: (arg0: number) => void } }).packet.method_187(Keyboard.method_939() ? 1 : 0);
        (var2 as { packet: { method_328: (arg0: unknown) => void } }).packet.method_328(arg1.method_2804());
    }
    (
        field_5832.field_2370.method_2228() as (
            | { method_2083: (arg0: { packet: unknown } | null) => void }
            | { method_2082: (arg0: unknown) => unknown }
            | { method_2082: (arg0: unknown) => { packet: unknown } }
            | { method_2083: (arg0: { packet: unknown }) => void }
        ) & { method_2083: (arg0: unknown) => void }
    ).method_2083(var2);
    field_5832.field_2372.method_2087(arg1.method_2799() * MapConstants.field_101, arg1.method_2804() * MapConstants.field_101, false);
    field_5832.field_3250.method_2097(false);
};
// 789 obf: bootstrap.hf._cga._bbn
(MiniMenuAction.field_3195 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_3232 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4660(ClientProt.field_2283, arg0);
};
// 789 obf: bootstrap.hf._cgb._bbn
(MiniMenuAction.field_3196 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_3233 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4660(ClientProt.field_2284, arg0);
};
// 789 obf: bootstrap.hf._cgd._bbn
(MiniMenuAction.field_3197 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_3234 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4660(ClientProt.field_2285, arg0);
};
// 789 obf: bootstrap.hf._cgf._bbn
(MiniMenuAction.field_3198 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_3235 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4660(ClientProt.field_2286, arg0);
};
// 789 obf: bootstrap.hf._cgh._bbn
(MiniMenuAction.field_3199 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_3236 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4660(ClientProt.field_2287, arg0);
};
// 789 obf: bootstrap.hf._cgi._bbn
(MiniMenuAction.field_3224 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_3237 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4660(ClientProt.field_2288, arg0);
};

// 789 obf: bootstrap.hf._mxu._bbn
(MiniMenuAction.field_3194 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4660(ClientProt.field_2289, arg0);
};

// 789 obf: bootstrap.jl.c
method_4660 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5832.field_2370.method_2228();
    const var2 = (var1 as typeof var1 & { method_2082: (arg0: unknown) => unknown }).method_2082(arg0);
    if (arg0 === ClientProt.field_2289) {
        (var2 as { packet: { method_346: (arg0: unknown) => void } }).packet.method_346(field_5832.interfaceManager.method_2796());
        (var2 as { packet: { method_186: (arg0: unknown) => void } }).packet.method_186(arg1.method_2800());
        (var2 as { packet: { method_320: (arg0: number) => void } }).packet.method_320(Keyboard.method_939() ? 1 : 0);
        (var2 as { packet: { method_186: (arg0: unknown) => void } }).packet.method_186(field_5832.interfaceManager.method_2795());
        (var2 as { packet: { method_186: (arg0: unknown) => void } }).packet.method_186(field_5832.interfaceManager.method_2797());
    } else {
        (var2 as { packet: { method_328: (arg0: unknown) => void } }).packet.method_328(arg1.method_2800());
        (var2 as { packet: { method_320: (arg0: number) => void } }).packet.method_320(Keyboard.method_939() ? 1 : 0);
    }
    (
        field_5832.field_2370.method_2228() as (
            | { method_2083: (arg0: { packet: unknown } | null) => void }
            | { method_2082: (arg0: unknown) => unknown }
            | { method_2082: (arg0: unknown) => { packet: unknown } }
            | { method_2083: (arg0: { packet: unknown }) => void }
        ) & { method_2083: (arg0: unknown) => void }
    ).method_2083(var2);
    field_5832.field_2372.method_2087(arg1.method_2799() * MapConstants.field_101, arg1.method_2804() * MapConstants.field_101, false);
    field_5832.field_3250.method_2097(false);
};

// 789 obf: bootstrap.hf._cgu._bbn
(MiniMenuAction.field_3203 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4661(ClientProt.field_2276, arg0);
};

// 789 obf: bootstrap.hf._cgw._bbn
(MiniMenuAction.field_3204 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4661(ClientProt.field_2277, arg0);
};

// 789 obf: bootstrap.hf._cha._bbn
(MiniMenuAction.field_3205 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4661(ClientProt.field_2278, arg0);
};

// 789 obf: bootstrap.hf._chc._bbn
(MiniMenuAction.field_3206 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4661(ClientProt.field_2279, arg0);
};

// 789 obf: bootstrap.hf._che._bbn
(MiniMenuAction.field_3207 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4661(ClientProt.field_2280, arg0);
};

// 789 obf: bootstrap.hf._chg._bbn
(MiniMenuAction.field_3225 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4661(ClientProt.field_2281, arg0);
};

// 789 obf: bootstrap.hf._mxy._bbn
(MiniMenuAction.field_3202 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4661(ClientProt.field_2282, arg0);
};

// 789 obf: bootstrap.jl.i
method_4661 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5832.field_2370.method_2228();
    const var2 = (var1 as typeof var1 & { method_2082: (arg0: unknown) => unknown }).method_2082(arg0);
    if (arg0 === ClientProt.field_2282) {
        (var2 as { packet: { method_328: (arg0: unknown) => void } }).packet.method_328(arg1.method_2799());
        (var2 as { packet: { method_318: (arg0: number) => void } }).packet.method_318(Keyboard.method_939() ? 1 : 0);
        (var2 as { packet: { method_186: (arg0: unknown) => void } }).packet.method_186(arg1.method_2804());
        (var2 as { packet: { method_328: (arg0: unknown) => void } }).packet.method_328(field_5832.interfaceManager.method_2797());
        (var2 as { packet: { method_345: (arg0: unknown) => void } }).packet.method_345(field_5832.interfaceManager.method_2796());
        (var2 as { packet: { method_327: (arg0: unknown) => void } }).packet.method_327(field_5832.interfaceManager.method_2795());
        (var2 as { packet: { method_328: (arg0: unknown) => void } }).packet.method_328(arg1.method_2800());
    } else {
        (var2 as { packet: { method_328: (arg0: unknown) => void } }).packet.method_328(arg1.method_2799());
        (var2 as { packet: { method_319: (arg0: number) => void } }).packet.method_319(Keyboard.method_939() ? 1 : 0);
        (var2 as { packet: { method_329: (arg0: unknown) => void } }).packet.method_329(arg1.method_2800());
        (var2 as { packet: { method_328: (arg0: unknown) => void } }).packet.method_328(arg1.method_2804());
    }
    (
        field_5832.field_2370.method_2228() as (
            | { method_2083: (arg0: { packet: unknown } | null) => void }
            | { method_2082: (arg0: unknown) => unknown }
            | { method_2082: (arg0: unknown) => { packet: unknown } }
            | { method_2083: (arg0: { packet: unknown }) => void }
        ) & { method_2083: (arg0: unknown) => void }
    ).method_2083(var2);
    field_5832.field_2372.method_2087(arg1.method_2799() * MapConstants.field_101, arg1.method_2804() * MapConstants.field_101, false);
    field_5832.field_3250.method_2097(false);
};

// 789 obf: bootstrap.hf._mye._bbn
(MiniMenuAction.field_3210 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2297, arg0);
};

// 789 obf: bootstrap.hf._myf._bbn
(MiniMenuAction.field_3211 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2298, arg0);
};

// 789 obf: bootstrap.hf._myg._bbn
(MiniMenuAction.field_3212 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2299, arg0);
};

// 789 obf: bootstrap.hf._myh._bbn
(MiniMenuAction.field_3213 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2300, arg0);
};

// 789 obf: bootstrap.hf._myj._bbn
(MiniMenuAction.field_3214 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2301, arg0);
};

// 789 obf: bootstrap.hf._myk._bbn
(MiniMenuAction.field_3215 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2302, arg0);
};

// 789 obf: bootstrap.hf._myl._bbn
(MiniMenuAction.field_3216 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2303, arg0);
};

// 789 obf: bootstrap.hf._mym._bbn
(MiniMenuAction.field_3217 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2304, arg0);
};

// 789 obf: bootstrap.hf._myn._bbn
(MiniMenuAction.field_3218 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2305, arg0);
};

// 789 obf: bootstrap.hf._myp._bbn
(MiniMenuAction.field_3219 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2306, arg0);
};

// 789 obf: bootstrap.hf._mzp._bbn
(MiniMenuAction.field_3238 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2297, arg0);
};

// 789 obf: bootstrap.hf._mzr._bbn
(MiniMenuAction.field_3239 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2298, arg0);
};

// 789 obf: bootstrap.hf._mzt._bbn
(MiniMenuAction.field_3240 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2299, arg0);
};

// 789 obf: bootstrap.hf._mzv._bbn
(MiniMenuAction.field_3241 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2300, arg0);
};

// 789 obf: bootstrap.hf._mzx._bbn
(MiniMenuAction.field_3242 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2301, arg0);
};

// 789 obf: bootstrap.hf._mzy._bbn
(MiniMenuAction.field_3243 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2302, arg0);
};

// 789 obf: bootstrap.hf._naa._bbn
(MiniMenuAction.field_3244 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2303, arg0);
};

// 789 obf: bootstrap.hf._nab._bbn
(MiniMenuAction.field_3245 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2304, arg0);
};

// 789 obf: bootstrap.hf._nad._bbn
(MiniMenuAction.field_3246 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2305, arg0);
};

// 789 obf: bootstrap.hf._naf._bbn
(MiniMenuAction.field_3247 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4662(ClientProt.field_2306, arg0);
};

// 789 obf: bootstrap.jl.h
method_4662 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5832.field_2370.method_2228();
    const var2 = (var1 as typeof var1 & { method_2082: (arg0: unknown) => unknown }).method_2082(arg0);
    (var2 as { packet: { method_320: (arg0: number) => void } }).packet.method_320(Keyboard.method_939() ? 1 : 0);
    (var2 as { packet: { method_186: (arg0: unknown) => void } }).packet.method_186(arg1.method_2800());
    (
        field_5832.field_2370.method_2228() as (
            | { method_2083: (arg0: { packet: unknown } | null) => void }
            | { method_2082: (arg0: unknown) => unknown }
            | { method_2082: (arg0: unknown) => { packet: unknown } }
            | { method_2083: (arg0: { packet: unknown }) => void }
        ) & { method_2083: (arg0: unknown) => void }
    ).method_2083(var2);
};

// 789 obf: bootstrap.hf._mxw._bbn
(MiniMenuAction.field_3200 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4663(arg0.method_2800());
};

// 789 obf: bootstrap.hf._mxx._bbn
(MiniMenuAction.field_3201 as { id: number; type: 8 } & { execute: (arg0?: unknown) => void }).execute = (arg0?: unknown): void => {
    method_4663(
        (
            field_5832.method_1784() as (
                | { method_1629: () => { method_1393: () => unknown; method_573: (arg0: unknown) => unknown } }
                | { method_1825: () => number }
                | { method_1712: () => unknown }
            ) & { method_1712: () => unknown }
        ).method_1712()
    );
};

// 789 obf: bootstrap.jl.f
method_4663 = (arg0: unknown): void => {
    const var1 = field_5832.field_2370.method_2228();
    const var2 = (var1 as typeof var1 & { method_2082: (arg0: { field_2251: number; field_2252: number }) => unknown }).method_2082(
        ClientProt.field_2307
    );
    (var2 as { packet: { method_187: (arg0: number) => void } }).packet.method_187(Keyboard.method_939() ? 1 : 0);
    (var2 as { packet: { method_186: (arg0: unknown) => void } }).packet.method_186(field_5832.interfaceManager.method_2797());
    (var2 as { packet: { method_196: (arg0: unknown) => void } }).packet.method_196(field_5832.interfaceManager.method_2796());
    (var2 as { packet: { method_329: (arg0: unknown) => void } }).packet.method_329(field_5832.interfaceManager.method_2795());
    (var2 as { packet: { method_329: (arg0: unknown) => void } }).packet.method_329(arg0);
    (
        field_5832.field_2370.method_2228() as (
            | { method_2083: (arg0: { packet: unknown } | null) => void }
            | { method_2082: (arg0: unknown) => unknown }
            | { method_2082: (arg0: unknown) => { packet: unknown } }
            | { method_2083: (arg0: { packet: unknown }) => void }
        ) & { method_2083: (arg0: unknown) => void }
    ).method_2083(var2);
    if ((field_5832.method_1784() as (| { method_1629: () => { method_1393: () => unknown; method_573: (arg0: unknown) => unknown } } | { method_1825: () => number } | { method_1712: () => unknown }) & { method_1712: () => unknown }).method_1712() !== arg0) {
        const var3 = field_5832.field_1663.method_1629(arg0);
        var3.method_573(field_5833);
        field_5832.field_2372.method_2087(field_5833[0], field_5833[2], false);
        field_5832.field_3250.method_2097(false);
    }
};

// 789 obf: bootstrap.jl.d
// 789 obf: bootstrap.jl
export class MiniMenuActionsThreeDView {
    private constructor() {}

    // 789 obf: bootstrap.jl._bi
    // 789 obf: bootstrap.jl.m
    static method_27(arg0: {
        // 789 obf: bootstrap._ckb
        method_1784: () =>
            | { method_1629: () => { method_1393: () => unknown; method_573: (arg0: unknown) => unknown } }
            | { method_1825: () => number }
            | { method_1712: () => unknown };
        // 789 obf: bootstrap._cnw
        field_3249: { method_2794: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
        // 789 obf: bootstrap._clq
        field_2370: {
            method_2228: () =>
                | { method_2083: (arg0: { packet: unknown } | null) => void }
                | { method_2082: (arg0: unknown) => unknown }
                | { method_2082: (arg0: unknown) => { packet: unknown } }
                | { method_2083: (arg0: { packet: unknown }) => void };
        };
        // 789 obf: bootstrap._cnm
        field_2372: typeof MinimapOverlay;
        // 789 obf: bootstrap._cmm
        field_3250: { method_2097: (arg0: boolean) => void };
        // 789 obf: bootstrap._coj
        interfaceManager: typeof InterfaceManager;
        // 789 obf: bootstrap._cms
        field_1663: {
            method_2798: (
                arg0: (
                    arg0: { method_1716: () => unknown },
                    arg1: {
                        // 789 obf: bootstrap._ngp
                        field_3251: string;
                    }
                ) => boolean,
                arg1: {
                    // 789 obf: bootstrap._ngp
                    field_3251: string;
                }
            ) => { method_1712: () => unknown };
            method_1629: (arg0: unknown) => { method_573: (arg0: Float32Array) => void };
        };
        // 789 obf: bootstrap._oe
        field_1707: { method_1898: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    }): void {
        field_5832 = arg0;
    }

    // 789 obf: bootstrap.jl._ngn
    static readonly method_2801: (
        arg0: number,
        arg1: number,
        arg2: number
    ) => {
        // 789 obf: bootstrap._efg
        packet: Packet;
    } | null = method_4658;

    // 789 obf: bootstrap.jl._ngo
    static method_2802(arg0: number, arg1: string): void {
        const var1 = field_5832.field_1663.method_2798(
            method_4664 as (
                arg0: { method_1716: () => unknown },
                arg1: {
                    // 789 obf: bootstrap._ngp
                    field_3251: string;
                }
            ) => boolean,
            { field_3251: arg1 }
        );
        if (var1 !== null) {
            let var2: unknown;
            if (arg0 === 1) {
                var2 = ClientProt.field_2297;
            } else if (arg0 === 2) {
                var2 = ClientProt.field_2298;
            } else if (arg0 === 3) {
                var2 = ClientProt.field_2299;
            } else if (arg0 === 4) {
                var2 = ClientProt.field_2300;
            } else if (arg0 === 5) {
                var2 = ClientProt.field_2301;
            } else if (arg0 === 6) {
                var2 = ClientProt.field_2302;
            } else if (arg0 === 7) {
                var2 = ClientProt.field_2303;
            } else if (arg0 === 8) {
                var2 = ClientProt.field_2304;
            } else if (arg0 === 9) {
                var2 = ClientProt.field_2305;
            } else if (arg0 === 10) {
                var2 = ClientProt.field_2306;
            } else {
                throw new Error('997 ');
            }
            const var3 = field_5832.field_2370.method_2228();
            const var4 = (var3 as typeof var3 & { method_2082: (arg0: unknown) => unknown }).method_2082(var2);
            (var4 as { packet: { method_320: (arg0: number) => void } }).packet.method_320(Keyboard.method_939() ? 1 : 0);
            (var4 as { packet: { method_186: (arg0: unknown) => void } }).packet.method_186(var1.method_1712());
            (
                field_5832.field_2370.method_2228() as (
                    | { method_2083: (arg0: { packet: unknown } | null) => void }
                    | { method_2082: (arg0: unknown) => unknown }
                    | { method_2082: (arg0: unknown) => { packet: unknown } }
                    | { method_2083: (arg0: { packet: unknown }) => void }
                ) & { method_2083: (arg0: unknown) => void }
            ).method_2083(var4);
        }
    }

    // 789 obf: bootstrap.jl._nhf
    static method_2803(arg0: string): undefined {
        if (!field_5832.interfaceManager.method_2656() || (field_5832.interfaceManager.method_2657() & (TargetMask.field_1665 | TargetMask.field_2908)) === 0) {
            return;
        }
        const var1 = field_5832.field_1663.method_2798(
            method_4664 as (
                arg0: { method_1716: () => unknown },
                arg1: {
                    // 789 obf: bootstrap._ngp
                    field_3251: string;
                }
            ) => boolean,
            { field_3251: arg0 }
        );
        if (var1 === null) {
            return;
        }
        if ((field_5832.method_1784() as (| { method_1629: () => { method_1393: () => unknown; method_573: (arg0: unknown) => unknown } } | { method_1825: () => number } | { method_1712: () => unknown }) & { method_1712: () => unknown }).method_1712() === var1.method_1712()) {
            if ((field_5832.interfaceManager.method_2657() & TargetMask.field_2908) === 0) {
                return;
            }
        } else if ((field_5832.interfaceManager.method_2657() & TargetMask.field_1665) === 0) {
            return;
        }

        method_4663(var1.method_1712());
    }
}

// 789 obf: bootstrap.jl.a
method_4664 = (arg0, arg1): boolean => {
    if (arg1.field_3251 === undefined) {
        throw new Error('998 ');
    }
    const var1 = arg0.method_1716();
    return var1 !== undefined && arg1.field_3251 !== undefined && var1.toLowerCase() === arg1.field_3251.toLowerCase();
};

// 789 obf: bootstrap.hf._myy._bbn
(
    MiniMenuAction.field_3227 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4665(ClientTriggerType.field_1879, arg0);
};

// 789 obf: bootstrap.hf._myz._bbn
(
    MiniMenuAction.field_3228 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4665(ClientTriggerType.field_1880, arg0);
};

// 789 obf: bootstrap.hf._mza._bbn
(
    MiniMenuAction.field_3229 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4665(ClientTriggerType.field_1881, arg0);
};

// 789 obf: bootstrap.hf._mzb._bbn
(
    MiniMenuAction.field_3230 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4665(ClientTriggerType.field_1882, arg0);
};

// 789 obf: bootstrap.hf._mzc._bbn
(
    MiniMenuAction.field_3231 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4665(ClientTriggerType.field_1883, arg0);
};

// 789 obf: bootstrap.jl.b
method_4665 = (arg0: unknown, arg1): void => {
    const var1 = arg1.method_2799();
    field_5832.field_1707.method_1898(arg0, arg1.method_2800(), var1);
};
