import type { Client } from '../../../../Client';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';
import { ClanChannel } from '../../logic/clans/ClanChannel';
import { ClanChannelDelta } from '../../logic/clans/ClanChannelDelta';
import { ClanSettings } from '../../logic/clans/ClanSettings';
import { ClanSettingsDelta } from '../../logic/clans/ClanSettingsDelta';

// 855 obf: bootstrap.bsp.s
let field_6219: typeof Client;
// 855 obf: bootstrap.bsp.k
let field_6220: ClanSettings | undefined;

// 855 obf: bootstrap.bsp.q
let field_6221: ClanSettings | undefined;

// 855 obf: bootstrap.bsp.g
let field_6222: ClanChannel | undefined;

// 855 obf: bootstrap.bsp.c
let field_6223: (() => void) | null = null;

// 855 obf: bootstrap.bsp.t
let field_6224: ((arg0: unknown) => void) | null = null;

// 855 obf: bootstrap.bsp.b
let field_6225: ClanChannel | undefined;

// 855 obf: bootstrap.bsp.j
// 855 obf: bootstrap.bsp
export class ClanManager {
    private constructor() {}

    // 855 obf: bootstrap.bsp._whv
    static method_3510(): ClanSettings | undefined {
        return field_6220;
    }

    // 855 obf: bootstrap.bsp._whx
    static method_3511(): ClanSettings | undefined {
        return field_6221;
    }

    // 855 obf: bootstrap.bsp._whz
    static method_3512(): ClanChannel | undefined {
        return field_6222;
    }

    // 855 obf: bootstrap.bsp._wia
    static method_3513(arg0: (() => void) | null): void {
        field_6223 = arg0;
    }

    // 855 obf: bootstrap.bsp._idt
    static method_3514(arg0: ((arg0: unknown) => void) | null): void {
        field_6224 = arg0;
    }

    // 855 obf: bootstrap.bsp._idu
    static method_3515(arg0: unknown): void {
        if (field_6224 !== null) {
            field_6224(arg0);
        }
    }

    // 855 obf: bootstrap.bsp._wic
    static method_3516(): ClanChannel | undefined {
        return field_6225;
    }

    // 855 obf: bootstrap.bsp._bg
    static method_1(arg0: typeof Client): void {
        field_6219 = arg0;
    }

    // 855 obf: bootstrap.bsp._bel
    static method_380(): void {
        field_6220 = undefined;
        field_6221 = undefined;
        field_6222 = undefined;
        field_6225 = undefined;
    }

    // 855 obf: bootstrap.bsp._wid
    static method_3517(arg0: number): void {
        if (field_6222 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_6222.method_3506()) {
            return;
        }
        const var1 = field_6222.method_3500(arg0);
        if (var1.method_3503() !== ChatRank.field_3476) {
            return;
        }
        const var2 = field_6219.field_1579.method_1256();
        const var3 = var2.method_1157(ClientProt.field_1529);
        (var3.packet as { method_179: (arg0: number) => void }).method_179(
            2 + (Packet.method_630 as ((arg0: unknown) => number) & typeof Packet.method_630)(var1.getDisplayName())
        );
        (var3.packet as { method_178: (arg0: number) => void }).method_178(arg0);
        (var3.packet as { method_643: (arg0: unknown) => void }).method_643(var1.getDisplayName());
        var2.method_1156(var3);
    }

    // 855 obf: bootstrap.bsp._wif
    static method_3518(arg0: boolean, arg1: number): boolean {
        const var1 = arg0 ? field_6222 : field_6225;
        if (var1 === undefined || arg1 < 0 || arg1 >= var1.method_3506()) {
            return false;
        }
        const var2 = var1.method_3500(arg1);
        if (var2.method_3503() !== ChatRank.field_3476) {
            return false;
        }
        const var3 = field_6219.field_1579.method_1256();
        const var4 = var3.method_1157(ClientProt.field_1528);
        (var4.packet as { method_179: (arg0: number) => void }).method_179(
            3 + (Packet.method_630 as ((arg0: unknown) => number) & typeof Packet.method_630)(var2.getDisplayName())
        );
        (var4.packet as { method_179: (arg0: number) => void }).method_179(arg0 ? 1 : 0);
        (var4.packet as { method_178: (arg0: number) => void }).method_178(arg1);
        (var4.packet as { method_643: (arg0: unknown) => void }).method_643(var2.getDisplayName());
        var3.method_1156(var4);
        return true;
    }

    // 855 obf: bootstrap.bsp._wih
    static method_3519(arg0: number, arg1: boolean): void {
        if (field_6222 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_6222.method_3506()) {
            return;
        }
        const var1 = field_6222.method_3500(arg0);
        const var2 = field_6219.field_1579.method_1256();
        const var3 = var2.method_1157(ClientProt.field_1530);
        (var3.packet as { method_179: (arg0: number) => void }).method_179(
            3 + (Packet.method_630 as ((arg0: unknown) => number) & typeof Packet.method_630)(var1.getDisplayName())
        );
        (var3.packet as { method_178: (arg0: number) => void }).method_178(arg0);
        (var3.packet as { method_179: (arg0: number) => void }).method_179(arg1 ? 1 : 0);
        (var3.packet as { method_643: (arg0: unknown) => void }).method_643(var1.getDisplayName());
        var2.method_1156(var3);
    }
}

// 855 obf: bootstrap.bsp.i
const method_4913 = (arg0: Packet, arg1: number) => {
    field_6219.field_2489.method_3287();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_6220 = undefined;
        } else {
            field_6221 = undefined;
        }
        return;
    }
    if (var1) {
        field_6220 = new ClanSettings(arg0);
    } else {
        field_6221 = new ClanSettings(arg0);
    }
};
// 855 obf: bootstrap.zs._fhx._bdo
ServerProt.field_2541.handler = method_4913;

// 855 obf: bootstrap.bsp.m
const method_4914 = (arg0: Packet, arg1?: unknown): void => {
    field_6219.field_2489.method_3287();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanSettingsDelta(arg0);
    if (var1) {
        (var2.method_3509 as ((arg0: typeof field_6220) => void) & typeof var2.method_3509)(field_6220);
    } else {
        (var2.method_3509 as ((arg0: typeof field_6221) => void) & typeof var2.method_3509)(field_6221);
    }
};
// 855 obf: bootstrap.zs._fhz._bdo
ServerProt.field_2542.handler = method_4914;

// 855 obf: bootstrap.bsp.o
const method_4915 = (arg0: Packet, arg1: number) => {
    field_6219.field_2489.method_3289();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_6222 = undefined;
        } else {
            field_6225 = undefined;
        }
        return;
    }
    if (var1) {
        field_6222 = new ClanChannel(arg0);
        if (field_6223 !== null) {
            field_6223();
        }
    } else {
        field_6225 = new ClanChannel(arg0);
    }
};
// 855 obf: bootstrap.zs._fib._bdo
ServerProt.field_2543.handler = method_4915;

// 855 obf: bootstrap.bsp.n
const method_4916 = (arg0: Packet, arg1?: unknown): void => {
    field_6219.field_2489.method_3289();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanChannelDelta(arg0);
    if (var1) {
        (var2.method_3502 as ((arg0: typeof field_6222) => void) & typeof var2.method_3502)(field_6222);
        if (field_6223 !== null) {
            field_6223();
        }
    } else {
        (var2.method_3502 as ((arg0: typeof field_6225) => void) & typeof var2.method_3502)(field_6225);
    }
};
// 855 obf: bootstrap.zs._fic._bdo
ServerProt.field_2544.handler = method_4916;
