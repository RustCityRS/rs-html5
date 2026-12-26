import type { UserDetails } from '../../login/UserDetails';
import type { GameStateManager } from '../../GameStateManager';
import type { PlayerList } from '../../scene/PlayerList';
import type { TransmissionManager } from '../TransmissionManager';
import type { UID } from '../../logic/player/UID';
import type { PlayerEntity } from '../../scene/entities/PlayerEntity';
import type { Packet } from '../../../bytepacking/Packet';
import { CRC32 } from '../../../core/utils/CRC32';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 854 obf: bootstrap.bje.a
let field_6784: {
    // 854 obf: bootstrap._ckq
    method_2311: () =>
        | { method_3918: (arg0: number) => void }
        | { method_3923: (arg0: unknown) => void }
        | { method_3924: (arg0: boolean) => void }
        | UserDetails;
    // 854 obf: bootstrap._cns
    field_2342: typeof PlayerList;
    // 854 obf: bootstrap._cnw
    field_2344: { field_4129: number; method_3968: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
    // 854 obf: bootstrap._bwz
    field_2329: typeof GameStateManager;
    // 854 obf: bootstrap._cno
    field_3351: typeof TransmissionManager;

    // 854 obf: bootstrap._ckk
    method_3934: () => UID;

    // 854 obf: bootstrap._ckt
    method_3509: (arg0: number, arg1: boolean) => PlayerEntity;

    // 854 obf: bootstrap._ckw
    method_3970: (arg0: number) => void;
};

// 854 obf: bootstrap.bje.b
// 854 obf: bootstrap.bje
export class PlayerInfo {
    private constructor() {}

    // 854 obf: bootstrap.bje._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._ckq
        method_2311: () =>
            | { method_3918: (arg0: number) => void }
            | { method_3923: (arg0: unknown) => void }
            | { method_3924: (arg0: boolean) => void }
            | UserDetails;
        // 854 obf: bootstrap._cns
        field_2342: typeof PlayerList;
        // 854 obf: bootstrap._cnw
        field_2344: { field_4129: number; method_3968: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._cno
        field_3351: typeof TransmissionManager;

        // 854 obf: bootstrap._ckk
        method_3934: () => UID;

        // 854 obf: bootstrap._ckt
        method_3509: (arg0: number, arg1: boolean) => PlayerEntity;

        // 854 obf: bootstrap._ckw
        method_3970: (arg0: number) => void;
    }): void {
        field_6784 = arg0;
    }
}

// 854 obf: bootstrap.vu._fne._bds
ServerProt.field_2515.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = field_6784.method_2311();
    if (var2 !== undefined) {
        (var2 as typeof var2 & { method_3918: (arg0: number) => void }).method_3918(var1);
    }
};

// 854 obf: bootstrap.vu._fgg._bds
ServerProt.field_2393.handler = (arg0, arg1): void => {
    field_6784.field_2342.method_3967(arg0, arg1);
};

// 854 obf: bootstrap.vu._fhx._bds
ServerProt.field_2421.handler = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_201();
    if (var1 == 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_192();
    let var3: string | null = arg0.method_111();
    const var4 = arg0.g1();
    if (var2 >= 1 && var2 <= field_6784.field_2344.field_4129) {
        if (var3 === 'null') {
            var3 = null;
        }
        field_6784.field_2344.method_3968(var2, var3, var1, var4 === 0);
    }
};

// 854 obf: bootstrap.vu._fhk._bds
ServerProt.field_2413.handler = (arg0, arg1): void => {
    field_6784.field_2329.method_2992()!.method_2956(arg0.g1());
    field_6784.field_3351.method_3352();
};

// 854 obf: bootstrap.vu._fhm._bds
ServerProt.field_2414.handler = (arg0, arg1): void => {
    field_6784.field_2329.method_2992()!.method_2958(arg0.method_163());
    field_6784.field_3351.method_3352();
};

// 854 obf: bootstrap.vu._fjm._bds
ServerProt.field_2448.handler = (arg0: Packet, arg1): void => {
    const var1 = CRC32.crc32(arg0, 0, 24);
    const var2 = arg0.g4s();
    if (var2 === var1) {
        arg0.pos -= 28;
        field_6784.method_3934().method_3969(arg0);
        arg0.pos += 4;
    }
};

// 854 obf: bootstrap.vu._foh._bds
ServerProt.field_2531.handler = (arg0, arg1): void => {
    const var1 = field_6784.method_2311();
    const var2 = arg0.method_163();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_3923: (arg0: unknown) => void }).method_3923(var2);
    }
};

// 854 obf: bootstrap.vu._foc._bds
ServerProt.field_2529.handler = (arg0, arg1): void => {
    const var1 = field_6784.method_2311();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_3924: (arg0: boolean) => void }).method_3924(arg0.g1() === 1);
    }
};

// 854 obf: bootstrap.vu._fqj._bds
ServerProt.field_2564.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    var1 = -var1 - 2;
    const var2 = arg0.method_113();
    field_6784.method_3509(var1, true).method_3793(arg0, var2);
};

// 854 obf: bootstrap.vu._fql._bds
ServerProt.field_2565.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    var1 = -var1 - 2;
    field_6784.method_3970(var1);
};

// 854 obf: bootstrap.vu._fnm._bds
ServerProt.field_2521.handler = (arg0, arg1): void => {
    const var1 = field_6784.method_2311();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_3901: (arg0: unknown) => void }).method_3901(arg0.method_164());
        (var1 as typeof var1 & { method_3900: (arg0: boolean) => void }).method_3900(arg0.g1() === 1);
    }
};
