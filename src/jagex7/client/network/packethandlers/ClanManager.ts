import type { Client } from '../../../../Client';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';
import { ClanChannel } from '../../logic/clans/ClanChannel';
import { ClanChannelDelta } from '../../logic/clans/ClanChannelDelta';
import { ClanSettings } from '../../logic/clans/ClanSettings';
import { ClanSettingsDelta } from '../../logic/clans/ClanSettingsDelta';

// 854 obf: bootstrap.btx.n
let field_6951: typeof Client;
// 854 obf: bootstrap.btx.h
let field_6952: ClanSettings | undefined;

// 854 obf: bootstrap.btx.r
let field_6953: ClanSettings | undefined;

// 854 obf: bootstrap.btx.d
let field_6954: ClanChannel | undefined;

// 854 obf: bootstrap.btx.b
let field_6955: (() => void) | null = null;

// 854 obf: bootstrap.btx.t
let field_6956: ((arg0: unknown) => void) | null = null;

// 854 obf: bootstrap.btx.a
let field_6957: ClanChannel | undefined;

// 854 obf: bootstrap.btx.g
// 854 obf: bootstrap.btx
export class ClanManager {
    private constructor() {}

    // 854 obf: bootstrap.btx._wii
    static method_3202(): ClanSettings | undefined {
        return field_6952;
    }

    // 854 obf: bootstrap.btx._wik
    static method_3203(): ClanSettings | undefined {
        return field_6953;
    }

    // 854 obf: bootstrap.btx._wil
    static method_2341(): ClanChannel | undefined {
        return field_6954;
    }

    // 854 obf: bootstrap.btx._win
    static method_4005(arg0: (() => void) | null): void {
        field_6955 = arg0;
    }

    // 854 obf: bootstrap.btx._idj
    static method_4002(arg0: ((arg0: unknown) => void) | null): void {
        field_6956 = arg0;
    }

    // 854 obf: bootstrap.btx._idl
    static method_3963(arg0: unknown): void {
        if (field_6956 !== null) {
            field_6956(arg0);
        }
    }

    // 854 obf: bootstrap.btx._wio
    static method_2342(): ClanChannel | undefined {
        return field_6957;
    }

    // 854 obf: bootstrap.btx._bg
    static method_1(arg0: typeof Client): void {
        field_6951 = arg0;
    }

    // 854 obf: bootstrap.btx._beq
    static method_64(): void {
        field_6952 = undefined;
        field_6953 = undefined;
        field_6954 = undefined;
        field_6957 = undefined;
    }

    // 854 obf: bootstrap.btx._wip
    static method_3218(arg0: number): void {
        if (field_6954 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_6954.method_2785()) {
            return;
        }
        const var1 = field_6954.method_106(arg0);
        if (var1.method_2821() !== ChatRank.field_3636) {
            return;
        }
        const var2 = field_6951.field_3052.getConnection();
        const var3 = var2.method_2435(ClientProt.field_3025);
        (var3.packet as { method_149: (arg0: number) => void }).method_149(
            2 + (Packet.method_144 as ((arg0: unknown) => number) & typeof Packet.method_144)(var1.getDisplayName())
        );
        (var3.packet as { method_151: (arg0: number) => void }).method_151(arg0);
        (var3.packet as { method_159: (arg0: unknown) => void }).method_159(var1.getDisplayName());
        var2.method_2436(var3);
    }

    // 854 obf: bootstrap.btx._wir
    static method_3201(arg0: boolean, arg1: number): boolean {
        const var1 = arg0 ? field_6954 : field_6957;
        if (var1 === undefined || arg1 < 0 || arg1 >= var1.method_2785()) {
            return false;
        }
        const var2 = var1.method_106(arg1);
        if (var2.method_2821() !== ChatRank.field_3636) {
            return false;
        }
        const var3 = field_6951.field_3052.getConnection();
        const var4 = var3.method_2435(ClientProt.field_3024);
        (var4.packet as { method_149: (arg0: number) => void }).method_149(
            3 + (Packet.method_144 as ((arg0: unknown) => number) & typeof Packet.method_144)(var2.getDisplayName())
        );
        (var4.packet as { method_149: (arg0: number) => void }).method_149(arg0 ? 1 : 0);
        (var4.packet as { method_151: (arg0: number) => void }).method_151(arg1);
        (var4.packet as { method_159: (arg0: unknown) => void }).method_159(var2.getDisplayName());
        var3.method_2436(var4);
        return true;
    }

    // 854 obf: bootstrap.btx._wit
    static method_3219(arg0: number, arg1: boolean): void {
        if (field_6954 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_6954.method_2785()) {
            return;
        }
        const var1 = field_6954.method_106(arg0);
        const var2 = field_6951.field_3052.getConnection();
        const var3 = var2.method_2435(ClientProt.field_3026);
        (var3.packet as { method_149: (arg0: number) => void }).method_149(
            3 + (Packet.method_144 as ((arg0: unknown) => number) & typeof Packet.method_144)(var1.getDisplayName())
        );
        (var3.packet as { method_151: (arg0: number) => void }).method_151(arg0);
        (var3.packet as { method_149: (arg0: number) => void }).method_149(arg1 ? 1 : 0);
        (var3.packet as { method_159: (arg0: unknown) => void }).method_159(var1.getDisplayName());
        var2.method_2436(var3);
    }
}

// 854 obf: bootstrap.btx.e
const method_5348 = (arg0: Packet, arg1: number) => {
    field_6951.field_3351.method_3356();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_6952 = undefined;
        } else {
            field_6953 = undefined;
        }
        return;
    }
    if (var1) {
        field_6952 = new ClanSettings(arg0);
    } else {
        field_6953 = new ClanSettings(arg0);
    }
};
// 854 obf: bootstrap.vu._fiq._bds
ServerProt.field_2432.handler = method_5348;

// 854 obf: bootstrap.btx.j
const method_5349 = (arg0: Packet, arg1?: unknown): void => {
    field_6951.field_3351.method_3356();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanSettingsDelta(arg0);
    if (var1) {
        (var2.method_2080 as ((arg0: typeof field_6952) => void) & typeof var2.method_2080)(field_6952);
    } else {
        (var2.method_2080 as ((arg0: typeof field_6953) => void) & typeof var2.method_2080)(field_6953);
    }
};
// 854 obf: bootstrap.vu._fis._bds
ServerProt.field_2433.handler = method_5349;

// 854 obf: bootstrap.btx.q
const method_5350 = (arg0: Packet, arg1: number) => {
    field_6951.field_3351.method_3358();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_6954 = undefined;
        } else {
            field_6957 = undefined;
        }
        return;
    }
    if (var1) {
        field_6954 = new ClanChannel(arg0);
        if (field_6955 !== null) {
            field_6955();
        }
    } else {
        field_6957 = new ClanChannel(arg0);
    }
};
// 854 obf: bootstrap.vu._fit._bds
ServerProt.field_2434.handler = method_5350;

// 854 obf: bootstrap.btx.m
const method_5351 = (arg0: Packet, arg1?: unknown): void => {
    field_6951.field_3351.method_3358();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanChannelDelta(arg0);
    if (var1) {
        (var2.method_108 as ((arg0: typeof field_6954) => void) & typeof var2.method_108)(field_6954);
        if (field_6955 !== null) {
            field_6955();
        }
    } else {
        (var2.method_108 as ((arg0: typeof field_6957) => void) & typeof var2.method_108)(field_6957);
    }
};
// 854 obf: bootstrap.vu._fiu._bds
ServerProt.field_2435.handler = method_5351;
