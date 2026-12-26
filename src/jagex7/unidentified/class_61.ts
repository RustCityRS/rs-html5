import type { Client } from '../../Client';
import { Packet } from '../bytepacking/Packet';
import { ClanChannel } from '../client/logic/clans/ClanChannel';
import { ClanChannelDelta } from '../client/logic/clans/ClanChannelDelta';
import { ClanSettings } from '../client/logic/clans/ClanSettings';
import { ClanSettingsDelta } from '../client/logic/clans/ClanSettingsDelta';
import { ClientProt } from '../game/runetek5/network/protocol/ClientProt';
import { ChatRank } from '../game/shared/framework/chat/ChatRank';
import { class_50 } from './class_50';

// 780 obf: bootstrap.boe.c
let field_6684: typeof Client;
// 780 obf: bootstrap.boe.g
let field_6685: ClanSettings | undefined;

// 780 obf: bootstrap.boe.k
let field_6686: ClanSettings | undefined;

// 780 obf: bootstrap.boe.b
let field_6687: ClanChannel | undefined;

// 780 obf: bootstrap.boe.a
let field_6688: ClanChannel | undefined;

// 780 obf: bootstrap.boe.f
// 780 obf: bootstrap.boe
export class class_61 {
    private constructor() {}

    // 780 obf: bootstrap.boe._usd
    static method_3781(): ClanSettings | undefined {
        return field_6685;
    }

    // 780 obf: bootstrap.boe._usf
    static method_3782(): ClanSettings | undefined {
        return field_6686;
    }

    // 780 obf: bootstrap.boe._usg
    static method_3413(): ClanChannel | undefined {
        return field_6687;
    }

    // 780 obf: bootstrap.boe._usi
    static method_3414(): ClanChannel | undefined {
        return field_6688;
    }

    // 780 obf: bootstrap.boe._bi
    static method_7(arg0: typeof Client): void {
        field_6684 = arg0;
    }

    // 780 obf: bootstrap.boe._bkr
    static method_179(): void {
        field_6685 = undefined;
        field_6686 = undefined;
        field_6687 = undefined;
        field_6688 = undefined;
    }

    // 780 obf: bootstrap.boe._usk
    static method_3783(arg0: number): void {
        if (field_6687 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_6687.method_2809()) {
            return;
        }
        const var1 = field_6687.method_2808(arg0);
        if (var1.method_2804() !== ChatRank.field_3869) {
            return;
        }
        const var2 = field_6684.field_2013.method_1555();
        const var3 = var2.method_1557(ClientProt.field_1822);
        (var3.packet as { method_286: (arg0: number) => void }).method_286(Packet.method_280(var1.getDisplayName()));
        (var3.packet as { method_288: (arg0: number) => void }).method_288(arg0);
        (var3.packet as { method_297: (arg0: unknown) => void }).method_297(var1.getDisplayName());
        var2.method_1558(var3);
    }
}

// 780 obf: bootstrap.boe.d
const method_5137 = (arg0: Packet, arg1: number) => {
    field_6684.field_3094.method_2736();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_6685 = undefined;
        } else {
            field_6686 = undefined;
        }
        return;
    }
    if (var1) {
        field_6685 = new ClanSettings(arg0);
    } else {
        field_6686 = new ClanSettings(arg0);
    }
};
// 780 obf: bootstrap.blh._ffs._beb
class_50.field_1576.method_1526 = method_5137;

// 780 obf: bootstrap.boe.h
const method_5138 = (arg0: Packet, arg1?: unknown): void => {
    field_6684.field_3094.method_2736();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanSettingsDelta(arg0);
    if (var1) {
        (var2.method_3804 as ((arg0: typeof field_6685) => void) & typeof var2.method_3804)(field_6685);
    } else {
        (var2.method_3804 as ((arg0: typeof field_6686) => void) & typeof var2.method_3804)(field_6686);
    }
};
// 780 obf: bootstrap.blh._ffu._beb
class_50.field_1577.method_1526 = method_5138;

// 780 obf: bootstrap.boe.j
const method_5139 = (arg0: Packet, arg1: number) => {
    field_6684.field_3094.method_2737();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_6687 = undefined;
        } else {
            field_6688 = undefined;
        }
        return;
    }
    if (var1) {
        field_6687 = new ClanChannel(arg0);
    } else {
        field_6688 = new ClanChannel(arg0);
    }
};
// 780 obf: bootstrap.blh._ffv._beb
class_50.field_1578.method_1526 = method_5139;

// 780 obf: bootstrap.boe.i
const method_5140 = (arg0: Packet, arg1?: unknown): void => {
    field_6684.field_3094.method_2737();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanChannelDelta(arg0);
    if (var1) {
        (var2.method_3828 as ((arg0: typeof field_6687) => void) & typeof var2.method_3828)(field_6687);
    } else {
        (var2.method_3828 as ((arg0: typeof field_6688) => void) & typeof var2.method_3828)(field_6688);
    }
};
// 780 obf: bootstrap.blh._ffw._beb
class_50.field_1579.method_1526 = method_5140;
