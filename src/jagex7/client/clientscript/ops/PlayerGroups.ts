import type { PlayerGroupManager } from '../../network/packethandlers/PlayerGroupManager';
import type { PlayerStat } from '../../../game/runetek5/player/PlayerStat';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 855 obf: bootstrap.bjg.a
let field_6540: {
    // 855 obf: bootstrap._cmd
    field_3648: { method_3615: () => unknown };
    // 855 obf: bootstrap._il
    field_1634: {
        method_1999: (arg0: unknown, arg1: number) => { method_2774: () => { field_2169: unknown }; id: number };
        method_1978: (arg0: number) => { method_2914: (arg0: unknown) => number; method_2915: () => unknown };
    };

    // 855 obf: bootstrap._cka
    method_1149: () => { method_2493: () => number };
};
// 855 obf: bootstrap.bjg.b
// 855 obf: bootstrap.bjg
export class PlayerGroups {
    private constructor() {}

    // 855 obf: bootstrap.bjg._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cmd
        field_3648: typeof PlayerGroupManager;
        // 855 obf: bootstrap._il
        field_1634: {
            method_1999: (arg0: unknown, arg1: number) => { method_2774: () => { field_2169: unknown }; id: number };
            method_1978: (arg0: number) => { method_2914: (arg0: unknown) => number; method_2915: () => unknown };
        };

        // 855 obf: bootstrap._cka
        method_1149: () => { method_2493: () => number };
    }): void {
        field_6540 = arg0;
    }
}

// 855 obf: bootstrap.cbk._tmy._bbz
ClientScriptOpCode._player_group_find.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = field_6540.field_3648.method_3615() === undefined ? 0 : 1;
};

// 855 obf: bootstrap.cbk._tmz._bbz
ClientScriptOpCode._player_group_member_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (
        field_6540.field_3648.method_3615() as { method_3763: () => { length: number } }
    ).method_3763().length;
};

// 855 obf: bootstrap.cbk._tna._bbz
ClientScriptOpCode._player_group_member_get_same_world_var.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1] === 1;
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = (field_6540.field_3648.method_3615() as { method_3747: (arg0: number) => unknown }).method_3747(var1);
    if ((var4 as { method_3788: () => unknown }).method_3788() === undefined) {
        (var4 as { method_3789: () => void }).method_3789();
    }
    if (var2) {
        const var5 = field_6540.field_1634.method_1999(VarDomainType.field_1111, var3);
        if (var5 === null) {
            arg0.field_2759 += 3;
            return true;
        }
        const selector = var5.method_2774().field_2169;
        if (selector === BaseVarType.field_2143) {
            arg0.field_2758[arg0.field_2759++] = (var4 as { method_3788: () => { getVarValue: (arg0: number) => number } })
                .method_3788()
                .getVarValue(var5.id);
        } else if (selector === BaseVarType.field_2144) {
            arg0.longStack[arg0.longStackPointer++] = (var4 as { method_3788: () => { getVarValue: (arg0: number) => unknown } })
                .method_3788()
                .getVarValue(var5.id) as NonNullable<typeof arg0.longStack>[number];
        } else {
            arg0.field_2760[arg0.field_2761++] = (var4 as { method_3788: () => { getVarValue: (arg0: number) => string } })
                .method_3788()
                .getVarValue(var5.id);
        }
    } else {
        const var6 = field_6540.field_1634.method_1978(var3);
        if (var6 === null) {
            arg0.field_2759 += 3;
            return true;
        }
        arg0.field_2758[arg0.field_2759++] = var6.method_2914(
            (var4 as { method_3788: () => { getVarValue: (arg0: unknown) => unknown } }).method_3788().getVarValue(var6.method_2915())
        );
    }
};

// 855 obf: bootstrap.cbk._tnc._bbz
ClientScriptOpCode._player_group_member_get_rank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = (
        field_6540.field_3648.method_3615() as { method_3747: (arg0: number) => { method_3503: () => number } }
    )
        .method_3747(var1)
        .method_3503();
};

// 855 obf: bootstrap.cbk._tnd._bbz
ClientScriptOpCode._player_group_member_get_team.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = (
        field_6540.field_3648.method_3615() as { method_3747: (arg0: number) => { method_1321: () => number } }
    )
        .method_3747(var1)
        .method_1321();
};

// 855 obf: bootstrap.cbk._tne._bbz
ClientScriptOpCode._player_group_member_get_last_seen_node_id.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = (
        field_6540.field_3648.method_3615() as { method_3747: (arg0: number) => { method_3790: () => number } }
    )
        .method_3747(var1)
        .method_3790();
};

// 855 obf: bootstrap.cbk._tng._bbz
ClientScriptOpCode._player_group_member_get_status.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = (
        field_6540.field_3648.method_3615() as { method_3747: (arg0: number) => { method_1507: () => number } }
    )
        .method_3747(var1)
        .method_1507();
};

// 855 obf: bootstrap.cbk._tni._bbz
ClientScriptOpCode._player_group_member_is_online.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = (
        field_6540.field_3648.method_3615() as { method_3747: (arg0: number) => { method_3791: () => unknown } }
    )
        .method_3747(var1)
        .method_3791()
        ? 1
        : 0;
};

// 855 obf: bootstrap.cbk._tnj._bbz
ClientScriptOpCode._player_group_member_is_member.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] = (
        field_6540.field_3648.method_3615() as { method_3747: (arg0: number) => { method_3792: () => unknown } }
    )
        .method_3747(var1)
        .method_3792()
        ? 1
        : 0;
};

// 855 obf: bootstrap.cbk._tnk._bbz
ClientScriptOpCode._player_group_member_get_displayname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2760[arg0.field_2761++] = (
        field_6540.field_3648.method_3615() as { method_3747: (arg0: number) => { getDisplayName: () => string } }
    )
        .method_3747(var1)
        .getDisplayName();
};

// 855 obf: bootstrap.cbk._tnm._bbz
ClientScriptOpCode._player_group_member_get_join_xp.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2] === 1;
    const var4 = (field_6540.field_3648.method_3615() as { method_3747: (arg0: number) => { method_3793: (arg0: number) => PlayerStat } })
        .method_3747(var1)
        .method_3793(var2);
    arg0.field_2758[arg0.field_2759++] = var3 ? var4.method_3526() : var4.method_3520();
};

// 855 obf: bootstrap.cbk._tno._bbz
ClientScriptOpCode._player_group_member_is_owner.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2758[arg0.field_2759++] =
        (field_6540.field_3648.method_3615() as { method_3794: () => number }).method_3794() == var1 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._tnp._bbz
ClientScriptOpCode._player_group_banned_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (
        field_6540.field_3648.method_3615() as { method_3795: () => { length: number } }
    ).method_3795().length;
};

// 855 obf: bootstrap.cbk._tnr._bbz
ClientScriptOpCode._player_group_banned_get_displayname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    arg0.field_2760[arg0.field_2761++] = (
        field_6540.field_3648.method_3615() as { method_3795: () => { get: (arg0: number) => { getDisplayName: () => string } } }
    )
        .method_3795()
        .get(var1)
        .getDisplayName();
};

// 855 obf: bootstrap.cbk._tns._bbz
ClientScriptOpCode._player_group_get_displayname.execute = (arg0: ClientScriptState): void => {
    arg0.field_2760[arg0.field_2761++] = (field_6540.field_3648.method_3615() as { getDisplayName: () => string }).getDisplayName();
};

// 855 obf: bootstrap.cbk._tnt._bbz
ClientScriptOpCode._player_group_get_max_size.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (field_6540.field_3648.method_3615() as { method_3796: () => number }).method_3796();
};

// 855 obf: bootstrap.cbk._tnv._bbz
ClientScriptOpCode._player_group_get_create_mins_since_epoch.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] =
        (field_6540.field_3648.method_3615() as { method_3797: () => number }).method_3797() / TimeFormatter.field_3756;
};

// 855 obf: bootstrap.cbk._tnw._bbz
ClientScriptOpCode._player_group_get_create_seconds_to_now.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] =
        (SystemTimer.method_2418() -
            (field_6540.field_3648.method_3615() as { method_3797: () => number }).method_3797() -
            field_6540.method_1149().method_2493()) /
        TimeFormatter.field_3755;
};

// 855 obf: bootstrap.cbk._tny._bbz
ClientScriptOpCode._player_group_is_members_only.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (field_6540.field_3648.method_3615() as { method_2795: () => unknown }).method_2795() ? 1 : 0;
};

// 855 obf: bootstrap.cbk._toa._bbz
ClientScriptOpCode._player_group_get_overall_status.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (field_6540.field_3648.method_3615() as { method_3798: () => number }).method_3798();
};

// 855 obf: bootstrap.cbk._tob._bbz
ClientScriptOpCode._player_group_get_owner_slot.execute = (arg0: ClientScriptState): void => {
    arg0.field_2758[arg0.field_2759++] = (field_6540.field_3648.method_3615() as { method_3794: () => number }).method_3794();
};
