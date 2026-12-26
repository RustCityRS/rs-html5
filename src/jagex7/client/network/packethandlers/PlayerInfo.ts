import type { UserDetails } from '../../login/UserDetails';
import type { GameStateManager } from '../../GameStateManager';
import type { PlayerList } from '../../scene/PlayerList';
import type { TransmissionManager } from '../TransmissionManager';
import type { UID } from '../../logic/player/UID';
import type { PlayerEntity } from '../../scene/entities/PlayerEntity';
import type { Packet } from '../../../bytepacking/Packet';
import { CRC32 } from '../../../core/utils/CRC32';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';

// 855 obf: bootstrap.wq.a
let field_6278: {
    // 855 obf: bootstrap._cka
    method_1149: () =>
        | { method_3112: (arg0: number) => void }
        | { method_3117: (arg0: unknown) => void }
        | { method_3118: (arg0: boolean) => void }
        | UserDetails;
    // 855 obf: bootstrap._cmw
    field_1583: typeof PlayerList;
    // 855 obf: bootstrap._cmy
    field_1582: { field_1640: number; method_1367: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
    // 855 obf: bootstrap._bwq
    field_1322: typeof GameStateManager;
    // 855 obf: bootstrap._cmt
    field_2489: typeof TransmissionManager;

    // 855 obf: bootstrap._cjr
    method_3582: () => UID;

    // 855 obf: bootstrap._cke
    method_2899: (arg0: number, arg1: boolean) => PlayerEntity;

    // 855 obf: bootstrap._ckh
    method_3583: (arg0: number) => void;
};

// 855 obf: bootstrap.wq.b
// 855 obf: bootstrap.wq
export class PlayerInfo {
    private constructor() {}

    // 855 obf: bootstrap.wq._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cka
        method_1149: () =>
            | { method_3112: (arg0: number) => void }
            | { method_3117: (arg0: unknown) => void }
            | { method_3118: (arg0: boolean) => void }
            | UserDetails;
        // 855 obf: bootstrap._cmw
        field_1583: typeof PlayerList;
        // 855 obf: bootstrap._cmy
        field_1582: { field_1640: number; method_1367: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._cmt
        field_2489: typeof TransmissionManager;

        // 855 obf: bootstrap._cjr
        method_3582: () => UID;

        // 855 obf: bootstrap._cke
        method_2899: (arg0: number, arg1: boolean) => PlayerEntity;

        // 855 obf: bootstrap._ckh
        method_3583: (arg0: number) => void;
    }): void {
        field_6278 = arg0;
    }
}

// 855 obf: bootstrap.zs._fmv._bdo
ServerProt.field_2623.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = field_6278.method_1149();
    if (var2 !== undefined) {
        (var2 as typeof var2 & { method_3112: (arg0: number) => void }).method_3112(var1);
    }
};

// 855 obf: bootstrap.zs._ffo._bdo
ServerProt.field_2503.handler = (arg0, arg1): void => {
    field_6278.field_1583.method_3581(arg0, arg1);
};

// 855 obf: bootstrap.zs._fhg._bdo
ServerProt.field_2530.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_679();
    const var2 = arg0.method_677();
    let var3 = arg0.method_688();
    if (var3 == 65535) {
        var3 = -1;
    }
    let var4: string | null = arg0.method_661();
    if (var2 >= 1 && var2 <= field_6278.field_1582.field_1640) {
        if (var4 === 'null') {
            var4 = null;
        }
        field_6278.field_1582.method_1367(var2, var4, var3, var1 === 0);
    }
};

// 855 obf: bootstrap.zs._fgr._bdo
ServerProt.field_2522.handler = (arg0, arg1): void => {
    field_6278.field_1322.method_2485()!.method_3548(arg0.g1());
    field_6278.field_2489.method_3283();
};

// 855 obf: bootstrap.zs._fgt._bdo
ServerProt.field_2523.handler = (arg0, arg1): void => {
    field_6278.field_1322.method_2485()!.method_3549(arg0.method_647());
    field_6278.field_2489.method_3283();
};

// 855 obf: bootstrap.zs._fiv._bdo
ServerProt.field_2556.handler = (arg0: Packet, arg1): void => {
    const var1 = CRC32.crc32(arg0, 0, 24);
    const var2 = arg0.g4s();
    if (var2 === var1) {
        arg0.pos -= 28;
        field_6278.method_3582().method_2911(arg0);
        arg0.pos += 4;
    }
};

// 855 obf: bootstrap.zs._fny._bdo
ServerProt.field_2638.handler = (arg0: Packet, arg1): void => {
    const var1 = field_6278.method_1149();
    const var2 = arg0.method_691();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_3117: (arg0: unknown) => void }).method_3117(var2);
    }
};

// 855 obf: bootstrap.zs._fnt._bdo
ServerProt.field_2636.handler = (arg0, arg1): void => {
    const var1 = field_6278.method_1149();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_3118: (arg0: boolean) => void }).method_3118(arg0.g1() === 1);
    }
};

// 855 obf: bootstrap.zs._fpx._bdo
ServerProt.field_2670.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    var1 = -var1 - 2;
    const var2 = arg0.method_145();
    field_6278.method_2899(var1, true).method_3080(arg0, var2);
};

// 855 obf: bootstrap.zs._fpz._bdo
ServerProt.field_2671.handler = (arg0, arg1): void => {
    let var1 = arg0.g1();
    var1 = -var1 - 2;
    field_6278.method_3583(var1);
};

// 855 obf: bootstrap.zs._fnf._bdo
ServerProt.field_2629.handler = (arg0, arg1): void => {
    const var1 = field_6278.method_1149();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_3093: (arg0: unknown) => void }).method_3093(arg0.method_648());
        (var1 as typeof var1 & { method_3092: (arg0: boolean) => void }).method_3092(arg0.g1() === 1);
    }
};
