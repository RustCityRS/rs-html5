import type { InterfaceManager } from '../interface/InterfaceManager';
import type { MinimapOverlay } from '../draw/MinimapOverlay';
import type { MiniMenu } from './MiniMenu';
import type { Packet } from '../../bytepacking/Packet';
import type { MiniMenuEntry } from './MiniMenuEntry';
import { MapConstants } from '../../constants/MapConstants';
import { TargetMask } from '../../game/runetek5/config/iftype/componentproperties/TargetMask';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { MiniMenuAction } from './MiniMenuAction';

// 854 obf: bootstrap.bbn.n
let method_4999: (
    arg0: number,
    arg1: number,
    arg2: number
) => {
    // 854 obf: bootstrap._efe
    packet: Packet;
} | null;
// 854 obf: bootstrap.bbn.m
let method_5000: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 854 obf: bootstrap.bbn.d
let method_5001: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 854 obf: bootstrap.bbn.k
let method_5002: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 854 obf: bootstrap.bbn.j
let method_5003: (arg0: unknown, arg1: MiniMenuEntry) => void;
// 854 obf: bootstrap.bbn.g
let method_5004: (arg0: unknown) => void;
// 854 obf: bootstrap.bbn.a
let method_5005: (
    arg0: { method_2331: () => string },
    arg1: {
        // 854 obf: bootstrap._nsy
        field_3562: string;
    }
) => boolean;
// 854 obf: bootstrap.bbn.c
let method_5006: (arg0: unknown, arg1: MiniMenuEntry) => void;

// 854 obf: bootstrap.bbn.i
let field_6231: {
    // 854 obf: bootstrap._ckq
    method_2311: () =>
        | { method_2315: () => { method_1446: () => unknown; method_828: (arg0: unknown) => unknown } }
        | { method_2912: () => number }
        | { method_2312: () => unknown };
    // 854 obf: bootstrap._cow
    field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    // 854 obf: bootstrap._cmn
    field_3052: {
        getWorldConnection: () =>
            | { method_2436: (arg0: { packet: unknown } | null) => void }
            | { method_2435: (arg0: unknown) => unknown }
            | { method_2435: (arg0: unknown) => { packet: unknown } }
            | { method_2436: (arg0: { packet: unknown }) => void };
    };
    // 854 obf: bootstrap._com
    field_3561: typeof MinimapOverlay;
    // 854 obf: bootstrap._cnm
    field_3216: { method_2548: (arg0: boolean) => void };
    // 854 obf: bootstrap._cpi
    interfaceManager: typeof InterfaceManager;
    // 854 obf: bootstrap._cnw
    field_2344: typeof MiniMenu;
    // 854 obf: bootstrap._cns
    field_2342: {
        method_3263: (
            arg0: (
                arg0: { method_2331: () => unknown },
                arg1: {
                    // 854 obf: bootstrap._nsy
                    field_3562: string;
                }
            ) => boolean,
            arg1: {
                // 854 obf: bootstrap._nsy
                field_3562: string;
            }
        ) => { method_2312: () => unknown };
        method_2315: (arg0: unknown) => { method_828: (arg0: Float32Array) => void };
    };
    // 854 obf: bootstrap._om
    field_3123: { method_2464: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
};
// 854 obf: bootstrap.bbn.h
const field_6232 = new Float32Array(3);

// 854 obf: bootstrap.yj._nko._bcb
MiniMenuAction.field_2204.execute = (arg0): void => {
    const var1 = (
        field_6231.method_2311() as (
            | { method_2315: () => { method_1446: () => unknown; method_828: (arg0: unknown) => unknown } }
            | { method_2912: () => number }
            | { method_2312: () => unknown }
        ) & { method_2315: () => unknown }
    ).method_2315();
    if (var1 !== undefined) {
        if ((field_6231.method_2311() as (| { method_2315: () => { method_1446: () => unknown; method_828: (arg0: unknown) => unknown } } | { method_2912: () => number } | { method_2312: () => unknown }) & { method_2912: () => number }).method_2912() > 0 && Keyboard.method_1165() && Keyboard.method_1163()) {
            field_6231.field_2901.method_2919(
                (var1 as typeof var1 & { method_1446: () => unknown }).method_1446(),
                arg0.method_3264(),
                arg0.method_3269()
            );
        } else {
            const var2 = method_4999(arg0.method_3264(), arg0.method_3269(), arg0.method_3265());
            if (arg0.method_3265() === 1) {
                var2!.packet.method_149(-1);
                var2!.packet.method_149(-1);
                var2!.packet.method_151(0);
                var2!.packet.method_149(57);
                var2!.packet.method_149(0);
                var2!.packet.method_149(0);
                var2!.packet.method_149(89);
                (var1 as typeof var1 & { method_828: (arg0: Float32Array<ArrayBuffer>) => void }).method_828(field_6232);
                var2!.packet.method_151(field_6232[0]);
                var2!.packet.method_151(field_6232[1]);
                var2!.packet.method_149(63);
            }
            (
                field_6231.field_3052.getWorldConnection() as (
                    | { method_2436: (arg0: { packet: unknown } | null) => void }
                    | { method_2435: (arg0: unknown) => unknown }
                    | { method_2435: (arg0: unknown) => { packet: unknown } }
                    | { method_2436: (arg0: { packet: unknown }) => void }
                ) & {
                    method_2436: (
                        arg0: {
                            // 854 obf: bootstrap._efe
                            packet: Packet;
                        } | null
                    ) => void;
                }
            ).method_2436(var2);
        }
    }
};

// 854 obf: bootstrap.bbn.n
method_4999 = (arg0: number, arg1: number, arg2: number) => {
    let var1: {
        // 854 obf: bootstrap._efe
        packet: Packet;
    } | null = null;
    const var2 = field_6231.field_3052.getWorldConnection();
    if (arg2 === 0) {
        var1 = (
            var2 as typeof var2 & {
                method_2435: (arg0: { field_2390: number; field_2391: number }) => {
                    // 854 obf: bootstrap._efe
                    packet: Packet;
                } | null;
            }
        ).method_2435(ClientProt.field_3018);
    } else if (arg2 === 1) {
        var1 = (
            var2 as typeof var2 & {
                method_2435: (arg0: { field_2390: number; field_2391: number }) => {
                    // 854 obf: bootstrap._efe
                    packet: Packet;
                } | null;
            }
        ).method_2435(ClientProt.field_3010);
    }

    var1!.packet.method_189(Keyboard.method_1165() ? 1 : 0);
    var1!.packet.method_151(arg0);
    var1!.packet.method_197(arg1);
    field_6231.field_3561.method_2559(arg0 * MapConstants.field_982, arg1 * MapConstants.field_982, false);
    field_6231.field_3216.method_2548(false);
    return var1;
};

// 854 obf: bootstrap.yj._cgi._bcb
MiniMenuAction.field_2731.execute = (arg0: MiniMenuEntry): void => {
    method_5000(ClientProt.field_2972, arg0);
};

// 854 obf: bootstrap.yj._cgj._bcb
MiniMenuAction.field_2732.execute = (arg0: MiniMenuEntry): void => {
    method_5000(ClientProt.field_2973, arg0);
};

// 854 obf: bootstrap.yj._cgk._bcb
MiniMenuAction.field_2733.execute = (arg0: MiniMenuEntry): void => {
    method_5000(ClientProt.field_2974, arg0);
};

// 854 obf: bootstrap.yj._cgm._bcb
MiniMenuAction.field_2734.execute = (arg0: MiniMenuEntry): void => {
    method_5000(ClientProt.field_2975, arg0);
};

// 854 obf: bootstrap.yj._cgn._bcb
MiniMenuAction.field_2765.execute = (arg0: MiniMenuEntry): void => {
    method_5000(ClientProt.field_2976, arg0);
};

// 854 obf: bootstrap.yj._cgo._bcb
MiniMenuAction.field_2766.execute = (arg0: MiniMenuEntry): void => {
    method_5000(ClientProt.field_2977, arg0);
};

// 854 obf: bootstrap.yj._nkg._bcb
MiniMenuAction.field_2730.execute = (arg0: MiniMenuEntry): void => {
    method_5000(ClientProt.field_2978, arg0);
};

// 854 obf: bootstrap.bbn.m
method_5000 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_6231.field_3052.getWorldConnection();
    const var2 = (var1 as typeof var1 & { method_2435: (arg0: unknown) => unknown }).method_2435(arg0);
    if (arg0 === ClientProt.field_2978) {
        (var2 as { packet: { method_151: (arg0: unknown) => void } }).packet.method_151(arg1.method_3269());
        (var2 as { packet: { method_196: (arg0: unknown) => void } }).packet.method_196(field_6231.interfaceManager.method_3259());
        (var2 as { packet: { method_189: (arg0: number) => void } }).packet.method_189(Keyboard.method_1165() ? 1 : 0);
        (var2 as { packet: { method_197: (arg0: unknown) => void } }).packet.method_197(field_6231.interfaceManager.method_3260());
        (var2 as { packet: { method_216: (arg0: unknown) => void } }).packet.method_216(field_6231.interfaceManager.method_3261());
        (var2 as { packet: { method_198: (arg0: unknown) => void } }).packet.method_198(arg1.method_3264());
        (var2 as { packet: { method_153: (arg0: unknown) => void } }).packet.method_153(arg1.method_3265());
    } else {
        (var2 as { packet: { method_149: (arg0: number) => void } }).packet.method_149(Keyboard.method_1165() ? 1 : 0);
        (var2 as { packet: { method_215: (arg0: unknown) => void } }).packet.method_215(arg1.method_3265());
        (var2 as { packet: { method_197: (arg0: unknown) => void } }).packet.method_197(arg1.method_3264());
        (var2 as { packet: { method_197: (arg0: unknown) => void } }).packet.method_197(arg1.method_3269());
    }
    (
        field_6231.field_3052.getWorldConnection() as (
            | { method_2436: (arg0: { packet: unknown } | null) => void }
            | { method_2435: (arg0: unknown) => unknown }
            | { method_2435: (arg0: unknown) => { packet: unknown } }
            | { method_2436: (arg0: { packet: unknown }) => void }
        ) & { method_2436: (arg0: unknown) => void }
    ).method_2436(var2);
    field_6231.field_3561.method_2559(arg1.method_3264() * MapConstants.field_982, arg1.method_3269() * MapConstants.field_982, false);
    field_6231.field_3216.method_2548(false);
};
// 854 obf: bootstrap.yj._cfx._bcb
MiniMenuAction.field_2736.execute = MiniMenuAction.field_2775.execute = (arg0: MiniMenuEntry): void => {
    method_5001(ClientProt.field_2965, arg0);
};
// 854 obf: bootstrap.yj._cfy._bcb
MiniMenuAction.field_2737.execute = MiniMenuAction.field_2776.execute = (arg0: MiniMenuEntry): void => {
    method_5001(ClientProt.field_2966, arg0);
};
// 854 obf: bootstrap.yj._cga._bcb
MiniMenuAction.field_2738.execute = MiniMenuAction.field_2777.execute = (arg0: MiniMenuEntry): void => {
    method_5001(ClientProt.field_2967, arg0);
};
// 854 obf: bootstrap.yj._cgc._bcb
MiniMenuAction.field_2739.execute = MiniMenuAction.field_2778.execute = (arg0: MiniMenuEntry): void => {
    method_5001(ClientProt.field_2968, arg0);
};
// 854 obf: bootstrap.yj._cgd._bcb
MiniMenuAction.field_2740.execute = MiniMenuAction.field_2779.execute = (arg0: MiniMenuEntry): void => {
    method_5001(ClientProt.field_2969, arg0);
};
// 854 obf: bootstrap.yj._cgf._bcb
MiniMenuAction.field_2767.execute = MiniMenuAction.field_2780.execute = (arg0: MiniMenuEntry): void => {
    method_5001(ClientProt.field_2970, arg0);
};

// 854 obf: bootstrap.yj._nki._bcb
MiniMenuAction.field_2735.execute = (arg0: MiniMenuEntry): void => {
    method_5001(ClientProt.field_2971, arg0);
};

// 854 obf: bootstrap.bbn.d
method_5001 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_6231.field_3052.getWorldConnection();
    const var2 = (var1 as typeof var1 & { method_2435: (arg0: unknown) => unknown }).method_2435(arg0);
    if (arg0 === ClientProt.field_2971) {
        (var2 as { packet: { method_151: (arg0: unknown) => void } }).packet.method_151(field_6231.interfaceManager.method_3259());
        (var2 as { packet: { method_149: (arg0: number) => void } }).packet.method_149(Keyboard.method_1165() ? 1 : 0);
        (var2 as { packet: { method_198: (arg0: unknown) => void } }).packet.method_198(arg1.method_3265());
        (var2 as { packet: { method_197: (arg0: unknown) => void } }).packet.method_197(field_6231.interfaceManager.method_3260());
        (var2 as { packet: { method_214: (arg0: unknown) => void } }).packet.method_214(field_6231.interfaceManager.method_3261());
    } else {
        (var2 as { packet: { method_187: (arg0: number) => void } }).packet.method_187(Keyboard.method_1165() ? 1 : 0);
        (var2 as { packet: { method_197: (arg0: unknown) => void } }).packet.method_197(arg1.method_3265());
    }
    (
        field_6231.field_3052.getWorldConnection() as (
            | { method_2436: (arg0: { packet: unknown } | null) => void }
            | { method_2435: (arg0: unknown) => unknown }
            | { method_2435: (arg0: unknown) => { packet: unknown } }
            | { method_2436: (arg0: { packet: unknown }) => void }
        ) & { method_2436: (arg0: unknown) => void }
    ).method_2436(var2);
    field_6231.field_3561.method_2559(arg1.method_3264() * MapConstants.field_982, arg1.method_3269() * MapConstants.field_982, false);
    field_6231.field_3216.method_2548(false);
};

// 854 obf: bootstrap.yj._cgq._bcb
MiniMenuAction.field_2744.execute = (arg0: MiniMenuEntry): void => {
    method_5002(ClientProt.field_2958, arg0);
};

// 854 obf: bootstrap.yj._cgs._bcb
MiniMenuAction.field_2745.execute = (arg0: MiniMenuEntry): void => {
    method_5002(ClientProt.field_2959, arg0);
};

// 854 obf: bootstrap.yj._cgu._bcb
MiniMenuAction.field_2746.execute = (arg0: MiniMenuEntry): void => {
    method_5002(ClientProt.field_2960, arg0);
};

// 854 obf: bootstrap.yj._cgv._bcb
MiniMenuAction.field_2747.execute = (arg0: MiniMenuEntry): void => {
    method_5002(ClientProt.field_2961, arg0);
};

// 854 obf: bootstrap.yj._chb._bcb
MiniMenuAction.field_2748.execute = (arg0: MiniMenuEntry): void => {
    method_5002(ClientProt.field_2962, arg0);
};

// 854 obf: bootstrap.yj._chc._bcb
MiniMenuAction.field_2768.execute = (arg0: MiniMenuEntry): void => {
    method_5002(ClientProt.field_2963, arg0);
};

// 854 obf: bootstrap.yj._nkm._bcb
MiniMenuAction.field_2743.execute = (arg0: MiniMenuEntry): void => {
    method_5002(ClientProt.field_2964, arg0);
};

// 854 obf: bootstrap.bbn.k
method_5002 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_6231.field_3052.getWorldConnection();
    const var2 = (var1 as typeof var1 & { method_2435: (arg0: unknown) => unknown }).method_2435(arg0);
    if (arg0 === ClientProt.field_2964) {
        (var2 as { packet: { method_196: (arg0: unknown) => void } }).packet.method_196(arg1.method_3264());
        (var2 as { packet: { method_187: (arg0: number) => void } }).packet.method_187(
            (field_6231.field_2344.isOpen() ? 2 : 0) | (Keyboard.method_1165() ? 1 : 0)
        );
        (var2 as { packet: { method_197: (arg0: unknown) => void } }).packet.method_197(arg1.method_3265());
        (var2 as { packet: { method_198: (arg0: unknown) => void } }).packet.method_198(arg1.method_3269());
        (var2 as { packet: { method_216: (arg0: unknown) => void } }).packet.method_216(field_6231.interfaceManager.method_3261());
        (var2 as { packet: { method_196: (arg0: unknown) => void } }).packet.method_196(field_6231.interfaceManager.method_3260());
        (var2 as { packet: { method_197: (arg0: unknown) => void } }).packet.method_197(field_6231.interfaceManager.method_3259());
    } else {
        (var2 as { packet: { method_198: (arg0: unknown) => void } }).packet.method_198(arg1.method_3264());
        (var2 as { packet: { method_151: (arg0: unknown) => void } }).packet.method_151(arg1.method_3269());
        (var2 as { packet: { method_196: (arg0: unknown) => void } }).packet.method_196(arg1.method_3265());
        (var2 as { packet: { method_187: (arg0: number) => void } }).packet.method_187(
            (field_6231.field_2344.isOpen() ? 2 : 0) | (Keyboard.method_1165() ? 1 : 0)
        );
    }
    (
        field_6231.field_3052.getWorldConnection() as (
            | { method_2436: (arg0: { packet: unknown } | null) => void }
            | { method_2435: (arg0: unknown) => unknown }
            | { method_2435: (arg0: unknown) => { packet: unknown } }
            | { method_2436: (arg0: { packet: unknown }) => void }
        ) & { method_2436: (arg0: unknown) => void }
    ).method_2436(var2);
    field_6231.field_3561.method_2559(arg1.method_3264() * MapConstants.field_982, arg1.method_3269() * MapConstants.field_982, false);
    field_6231.field_3216.method_2548(false);
};

// 854 obf: bootstrap.yj._nks._bcb
MiniMenuAction.field_2751.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2979, arg0);
};

// 854 obf: bootstrap.yj._nku._bcb
MiniMenuAction.field_2752.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2980, arg0);
};

// 854 obf: bootstrap.yj._nkw._bcb
MiniMenuAction.field_2753.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2981, arg0);
};

// 854 obf: bootstrap.yj._nkx._bcb
MiniMenuAction.field_2754.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2982, arg0);
};

// 854 obf: bootstrap.yj._nky._bcb
MiniMenuAction.field_2755.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2983, arg0);
};

// 854 obf: bootstrap.yj._nkz._bcb
MiniMenuAction.field_2756.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2984, arg0);
};

// 854 obf: bootstrap.yj._nlb._bcb
MiniMenuAction.field_2757.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2985, arg0);
};

// 854 obf: bootstrap.yj._nlc._bcb
MiniMenuAction.field_2758.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2986, arg0);
};

// 854 obf: bootstrap.yj._nld._bcb
MiniMenuAction.field_2759.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2987, arg0);
};

// 854 obf: bootstrap.yj._nle._bcb
MiniMenuAction.field_2760.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2988, arg0);
};

// 854 obf: bootstrap.yj._nmb._bcb
MiniMenuAction.field_2781.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2979, arg0);
};

// 854 obf: bootstrap.yj._nmd._bcb
MiniMenuAction.field_2782.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2980, arg0);
};

// 854 obf: bootstrap.yj._nme._bcb
MiniMenuAction.field_2783.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2981, arg0);
};

// 854 obf: bootstrap.yj._nmf._bcb
MiniMenuAction.field_2784.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2982, arg0);
};

// 854 obf: bootstrap.yj._nmg._bcb
MiniMenuAction.field_2785.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2983, arg0);
};

// 854 obf: bootstrap.yj._nmi._bcb
MiniMenuAction.field_2786.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2984, arg0);
};

// 854 obf: bootstrap.yj._nmj._bcb
MiniMenuAction.field_2787.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2985, arg0);
};

// 854 obf: bootstrap.yj._nmk._bcb
MiniMenuAction.field_2788.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2986, arg0);
};

// 854 obf: bootstrap.yj._nml._bcb
MiniMenuAction.field_2789.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2987, arg0);
};

// 854 obf: bootstrap.yj._nmn._bcb
MiniMenuAction.field_2790.execute = (arg0: MiniMenuEntry): void => {
    method_5003(ClientProt.field_2988, arg0);
};

// 854 obf: bootstrap.bbn.j
method_5003 = (arg0: unknown, arg1: MiniMenuEntry): void => {
    const var1 = field_6231.field_3052.getWorldConnection();
    const var2 = (var1 as typeof var1 & { method_2435: (arg0: unknown) => unknown }).method_2435(arg0);
    (var2 as { packet: { method_189: (arg0: number) => void } }).packet.method_189(Keyboard.method_1165() ? 1 : 0);
    (var2 as { packet: { method_151: (arg0: unknown) => void } }).packet.method_151(arg1.method_3265());
    (
        field_6231.field_3052.getWorldConnection() as (
            | { method_2436: (arg0: { packet: unknown } | null) => void }
            | { method_2435: (arg0: unknown) => unknown }
            | { method_2435: (arg0: unknown) => { packet: unknown } }
            | { method_2436: (arg0: { packet: unknown }) => void }
        ) & { method_2436: (arg0: unknown) => void }
    ).method_2436(var2);
};

// 854 obf: bootstrap.yj._nkk._bcb
MiniMenuAction.field_2741.execute = (arg0: MiniMenuEntry): void => {
    method_5004(arg0.method_3265());
};

// 854 obf: bootstrap.yj._nkl._bcb
MiniMenuAction.field_2742.execute = (arg0?: unknown): void => {
    method_5004(
        (
            field_6231.method_2311() as (
                | { method_2315: () => { method_1446: () => unknown; method_828: (arg0: unknown) => unknown } }
                | { method_2912: () => number }
                | { method_2312: () => unknown }
            ) & { method_2312: () => unknown }
        ).method_2312()
    );
};

// 854 obf: bootstrap.bbn.g
method_5004 = (arg0: unknown): void => {
    const var1 = field_6231.field_3052.getWorldConnection();
    const var2 = (var1 as typeof var1 & { method_2435: (arg0: { field_2390: number; field_2391: number }) => unknown }).method_2435(
        ClientProt.field_2989
    );
    (var2 as { packet: { method_214: (arg0: unknown) => void } }).packet.method_214(field_6231.interfaceManager.method_3261());
    (var2 as { packet: { method_197: (arg0: unknown) => void } }).packet.method_197(field_6231.interfaceManager.method_3260());
    (var2 as { packet: { method_197: (arg0: unknown) => void } }).packet.method_197(field_6231.interfaceManager.method_3259());
    (var2 as { packet: { method_187: (arg0: number) => void } }).packet.method_187(Keyboard.method_1165() ? 1 : 0);
    (var2 as { packet: { method_198: (arg0: unknown) => void } }).packet.method_198(arg0);
    (
        field_6231.field_3052.getWorldConnection() as (
            | { method_2436: (arg0: { packet: unknown } | null) => void }
            | { method_2435: (arg0: unknown) => unknown }
            | { method_2435: (arg0: unknown) => { packet: unknown } }
            | { method_2436: (arg0: { packet: unknown }) => void }
        ) & { method_2436: (arg0: unknown) => void }
    ).method_2436(var2);
    if ((field_6231.method_2311() as (| { method_2315: () => { method_1446: () => unknown; method_828: (arg0: unknown) => unknown } } | { method_2912: () => number } | { method_2312: () => unknown }) & { method_2312: () => unknown }).method_2312() !== arg0) {
        const var3 = field_6231.field_2342.method_2315(arg0);
        var3.method_828(field_6232);
        field_6231.field_3561.method_2559(field_6232[0], field_6232[2], false);
        field_6231.field_3216.method_2548(false);
    }
};

// 854 obf: bootstrap.bbn.e
// 854 obf: bootstrap.bbn
export class MiniMenuActionsThreeDView {
    private constructor() {}

    // 854 obf: bootstrap.bbn._bg
    // 854 obf: bootstrap.bbn.b
    static method_1(arg0: {
        // 854 obf: bootstrap._ckq
        method_2311: () =>
            | { method_2315: () => { method_1446: () => unknown; method_828: (arg0: unknown) => unknown } }
            | { method_2912: () => number }
            | { method_2312: () => unknown };
        // 854 obf: bootstrap._cow
        field_2901: { method_2919: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
        // 854 obf: bootstrap._cmn
        field_3052: {
            getWorldConnection: () =>
                | { method_2436: (arg0: { packet: unknown } | null) => void }
                | { method_2435: (arg0: unknown) => unknown }
                | { method_2435: (arg0: unknown) => { packet: unknown } }
                | { method_2436: (arg0: { packet: unknown }) => void };
        };
        // 854 obf: bootstrap._com
        field_3561: typeof MinimapOverlay;
        // 854 obf: bootstrap._cnm
        field_3216: { method_2548: (arg0: boolean) => void };
        // 854 obf: bootstrap._cpi
        interfaceManager: typeof InterfaceManager;
        // 854 obf: bootstrap._cnw
        field_2344: typeof MiniMenu;
        // 854 obf: bootstrap._cns
        field_2342: {
            method_3263: (
                arg0: (
                    arg0: { method_2331: () => unknown },
                    arg1: {
                        // 854 obf: bootstrap._nsy
                        field_3562: string;
                    }
                ) => boolean,
                arg1: {
                    // 854 obf: bootstrap._nsy
                    field_3562: string;
                }
            ) => { method_2312: () => unknown };
            method_2315: (arg0: unknown) => { method_828: (arg0: Float32Array) => void };
        };
        // 854 obf: bootstrap._om
        field_3123: { method_2464: (arg0: unknown, arg1: unknown, arg2: unknown) => void };
    }): void {
        field_6231 = arg0;
    }

    // 854 obf: bootstrap.bbn._nsv
    static readonly method_3266: (
        arg0: number,
        arg1: number,
        arg2: number
    ) => {
        // 854 obf: bootstrap._efe
        packet: Packet;
    } | null = method_4999;

    // 854 obf: bootstrap.bbn._nsw
    static method_3267(arg0: number, arg1: string): void {
        const var1 = field_6231.field_2342.method_3263(
            method_5005 as (
                arg0: { method_2331: () => unknown },
                arg1: {
                    // 854 obf: bootstrap._nsy
                    field_3562: string;
                }
            ) => boolean,
            { field_3562: arg1 }
        );
        if (var1 !== null) {
            let var2: unknown;
            if (arg0 === 1) {
                var2 = ClientProt.field_2979;
            } else if (arg0 === 2) {
                var2 = ClientProt.field_2980;
            } else if (arg0 === 3) {
                var2 = ClientProt.field_2981;
            } else if (arg0 === 4) {
                var2 = ClientProt.field_2982;
            } else if (arg0 === 5) {
                var2 = ClientProt.field_2983;
            } else if (arg0 === 6) {
                var2 = ClientProt.field_2984;
            } else if (arg0 === 7) {
                var2 = ClientProt.field_2985;
            } else if (arg0 === 8) {
                var2 = ClientProt.field_2986;
            } else if (arg0 === 9) {
                var2 = ClientProt.field_2987;
            } else if (arg0 === 10) {
                var2 = ClientProt.field_2988;
            } else {
                throw new Error('1574 ');
            }
            const var3 = field_6231.field_3052.getWorldConnection();
            const var4 = (var3 as typeof var3 & { method_2435: (arg0: unknown) => unknown }).method_2435(var2);
            (var4 as { packet: { method_189: (arg0: number) => void } }).packet.method_189(Keyboard.method_1165() ? 1 : 0);
            (var4 as { packet: { method_151: (arg0: unknown) => void } }).packet.method_151(var1.method_2312());
            (
                field_6231.field_3052.getWorldConnection() as (
                    | { method_2436: (arg0: { packet: unknown } | null) => void }
                    | { method_2435: (arg0: unknown) => unknown }
                    | { method_2435: (arg0: unknown) => { packet: unknown } }
                    | { method_2436: (arg0: { packet: unknown }) => void }
                ) & { method_2436: (arg0: unknown) => void }
            ).method_2436(var4);
        }
    }

    // 854 obf: bootstrap.bbn._nto
    static method_3268(arg0: string): undefined {
        if (!field_6231.interfaceManager.method_2779() || (field_6231.interfaceManager.method_3262() & (TargetMask.field_1043 | TargetMask.field_2161)) === 0) {
            return;
        }
        const var1 = field_6231.field_2342.method_3263(
            method_5005 as (
                arg0: { method_2331: () => unknown },
                arg1: {
                    // 854 obf: bootstrap._nsy
                    field_3562: string;
                }
            ) => boolean,
            { field_3562: arg0 }
        );
        if (var1 === null) {
            return;
        }
        if ((field_6231.method_2311() as (| { method_2315: () => { method_1446: () => unknown; method_828: (arg0: unknown) => unknown } } | { method_2912: () => number } | { method_2312: () => unknown }) & { method_2312: () => unknown }).method_2312() === var1.method_2312()) {
            if ((field_6231.interfaceManager.method_3262() & TargetMask.field_2161) === 0) {
                return;
            }
        } else if ((field_6231.interfaceManager.method_3262() & TargetMask.field_1043) === 0) {
            return;
        }

        method_5004(var1.method_2312());
    }
}

// 854 obf: bootstrap.bbn.a
method_5005 = (arg0, arg1): boolean => {
    if (arg1.field_3562 === undefined) {
        throw new Error('1575 ');
    }
    const var1 = arg0.method_2331();
    return var1 !== undefined && arg1.field_3562 !== undefined && var1.toLowerCase() === arg1.field_3562.toLowerCase();
};

// 854 obf: bootstrap.yj._nlm._bcb
MiniMenuAction.field_2770.execute = (arg0): void => {
    method_5006(ClientTriggerType.field_3103, arg0);
};

// 854 obf: bootstrap.yj._nlo._bcb
MiniMenuAction.field_2771.execute = (arg0): void => {
    method_5006(ClientTriggerType.field_3104, arg0);
};

// 854 obf: bootstrap.yj._nlq._bcb
MiniMenuAction.field_2772.execute = (arg0): void => {
    method_5006(ClientTriggerType.field_3105, arg0);
};

// 854 obf: bootstrap.yj._nlr._bcb
MiniMenuAction.field_2773.execute = (arg0): void => {
    method_5006(ClientTriggerType.field_3106, arg0);
};

// 854 obf: bootstrap.yj._nls._bcb
MiniMenuAction.field_2774.execute = (arg0): void => {
    method_5006(ClientTriggerType.field_3107, arg0);
};

// 854 obf: bootstrap.bbn.c
method_5006 = (arg0: unknown, arg1): void => {
    const var1 = arg1.method_3264();
    field_6231.field_3123.method_2464(arg0, arg1.method_3265(), var1);
};
