import type { InterfaceManager } from '../interface/InterfaceManager';
import type { MinimapOverlay } from '../draw/MinimapOverlay';
import type { Packet } from '../../bytepacking/Packet';
import type { MiniMenuEntry } from './MiniMenuEntry';
import { MapConstants } from '../../constants/MapConstants';
import { TargetMask_ } from '../../game/runetek5/config/iftype/componentproperties/TargetMask';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { MiniMenuAction } from './MiniMenuAction';

// 780 obf: bootstrap.bpn.j
let method_4574: (
    arg0: number,
    arg1: number,
    arg2: number
) => {
    // 780 obf: bootstrap._ecy
    packet: Packet;
} | null;
// 780 obf: bootstrap.bpn.k
let method_4575: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 780 obf: bootstrap.bpn.d
let method_4576: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 780 obf: bootstrap.bpn.i
let method_4577: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 780 obf: bootstrap.bpn.h
let method_4578: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 780 obf: bootstrap.bpn.f
let method_4579: (arg0: unknown) => void;
// 780 obf: bootstrap.bpn.a
let method_4580: (
    arg0: { method_2485: () => string },
    arg1: {
        // 780 obf: bootstrap._mzp
        field_3143: string;
    }
) => boolean;
// 780 obf: bootstrap.bpn.c
let method_4581: (arg0: unknown, arg1: MiniMenuEntry) => void;

// 780 obf: bootstrap.bpn.b
let field_5689: {
    // 780 obf: bootstrap._cjq
    method_1523: () =>
        | { method_1481: () => { method_1394: () => unknown; method_842: (arg0: unknown) => unknown } }
        | { method_2680: () => number }
        | { method_1524: () => unknown };
    // 780 obf: bootstrap._cnl
    field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    // 780 obf: bootstrap._clm
    field_2013: {
        method_2633: () =>
            | { method_1558: (arg0: { packet: unknown } | null) => void }
            | { method_1557: (arg0: unknown) => unknown }
            | { method_1557: (arg0: unknown) => { packet: unknown } }
            | { method_1558: (arg0: { packet: unknown }) => void };
    };
    // 780 obf: bootstrap._cne
    field_3126: typeof MinimapOverlay;
    // 780 obf: bootstrap._cnc
    field_3142: { method_2795: (arg0: boolean) => void };
    // 780 obf: bootstrap._cku
    field_3094: typeof InterfaceManager;
    // 780 obf: bootstrap._cmm
    field_1460: {
        method_2796: (
            arg0: (
                arg0: { method_2485: () => unknown },
                arg1: {
                    // 780 obf: bootstrap._mzp
                    field_3143: string;
                }
            ) => boolean,
            arg1: {
                // 780 obf: bootstrap._mzp
                field_3143: string;
            }
        ) => { method_1524: () => unknown };
        method_1481: (arg0: unknown) => { method_842: (arg0: Float32Array) => void };
    };
    // 780 obf: bootstrap._ob
    field_3124: { method_2797: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
};
// 780 obf: bootstrap.bpn.g
const field_5690 = new Float32Array(3);

// 780 obf: bootstrap.bjs._mqv._bce
(
    MiniMenuAction.field_1504 as { id: number } & {
        execute: (arg0: { method_2798: () => number; method_2803: () => unknown; method_2799: () => number }) => void;
    }
).execute = (arg0): void => {
    const var1 = (
        field_5689.method_1523() as (
            | { method_1481: () => { method_1394: () => unknown; method_842: (arg0: unknown) => unknown } }
            | { method_2680: () => number }
            | { method_1524: () => unknown }
        ) & { method_1481: () => unknown }
    ).method_1481();
    if (var1 !== undefined) {
        if ((field_5689.method_1523() as (| { method_1481: () => { method_1394: () => unknown; method_842: (arg0: unknown) => unknown } } | { method_2680: () => number } | { method_1524: () => unknown }) & { method_2680: () => number }).method_2680() > 0 && Keyboard.method_390() && Keyboard.method_388()) {
            field_5689.field_3123.method_2681(
                (var1 as typeof var1 & { method_1394: () => unknown }).method_1394(),
                arg0.method_2798(),
                arg0.method_2803()
            );
        } else {
            const var2 = (
                method_4574 as ((
                    arg0: number,
                    arg1: unknown,
                    arg2: number
                ) => {
                    // 780 obf: bootstrap._ecy
                    packet: Packet;
                } | null) &
                    typeof method_4574
            )(arg0.method_2798(), arg0.method_2803(), arg0.method_2799());
            if (arg0.method_2799() === 1) {
                var2!.packet.method_286(-1);
                var2!.packet.method_286(-1);
                var2!.packet.method_288(0);
                var2!.packet.method_286(57);
                var2!.packet.method_286(0);
                var2!.packet.method_286(0);
                var2!.packet.method_286(89);
                (var1 as typeof var1 & { method_842: (arg0: Float32Array<ArrayBuffer>) => void }).method_842(field_5690);
                var2!.packet.method_288(field_5690[0]);
                var2!.packet.method_288(field_5690[1]);
                var2!.packet.method_286(63);
            }
            (
                field_5689.field_2013.method_2633() as (
                    | { method_1558: (arg0: { packet: unknown } | null) => void }
                    | { method_1557: (arg0: unknown) => unknown }
                    | { method_1557: (arg0: unknown) => { packet: unknown } }
                    | { method_1558: (arg0: { packet: unknown }) => void }
                ) & {
                    method_1558: (
                        arg0: {
                            // 780 obf: bootstrap._ecy
                            packet: Packet;
                        } | null
                    ) => void;
                }
            ).method_1558(var2);
        }
    }
};

// 780 obf: bootstrap.bpn.j
method_4574 = (arg0: number, arg1: number, arg2: number) => {
    let var1: {
        // 780 obf: bootstrap._ecy
        packet: Packet;
    } | null = null;
    const var2 = field_5689.field_2013.method_2633();
    if (arg2 === 0) {
        var1 = (
            var2 as typeof var2 & {
                method_1557: (arg0: { field_1535: number; field_1477: number }) => {
                    // 780 obf: bootstrap._ecy
                    packet: Packet;
                } | null;
            }
        ).method_1557(ClientProt.field_1816);
    } else if (arg2 === 1) {
        var1 = (
            var2 as typeof var2 & {
                method_1557: (arg0: { field_1535: number; field_1477: number }) => {
                    // 780 obf: bootstrap._ecy
                    packet: Packet;
                } | null;
            }
        ).method_1557(ClientProt.field_1808);
    }

    var1!.packet.method_339(arg0);
    var1!.packet.method_330(Keyboard.method_390() ? 1 : 0);
    var1!.packet.method_338(arg1);
    field_5689.field_3126.method_2794(arg0 * MapConstants.field_937, arg1 * MapConstants.field_937, false);
    field_5689.field_3142.method_2795(false);
    return var1;
};

// 780 obf: bootstrap.bjs._cgi._bce
(MiniMenuAction.field_2216 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4575(ClientProt.field_1768, arg0);
};

// 780 obf: bootstrap.bjs._cgk._bce
(MiniMenuAction.field_2217 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4575(ClientProt.field_1769, arg0);
};

// 780 obf: bootstrap.bjs._cgm._bce
(MiniMenuAction.field_2218 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4575(ClientProt.field_1770, arg0);
};

// 780 obf: bootstrap.bjs._cgo._bce
(MiniMenuAction.field_2219 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4575(ClientProt.field_1771, arg0);
};

// 780 obf: bootstrap.bjs._cgp._bce
(MiniMenuAction.field_2248 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4575(ClientProt.field_1772, arg0);
};

// 780 obf: bootstrap.bjs._cgq._bce
(MiniMenuAction.field_2249 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4575(ClientProt.field_1773, arg0);
};

// 780 obf: bootstrap.bjs._mqo._bce
(MiniMenuAction.field_2215 as { id: number; type: 3 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4575(ClientProt.field_1774, arg0);
};

// 780 obf: bootstrap.bpn.k
method_4575 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5689.field_2013.method_2633();
    const var2 = (var1 as typeof var1 & { method_1557: (arg0: unknown) => unknown }).method_1557(arg0);
    if (arg0 === ClientProt.field_1774) {
        (var2 as { packet: { method_330: (arg0: number) => void } }).packet.method_330(Keyboard.method_390() ? 1 : 0);
        (var2 as { packet: { method_338: (arg0: unknown) => void } }).packet.method_338(arg1.method_2803());
        (var2 as { packet: { method_288: (arg0: unknown) => void } }).packet.method_288(field_5689.field_3094.method_2725());
        (var2 as { packet: { method_339: (arg0: unknown) => void } }).packet.method_339(field_5689.field_3094.method_2724());
        (var2 as { packet: { method_338: (arg0: unknown) => void } }).packet.method_338(arg1.method_2798());
        (var2 as { packet: { method_356: (arg0: unknown) => void } }).packet.method_356(field_5689.field_3094.method_2723());
        (var2 as { packet: { method_290: (arg0: unknown) => void } }).packet.method_290(arg1.method_2799());
    } else {
        (var2 as { packet: { method_357: (arg0: unknown) => void } }).packet.method_357(arg1.method_2799());
        (var2 as { packet: { method_288: (arg0: unknown) => void } }).packet.method_288(arg1.method_2798());
        (var2 as { packet: { method_286: (arg0: number) => void } }).packet.method_286(Keyboard.method_390() ? 1 : 0);
        (var2 as { packet: { method_337: (arg0: unknown) => void } }).packet.method_337(arg1.method_2803());
    }
    (
        field_5689.field_2013.method_2633() as (
            | { method_1558: (arg0: { packet: unknown } | null) => void }
            | { method_1557: (arg0: unknown) => unknown }
            | { method_1557: (arg0: unknown) => { packet: unknown } }
            | { method_1558: (arg0: { packet: unknown }) => void }
        ) & { method_1558: (arg0: unknown) => void }
    ).method_1558(var2);
    field_5689.field_3126.method_2794(arg1.method_2798() * MapConstants.field_937, arg1.method_2803() * MapConstants.field_937, false);
    field_5689.field_3142.method_2795(false);
};
// 780 obf: bootstrap.bjs._cfx._bce
(MiniMenuAction.field_2221 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_2259 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4576(ClientProt.field_1761, arg0);
};
// 780 obf: bootstrap.bjs._cfz._bce
(MiniMenuAction.field_2222 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_2260 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4576(ClientProt.field_1762, arg0);
};
// 780 obf: bootstrap.bjs._cga._bce
(MiniMenuAction.field_2223 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_2261 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4576(ClientProt.field_1763, arg0);
};
// 780 obf: bootstrap.bjs._cgb._bce
(MiniMenuAction.field_2224 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_2262 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4576(ClientProt.field_1764, arg0);
};
// 780 obf: bootstrap.bjs._cgd._bce
(MiniMenuAction.field_2225 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_2263 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4576(ClientProt.field_1765, arg0);
};
// 780 obf: bootstrap.bjs._cgf._bce
(MiniMenuAction.field_2250 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    MiniMenuAction.field_2264 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }
).execute = (arg0: MiniMenuEntry): void => {
    method_4576(ClientProt.field_1766, arg0);
};

// 780 obf: bootstrap.bjs._mqq._bce
(MiniMenuAction.field_2220 as { id: number; type: 4 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4576(ClientProt.field_1767, arg0);
};

// 780 obf: bootstrap.bpn.d
method_4576 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5689.field_2013.method_2633();
    const var2 = (var1 as typeof var1 & { method_1557: (arg0: unknown) => unknown }).method_1557(arg0);
    if (arg0 === ClientProt.field_1767) {
        (var2 as { packet: { method_328: (arg0: number) => void } }).packet.method_328(Keyboard.method_390() ? 1 : 0);
        (var2 as { packet: { method_339: (arg0: unknown) => void } }).packet.method_339(arg1.method_2799());
        (var2 as { packet: { method_337: (arg0: unknown) => void } }).packet.method_337(field_5689.field_3094.method_2725());
        (var2 as { packet: { method_355: (arg0: unknown) => void } }).packet.method_355(field_5689.field_3094.method_2723());
        (var2 as { packet: { method_337: (arg0: unknown) => void } }).packet.method_337(field_5689.field_3094.method_2724());
    } else {
        (var2 as { packet: { method_329: (arg0: number) => void } }).packet.method_329(Keyboard.method_390() ? 1 : 0);
        (var2 as { packet: { method_337: (arg0: unknown) => void } }).packet.method_337(arg1.method_2799());
    }
    (
        field_5689.field_2013.method_2633() as (
            | { method_1558: (arg0: { packet: unknown } | null) => void }
            | { method_1557: (arg0: unknown) => unknown }
            | { method_1557: (arg0: unknown) => { packet: unknown } }
            | { method_1558: (arg0: { packet: unknown }) => void }
        ) & { method_1558: (arg0: unknown) => void }
    ).method_1558(var2);
    field_5689.field_3126.method_2794(arg1.method_2798() * MapConstants.field_937, arg1.method_2803() * MapConstants.field_937, false);
    field_5689.field_3142.method_2795(false);
};

// 780 obf: bootstrap.bjs._cgr._bce
(MiniMenuAction.field_2229 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4577(ClientProt.field_1754, arg0);
};

// 780 obf: bootstrap.bjs._cgs._bce
(MiniMenuAction.field_2230 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4577(ClientProt.field_1755, arg0);
};

// 780 obf: bootstrap.bjs._cgu._bce
(MiniMenuAction.field_2231 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4577(ClientProt.field_1756, arg0);
};

// 780 obf: bootstrap.bjs._cgv._bce
(MiniMenuAction.field_2232 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4577(ClientProt.field_1757, arg0);
};

// 780 obf: bootstrap.bjs._chb._bce
(MiniMenuAction.field_2233 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4577(ClientProt.field_1758, arg0);
};

// 780 obf: bootstrap.bjs._chc._bce
(MiniMenuAction.field_2251 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4577(ClientProt.field_1759, arg0);
};

// 780 obf: bootstrap.bjs._mqt._bce
(MiniMenuAction.field_2228 as { id: number; type: 2 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4577(ClientProt.field_1760, arg0);
};

// 780 obf: bootstrap.bpn.i
method_4577 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5689.field_2013.method_2633();
    const var2 = (var1 as typeof var1 & { method_1557: (arg0: unknown) => unknown }).method_1557(arg0);
    if (arg0 === ClientProt.field_1760) {
        (var2 as { packet: { method_337: (arg0: unknown) => void } }).packet.method_337(arg1.method_2799());
        (var2 as { packet: { method_356: (arg0: unknown) => void } }).packet.method_356(field_5689.field_3094.method_2723());
        (var2 as { packet: { method_338: (arg0: unknown) => void } }).packet.method_338(field_5689.field_3094.method_2725());
        (var2 as { packet: { method_337: (arg0: unknown) => void } }).packet.method_337(arg1.method_2803());
        (var2 as { packet: { method_288: (arg0: unknown) => void } }).packet.method_288(field_5689.field_3094.method_2724());
        (var2 as { packet: { method_329: (arg0: number) => void } }).packet.method_329(Keyboard.method_390() ? 1 : 0);
        (var2 as { packet: { method_337: (arg0: unknown) => void } }).packet.method_337(arg1.method_2798());
    } else {
        (var2 as { packet: { method_329: (arg0: number) => void } }).packet.method_329(Keyboard.method_390() ? 1 : 0);
        (var2 as { packet: { method_337: (arg0: unknown) => void } }).packet.method_337(arg1.method_2798());
        (var2 as { packet: { method_339: (arg0: unknown) => void } }).packet.method_339(arg1.method_2803());
        (var2 as { packet: { method_339: (arg0: unknown) => void } }).packet.method_339(arg1.method_2799());
    }
    (
        field_5689.field_2013.method_2633() as (
            | { method_1558: (arg0: { packet: unknown } | null) => void }
            | { method_1557: (arg0: unknown) => unknown }
            | { method_1557: (arg0: unknown) => { packet: unknown } }
            | { method_1558: (arg0: { packet: unknown }) => void }
        ) & { method_1558: (arg0: unknown) => void }
    ).method_1558(var2);
    field_5689.field_3126.method_2794(arg1.method_2798() * MapConstants.field_937, arg1.method_2803() * MapConstants.field_937, false);
    field_5689.field_3142.method_2795(false);
};

// 780 obf: bootstrap.bjs._mqz._bce
(MiniMenuAction.field_2236 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1775, arg0);
};

// 780 obf: bootstrap.bjs._mrb._bce
(MiniMenuAction.field_2237 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1776, arg0);
};

// 780 obf: bootstrap.bjs._mrc._bce
(MiniMenuAction.field_2238 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1777, arg0);
};

// 780 obf: bootstrap.bjs._mre._bce
(MiniMenuAction.field_2239 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1778, arg0);
};

// 780 obf: bootstrap.bjs._mrf._bce
(MiniMenuAction.field_2240 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1779, arg0);
};

// 780 obf: bootstrap.bjs._mrg._bce
(MiniMenuAction.field_2241 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1780, arg0);
};

// 780 obf: bootstrap.bjs._mrh._bce
(MiniMenuAction.field_2242 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1781, arg0);
};

// 780 obf: bootstrap.bjs._mrj._bce
(MiniMenuAction.field_2243 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1782, arg0);
};

// 780 obf: bootstrap.bjs._mrl._bce
(MiniMenuAction.field_2244 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1783, arg0);
};

// 780 obf: bootstrap.bjs._mrm._bce
(MiniMenuAction.field_2245 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1784, arg0);
};

// 780 obf: bootstrap.bjs._mso._bce
(MiniMenuAction.field_2265 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1775, arg0);
};

// 780 obf: bootstrap.bjs._msq._bce
(MiniMenuAction.field_2266 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1776, arg0);
};

// 780 obf: bootstrap.bjs._msr._bce
(MiniMenuAction.field_2267 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1777, arg0);
};

// 780 obf: bootstrap.bjs._mss._bce
(MiniMenuAction.field_2268 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1778, arg0);
};

// 780 obf: bootstrap.bjs._mst._bce
(MiniMenuAction.field_2269 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1779, arg0);
};

// 780 obf: bootstrap.bjs._msv._bce
(MiniMenuAction.field_2270 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1780, arg0);
};

// 780 obf: bootstrap.bjs._msw._bce
(MiniMenuAction.field_2271 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1781, arg0);
};

// 780 obf: bootstrap.bjs._msx._bce
(MiniMenuAction.field_2272 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1782, arg0);
};

// 780 obf: bootstrap.bjs._msy._bce
(MiniMenuAction.field_2273 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1783, arg0);
};

// 780 obf: bootstrap.bjs._msz._bce
(MiniMenuAction.field_2274 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4578(ClientProt.field_1784, arg0);
};

// 780 obf: bootstrap.bpn.h
method_4578 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_5689.field_2013.method_2633();
    const var2 = (var1 as typeof var1 & { method_1557: (arg0: unknown) => unknown }).method_1557(arg0);
    (var2 as { packet: { method_286: (arg0: number) => void } }).packet.method_286(Keyboard.method_390() ? 1 : 0);
    (var2 as { packet: { method_339: (arg0: unknown) => void } }).packet.method_339(arg1.method_2799());
    (
        field_5689.field_2013.method_2633() as (
            | { method_1558: (arg0: { packet: unknown } | null) => void }
            | { method_1557: (arg0: unknown) => unknown }
            | { method_1557: (arg0: unknown) => { packet: unknown } }
            | { method_1558: (arg0: { packet: unknown }) => void }
        ) & { method_1558: (arg0: unknown) => void }
    ).method_1558(var2);
};

// 780 obf: bootstrap.bjs._mqr._bce
(MiniMenuAction.field_2226 as { id: number; type: 7 } & { execute: (arg0: MiniMenuEntry) => void }).execute = (
    arg0: MiniMenuEntry
): void => {
    method_4579(arg0.method_2799());
};

// 780 obf: bootstrap.bjs._mqs._bce
(MiniMenuAction.field_2227 as { id: number; type: 8 } & { execute: (arg0?: unknown) => void }).execute = (arg0?: unknown): void => {
    method_4579(
        (
            field_5689.method_1523() as (
                | { method_1481: () => { method_1394: () => unknown; method_842: (arg0: unknown) => unknown } }
                | { method_2680: () => number }
                | { method_1524: () => unknown }
            ) & { method_1524: () => unknown }
        ).method_1524()
    );
};

// 780 obf: bootstrap.bpn.f
method_4579 = (arg0: unknown): void => {
    const var1 = field_5689.field_2013.method_2633();
    const var2 = (var1 as typeof var1 & { method_1557: (arg0: { field_1535: number; field_1477: number }) => unknown }).method_1557(
        ClientProt.field_1785
    );
    (var2 as { packet: { method_338: (arg0: unknown) => void } }).packet.method_338(field_5689.field_3094.method_2724());
    (var2 as { packet: { method_357: (arg0: unknown) => void } }).packet.method_357(field_5689.field_3094.method_2723());
    (var2 as { packet: { method_339: (arg0: unknown) => void } }).packet.method_339(arg0);
    (var2 as { packet: { method_286: (arg0: number) => void } }).packet.method_286(Keyboard.method_390() ? 1 : 0);
    (var2 as { packet: { method_288: (arg0: unknown) => void } }).packet.method_288(field_5689.field_3094.method_2725());
    (
        field_5689.field_2013.method_2633() as (
            | { method_1558: (arg0: { packet: unknown } | null) => void }
            | { method_1557: (arg0: unknown) => unknown }
            | { method_1557: (arg0: unknown) => { packet: unknown } }
            | { method_1558: (arg0: { packet: unknown }) => void }
        ) & { method_1558: (arg0: unknown) => void }
    ).method_1558(var2);
    if ((field_5689.method_1523() as (| { method_1481: () => { method_1394: () => unknown; method_842: (arg0: unknown) => unknown } } | { method_2680: () => number } | { method_1524: () => unknown }) & { method_1524: () => unknown }).method_1524() !== arg0) {
        const var3 = field_5689.field_1460.method_1481(arg0);
        var3.method_842(field_5690);
        field_5689.field_3126.method_2794(field_5690[0], field_5690[2], false);
        field_5689.field_3142.method_2795(false);
    }
};

// 780 obf: bootstrap.bpn.e
// 780 obf: bootstrap.bpn
export class MiniMenuActionsThreeDView {
    private constructor() {}

    // 780 obf: bootstrap.bpn._bi
    // 780 obf: bootstrap.bpn.m
    static method_7(arg0: {
        // 780 obf: bootstrap._cjq
        method_1523: () =>
            | { method_1481: () => { method_1394: () => unknown; method_842: (arg0: unknown) => unknown } }
            | { method_2680: () => number }
            | { method_1524: () => unknown };
        // 780 obf: bootstrap._cnl
        field_3123: { method_2681: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
        // 780 obf: bootstrap._clm
        field_2013: {
            method_2633: () =>
                | { method_1558: (arg0: { packet: unknown } | null) => void }
                | { method_1557: (arg0: unknown) => unknown }
                | { method_1557: (arg0: unknown) => { packet: unknown } }
                | { method_1558: (arg0: { packet: unknown }) => void };
        };
        // 780 obf: bootstrap._cne
        field_3126: typeof MinimapOverlay;
        // 780 obf: bootstrap._cnc
        field_3142: { method_2795: (arg0: boolean) => void };
        // 780 obf: bootstrap._cku
        field_3094: typeof InterfaceManager;
        // 780 obf: bootstrap._cmm
        field_1460: {
            method_2796: (
                arg0: (
                    arg0: { method_2485: () => unknown },
                    arg1: {
                        // 780 obf: bootstrap._mzp
                        field_3143: string;
                    }
                ) => boolean,
                arg1: {
                    // 780 obf: bootstrap._mzp
                    field_3143: string;
                }
            ) => { method_1524: () => unknown };
            method_1481: (arg0: unknown) => { method_842: (arg0: Float32Array) => void };
        };
        // 780 obf: bootstrap._ob
        field_3124: { method_2797: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    }): void {
        field_5689 = arg0;
    }

    // 780 obf: bootstrap.bpn._mzn
    static readonly method_2800: (
        arg0: number,
        arg1: number,
        arg2: number
    ) => {
        // 780 obf: bootstrap._ecy
        packet: Packet;
    } | null = method_4574;

    // 780 obf: bootstrap.bpn._mzo
    static method_2801(arg0: number, arg1: string): void {
        const var1 = field_5689.field_1460.method_2796(
            method_4580 as (
                arg0: { method_2485: () => unknown },
                arg1: {
                    // 780 obf: bootstrap._mzp
                    field_3143: string;
                }
            ) => boolean,
            { field_3143: arg1 }
        );
        if (var1 !== null) {
            let var2: unknown;
            if (arg0 === 1) {
                var2 = ClientProt.field_1775;
            } else if (arg0 === 2) {
                var2 = ClientProt.field_1776;
            } else if (arg0 === 3) {
                var2 = ClientProt.field_1777;
            } else if (arg0 === 4) {
                var2 = ClientProt.field_1778;
            } else if (arg0 === 5) {
                var2 = ClientProt.field_1779;
            } else if (arg0 === 6) {
                var2 = ClientProt.field_1780;
            } else if (arg0 === 7) {
                var2 = ClientProt.field_1781;
            } else if (arg0 === 8) {
                var2 = ClientProt.field_1782;
            } else if (arg0 === 9) {
                var2 = ClientProt.field_1783;
            } else if (arg0 === 10) {
                var2 = ClientProt.field_1784;
            } else {
                throw new Error('1173 ');
            }
            const var3 = field_5689.field_2013.method_2633();
            const var4 = (var3 as typeof var3 & { method_1557: (arg0: unknown) => unknown }).method_1557(var2);
            (var4 as { packet: { method_286: (arg0: number) => void } }).packet.method_286(Keyboard.method_390() ? 1 : 0);
            (var4 as { packet: { method_339: (arg0: unknown) => void } }).packet.method_339(var1.method_1524());
            (
                field_5689.field_2013.method_2633() as (
                    | { method_1558: (arg0: { packet: unknown } | null) => void }
                    | { method_1557: (arg0: unknown) => unknown }
                    | { method_1557: (arg0: unknown) => { packet: unknown } }
                    | { method_1558: (arg0: { packet: unknown }) => void }
                ) & { method_1558: (arg0: unknown) => void }
            ).method_1558(var4);
        }
    }

    // 780 obf: bootstrap.bpn._nag
    static method_2802(arg0: string): undefined {
        if (!field_5689.field_3094.method_2695() || (field_5689.field_3094.method_2696() & (TargetMask_.field_1440 | TargetMask_.field_2213)) === 0) {
            return;
        }
        const var1 = field_5689.field_1460.method_2796(
            method_4580 as (
                arg0: { method_2485: () => unknown },
                arg1: {
                    // 780 obf: bootstrap._mzp
                    field_3143: string;
                }
            ) => boolean,
            { field_3143: arg0 }
        );
        if (var1 === null) {
            return;
        }
        if ((field_5689.method_1523() as (| { method_1481: () => { method_1394: () => unknown; method_842: (arg0: unknown) => unknown } } | { method_2680: () => number } | { method_1524: () => unknown }) & { method_1524: () => unknown }).method_1524() === var1.method_1524()) {
            if ((field_5689.field_3094.method_2696() & TargetMask_.field_2213) === 0) {
                return;
            }
        } else if ((field_5689.field_3094.method_2696() & TargetMask_.field_1440) === 0) {
            return;
        }

        method_4579(var1.method_1524());
    }
}

// 780 obf: bootstrap.bpn.a
method_4580 = (arg0, arg1): boolean => {
    if (arg1.field_3143 === undefined) {
        throw new Error('1174 ');
    }
    const var1 = arg0.method_2485();
    return var1 !== undefined && arg1.field_3143 !== undefined && var1.toLowerCase() === arg1.field_3143.toLowerCase();
};

// 780 obf: bootstrap.bjs._mru._bce
(
    MiniMenuAction.field_2254 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4581(ClientTriggerType.field_3102, arg0);
};

// 780 obf: bootstrap.bjs._mrv._bce
(
    MiniMenuAction.field_2255 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4581(ClientTriggerType.field_3103, arg0);
};

// 780 obf: bootstrap.bjs._mrx._bce
(
    MiniMenuAction.field_2256 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4581(ClientTriggerType.field_3104, arg0);
};

// 780 obf: bootstrap.bjs._mrz._bce
(
    MiniMenuAction.field_2257 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4581(ClientTriggerType.field_3105, arg0);
};

// 780 obf: bootstrap.bjs._msb._bce
(
    MiniMenuAction.field_2258 as { id: number; type: 9 } & {
        execute: (arg0: MiniMenuEntry) => void;
    }
).execute = (arg0): void => {
    method_4581(ClientTriggerType.field_3106, arg0);
};

// 780 obf: bootstrap.bpn.c
method_4581 = (arg0: unknown, arg1): void => {
    const var1 = arg1.method_2798();
    field_5689.field_3124.method_2797(arg0, arg1.method_2799(), var1);
};
