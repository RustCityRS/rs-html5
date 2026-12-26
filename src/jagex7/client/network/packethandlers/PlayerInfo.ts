import type { class_64 } from '../../../unidentified/class_64';
import type { GameStateManager } from '../../GameStateManager';
import type { PlayerList } from '../../scene/PlayerList';
import type { UID } from '../../logic/player/UID';
import type { Packet } from '../../../bytepacking/Packet';
import { CRC32 } from '../../../core/utils/CRC32';
import { class_50 } from '../../../unidentified/class_50';

// 780 obf: bootstrap.sb.a
let field_6119: {
    // 780 obf: bootstrap._cjq
    method_1523: () =>
        | { method_3294: (arg0: number) => void }
        | { method_3304: (arg0: unknown) => void }
        | { method_3305: (arg0: boolean) => void }
        | class_64;
    // 780 obf: bootstrap._cmm
    field_1460: typeof PlayerList;
    // 780 obf: bootstrap._ckq
    field_3047: { field_3762: number; method_3446: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
    // 780 obf: bootstrap._bwp
    field_1459: typeof GameStateManager;
    // 780 obf: bootstrap._cku
    field_3094: { method_2734: () => void };

    // 780 obf: bootstrap._cjl
    method_3330: () => UID;
};

// 780 obf: bootstrap.sb.b
// 780 obf: bootstrap.sb
export class PlayerInfo {
    private constructor() {}

    // 780 obf: bootstrap.sb._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cjq
        method_1523: () =>
            | { method_3294: (arg0: number) => void }
            | { method_3304: (arg0: unknown) => void }
            | { method_3305: (arg0: boolean) => void }
            | class_64;
        // 780 obf: bootstrap._cmm
        field_1460: typeof PlayerList;
        // 780 obf: bootstrap._ckq
        field_3047: { field_3762: number; method_3446: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap._cku
        field_3094: { method_2734: () => void };

        // 780 obf: bootstrap._cjl
        method_3330: () => UID;
    }): void {
        field_6119 = arg0;
    }
}

// 780 obf: bootstrap.blh._fki._beb
class_50.field_1645.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = field_6119.method_1523();
    if (var2 !== undefined) {
        (var2 as typeof var2 & { method_3294: (arg0: number) => void }).method_3294(var1);
    }
};

// 780 obf: bootstrap.blh._fdk._beb
class_50.field_1537.method_1526 = (arg0, arg1): void => {
    field_6119.field_1460.method_3231(arg0, arg1);
};

// 780 obf: bootstrap.blh._ffc._beb
class_50.field_1566.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    let var2: string | null = arg0.method_315();
    let var3 = arg0.method_341();
    if (var3 == 65535) {
        var3 = -1;
    }
    const var4 = arg0.g1();
    if (var4 >= 1 && var4 <= field_6119.field_3047.field_3762) {
        if (var2 === 'null') {
            var2 = null;
        }
        field_6119.field_3047.method_3446(var4, var2, var3, var1 === 0);
    }
};

// 780 obf: bootstrap.blh._feo._beb
class_50.field_1558.method_1526 = (arg0, arg1): void => {
    field_6119.field_1459.method_3361()!.method_3447(arg0.g1());
    field_6119.field_3094.method_2734();
};

// 780 obf: bootstrap.blh._feq._beb
class_50.field_1559.method_1526 = (arg0, arg1): void => {
    field_6119.field_1459.method_3361()!.method_3448(arg0.method_302());
    field_6119.field_3094.method_2734();
};

// 780 obf: bootstrap.blh._fgq._beb
class_50.field_1592.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = CRC32.crc32(arg0, 0, 24);
    const var2 = arg0.g4s();
    if (var2 === var1) {
        arg0.pos -= 28;
        field_6119.method_3330().method_3179(arg0);
        arg0.pos += 4;
    }
};

// 780 obf: bootstrap.blh._flo._beb
class_50.field_1665.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = field_6119.method_1523();
    const var2 = arg0.method_345();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_3304: (arg0: unknown) => void }).method_3304(var2);
    }
};

// 780 obf: bootstrap.blh._flj._beb
class_50.field_1663.method_1526 = (arg0, arg1): void => {
    const var1 = field_6119.method_1523();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_3305: (arg0: boolean) => void }).method_3305(arg0.g1() === 1);
    }
};

// 780 obf: bootstrap.blh._fkq._beb
class_50.field_1651.method_1526 = (arg0, arg1): void => {
    const var1 = field_6119.method_1523();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_3263: (arg0: unknown) => void }).method_3263(arg0.method_303());
        (var1 as typeof var1 & { method_3261: (arg0: boolean) => void }).method_3261(arg0.g1() === 1);
    }
};
