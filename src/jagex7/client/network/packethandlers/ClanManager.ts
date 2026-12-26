import type { Client } from '../../../../Client';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';
import { ClanChannel } from '../../logic/clans/ClanChannel';
import { ClanChannelDelta } from '../../logic/clans/ClanChannelDelta';
import { ClanSettings } from '../../logic/clans/ClanSettings';
import { ClanSettingsDelta } from '../../logic/clans/ClanSettingsDelta';

// 858 obf: bootstrap.bgb.c
let field_4761: typeof Client;
// 858 obf: bootstrap.bgb.i
let field_4762: ClanSettings | undefined;

// 858 obf: bootstrap.bgb.o
let field_4763: ClanSettings | undefined;

// 858 obf: bootstrap.bgb.e
let field_4764: ClanChannel | undefined;

// 858 obf: bootstrap.bgb.b
let field_4765: (() => void) | null = null;

// 858 obf: bootstrap.bgb.r
let field_4766: ((arg0: unknown) => void) | null = null;

// 858 obf: bootstrap.bgb.a
let field_4767: ClanChannel | undefined;

// 858 obf: bootstrap.bgb.h
// 858 obf: bootstrap.bgb
export class ClanManager {
    private constructor() {}

    // 858 obf: bootstrap.bgb._whm
    static getAffinedClanSettings(): ClanSettings | undefined {
        return field_4762;
    }

    // 858 obf: bootstrap.bgb._whn
    static getListenedClanSettings(): ClanSettings | undefined {
        return field_4763;
    }

    // 858 obf: bootstrap.bgb._whp
    static getAffinedClanChannel(): ClanChannel | undefined {
        return field_4764;
    }

    // 858 obf: bootstrap.bgb._whq
    static method_2673(arg0: (() => void) | null): void {
        field_4765 = arg0;
    }

    // 858 obf: bootstrap.bgb._idl
    static method_2674(arg0: ((arg0: unknown) => void) | null): void {
        field_4766 = arg0;
    }

    // 858 obf: bootstrap.bgb._idm
    static method_2675(arg0: unknown): void {
        if (field_4766 !== null) {
            field_4766(arg0);
        }
    }

    // 858 obf: bootstrap.bgb._whs
    static getListenedClanChannel(): ClanChannel | undefined {
        return field_4767;
    }

    // 858 obf: bootstrap.bgb._bf
    static method_7(arg0: typeof Client): void {
        field_4761 = arg0;
    }

    // 858 obf: bootstrap.bgb._bff
    static reset(): void {
        field_4762 = undefined;
        field_4763 = undefined;
        field_4764 = undefined;
        field_4767 = undefined;
    }

    // 858 obf: bootstrap.bgb._wht
    static addBannedFromChannel(arg0: number): void {
        if (field_4764 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_4764.getUserCount()) {
            return;
        }
        const var1 = field_4764.getUser(arg0);
        if (var1.getRank() !== ChatRank.field_1822) {
            return;
        }
        const var2 = field_4761.connectionManager.getConnection();
        const var3 = var2.createGameMessage(ClientProt.AFFINEDCLANSETTINGS_ADDBANNED_FROMCHANNEL);
        var3.packet.p1(2 + Packet.sizejstr(var1.getDisplayName()));
        var3.packet.p2(arg0);
        var3.packet.pjstr(var1.getDisplayName());
        var2.sendClientMessage(var3);
    }

    // 858 obf: bootstrap.bgb._whv
    static kickUser(arg0: boolean, arg1: number): boolean {
        const var1 = arg0 ? field_4764 : field_4767;
        if (var1 === undefined || arg1 < 0 || arg1 >= var1.getUserCount()) {
            return false;
        }
        const var2 = var1.getUser(arg1);
        if (var2.getRank() !== ChatRank.field_1822) {
            return false;
        }
        const var3 = field_4761.connectionManager.getConnection();
        const var4 = var3.createGameMessage(ClientProt.CLANCHANNEL_KICKUSER);
        var4.packet.p1(3 + Packet.sizejstr(var2.getDisplayName()));
        var4.packet.p1(arg0 ? 1 : 0);
        var4.packet.p2(arg1);
        var4.packet.pjstr(var2.getDisplayName());
        var3.sendClientMessage(var4);
        return true;
    }

    // 858 obf: bootstrap.bgb._whw
    static setMutedFromChannel(arg0: number, arg1: boolean): void {
        if (field_4764 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_4764.getUserCount()) {
            return;
        }
        const var1 = field_4764.getUser(arg0);
        const var2 = field_4761.connectionManager.getConnection();
        const var3 = var2.createGameMessage(ClientProt.AFFINEDCLANSETTINGS_SETMUTED_FROMCHANNEL);
        var3.packet.p1(3 + Packet.sizejstr(var1.getDisplayName()));
        var3.packet.p2(arg0);
        var3.packet.p1(arg1 ? 1 : 0);
        var3.packet.pjstr(var1.getDisplayName());
        var2.sendClientMessage(var3);
    }
}

// 858 obf: bootstrap.bgb.g
const method_4026 = (arg0: Packet, arg1: number) => {
    field_4761.transmissionManager.method_2394();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_4762 = undefined;
        } else {
            field_4763 = undefined;
        }
        return;
    }
    if (var1) {
        field_4762 = new ClanSettings(arg0);
    } else {
        field_4763 = new ClanSettings(arg0);
    }
};
// 858 obf: bootstrap.bih._fhv._bec
ServerProt.CLANSETTINGS_FULL.handler = method_4026;

// 858 obf: bootstrap.bgb.j
const method_4027 = (arg0: Packet, arg1?: unknown): void => {
    field_4761.transmissionManager.method_2394();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanSettingsDelta(arg0);
    if (var1) {
        (var2.applyToClanSettings as ((arg0: typeof field_4762) => void) & typeof var2.applyToClanSettings)(field_4762);
    } else {
        (var2.applyToClanSettings as ((arg0: typeof field_4763) => void) & typeof var2.applyToClanSettings)(field_4763);
    }
};
// 858 obf: bootstrap.bih._fhw._bec
ServerProt.CLANSETTINGS_DELTA.handler = method_4027;

// 858 obf: bootstrap.bgb.n
const method_4028 = (arg0: Packet, arg1: number) => {
    field_4761.transmissionManager.method_2396();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_4764 = undefined;
        } else {
            field_4767 = undefined;
        }
        return;
    }
    if (var1) {
        field_4764 = new ClanChannel(arg0);
        if (field_4765 !== null) {
            field_4765();
        }
    } else {
        field_4767 = new ClanChannel(arg0);
    }
};
// 858 obf: bootstrap.bih._fhy._bec
ServerProt.CLANCHANNEL_FULL.handler = method_4028;

// 858 obf: bootstrap.bgb.k
const method_4029 = (arg0: Packet, arg1?: unknown): void => {
    field_4761.transmissionManager.method_2396();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanChannelDelta(arg0);
    if (var1) {
        (var2.applyToClanChannel as ((arg0: typeof field_4764) => void) & typeof var2.applyToClanChannel)(field_4764);
        if (field_4765 !== null) {
            field_4765();
        }
    } else {
        (var2.applyToClanChannel as ((arg0: typeof field_4767) => void) & typeof var2.applyToClanChannel)(field_4767);
    }
};
// 858 obf: bootstrap.bih._fia._bec
ServerProt.CLANCHANNEL_DELTA.handler = method_4029;
