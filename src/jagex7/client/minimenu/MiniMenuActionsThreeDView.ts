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

// 831 obf: bootstrap.bip.g
let method_5015: (
    arg0: number,
    arg1: number,
    arg2: number
) => {
    // 831 obf: bootstrap._eib
    packet: Packet;
} | null;
// 831 obf: bootstrap.bip.n
let method_5016: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 831 obf: bootstrap.bip.d
let method_5017: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 831 obf: bootstrap.bip.k
let method_5018: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 831 obf: bootstrap.bip.j
let method_5019: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 831 obf: bootstrap.bip.h
let method_5020: (arg0: unknown) => void;
// 831 obf: bootstrap.bip.a
let method_5021: (
    arg0: { method_1742: () => string },
    arg1: {
        // 831 obf: bootstrap._nub
        field_4079: string;
    }
) => boolean;
// 831 obf: bootstrap.bip.c
let method_5022: (arg0: unknown, arg1: MiniMenuEntry) => void;

// 831 obf: bootstrap.bip.m
let field_6561: {
    // 831 obf: bootstrap._clb
    method_1810: () =>
        | { method_1690: () => { method_1637: () => unknown; method_942: (arg0: unknown) => unknown } }
        | { method_1870: () => number }
        | { method_1734: () => unknown };
    // 831 obf: bootstrap._cpe
    field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    // 831 obf: bootstrap._cms
    field_3318: {
        method_3069: () =>
            | { method_2385: (arg0: { packet: unknown } | null) => void }
            | { method_2384: (arg0: unknown) => unknown }
            | { method_2384: (arg0: unknown) => { packet: unknown } }
            | { method_2385: (arg0: { packet: unknown }) => void };
    };
    // 831 obf: bootstrap._cou
    field_4078: typeof MinimapOverlay;
    // 831 obf: bootstrap._cnq
    field_287: { method_3249: (arg0: boolean) => void };
    // 831 obf: bootstrap._cpq
    interfaceManager: typeof InterfaceManager;
    // 831 obf: bootstrap._cnv
    field_2178: {
        method_1900: (
            arg0: (
                arg0: { method_1742: () => unknown },
                arg1: {
                    // 831 obf: bootstrap._nub
                    field_4079: string;
                }
            ) => boolean,
            arg1: {
                // 831 obf: bootstrap._nub
                field_4079: string;
            }
        ) => { method_1734: () => unknown };
        method_1690: (arg0: unknown) => { method_942: (arg0: Float32Array) => void };
    };
    // 831 obf: bootstrap._on
    field_2256: { method_2424: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
};
// 831 obf: bootstrap.bip.i
const field_6562 = new Float32Array(3);

// 831 obf: bootstrap.brn._nll._bcq
MiniMenuAction.field_100.execute = (arg0): void => {
    const var1 = (
        field_6561.method_1810() as (
            | { method_1690: () => { method_1637: () => unknown; method_942: (arg0: unknown) => unknown } }
            | { method_1870: () => number }
            | { method_1734: () => unknown }
        ) & { method_1690: () => unknown }
    ).method_1690();
    if (var1 !== undefined) {
        if ((field_6561.method_1810() as (| { method_1690: () => { method_1637: () => unknown; method_942: (arg0: unknown) => unknown } } | { method_1870: () => number } | { method_1734: () => unknown }) & { method_1870: () => number }).method_1870() > 0 && Keyboard.method_64() && Keyboard.method_62()) {
            field_6561.field_4056.method_3641(
                (var1 as typeof var1 & { method_1637: () => unknown }).method_1637(),
                arg0.method_2948(),
                arg0.method_2949()
            );
        } else {
            const var2 = method_5015(arg0.method_2948(), arg0.method_2949(), arg0.method_2950());
            if (arg0.method_2950() === 1) {
                var2!.packet.method_210(-1);
                var2!.packet.method_210(-1);
                var2!.packet.method_212(0);
                var2!.packet.method_210(57);
                var2!.packet.method_210(0);
                var2!.packet.method_210(0);
                var2!.packet.method_210(89);
                (var1 as typeof var1 & { method_942: (arg0: Float32Array<ArrayBuffer>) => void }).method_942(field_6562);
                var2!.packet.method_212(field_6562[0]);
                var2!.packet.method_212(field_6562[1]);
                var2!.packet.method_210(63);
            }
            (
                field_6561.field_3318.method_3069() as (
                    | { method_2385: (arg0: { packet: unknown } | null) => void }
                    | { method_2384: (arg0: unknown) => unknown }
                    | { method_2384: (arg0: unknown) => { packet: unknown } }
                    | { method_2385: (arg0: { packet: unknown }) => void }
                ) & {
                    method_2385: (
                        arg0: {
                            // 831 obf: bootstrap._eib
                            packet: Packet;
                        } | null
                    ) => void;
                }
            ).method_2385(var2);
        }
    }
};

// 831 obf: bootstrap.bip.g
method_5015 = (arg0: number, arg1: number, arg2: number) => {
    let var1: {
        // 831 obf: bootstrap._eib
        packet: Packet;
    } | null = null;
    const var2 = field_6561.field_3318.method_3069();
    if (arg2 === 0) {
        var1 = (
            var2 as typeof var2 & {
                method_2384: (arg0: { field_105: number; field_106: number }) => {
                    // 831 obf: bootstrap._eib
                    packet: Packet;
                } | null;
            }
        ).method_2384(ClientProt.field_3284);
    } else if (arg2 === 1) {
        var1 = (
            var2 as typeof var2 & {
                method_2384: (arg0: { field_105: number; field_106: number }) => {
                    // 831 obf: bootstrap._eib
                    packet: Packet;
                } | null;
            }
        ).method_2384(ClientProt.field_3276);
    }

    var1!.packet.method_264(arg0);
    var1!.packet.method_210(Keyboard.method_64() ? 1 : 0);
    var1!.packet.method_264(arg1);
    field_6561.field_4078.method_3254(arg0 * MapConstants.field_912, arg1 * MapConstants.field_912, false);
    field_6561.field_287.method_3249(false);
    return var1;
};

// 831 obf: bootstrap.brn._chd._bcq
MiniMenuAction.field_299.execute = (arg0: MiniMenuEntry): void => {
    method_5016(ClientProt.field_3238, arg0);
};

// 831 obf: bootstrap.brn._che._bcq
MiniMenuAction.field_300.execute = (arg0: MiniMenuEntry): void => {
    method_5016(ClientProt.field_3239, arg0);
};

// 831 obf: bootstrap.brn._chf._bcq
MiniMenuAction.field_301.execute = (arg0: MiniMenuEntry): void => {
    method_5016(ClientProt.field_3240, arg0);
};

// 831 obf: bootstrap.brn._chh._bcq
MiniMenuAction.field_302.execute = (arg0: MiniMenuEntry): void => {
    method_5016(ClientProt.field_3241, arg0);
};

// 831 obf: bootstrap.brn._chj._bcq
MiniMenuAction.field_333.execute = (arg0: MiniMenuEntry): void => {
    method_5016(ClientProt.field_3242, arg0);
};

// 831 obf: bootstrap.brn._chl._bcq
MiniMenuAction.field_334.execute = (arg0: MiniMenuEntry): void => {
    method_5016(ClientProt.field_3243, arg0);
};

// 831 obf: bootstrap.brn._nlf._bcq
MiniMenuAction.field_298.execute = (arg0: MiniMenuEntry): void => {
    method_5016(ClientProt.field_3244, arg0);
};

// 831 obf: bootstrap.bip.n
method_5016 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_6561.field_3318.method_3069();
    const var2 = (var1 as typeof var1 & { method_2384: (arg0: unknown) => unknown }).method_2384(arg0);
    if (arg0 === ClientProt.field_3244) {
        (var2 as { packet: { method_283: (arg0: unknown) => void } }).packet.method_283(field_6561.interfaceManager.method_2944());
        (var2 as { packet: { method_255: (arg0: number) => void } }).packet.method_255(Keyboard.method_64() ? 1 : 0);
        (var2 as { packet: { method_214: (arg0: unknown) => void } }).packet.method_214(arg1.method_2950());
        (var2 as { packet: { method_263: (arg0: unknown) => void } }).packet.method_263(arg1.method_2948());
        (var2 as { packet: { method_265: (arg0: unknown) => void } }).packet.method_265(field_6561.interfaceManager.method_2946());
        (var2 as { packet: { method_265: (arg0: unknown) => void } }).packet.method_265(field_6561.interfaceManager.method_2945());
        (var2 as { packet: { method_264: (arg0: unknown) => void } }).packet.method_264(arg1.method_2949());
    } else {
        (var2 as { packet: { method_255: (arg0: number) => void } }).packet.method_255(Keyboard.method_64() ? 1 : 0);
        (var2 as { packet: { method_212: (arg0: unknown) => void } }).packet.method_212(arg1.method_2949());
        (var2 as { packet: { method_212: (arg0: unknown) => void } }).packet.method_212(arg1.method_2948());
        (var2 as { packet: { method_282: (arg0: unknown) => void } }).packet.method_282(arg1.method_2950());
    }
    (
        field_6561.field_3318.method_3069() as (
            | { method_2385: (arg0: { packet: unknown } | null) => void }
            | { method_2384: (arg0: unknown) => unknown }
            | { method_2384: (arg0: unknown) => { packet: unknown } }
            | { method_2385: (arg0: { packet: unknown }) => void }
        ) & { method_2385: (arg0: unknown) => void }
    ).method_2385(var2);
    field_6561.field_4078.method_3254(arg1.method_2948() * MapConstants.field_912, arg1.method_2949() * MapConstants.field_912, false);
    field_6561.field_287.method_3249(false);
};
// 831 obf: bootstrap.brn._cgs._bcq
MiniMenuAction.field_304.execute = MiniMenuAction.field_344.execute = (arg0: MiniMenuEntry): void => {
    method_5017(ClientProt.field_3231, arg0);
};
// 831 obf: bootstrap.brn._cgt._bcq
MiniMenuAction.field_305.execute = MiniMenuAction.field_345.execute = (arg0: MiniMenuEntry): void => {
    method_5017(ClientProt.field_3232, arg0);
};
// 831 obf: bootstrap.brn._cgv._bcq
MiniMenuAction.field_306.execute = MiniMenuAction.field_346.execute = (arg0: MiniMenuEntry): void => {
    method_5017(ClientProt.field_3233, arg0);
};
// 831 obf: bootstrap.brn._cgy._bcq
MiniMenuAction.field_307.execute = MiniMenuAction.field_347.execute = (arg0: MiniMenuEntry): void => {
    method_5017(ClientProt.field_3234, arg0);
};
// 831 obf: bootstrap.brn._cha._bcq
MiniMenuAction.field_308.execute = MiniMenuAction.field_348.execute = (arg0: MiniMenuEntry): void => {
    method_5017(ClientProt.field_3235, arg0);
};
// 831 obf: bootstrap.brn._chb._bcq
MiniMenuAction.field_335.execute = MiniMenuAction.field_349.execute = (arg0: MiniMenuEntry): void => {
    method_5017(ClientProt.field_3236, arg0);
};

// 831 obf: bootstrap.brn._nlg._bcq
MiniMenuAction.field_303.execute = (arg0: MiniMenuEntry): void => {
    method_5017(ClientProt.field_3237, arg0);
};

// 831 obf: bootstrap.bip.d
method_5017 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_6561.field_3318.method_3069();
    const var2 = (var1 as typeof var1 & { method_2384: (arg0: unknown) => unknown }).method_2384(arg0);
    if (arg0 === ClientProt.field_3237) {
        (var2 as { packet: { method_264: (arg0: unknown) => void } }).packet.method_264(arg1.method_2950());
        (var2 as { packet: { method_210: (arg0: number) => void } }).packet.method_210(Keyboard.method_64() ? 1 : 0);
        (var2 as { packet: { method_263: (arg0: unknown) => void } }).packet.method_263(field_6561.interfaceManager.method_2945());
        (var2 as { packet: { method_212: (arg0: unknown) => void } }).packet.method_212(field_6561.interfaceManager.method_2946());
        (var2 as { packet: { method_282: (arg0: unknown) => void } }).packet.method_282(field_6561.interfaceManager.method_2944());
    } else {
        (var2 as { packet: { method_256: (arg0: number) => void } }).packet.method_256(Keyboard.method_64() ? 1 : 0);
        (var2 as { packet: { method_264: (arg0: unknown) => void } }).packet.method_264(arg1.method_2950());
    }
    (
        field_6561.field_3318.method_3069() as (
            | { method_2385: (arg0: { packet: unknown } | null) => void }
            | { method_2384: (arg0: unknown) => unknown }
            | { method_2384: (arg0: unknown) => { packet: unknown } }
            | { method_2385: (arg0: { packet: unknown }) => void }
        ) & { method_2385: (arg0: unknown) => void }
    ).method_2385(var2);
    field_6561.field_4078.method_3254(arg1.method_2948() * MapConstants.field_912, arg1.method_2949() * MapConstants.field_912, false);
    field_6561.field_287.method_3249(false);
};

// 831 obf: bootstrap.brn._chn._bcq
MiniMenuAction.field_312.execute = (arg0: MiniMenuEntry): void => {
    method_5018(ClientProt.field_3224, arg0);
};

// 831 obf: bootstrap.brn._cho._bcq
MiniMenuAction.field_313.execute = (arg0: MiniMenuEntry): void => {
    method_5018(ClientProt.field_3225, arg0);
};

// 831 obf: bootstrap.brn._chp._bcq
MiniMenuAction.field_314.execute = (arg0: MiniMenuEntry): void => {
    method_5018(ClientProt.field_3226, arg0);
};

// 831 obf: bootstrap.brn._chr._bcq
MiniMenuAction.field_315.execute = (arg0: MiniMenuEntry): void => {
    method_5018(ClientProt.field_3227, arg0);
};

// 831 obf: bootstrap.brn._chs._bcq
MiniMenuAction.field_316.execute = (arg0: MiniMenuEntry): void => {
    method_5018(ClientProt.field_3228, arg0);
};

// 831 obf: bootstrap.brn._cht._bcq
MiniMenuAction.field_336.execute = (arg0: MiniMenuEntry): void => {
    method_5018(ClientProt.field_3229, arg0);
};

// 831 obf: bootstrap.brn._nlj._bcq
MiniMenuAction.field_311.execute = (arg0: MiniMenuEntry): void => {
    method_5018(ClientProt.field_3230, arg0);
};

// 831 obf: bootstrap.bip.k
method_5018 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_6561.field_3318.method_3069();
    const var2 = (var1 as typeof var1 & { method_2384: (arg0: unknown) => unknown }).method_2384(arg0);
    if (arg0 === ClientProt.field_3230) {
        (var2 as { packet: { method_263: (arg0: unknown) => void } }).packet.method_263(arg1.method_2949());
        (var2 as { packet: { method_263: (arg0: unknown) => void } }).packet.method_263(arg1.method_2948());
        (var2 as { packet: { method_264: (arg0: unknown) => void } }).packet.method_264(field_6561.interfaceManager.method_2945());
        (var2 as { packet: { method_254: (arg0: number) => void } }).packet.method_254(Keyboard.method_64() ? 1 : 0);
        (var2 as { packet: { method_214: (arg0: unknown) => void } }).packet.method_214(field_6561.interfaceManager.method_2944());
        (var2 as { packet: { method_212: (arg0: unknown) => void } }).packet.method_212(field_6561.interfaceManager.method_2946());
        (var2 as { packet: { method_264: (arg0: unknown) => void } }).packet.method_264(arg1.method_2950());
    } else {
        (var2 as { packet: { method_212: (arg0: unknown) => void } }).packet.method_212(arg1.method_2950());
        (var2 as { packet: { method_212: (arg0: unknown) => void } }).packet.method_212(arg1.method_2949());
        (var2 as { packet: { method_265: (arg0: unknown) => void } }).packet.method_265(arg1.method_2948());
        (var2 as { packet: { method_256: (arg0: number) => void } }).packet.method_256(Keyboard.method_64() ? 1 : 0);
    }
    (
        field_6561.field_3318.method_3069() as (
            | { method_2385: (arg0: { packet: unknown } | null) => void }
            | { method_2384: (arg0: unknown) => unknown }
            | { method_2384: (arg0: unknown) => { packet: unknown } }
            | { method_2385: (arg0: { packet: unknown }) => void }
        ) & { method_2385: (arg0: unknown) => void }
    ).method_2385(var2);
    field_6561.field_4078.method_3254(arg1.method_2948() * MapConstants.field_912, arg1.method_2949() * MapConstants.field_912, false);
    field_6561.field_287.method_3249(false);
};

// 831 obf: bootstrap.brn._nlq._bcq
MiniMenuAction.field_319.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3245, arg0);
};

// 831 obf: bootstrap.brn._nlr._bcq
MiniMenuAction.field_320.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3246, arg0);
};

// 831 obf: bootstrap.brn._nls._bcq
MiniMenuAction.field_321.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3247, arg0);
};

// 831 obf: bootstrap.brn._nlu._bcq
MiniMenuAction.field_322.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3248, arg0);
};

// 831 obf: bootstrap.brn._nlv._bcq
MiniMenuAction.field_323.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3249, arg0);
};

// 831 obf: bootstrap.brn._nlx._bcq
MiniMenuAction.field_324.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3250, arg0);
};

// 831 obf: bootstrap.brn._nly._bcq
MiniMenuAction.field_325.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3251, arg0);
};

// 831 obf: bootstrap.brn._nma._bcq
MiniMenuAction.field_326.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3252, arg0);
};

// 831 obf: bootstrap.brn._nmb._bcq
MiniMenuAction.field_327.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3253, arg0);
};

// 831 obf: bootstrap.brn._nmd._bcq
MiniMenuAction.field_328.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3254, arg0);
};

// 831 obf: bootstrap.brn._nnc._bcq
MiniMenuAction.field_350.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3245, arg0);
};

// 831 obf: bootstrap.brn._nnd._bcq
MiniMenuAction.field_351.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3246, arg0);
};

// 831 obf: bootstrap.brn._nnf._bcq
MiniMenuAction.field_352.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3247, arg0);
};

// 831 obf: bootstrap.brn._nng._bcq
MiniMenuAction.field_353.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3248, arg0);
};

// 831 obf: bootstrap.brn._nni._bcq
MiniMenuAction.field_354.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3249, arg0);
};

// 831 obf: bootstrap.brn._nnj._bcq
MiniMenuAction.field_355.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3250, arg0);
};

// 831 obf: bootstrap.brn._nnl._bcq
MiniMenuAction.field_356.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3251, arg0);
};

// 831 obf: bootstrap.brn._nnm._bcq
MiniMenuAction.field_357.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3252, arg0);
};

// 831 obf: bootstrap.brn._nnp._bcq
MiniMenuAction.field_358.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3253, arg0);
};

// 831 obf: bootstrap.brn._nnr._bcq
MiniMenuAction.field_359.execute = (arg0: MiniMenuEntry): void => {
    method_5019(ClientProt.field_3254, arg0);
};

// 831 obf: bootstrap.bip.j
method_5019 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_6561.field_3318.method_3069();
    const var2 = (var1 as typeof var1 & { method_2384: (arg0: unknown) => unknown }).method_2384(arg0);
    (var2 as { packet: { method_255: (arg0: number) => void } }).packet.method_255(Keyboard.method_64() ? 1 : 0);
    (var2 as { packet: { method_265: (arg0: unknown) => void } }).packet.method_265(arg1.method_2950());
    (
        field_6561.field_3318.method_3069() as (
            | { method_2385: (arg0: { packet: unknown } | null) => void }
            | { method_2384: (arg0: unknown) => unknown }
            | { method_2384: (arg0: unknown) => { packet: unknown } }
            | { method_2385: (arg0: { packet: unknown }) => void }
        ) & { method_2385: (arg0: unknown) => void }
    ).method_2385(var2);
};

// 831 obf: bootstrap.brn._nlh._bcq
MiniMenuAction.field_309.execute = (arg0: MiniMenuEntry): void => {
    method_5020(arg0.method_2950());
};

// 831 obf: bootstrap.brn._nli._bcq
MiniMenuAction.field_310.execute = (arg0?: unknown): void => {
    method_5020(
        (
            field_6561.method_1810() as (
                | { method_1690: () => { method_1637: () => unknown; method_942: (arg0: unknown) => unknown } }
                | { method_1870: () => number }
                | { method_1734: () => unknown }
            ) & { method_1734: () => unknown }
        ).method_1734()
    );
};

// 831 obf: bootstrap.bip.h
method_5020 = (arg0: unknown): void => {
    const var1 = field_6561.field_3318.method_3069();
    const var2 = (var1 as typeof var1 & { method_2384: (arg0: { field_105: number; field_106: number }) => unknown }).method_2384(
        ClientProt.field_3255
    );
    (var2 as { packet: { method_264: (arg0: unknown) => void } }).packet.method_264(field_6561.interfaceManager.method_2945());
    (var2 as { packet: { method_210: (arg0: number) => void } }).packet.method_210(Keyboard.method_64() ? 1 : 0);
    (var2 as { packet: { method_282: (arg0: unknown) => void } }).packet.method_282(field_6561.interfaceManager.method_2944());
    (var2 as { packet: { method_263: (arg0: unknown) => void } }).packet.method_263(arg0);
    (var2 as { packet: { method_212: (arg0: unknown) => void } }).packet.method_212(field_6561.interfaceManager.method_2946());
    (
        field_6561.field_3318.method_3069() as (
            | { method_2385: (arg0: { packet: unknown } | null) => void }
            | { method_2384: (arg0: unknown) => unknown }
            | { method_2384: (arg0: unknown) => { packet: unknown } }
            | { method_2385: (arg0: { packet: unknown }) => void }
        ) & { method_2385: (arg0: unknown) => void }
    ).method_2385(var2);
    if ((field_6561.method_1810() as (| { method_1690: () => { method_1637: () => unknown; method_942: (arg0: unknown) => unknown } } | { method_1870: () => number } | { method_1734: () => unknown }) & { method_1734: () => unknown }).method_1734() !== arg0) {
        const var3 = field_6561.field_2178.method_1690(arg0);
        var3.method_942(field_6562);
        field_6561.field_4078.method_3254(field_6562[0], field_6562[2], false);
        field_6561.field_287.method_3249(false);
    }
};

// 831 obf: bootstrap.bip.e
// 831 obf: bootstrap.bip
export class MiniMenuActionsThreeDView {
    private constructor() {}

    // 831 obf: bootstrap.bip._bg
    // 831 obf: bootstrap.bip.b
    static method_21(arg0: {
        // 831 obf: bootstrap._clb
        method_1810: () =>
            | { method_1690: () => { method_1637: () => unknown; method_942: (arg0: unknown) => unknown } }
            | { method_1870: () => number }
            | { method_1734: () => unknown };
        // 831 obf: bootstrap._cpe
        field_4056: { method_3641: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
        // 831 obf: bootstrap._cms
        field_3318: {
            method_3069: () =>
                | { method_2385: (arg0: { packet: unknown } | null) => void }
                | { method_2384: (arg0: unknown) => unknown }
                | { method_2384: (arg0: unknown) => { packet: unknown } }
                | { method_2385: (arg0: { packet: unknown }) => void };
        };
        // 831 obf: bootstrap._cou
        field_4078: typeof MinimapOverlay;
        // 831 obf: bootstrap._cnq
        field_287: { method_3249: (arg0: boolean) => void };
        // 831 obf: bootstrap._cpq
        interfaceManager: typeof InterfaceManager;
        // 831 obf: bootstrap._cnv
        field_2178: {
            method_1900: (
                arg0: (
                    arg0: { method_1742: () => unknown },
                    arg1: {
                        // 831 obf: bootstrap._nub
                        field_4079: string;
                    }
                ) => boolean,
                arg1: {
                    // 831 obf: bootstrap._nub
                    field_4079: string;
                }
            ) => { method_1734: () => unknown };
            method_1690: (arg0: unknown) => { method_942: (arg0: Float32Array) => void };
        };
        // 831 obf: bootstrap._on
        field_2256: { method_2424: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    }): void {
        field_6561 = arg0;
    }

    // 831 obf: bootstrap.bip._ntz
    static readonly method_3724: (
        arg0: number,
        arg1: number,
        arg2: number
    ) => {
        // 831 obf: bootstrap._eib
        packet: Packet;
    } | null = method_5015;

    // 831 obf: bootstrap.bip._nua
    static method_3725(arg0: number, arg1: string): void {
        const var1 = field_6561.field_2178.method_1900(
            method_5021 as (
                arg0: { method_1742: () => unknown },
                arg1: {
                    // 831 obf: bootstrap._nub
                    field_4079: string;
                }
            ) => boolean,
            { field_4079: arg1 }
        );
        if (var1 !== null) {
            let var2: unknown;
            if (arg0 === 1) {
                var2 = ClientProt.field_3245;
            } else if (arg0 === 2) {
                var2 = ClientProt.field_3246;
            } else if (arg0 === 3) {
                var2 = ClientProt.field_3247;
            } else if (arg0 === 4) {
                var2 = ClientProt.field_3248;
            } else if (arg0 === 5) {
                var2 = ClientProt.field_3249;
            } else if (arg0 === 6) {
                var2 = ClientProt.field_3250;
            } else if (arg0 === 7) {
                var2 = ClientProt.field_3251;
            } else if (arg0 === 8) {
                var2 = ClientProt.field_3252;
            } else if (arg0 === 9) {
                var2 = ClientProt.field_3253;
            } else if (arg0 === 10) {
                var2 = ClientProt.field_3254;
            } else {
                throw new Error('569 ');
            }
            const var3 = field_6561.field_3318.method_3069();
            const var4 = (var3 as typeof var3 & { method_2384: (arg0: unknown) => unknown }).method_2384(var2);
            (var4 as { packet: { method_255: (arg0: number) => void } }).packet.method_255(Keyboard.method_64() ? 1 : 0);
            (var4 as { packet: { method_265: (arg0: unknown) => void } }).packet.method_265(var1.method_1734());
            (
                field_6561.field_3318.method_3069() as (
                    | { method_2385: (arg0: { packet: unknown } | null) => void }
                    | { method_2384: (arg0: unknown) => unknown }
                    | { method_2384: (arg0: unknown) => { packet: unknown } }
                    | { method_2385: (arg0: { packet: unknown }) => void }
                ) & { method_2385: (arg0: unknown) => void }
            ).method_2385(var4);
        }
    }

    // 831 obf: bootstrap.bip._nuq
    static method_3726(arg0: string): undefined {
        if (!field_6561.interfaceManager.method_2359() || (field_6561.interfaceManager.method_3723() & (TargetMask.field_295 | TargetMask.field_296)) === 0) {
            return;
        }
        const var1 = field_6561.field_2178.method_1900(
            method_5021 as (
                arg0: { method_1742: () => unknown },
                arg1: {
                    // 831 obf: bootstrap._nub
                    field_4079: string;
                }
            ) => boolean,
            { field_4079: arg0 }
        );
        if (var1 === null) {
            return;
        }
        if ((field_6561.method_1810() as (| { method_1690: () => { method_1637: () => unknown; method_942: (arg0: unknown) => unknown } } | { method_1870: () => number } | { method_1734: () => unknown }) & { method_1734: () => unknown }).method_1734() === var1.method_1734()) {
            if ((field_6561.interfaceManager.method_3723() & TargetMask.field_296) === 0) {
                return;
            }
        } else if ((field_6561.interfaceManager.method_3723() & TargetMask.field_295) === 0) {
            return;
        }

        method_5020(var1.method_1734());
    }
}

// 831 obf: bootstrap.bip.a
method_5021 = (arg0, arg1): boolean => {
    if (arg1.field_4079 === undefined) {
        throw new Error('570 ');
    }
    const var1 = arg0.method_1742();
    return var1 !== undefined && arg1.field_4079 !== undefined && var1.toLowerCase() === arg1.field_4079.toLowerCase();
};

// 831 obf: bootstrap.brn._nml._bcq
MiniMenuAction.field_339.execute = (arg0): void => {
    method_5022(ClientTriggerType.field_2357, arg0);
};

// 831 obf: bootstrap.brn._nmn._bcq
MiniMenuAction.field_340.execute = (arg0): void => {
    method_5022(ClientTriggerType.field_2358, arg0);
};

// 831 obf: bootstrap.brn._nmp._bcq
MiniMenuAction.field_341.execute = (arg0): void => {
    method_5022(ClientTriggerType.field_2359, arg0);
};

// 831 obf: bootstrap.brn._nmr._bcq
MiniMenuAction.field_342.execute = (arg0): void => {
    method_5022(ClientTriggerType.field_2360, arg0);
};

// 831 obf: bootstrap.brn._nms._bcq
MiniMenuAction.field_343.execute = (arg0): void => {
    method_5022(ClientTriggerType.field_2361, arg0);
};

// 831 obf: bootstrap.bip.c
method_5022 = (arg0: unknown, arg1): void => {
    const var1 = arg1.method_2948();
    field_6561.field_2256.method_2424(arg0, arg1.method_2950(), var1);
};
