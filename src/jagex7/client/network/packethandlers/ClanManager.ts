import type { Client } from '../../../../Client';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';
import { class_110 } from '../../../unidentified/class_110';
import { ClanChannel } from '../../logic/clans/ClanChannel';
import { ClanChannelDelta } from '../../logic/clans/ClanChannelDelta';
import { ClanSettings } from '../../logic/clans/ClanSettings';
import { ClanSettingsDelta } from '../../logic/clans/ClanSettingsDelta';

// 783 obf: bootstrap.bqv.o
let field_5848: typeof Client;
// 783 obf: bootstrap.bqv.h
let field_5849: ClanSettings | undefined;

// 783 obf: bootstrap.bqv.m
let field_5850: ClanSettings | undefined;

// 783 obf: bootstrap.bqv.c
let field_5851: ClanChannel | undefined;

// 783 obf: bootstrap.bqv.a
let field_5852: ClanChannel | undefined;

// 783 obf: bootstrap.bqv.g
// 783 obf: bootstrap.bqv
export class ClanManager {
    private constructor() {}

    // 783 obf: bootstrap.bqv._utj
    static method_2941(): ClanSettings | undefined {
        return field_5849;
    }

    // 783 obf: bootstrap.bqv._utl
    static method_2942(): ClanSettings | undefined {
        return field_5850;
    }

    // 783 obf: bootstrap.bqv._utm
    static method_2943(): ClanChannel | undefined {
        return field_5851;
    }

    // 783 obf: bootstrap.bqv._uto
    static method_2944(): ClanChannel | undefined {
        return field_5852;
    }

    // 783 obf: bootstrap.bqv._bg
    static method_1(arg0: typeof Client): void {
        field_5848 = arg0;
    }

    // 783 obf: bootstrap.bqv._bki
    static method_388(): void {
        field_5849 = undefined;
        field_5850 = undefined;
        field_5851 = undefined;
        field_5852 = undefined;
    }

    // 783 obf: bootstrap.bqv._utq
    static method_2945(arg0: number): void {
        if (field_5851 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_5851.method_2936()) {
            return;
        }
        const var1 = field_5851.method_2914(arg0);
        if (var1.method_2908() !== ChatRank.field_3278) {
            return;
        }
        const var2 = field_5848.field_2649.method_2620();
        const var3 = var2.method_2172(ClientProt.field_2462);
        (var3.packet as { method_454: (arg0: number) => void }).method_454(
            2 + (Packet.method_449 as ((arg0: unknown) => number) & typeof Packet.method_449)(var1.getDisplayName())
        );
        (var3.packet as { method_456: (arg0: number) => void }).method_456(arg0);
        (var3.packet as { method_465: (arg0: unknown) => void }).method_465(var1.getDisplayName());
        var2.method_2173(var3);
    }

    // 783 obf: bootstrap.bqv._utr
    static method_2946(arg0: number, arg1: unknown): void {
        if (field_5851 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_5851.method_2936()) {
            return;
        }
        const var1 = field_5851.method_2914(arg0);
        const var2 = field_5848.field_2649.method_2620();
        const var3 = var2.method_2172(ClientProt.field_2463);
        (var3.packet as { method_454: (arg0: number) => void }).method_454(
            3 + (Packet.method_449 as ((arg0: unknown) => number) & typeof Packet.method_449)(var1.getDisplayName())
        );
        (var3.packet as { method_456: (arg0: number) => void }).method_456(arg0);
        (var3.packet as { method_454: (arg0: number) => void }).method_454(arg1 ? 1 : 0);
        (var3.packet as { method_465: (arg0: unknown) => void }).method_465(var1.getDisplayName());
        var2.method_2173(var3);
    }
}

// 783 obf: bootstrap.bqv.d
const method_4645 = (arg0: Packet, arg1: number) => {
    field_5848.field_1694.method_2939();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_5849 = undefined;
        } else {
            field_5850 = undefined;
        }
        return;
    }
    if (var1) {
        field_5849 = new ClanSettings(arg0);
    } else {
        field_5850 = new ClanSettings(arg0);
    }
};
// 783 obf: bootstrap.gn._ffv._bdr
class_110.field_2109.method_1925 = method_4645;

// 783 obf: bootstrap.bqv.i
const method_4646 = (arg0: Packet, arg1?: unknown): void => {
    field_5848.field_1694.method_2939();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanSettingsDelta(arg0);
    if (var1) {
        (var2.method_2901 as ((arg0: typeof field_5849) => void) & typeof var2.method_2901)(field_5849);
    } else {
        (var2.method_2901 as ((arg0: typeof field_5850) => void) & typeof var2.method_2901)(field_5850);
    }
};
// 783 obf: bootstrap.gn._ffx._bdr
class_110.field_2110.method_1925 = method_4646;

// 783 obf: bootstrap.bqv.k
const method_4647 = (arg0: Packet, arg1: number) => {
    field_5848.field_1694.method_2940();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_5851 = undefined;
        } else {
            field_5852 = undefined;
        }
        return;
    }
    if (var1) {
        field_5851 = new ClanChannel(arg0);
    } else {
        field_5852 = new ClanChannel(arg0);
    }
};
// 783 obf: bootstrap.gn._ffz._bdr
class_110.field_2111.method_1925 = method_4647;

// 783 obf: bootstrap.bqv.j
const method_4648 = (arg0: Packet, arg1?: unknown): void => {
    field_5848.field_1694.method_2940();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanChannelDelta(arg0);
    if (var1) {
        (var2.method_2915 as ((arg0: typeof field_5851) => void) & typeof var2.method_2915)(field_5851);
    } else {
        (var2.method_2915 as ((arg0: typeof field_5852) => void) & typeof var2.method_2915)(field_5852);
    }
};
// 783 obf: bootstrap.gn._fgb._bdr
class_110.field_2112.method_1925 = method_4648;
