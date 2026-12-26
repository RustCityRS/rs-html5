import type { class_9 } from '../../../unidentified/class_9';
import type { class_120 } from '../../../unidentified/class_120';
import type { GameStateManager } from '../../GameStateManager';
import type { PlayerList } from '../../scene/PlayerList';
import type { UID } from '../../logic/player/UID';
import type { Packet } from '../../../bytepacking/Packet';
import { CRC32 } from '../../../core/utils/CRC32';
import { class_137 } from '../../../unidentified/class_137';

// 822 obf: bootstrap.zk.a
let field_6270: {
    // 822 obf: bootstrap._cke
    method_1809: () =>
        | { method_1920: (arg0: number) => void }
        | { method_1931: (arg0: unknown) => void }
        | { method_1932: (arg0: boolean) => void }
        | class_9;
    // 822 obf: bootstrap._cnc
    field_1592: typeof PlayerList;
    // 822 obf: bootstrap._cng
    field_3362: { field_3503: number; method_3404: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
    // 822 obf: bootstrap._bwx
    field_1612: typeof GameStateManager;
    // 822 obf: bootstrap._cmy
    field_3103: typeof class_120;

    // 822 obf: bootstrap._cjx
    method_3405: () => UID;

    // 822 obf: bootstrap._cki
    method_2922: () => {
        method_1848: (arg0: Packet, arg1: unknown) => void;
    };
};

// 822 obf: bootstrap.zk.b
// 822 obf: bootstrap.zk
export class PlayerInfo {
    private constructor() {}

    // 822 obf: bootstrap.zk._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cke
        method_1809: () =>
            | { method_1920: (arg0: number) => void }
            | { method_1931: (arg0: unknown) => void }
            | { method_1932: (arg0: boolean) => void }
            | class_9;
        // 822 obf: bootstrap._cnc
        field_1592: typeof PlayerList;
        // 822 obf: bootstrap._cng
        field_3362: { field_3503: number; method_3404: (arg0: number, arg1: string | null, arg2: number, arg3: boolean) => void };
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._cmy
        field_3103: typeof class_120;

        // 822 obf: bootstrap._cjx
        method_3405: () => UID;

        // 822 obf: bootstrap._cki
        method_2922: () => {
            method_1848: (
                arg0: {
                    // 822 obf: bootstrap._jap
                    method_131: () => number;
                },
                arg1: unknown
            ) => void;
        };
    }): void {
        field_6270 = arg0;
    }
}

// 822 obf: bootstrap.tk._fqa._bdy
class_137.field_2304.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = field_6270.method_1809();
    if (var2 !== undefined) {
        (var2 as typeof var2 & { method_1920: (arg0: number) => void }).method_1920(var1);
    }
};

// 822 obf: bootstrap.tk._fit._bdy
class_137.field_2183.method_2159 = (arg0, arg1): void => {
    field_6270.field_1592.method_3403(arg0, arg1);
};

// 822 obf: bootstrap.tk._fko._bdy
class_137.field_2211.method_2159 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_116();
    if (var1 == 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_856();
    const var3 = arg0.method_857();
    let var4: string | null = arg0.method_841();
    if (var2 >= 1 && var2 <= field_6270.field_3362.field_3503) {
        if (var4 === 'null') {
            var4 = null;
        }
        field_6270.field_3362.method_3404(var2, var4, var1, var3 === 0);
    }
};

// 822 obf: bootstrap.tk._fjy._bdy
class_137.field_2203.method_2159 = (arg0, arg1): void => {
    field_6270.field_1612.method_3030()!.method_2318(arg0.g1());
    field_6270.field_3103.method_2661();
};

// 822 obf: bootstrap.tk._fka._bdy
class_137.field_2204.method_2159 = (arg0, arg1): void => {
    field_6270.field_1612.method_3030()!.method_2320(arg0.method_572());
    field_6270.field_3103.method_2661();
};

// 822 obf: bootstrap.tk._fmc._bdy
class_137.field_2237.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = CRC32.crc32(arg0, 0, 24);
    const var2 = arg0.g4s();
    if (var2 === var1) {
        arg0.pos -= 28;
        field_6270.method_3405().method_3042(arg0);
        arg0.pos += 4;
    }
};

// 822 obf: bootstrap.tk._fra._bdy
class_137.field_2319.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = field_6270.method_1809();
    const var2 = arg0.method_869();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_1931: (arg0: unknown) => void }).method_1931(var2);
    }
};

// 822 obf: bootstrap.tk._fqx._bdy
class_137.field_2317.method_2159 = (arg0, arg1): void => {
    const var1 = field_6270.method_1809();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_1932: (arg0: boolean) => void }).method_1932(arg0.g1() === 1);
    }
};

// 822 obf: bootstrap.tk._fsz._bdy
class_137.field_2352.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.method_131();
    field_6270.method_2922().method_1848(arg0, var1);
};

// 822 obf: bootstrap.tk._fqi._bdy
class_137.field_2310.method_2159 = (arg0, arg1): void => {
    const var1 = field_6270.method_1809();
    if (var1 !== undefined) {
        (var1 as typeof var1 & { method_1888: (arg0: unknown) => void }).method_1888(arg0.method_829());
        (var1 as typeof var1 & { method_1886: (arg0: boolean) => void }).method_1886(arg0.g1() === 1);
    }
};
