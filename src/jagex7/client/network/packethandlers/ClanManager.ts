import type { Client } from '../../../../Client';
import { Packet } from '../../../bytepacking/Packet';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { class_139 } from '../../../unidentified/class_139';
import { class_75 } from '../../../unidentified/class_75';
import { ClanChannel } from '../../logic/clans/ClanChannel';
import { ClanChannelDelta } from '../../logic/clans/ClanChannelDelta';
import { ClanSettings } from '../../logic/clans/ClanSettings';
import { ClanSettingsDelta } from '../../logic/clans/ClanSettingsDelta';

// 789 obf: bootstrap.bqw.r
let field_5607: typeof Client;
// 789 obf: bootstrap.bqw.h
let field_5608: ClanSettings | undefined;

// 789 obf: bootstrap.bqw.m
let field_5609: ClanSettings | undefined;

// 789 obf: bootstrap.bqw.d
let field_5610: ClanChannel | undefined;

// 789 obf: bootstrap.bqw.b
let field_5611: (() => void) | null = null;

// 789 obf: bootstrap.bqw.n
let field_5612: ((arg0: unknown) => void) | null = null;

// 789 obf: bootstrap.bqw.a
let field_5613: ClanChannel | undefined;

// 789 obf: bootstrap.bqw.g
// 789 obf: bootstrap.bqw
export class ClanManager {
    private constructor() {}

    // 789 obf: bootstrap.bqw._vfp
    static method_2362(): ClanSettings | undefined {
        return field_5608;
    }

    // 789 obf: bootstrap.bqw._vfr
    static method_2363(): ClanSettings | undefined {
        return field_5609;
    }

    // 789 obf: bootstrap.bqw._vfs
    static method_2364(): ClanChannel | undefined {
        return field_5610;
    }

    // 789 obf: bootstrap.bqw._vft
    static method_2365(arg0: (() => void) | null): void {
        field_5611 = arg0;
    }

    // 789 obf: bootstrap.bqw._hvp
    static method_2366(arg0: ((arg0: unknown) => void) | null): void {
        field_5612 = arg0;
    }

    // 789 obf: bootstrap.bqw._hvr
    static method_2367(arg0: unknown): void {
        if (field_5612 !== null) {
            field_5612(arg0);
        }
    }

    // 789 obf: bootstrap.bqw._vfv
    static method_2368(): ClanChannel | undefined {
        return field_5613;
    }

    // 789 obf: bootstrap.bqw._bi
    static method_27(arg0: typeof Client): void {
        field_5607 = arg0;
    }

    // 789 obf: bootstrap.bqw._bkh
    static method_444(): void {
        field_5608 = undefined;
        field_5609 = undefined;
        field_5610 = undefined;
        field_5613 = undefined;
    }

    // 789 obf: bootstrap.bqw._vfw
    static method_2369(arg0: number): void {
        if (field_5610 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_5610.method_2326()) {
            return;
        }
        const var1 = field_5610.method_2318(arg0);
        if (var1.method_2323() !== class_75.field_2726) {
            return;
        }
        const var2 = field_5607.field_2370.method_2081();
        const var3 = var2.method_2082(ClientProt.field_2346);
        (var3.packet as { method_187: (arg0: number) => void }).method_187(
            2 + (Packet.method_273 as ((arg0: unknown) => number) & typeof Packet.method_273)(var1.getDisplayName())
        );
        (var3.packet as { method_186: (arg0: number) => void }).method_186(arg0);
        (var3.packet as { method_287: (arg0: unknown) => void }).method_287(var1.getDisplayName());
        var2.method_2083(var3);
    }

    // 789 obf: bootstrap.bqw._vfy
    static method_2370(arg0: boolean, arg1: number): boolean {
        const var1 = arg0 ? field_5610 : field_5613;
        if (var1 === undefined || arg1 < 0 || arg1 >= var1.method_2326()) {
            return false;
        }
        const var2 = var1.method_2318(arg1);
        if (var2.method_2323() !== (ClanSettings as typeof ClanSettings & { field_2748: unknown }).field_2748) {
            return false;
        }
        const var3 = field_5607.field_2370.method_2081();
        const var4 = var3.method_2082(ClientProt.field_2345);
        (var4.packet as { method_187: (arg0: number) => void }).method_187(
            3 + (Packet.method_273 as ((arg0: unknown) => number) & typeof Packet.method_273)(var2.getDisplayName())
        );
        (var4.packet as { method_187: (arg0: number) => void }).method_187(arg0 ? 1 : 0);
        (var4.packet as { method_186: (arg0: number) => void }).method_186(arg1);
        (var4.packet as { method_287: (arg0: unknown) => void }).method_287(var2.getDisplayName());
        var3.method_2083(var4);
        return true;
    }

    // 789 obf: bootstrap.bqw._vga
    static method_2371(arg0: number, arg1: boolean): void {
        if (field_5610 === undefined) {
            return;
        }
        if (arg0 < 0 || arg0 >= field_5610.method_2326()) {
            return;
        }
        const var1 = field_5610.method_2318(arg0);
        const var2 = field_5607.field_2370.method_2081();
        const var3 = var2.method_2082(ClientProt.field_2347);
        (var3.packet as { method_187: (arg0: number) => void }).method_187(
            3 + (Packet.method_273 as ((arg0: unknown) => number) & typeof Packet.method_273)(var1.getDisplayName())
        );
        (var3.packet as { method_186: (arg0: number) => void }).method_186(arg0);
        (var3.packet as { method_187: (arg0: number) => void }).method_187(arg1 ? 1 : 0);
        (var3.packet as { method_287: (arg0: unknown) => void }).method_287(var1.getDisplayName());
        var2.method_2083(var3);
    }
}

// 789 obf: bootstrap.bqw.f
const method_4648 = (arg0: Packet, arg1: number) => {
    field_5607.field_2371.method_2360();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_5608 = undefined;
        } else {
            field_5609 = undefined;
        }
        return;
    }
    if (var1) {
        field_5608 = ClanSettings(arg0);
    } else {
        field_5609 = ClanSettings(arg0);
    }
};
// 789 obf: bootstrap.ia._fhu._bdk
class_139.field_2578.method_2309 = method_4648;

// 789 obf: bootstrap.bqw.i
const method_4649 = (arg0: Packet, arg1?: unknown): void => {
    field_5607.field_2371.method_2360();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanSettingsDelta(arg0);
    if (var1) {
        (var2.method_2359 as ((arg0: typeof field_5608) => void) & typeof var2.method_2359)(field_5608);
    } else {
        (var2.method_2359 as ((arg0: typeof field_5609) => void) & typeof var2.method_2359)(field_5609);
    }
};
// 789 obf: bootstrap.ia._fhw._bdk
class_139.field_2579.method_2309 = method_4649;

// 789 obf: bootstrap.bqw.k
const method_4650 = (arg0: Packet, arg1: number) => {
    field_5607.field_2371.method_2361();
    const var1 = arg0.g1() === 1;
    if (arg1 === 1) {
        if (var1) {
            field_5610 = undefined;
        } else {
            field_5613 = undefined;
        }
        return;
    }
    if (var1) {
        field_5610 = new ClanChannel(arg0);
        if (field_5611 !== null) {
            field_5611();
        }
    } else {
        field_5613 = new ClanChannel(arg0);
    }
};
// 789 obf: bootstrap.ia._fhx._bdk
class_139.field_2580.method_2309 = method_4650;

// 789 obf: bootstrap.bqw.j
const method_4651 = (arg0: Packet, arg1?: unknown): void => {
    field_5607.field_2371.method_2361();
    const var1 = arg0.g1() === 1;
    const var2 = new ClanChannelDelta(arg0);
    if (var1) {
        (var2.method_2320 as ((arg0: typeof field_5610) => void) & typeof var2.method_2320)(field_5610);
        if (field_5611 !== null) {
            field_5611();
        }
    } else {
        (var2.method_2320 as ((arg0: typeof field_5613) => void) & typeof var2.method_2320)(field_5613);
    }
};
// 789 obf: bootstrap.ia._fhz._bdk
class_139.field_2581.method_2309 = method_4651;
