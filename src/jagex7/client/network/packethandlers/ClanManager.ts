import type { Client } from '../../../../Client';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';
import { class_137 } from '../../../unidentified/class_137';
import { ClanChannel } from '../../logic/clans/ClanChannel';
import { ClanChannelDelta } from '../../logic/clans/ClanChannelDelta';
import { ClanSettings } from '../../logic/clans/ClanSettings';
import { ClanSettingsDelta } from '../../logic/clans/ClanSettingsDelta';

// 822 obf: bootstrap.bsk.s
let field_6781: typeof Client;
// 822 obf: bootstrap.bsk.m
let field_6782: ClanSettings | undefined;

// 822 obf: bootstrap.bsk.r
let field_6783: ClanSettings | undefined;

// 822 obf: bootstrap.bsk.d
let field_6784: ClanChannel | undefined;

// 822 obf: bootstrap.bsk.b
let field_6785: (() => void) | null = null;

// 822 obf: bootstrap.bsk.t
let field_6786: ((arg0: unknown) => void) | null = null;

// 822 obf: bootstrap.bsk.a
let field_6787: ClanChannel | undefined;

// 822 obf: bootstrap.bsk.k
// 822 obf: bootstrap.bsk
export class ClanManager {
    private constructor() {}

    // 822 obf: bootstrap.bsk._vux
    static method_2194(): ClanSettings | undefined {
        return field_6782;
    }

    // 822 obf: bootstrap.bsk._vuy
    static method_2195(): ClanSettings | undefined {
        return field_6783;
    }

    // 822 obf: bootstrap.bsk._vva
    static method_2187(): ClanChannel | undefined {
        return field_6784;
    }

    // 822 obf: bootstrap.bsk._vvb
    static method_3959(arg0: (() => void) | null): void {
        field_6785 = arg0;
    }

    // 822 obf: bootstrap.bsk._iaa
    static method_3519(arg0: ((arg0: unknown) => void) | null): void {
        field_6786 = arg0;
    }

    // 822 obf: bootstrap.bsk._iab
    static method_3408(arg0: unknown): void {
        if (field_6786 !== null) {
            field_6786(arg0);
        }
    }

    // 822 obf: bootstrap.bsk._vvd
    static method_2188(): ClanChannel | undefined {
        return field_6787;
    }

    // 822 obf: bootstrap.bsk._bg
    static method_1(arg0: typeof Client): void {
        field_6781 = arg0;
    }

    // 822 obf: bootstrap.bsk._bkr
    static method_33(): void {
        field_6782 = undefined;
        field_6783 = undefined;
        field_6784 = undefined;
        field_6787 = undefined;
    }

    // 822 obf: bootstrap.bsk._vvf
    static method_2210(arg0: number): void {
        if (field_6784 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_6784.method_2185()) {
            return;
        }
        const var1 = field_6784.method_2190(arg0);
        if (var1.method_2191() !== ChatRank.field_3949) {
            return;
        }
        const var2 = field_6781.field_2356.method_2343();
        const var3 = var2.method_2087(ClientProt.field_1997);
        (var3.packet as { method_119: (arg0: number) => void }).method_119(
            2 + (Packet.method_813 as ((arg0: unknown) => number) & typeof Packet.method_813)(var1.getDisplayName())
        );
        (var3.packet as { method_118: (arg0: number) => void }).method_118(arg0);
        (var3.packet as { method_825: (arg0: unknown) => void }).method_825(var1.getDisplayName());
        var2.method_2088(var3);
    }

    // 822 obf: bootstrap.bsk._vvh
    static method_2193(arg0: boolean, arg1: number): boolean {
        const var1 = arg0 ? field_6784 : field_6787;
        if (var1 === undefined || arg1 < 0 || arg1 >= var1.method_2185()) {
            return false;
        }
        const var2 = var1.method_2190(arg1);
        if (var2.method_2191() !== ChatRank.field_3949) {
            return false;
        }
        const var3 = field_6781.field_2356.method_2343();
        const var4 = var3.method_2087(ClientProt.field_1996);
        (var4.packet as { method_119: (arg0: number) => void }).method_119(
            3 + (Packet.method_813 as ((arg0: unknown) => number) & typeof Packet.method_813)(var2.getDisplayName())
        );
        (var4.packet as { method_119: (arg0: number) => void }).method_119(arg0 ? 1 : 0);
        (var4.packet as { method_118: (arg0: number) => void }).method_118(arg1);
        (var4.packet as { method_825: (arg0: unknown) => void }).method_825(var2.getDisplayName());
        var3.method_2088(var4);
        return true;
    }

    // 822 obf: bootstrap.bsk._vvi
    static method_2211(arg0: number, arg1: boolean): void {
        if (field_6784 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_6784.method_2185()) {
            return;
        }
        const var1 = field_6784.method_2190(arg0);
        const var2 = field_6781.field_2356.method_2343();
        const var3 = var2.method_2087(ClientProt.field_1998);
        (var3.packet as { method_119: (arg0: number) => void }).method_119(
            3 + (Packet.method_813 as ((arg0: unknown) => number) & typeof Packet.method_813)(var1.getDisplayName())
        );
        (var3.packet as { method_118: (arg0: number) => void }).method_118(arg0);
        (var3.packet as { method_119: (arg0: number) => void }).method_119(arg1 ? 1 : 0);
        (var3.packet as { method_825: (arg0: unknown) => void }).method_825(var1.getDisplayName());
        var2.method_2088(var3);
    }
}

// 822 obf: bootstrap.bsk.h
const method_5300 = (arg0: Packet, arg1: number) => {
    field_6781.field_3103.method_3120();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_6782 = undefined;
        } else {
            field_6783 = undefined;
        }
        return;
    }
    if (var1) {
        field_6782 = new ClanSettings(arg0);
    } else {
        field_6783 = new ClanSettings(arg0);
    }
};
// 822 obf: bootstrap.tk._fle._bdy
class_137.field_2222.method_2159 = method_5300;

// 822 obf: bootstrap.bsk.n
const method_5301 = (arg0: Packet, arg1?: unknown): void => {
    field_6781.field_3103.method_3120();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanSettingsDelta(arg0);
    if (var1) {
        (var2.method_3958 as ((arg0: typeof field_6782) => void) & typeof var2.method_3958)(field_6782);
    } else {
        (var2.method_3958 as ((arg0: typeof field_6783) => void) & typeof var2.method_3958)(field_6783);
    }
};
// 822 obf: bootstrap.tk._flf._bdy
class_137.field_2223.method_2159 = method_5301;

// 822 obf: bootstrap.bsk.q
const method_5302 = (arg0: Packet, arg1: number) => {
    field_6781.field_3103.method_3122();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_6784 = undefined;
        } else {
            field_6787 = undefined;
        }
        return;
    }
    if (var1) {
        field_6784 = new ClanChannel(arg0);
        if (field_6785 !== null) {
            field_6785();
        }
    } else {
        field_6787 = new ClanChannel(arg0);
    }
};
// 822 obf: bootstrap.tk._fli._bdy
class_137.field_2224.method_2159 = method_5302;

// 822 obf: bootstrap.bsk.o
const method_5303 = (arg0: Packet, arg1?: unknown): void => {
    field_6781.field_3103.method_3122();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanChannelDelta(arg0);
    if (var1) {
        (var2.method_3743 as ((arg0: typeof field_6784) => void) & typeof var2.method_3743)(field_6784);
        if (field_6785 !== null) {
            field_6785();
        }
    } else {
        (var2.method_3743 as ((arg0: typeof field_6787) => void) & typeof var2.method_3743)(field_6787);
    }
};
// 822 obf: bootstrap.tk._flj._bdy
class_137.field_2225.method_2159 = method_5303;
