import type { PlayerGroupManager } from '../../network/packethandlers/PlayerGroupManager';
import type { PlayerStat } from '../../../game/runetek5/player/PlayerStat';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 831 obf: bootstrap.bxf.a
let field_6950: {
    // 831 obf: bootstrap._cnc
    field_2816: { method_2364: () => unknown };
    // 831 obf: bootstrap._il
    field_1946: {
        method_1875: (arg0: unknown, arg1: number) => { method_1851: () => { field_1998: unknown }; id: number };
        method_1999: (arg0: number) => { method_1592: (arg0: unknown) => number; method_1593: () => unknown };
    };

    // 831 obf: bootstrap._clb
    method_1810: () => { method_3169: () => number };
};
// 831 obf: bootstrap.bxf.b
// 831 obf: bootstrap.bxf
export class PlayerGroups {
    private constructor() {}

    // 831 obf: bootstrap.bxf._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cnc
        field_2816: typeof PlayerGroupManager;
        // 831 obf: bootstrap._il
        field_1946: {
            method_1875: (arg0: unknown, arg1: number) => { method_1851: () => { field_1998: unknown }; id: number };
            method_1999: (arg0: number) => { method_1592: (arg0: unknown) => number; method_1593: () => unknown };
        };

        // 831 obf: bootstrap._clb
        method_1810: () => { method_3169: () => number };
    }): void {
        field_6950 = arg0;
    }
}

// 831 obf: bootstrap.re._tmm._bcq
ClientScriptOpCode._player_group_find.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = field_6950.field_2816.method_2364() === undefined ? 0 : 1;
};

// 831 obf: bootstrap.re._tmo._bcq
ClientScriptOpCode._player_group_member_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (
        field_6950.field_2816.method_2364() as { method_3534: () => { length: number } }
    ).method_3534().length;
};

// 831 obf: bootstrap.re._tmq._bcq
ClientScriptOpCode._player_group_member_get_same_world_var.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1] === 1;
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = (field_6950.field_2816.method_2364() as { method_2366: (arg0: number) => unknown }).method_2366(var1);
    if ((var4 as { method_3305: () => unknown }).method_3305() === undefined) {
        (var4 as { method_3307: () => void }).method_3307();
    }
    if (var2) {
        const var5 = field_6950.field_1946.method_1875(VarDomainType.field_295, var3);
        if (var5 === null) {
            arg0.field_640 += 3;
            return true;
        }
        const selector = var5.method_1851().field_1998;
        if (selector === BaseVarType.field_1992) {
            arg0.field_639[arg0.field_640++] = (var4 as { method_3305: () => { getVarValue: (arg0: number) => number } })
                .method_3305()
                .getVarValue(var5.id);
        } else if (selector === BaseVarType.field_1993) {
            arg0.longStack[arg0.longStackPointer++] = (var4 as { method_3305: () => { getVarValue: (arg0: number) => unknown } })
                .method_3305()
                .getVarValue(var5.id) as NonNullable<typeof arg0.longStack>[number];
        } else {
            arg0.field_641[arg0.field_642++] = (var4 as { method_3305: () => { getVarValue: (arg0: number) => string } })
                .method_3305()
                .getVarValue(var5.id);
        }
    } else {
        const var6 = field_6950.field_1946.method_1999(var3);
        if (var6 === null) {
            arg0.field_640 += 3;
            return true;
        }
        arg0.field_639[arg0.field_640++] = var6.method_1592(
            (var4 as { method_3305: () => { getVarValue: (arg0: unknown) => unknown } }).method_3305().getVarValue(var6.method_1593())
        );
    }
};

// 831 obf: bootstrap.re._tms._bcq
ClientScriptOpCode._player_group_member_get_rank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = (
        field_6950.field_2816.method_2364() as { method_2366: (arg0: number) => { method_2600: () => number } }
    )
        .method_2366(var1)
        .method_2600();
};

// 831 obf: bootstrap.re._tmt._bcq
ClientScriptOpCode._player_group_member_get_team.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = (
        field_6950.field_2816.method_2364() as { method_2366: (arg0: number) => { method_1854: () => number } }
    )
        .method_2366(var1)
        .method_1854();
};

// 831 obf: bootstrap.re._tmu._bcq
ClientScriptOpCode._player_group_member_get_last_seen_node_id.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = (
        field_6950.field_2816.method_2364() as { method_2366: (arg0: number) => { method_3300: () => number } }
    )
        .method_2366(var1)
        .method_3300();
};

// 831 obf: bootstrap.re._tmw._bcq
ClientScriptOpCode._player_group_member_get_status.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = (
        field_6950.field_2816.method_2364() as { method_2366: (arg0: number) => { method_1202: () => number } }
    )
        .method_2366(var1)
        .method_1202();
};

// 831 obf: bootstrap.re._tmx._bcq
ClientScriptOpCode._player_group_member_is_online.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = (
        field_6950.field_2816.method_2364() as { method_2366: (arg0: number) => { method_3302: () => unknown } }
    )
        .method_2366(var1)
        .method_3302()
        ? 1
        : 0;
};

// 831 obf: bootstrap.re._tmz._bcq
ClientScriptOpCode._player_group_member_is_member.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = (
        field_6950.field_2816.method_2364() as { method_2366: (arg0: number) => { method_3299: () => unknown } }
    )
        .method_2366(var1)
        .method_3299()
        ? 1
        : 0;
};

// 831 obf: bootstrap.re._tnb._bcq
ClientScriptOpCode._player_group_member_get_displayname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_641[arg0.field_642++] = (
        field_6950.field_2816.method_2364() as { method_2366: (arg0: number) => { getDisplayName: () => string } }
    )
        .method_2366(var1)
        .getDisplayName();
};

// 831 obf: bootstrap.re._tnc._bcq
ClientScriptOpCode._player_group_member_get_join_xp.execute = (arg0: ClientScriptState): void => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2] === 1;
    const var4 = (field_6950.field_2816.method_2364() as { method_2366: (arg0: number) => { method_3298: (arg0: number) => PlayerStat } })
        .method_2366(var1)
        .method_3298(var2);
    arg0.field_639[arg0.field_640++] = var3 ? var4.method_2718() : var4.method_2717();
};

// 831 obf: bootstrap.re._tne._bcq
ClientScriptOpCode._player_group_member_is_owner.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_639[arg0.field_640++] = (field_6950.field_2816.method_2364() as { method_3767: () => number }).method_3767() == var1 ? 1 : 0;
};

// 831 obf: bootstrap.re._tng._bcq
ClientScriptOpCode._player_group_banned_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (
        field_6950.field_2816.method_2364() as { method_3766: () => { length: number } }
    ).method_3766().length;
};

// 831 obf: bootstrap.re._tnh._bcq
ClientScriptOpCode._player_group_banned_get_displayname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_639[--arg0.field_640];
    arg0.field_641[arg0.field_642++] = (
        field_6950.field_2816.method_2364() as { method_3766: () => { get: (arg0: number) => { getDisplayName: () => string } } }
    )
        .method_3766()
        .get(var1)
        .getDisplayName();
};

// 831 obf: bootstrap.re._tni._bcq
ClientScriptOpCode._player_group_get_displayname.execute = (arg0: ClientScriptState): void => {
    arg0.field_641[arg0.field_642++] = (field_6950.field_2816.method_2364() as { getDisplayName: () => string }).getDisplayName();
};

// 831 obf: bootstrap.re._tnj._bcq
ClientScriptOpCode._player_group_get_max_size.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (field_6950.field_2816.method_2364() as { method_3764: () => number }).method_3764();
};

// 831 obf: bootstrap.re._tnk._bcq
ClientScriptOpCode._player_group_get_create_mins_since_epoch.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] =
        (field_6950.field_2816.method_2364() as { method_3763: () => number }).method_3763() / TimeFormatter.field_4145;
};

// 831 obf: bootstrap.re._tnm._bcq
ClientScriptOpCode._player_group_get_create_seconds_to_now.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] =
        (SystemTimer.method_3083() -
            (field_6950.field_2816.method_2364() as { method_3763: () => number }).method_3763() -
            field_6950.method_1810().method_3169()) /
        TimeFormatter.field_4144;
};

// 831 obf: bootstrap.re._tno._bcq
ClientScriptOpCode._player_group_is_members_only.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (field_6950.field_2816.method_2364() as { method_3286: () => unknown }).method_3286() ? 1 : 0;
};

// 831 obf: bootstrap.re._tnq._bcq
ClientScriptOpCode._player_group_get_overall_status.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (field_6950.field_2816.method_2364() as { method_3770: () => number }).method_3770();
};

// 831 obf: bootstrap.re._tns._bcq
ClientScriptOpCode._player_group_get_owner_slot.execute = (arg0: ClientScriptState): void => {
    arg0.field_639[arg0.field_640++] = (field_6950.field_2816.method_2364() as { method_3767: () => number }).method_3767();
};
