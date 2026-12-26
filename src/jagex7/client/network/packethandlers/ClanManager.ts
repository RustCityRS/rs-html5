import type { Client } from '../../../../Client';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { ChatRank } from '../../../game/shared/framework/chat/ChatRank';
import { ClanChannel } from '../../logic/clans/ClanChannel';
import { ClanChannelDelta } from '../../logic/clans/ClanChannelDelta';
import { ClanSettings } from '../../logic/clans/ClanSettings';
import { ClanSettingsDelta } from '../../logic/clans/ClanSettingsDelta';

// 831 obf: bootstrap.bem.o
let field_6915: typeof Client;
// 831 obf: bootstrap.bem.i
let field_6916: ClanSettings | undefined;

// 831 obf: bootstrap.bem.n
let field_6917: ClanSettings | undefined;

// 831 obf: bootstrap.bem.d
let field_6918: ClanChannel | undefined;

// 831 obf: bootstrap.bem.b
let field_6919: (() => void) | null = null;

// 831 obf: bootstrap.bem.q
let field_6920: ((arg0: unknown) => void) | null = null;

// 831 obf: bootstrap.bem.a
let field_6921: ClanChannel | undefined;

// 831 obf: bootstrap.bem.h
// 831 obf: bootstrap.bem
export class ClanManager {
    private constructor() {}

    // 831 obf: bootstrap.bem._wfb
    static method_3597(): ClanSettings | undefined {
        return field_6916;
    }

    // 831 obf: bootstrap.bem._wfc
    static method_3598(): ClanSettings | undefined {
        return field_6917;
    }

    // 831 obf: bootstrap.bem._wfe
    static method_2352(): ClanChannel | undefined {
        return field_6918;
    }

    // 831 obf: bootstrap.bem._wfg
    static method_3973(arg0: (() => void) | null): void {
        field_6919 = arg0;
    }

    // 831 obf: bootstrap.bem._ifp
    static method_3965(arg0: ((arg0: unknown) => void) | null): void {
        field_6920 = arg0;
    }

    // 831 obf: bootstrap.bem._ifr
    static method_3812(arg0: unknown): void {
        if (field_6920 !== null) {
            field_6920(arg0);
        }
    }

    // 831 obf: bootstrap.bem._wfi
    static method_3593(): ClanChannel | undefined {
        return field_6921;
    }

    // 831 obf: bootstrap.bem._bg
    static method_21(arg0: typeof Client): void {
        field_6915 = arg0;
    }

    // 831 obf: bootstrap.bem._bfn
    static method_154(): void {
        field_6916 = undefined;
        field_6917 = undefined;
        field_6918 = undefined;
        field_6921 = undefined;
    }

    // 831 obf: bootstrap.bem._wfj
    static method_3599(arg0: number): void {
        if (field_6918 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_6918.method_2362()) {
            return;
        }
        const var1 = field_6918.method_2365(arg0);
        if (var1.method_2600() !== ChatRank.field_2351) {
            return;
        }
        const var2 = field_6915.field_3318.method_2754();
        const var3 = var2.method_2384(ClientProt.field_3291);
        (var3.packet as { method_210: (arg0: number) => void }).method_210(
            2 + (Packet.method_205 as ((arg0: unknown) => number) & typeof Packet.method_205)(var1.getDisplayName())
        );
        (var3.packet as { method_212: (arg0: number) => void }).method_212(arg0);
        (var3.packet as { method_221: (arg0: unknown) => void }).method_221(var1.getDisplayName());
        var2.method_2385(var3);
    }

    // 831 obf: bootstrap.bem._wfl
    static method_3596(arg0: boolean, arg1: number): boolean {
        const var1 = arg0 ? field_6918 : field_6921;
        if (var1 === undefined || arg1 < 0 || arg1 >= var1.method_2362()) {
            return false;
        }
        const var2 = var1.method_2365(arg1);
        if (var2.method_2600() !== ChatRank.field_2351) {
            return false;
        }
        const var3 = field_6915.field_3318.method_2754();
        const var4 = var3.method_2384(ClientProt.field_3290);
        (var4.packet as { method_210: (arg0: number) => void }).method_210(
            3 + (Packet.method_205 as ((arg0: unknown) => number) & typeof Packet.method_205)(var2.getDisplayName())
        );
        (var4.packet as { method_210: (arg0: number) => void }).method_210(arg0 ? 1 : 0);
        (var4.packet as { method_212: (arg0: number) => void }).method_212(arg1);
        (var4.packet as { method_221: (arg0: unknown) => void }).method_221(var2.getDisplayName());
        var3.method_2385(var4);
        return true;
    }

    // 831 obf: bootstrap.bem._wfm
    static method_3600(arg0: number, arg1: boolean): void {
        if (field_6918 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_6918.method_2362()) {
            return;
        }
        const var1 = field_6918.method_2365(arg0);
        const var2 = field_6915.field_3318.method_2754();
        const var3 = var2.method_2384(ClientProt.field_3292);
        (var3.packet as { method_210: (arg0: number) => void }).method_210(
            3 + (Packet.method_205 as ((arg0: unknown) => number) & typeof Packet.method_205)(var1.getDisplayName())
        );
        (var3.packet as { method_212: (arg0: number) => void }).method_212(arg0);
        (var3.packet as { method_210: (arg0: number) => void }).method_210(arg1 ? 1 : 0);
        (var3.packet as { method_221: (arg0: unknown) => void }).method_221(var1.getDisplayName());
        var2.method_2385(var3);
    }
}

// 831 obf: bootstrap.bem.g
const method_5221 = (arg0: Packet, arg1: number) => {
    field_6915.field_2485.method_3833();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_6916 = undefined;
        } else {
            field_6917 = undefined;
        }
        return;
    }
    if (var1) {
        field_6916 = new ClanSettings(arg0);
    } else {
        field_6917 = new ClanSettings(arg0);
    }
};
// 831 obf: bootstrap.cbl._fls._bel
ServerProt.field_149.handler = method_5221;

// 831 obf: bootstrap.bem.j
const method_5222 = (arg0: Packet, arg1?: unknown): void => {
    field_6915.field_2485.method_3833();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanSettingsDelta(arg0);
    if (var1) {
        (var2.method_3209 as ((arg0: typeof field_6916) => void) & typeof var2.method_3209)(field_6916);
    } else {
        (var2.method_3209 as ((arg0: typeof field_6917) => void) & typeof var2.method_3209)(field_6917);
    }
};
// 831 obf: bootstrap.cbl._flu._bel
ServerProt.field_150.handler = method_5222;

// 831 obf: bootstrap.bem.m
const method_5223 = (arg0: Packet, arg1: number) => {
    field_6915.field_2485.method_3835();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_6918 = undefined;
        } else {
            field_6921 = undefined;
        }
        return;
    }
    if (var1) {
        field_6918 = new ClanChannel(arg0);
        if (field_6919 !== null) {
            field_6919();
        }
    } else {
        field_6921 = new ClanChannel(arg0);
    }
};
// 831 obf: bootstrap.cbl._flw._bel
ServerProt.field_151.handler = method_5223;

// 831 obf: bootstrap.bem.k
const method_5224 = (arg0: Packet, arg1?: unknown): void => {
    field_6915.field_2485.method_3835();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanChannelDelta(arg0);
    if (var1) {
        (var2.method_2939 as ((arg0: typeof field_6918) => void) & typeof var2.method_2939)(field_6918);
        if (field_6919 !== null) {
            field_6919();
        }
    } else {
        (var2.method_2939 as ((arg0: typeof field_6921) => void) & typeof var2.method_2939)(field_6921);
    }
};
// 831 obf: bootstrap.cbl._flx._bel
ServerProt.field_152.handler = method_5224;
