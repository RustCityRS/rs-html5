import type { class_48 } from '../../../unidentified/class_48';
import type { GameStateManager } from '../../GameStateManager';
import type { PlayerList } from '../../scene/PlayerList';
import type { TransmissionManager } from '../TransmissionManager';
import type { UID } from '../../logic/player/UID';
import type { Packet } from '../../../bytepacking/Packet';
import { CRC32 } from '../../../core/utils/CRC32';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 831 obf: bootstrap.dv.a
let field_6387: {
    // 831 obf: bootstrap._clb
    method_1810: () =>
        | { method_3162: (arg0: number) => void }
        | { method_3171: (arg0: unknown) => void }
        | { method_3172: (arg0: boolean) => void }
        | class_48;
    // 831 obf: bootstrap._cnv
    field_2178: typeof PlayerList;
    // 831 obf: bootstrap._cnx
    field_3685: { field_3901: number; method_3568: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
    // 831 obf: bootstrap._bxs
    field_2119: typeof GameStateManager;
    // 831 obf: bootstrap._cnt
    field_2485: typeof TransmissionManager;

    // 831 obf: bootstrap._ckt
    method_3571: () => UID;

    // 831 obf: bootstrap._cld
    method_1895: () => {
        method_1863: (arg0: Packet, arg1: unknown) => void;
    };
};

// 831 obf: bootstrap.dv.b
// 831 obf: bootstrap.dv
export class PlayerInfo {
    private constructor() {}

    // 831 obf: bootstrap.dv._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._clb
        method_1810: () =>
            | { method_3162: (arg0: number) => void }
            | { method_3171: (arg0: unknown) => void }
            | { method_3172: (arg0: boolean) => void }
            | class_48;
        // 831 obf: bootstrap._cnv
        field_2178: typeof PlayerList;
        // 831 obf: bootstrap._cnx
        field_3685: { field_3901: number; method_3568: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._cnt
        field_2485: typeof TransmissionManager;

        // 831 obf: bootstrap._ckt
        method_3571: () => UID;

        // 831 obf: bootstrap._cld
        method_1895: () => {
            method_1863: (
                arg0: {
                    // 831 obf: bootstrap._jgo
                    method_225: () => number;
                },
                arg1: unknown
            ) => void;
        };
    }): void {
        field_6387 = arg0;
    }
}

// 831 obf: bootstrap.cbl._fqs._bel
ServerProt.field_232.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = field_6387.method_1810();
    if (var2 !== undefined) {
        (var2 as typeof var2 & { method_3162: (arg0: number) => void }).method_3162(var1);
    }
};

// 831 obf: bootstrap.cbl._fji._bel
ServerProt.field_108.handler = (arg0, arg1): void => {
    field_6387.field_2178.method_1905(arg0, arg1);
};

// 831 obf: bootstrap.cbl._fkz._bel
ServerProt.field_138.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    let var2 = arg0.method_268();
    if (var2 == 65535) {
        var2 = -1;
    }
    const var3 = arg0.method_258();
    let var4: string | null = arg0.method_241();
    if (var3 >= 1 && var3 <= field_6387.field_3685.field_3901) {
        if (var4 === 'null') {
            var4 = null;
        }
        field_6387.field_3685.method_3568(var3, var4, var2, var1 === 0);
    }
};

// 831 obf: bootstrap.cbl._fkm._bel
ServerProt.field_129.handler = (arg0, arg1): void => {
    field_6387.field_2119.method_3569()!.method_2720(arg0.g1());
    field_6387.field_2485.method_3570();
};

// 831 obf: bootstrap.cbl._fkn._bel
ServerProt.field_130.handler = (arg0, arg1): void => {
    field_6387.field_2119.method_3569()!.method_2722(arg0.method_227());
    field_6387.field_2485.method_3570();
};

// 831 obf: bootstrap.cbl._fmu._bel
ServerProt.field_165.handler = (arg0: Packet, arg1): void => {
    const var1 = CRC32.crc32(arg0, 0, 24);
    const var2 = arg0.g4s();
    if (var2 === var1) {
        arg0.pos -= 28;
        field_6387.method_3571().method_3175(arg0);
        arg0.pos += 4;
    }
};

// 831 obf: bootstrap.cbl._frq._bel
ServerProt.field_249.handler = (arg0: Packet, arg1): void => {
    const var1 = field_6387.method_1810();
    const var2 = arg0.method_269();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_3171: (arg0: unknown) => void }).method_3171(var2);
    }
};

// 831 obf: bootstrap.cbl._frn._bel
ServerProt.field_247.handler = (arg0, arg1): void => {
    const var1 = field_6387.method_1810();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_3172: (arg0: boolean) => void }).method_3172(arg0.g1() === 1);
    }
};

// 831 obf: bootstrap.cbl._fto._bel
ServerProt.field_283.handler = (arg0, arg1): void => {
    const var1 = arg0.method_225();
    field_6387.method_1895().method_1863(arg0, var1);
};

// 831 obf: bootstrap.cbl._frb._bel
ServerProt.field_238.handler = (arg0, arg1): void => {
    const var1 = field_6387.method_1810();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_3131: (arg0: unknown) => void }).method_3131(arg0.method_228());
        (var1 as typeof var1 & { method_3129: (arg0: boolean) => void }).method_3129(arg0.g1() === 1);
    }
};
