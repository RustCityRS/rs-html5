import type { PlayerGroupManager } from '../../network/packethandlers/PlayerGroupManager';
import type { PlayerStat } from '../../../game/runetek5/player/PlayerStat';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 854 obf: bootstrap.lq.a
let field_6471: {
    // 854 obf: bootstrap._cna
    field_2903: { method_2343: () => unknown };
    // 854 obf: bootstrap._iv
    field_1662: {
        method_2061: (arg0: unknown, arg1: number) => { method_2967: () => { field_1921: unknown }; id: number };
        method_2021: (arg0: number) => { method_2790: (arg0: unknown) => number; method_2791: () => unknown };
    };

    // 854 obf: bootstrap._ckq
    method_2311: () => { method_3609: () => number };
};
// 854 obf: bootstrap.lq.b
// 854 obf: bootstrap.lq
export class PlayerGroups {
    private constructor() {}

    // 854 obf: bootstrap.lq._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cna
        field_2903: typeof PlayerGroupManager;
        // 854 obf: bootstrap._iv
        field_1662: {
            method_2061: (arg0: unknown, arg1: number) => { method_2967: () => { field_1921: unknown }; id: number };
            method_2021: (arg0: number) => { method_2790: (arg0: unknown) => number; method_2791: () => unknown };
        };

        // 854 obf: bootstrap._ckq
        method_2311: () => { method_3609: () => number };
    }): void {
        field_6471 = arg0;
    }
}

// 854 obf: bootstrap.zv._tno._bcb
ClientScriptOpCode._player_group_find.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = field_6471.field_2903.method_2343() === undefined ? 0 : 1;
};

// 854 obf: bootstrap.zv._tnq._bcb
ClientScriptOpCode._player_group_member_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (
        field_6471.field_2903.method_2343() as { method_2848: () => { length: number } }
    ).method_2848().length;
};

// 854 obf: bootstrap.zv._tns._bcb
ClientScriptOpCode._player_group_member_get_same_world_var.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1] === 1;
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = (field_6471.field_2903.method_2343() as { method_2787: (arg0: number) => unknown }).method_2787(var1);
    if ((var4 as { method_2824: () => unknown }).method_2824() === undefined) {
        (var4 as { method_2826: () => void }).method_2826();
    }
    if (var2) {
        const var5 = field_6471.field_1662.method_2061(VarDomainType.field_1043, var3);
        if (var5 === null) {
            arg0.field_2644 += 3;
            return true;
        }
        const selector = var5.method_2967().field_1921;
        if (selector === BaseVarType.field_1915) {
            arg0.field_2643[arg0.field_2644++] = (var4 as { method_2824: () => { getVarValue: (arg0: number) => number } })
                .method_2824()
                .getVarValue(var5.id);
        } else if (selector === BaseVarType.field_1916) {
            arg0.longStack[arg0.longStackPointer++] = (var4 as { method_2824: () => { getVarValue: (arg0: number) => unknown } })
                .method_2824()
                .getVarValue(var5.id) as NonNullable<typeof arg0.longStack>[number];
        } else {
            arg0.field_2645[arg0.field_2646++] = (var4 as { method_2824: () => { getVarValue: (arg0: number) => string } })
                .method_2824()
                .getVarValue(var5.id);
        }
    } else {
        const var6 = field_6471.field_1662.method_2021(var3);
        if (var6 === null) {
            arg0.field_2644 += 3;
            return true;
        }
        arg0.field_2643[arg0.field_2644++] = var6.method_2790(
            (var4 as { method_2824: () => { getVarValue: (arg0: unknown) => unknown } }).method_2824().getVarValue(var6.method_2791())
        );
    }
};

// 854 obf: bootstrap.zv._tnu._bcb
ClientScriptOpCode._player_group_member_get_rank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = (
        field_6471.field_2903.method_2343() as { method_2787: (arg0: number) => { method_2821: () => number } }
    )
        .method_2787(var1)
        .method_2821();
};

// 854 obf: bootstrap.zv._tnw._bcb
ClientScriptOpCode._player_group_member_get_team.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = (
        field_6471.field_2903.method_2343() as { method_2787: (arg0: number) => { method_2547: () => number } }
    )
        .method_2787(var1)
        .method_2547();
};

// 854 obf: bootstrap.zv._tnx._bcb
ClientScriptOpCode._player_group_member_get_last_seen_node_id.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = (
        field_6471.field_2903.method_2343() as { method_2787: (arg0: number) => { method_2817: () => number } }
    )
        .method_2787(var1)
        .method_2817();
};

// 854 obf: bootstrap.zv._tnz._bcb
ClientScriptOpCode._player_group_member_get_status.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = (
        field_6471.field_2903.method_2343() as { method_2787: (arg0: number) => { method_974: () => number } }
    )
        .method_2787(var1)
        .method_974();
};

// 854 obf: bootstrap.zv._tob._bcb
ClientScriptOpCode._player_group_member_is_online.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = (
        field_6471.field_2903.method_2343() as { method_2787: (arg0: number) => { method_2819: () => unknown } }
    )
        .method_2787(var1)
        .method_2819()
        ? 1
        : 0;
};

// 854 obf: bootstrap.zv._toc._bcb
ClientScriptOpCode._player_group_member_is_member.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] = (
        field_6471.field_2903.method_2343() as { method_2787: (arg0: number) => { method_2816: () => unknown } }
    )
        .method_2787(var1)
        .method_2816()
        ? 1
        : 0;
};

// 854 obf: bootstrap.zv._toe._bcb
ClientScriptOpCode._player_group_member_get_displayname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2645[arg0.field_2646++] = (
        field_6471.field_2903.method_2343() as { method_2787: (arg0: number) => { getDisplayName: () => string } }
    )
        .method_2787(var1)
        .getDisplayName();
};

// 854 obf: bootstrap.zv._tog._bcb
ClientScriptOpCode._player_group_member_get_join_xp.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2] === 1;
    const var4 = (field_6471.field_2903.method_2343() as { method_2787: (arg0: number) => { method_2815: (arg0: number) => PlayerStat } })
        .method_2787(var1)
        .method_2815(var2);
    arg0.field_2643[arg0.field_2644++] = var3 ? var4.method_2802() : var4.method_2796();
};

// 854 obf: bootstrap.zv._toh._bcb
ClientScriptOpCode._player_group_member_is_owner.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2643[arg0.field_2644++] =
        (field_6471.field_2903.method_2343() as { method_2850: () => number }).method_2850() == var1 ? 1 : 0;
};

// 854 obf: bootstrap.zv._toj._bcb
ClientScriptOpCode._player_group_banned_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (
        field_6471.field_2903.method_2343() as { method_2849: () => { length: number } }
    ).method_2849().length;
};

// 854 obf: bootstrap.zv._tol._bcb
ClientScriptOpCode._player_group_banned_get_displayname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    arg0.field_2645[arg0.field_2646++] = (
        field_6471.field_2903.method_2343() as { method_2849: () => { get: (arg0: number) => { getDisplayName: () => string } } }
    )
        .method_2849()
        .get(var1)
        .getDisplayName();
};

// 854 obf: bootstrap.zv._tom._bcb
ClientScriptOpCode._player_group_get_displayname.execute = (arg0: ClientScriptState): void => {
    arg0.field_2645[arg0.field_2646++] = (field_6471.field_2903.method_2343() as { getDisplayName: () => string }).getDisplayName();
};

// 854 obf: bootstrap.zv._ton._bcb
ClientScriptOpCode._player_group_get_max_size.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (field_6471.field_2903.method_2343() as { method_2847: () => number }).method_2847();
};

// 854 obf: bootstrap.zv._tor._bcb
ClientScriptOpCode._player_group_get_create_mins_since_epoch.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] =
        (field_6471.field_2903.method_2343() as { method_2846: () => number }).method_2846() / TimeFormatter.field_2636;
};

// 854 obf: bootstrap.zv._tos._bcb
ClientScriptOpCode._player_group_get_create_seconds_to_now.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] =
        (SystemTimer.method_2155() -
            (field_6471.field_2903.method_2343() as { method_2846: () => number }).method_2846() -
            field_6471.method_2311().method_3609()) /
        TimeFormatter.field_2635;
};

// 854 obf: bootstrap.zv._tou._bcb
ClientScriptOpCode._player_group_is_members_only.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (field_6471.field_2903.method_2343() as { method_2803: () => unknown }).method_2803() ? 1 : 0;
};

// 854 obf: bootstrap.zv._tow._bcb
ClientScriptOpCode._player_group_get_overall_status.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (field_6471.field_2903.method_2343() as { method_2851: () => number }).method_2851();
};

// 854 obf: bootstrap.zv._toy._bcb
ClientScriptOpCode._player_group_get_owner_slot.execute = (arg0: ClientScriptState): void => {
    arg0.field_2643[arg0.field_2644++] = (field_6471.field_2903.method_2343() as { method_2850: () => number }).method_2850();
};
