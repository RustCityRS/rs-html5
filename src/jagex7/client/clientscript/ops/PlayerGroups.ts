import type { PlayerGroupManager } from '../../network/packethandlers/PlayerGroupManager';
import type { PlayerStat } from '../../../game/runetek5/player/PlayerStat';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 822 obf: bootstrap.ye.a
let field_6712: {
    // 822 obf: bootstrap._cmh
    field_3507: { method_3412: () => unknown };
    // 822 obf: bootstrap._ir
    field_1488: {
        method_1858: (arg0: unknown, arg1: number) => { method_1836: () => { field_1528: unknown }; id: number };
        method_2417: (arg0: number) => { method_1695: (arg0: unknown) => number; method_1696: () => unknown };
    };

    // 822 obf: bootstrap._cke
    method_1809: () => { method_1928: () => number };
};
// 822 obf: bootstrap.ye.b
// 822 obf: bootstrap.ye
export class PlayerGroups {
    private constructor() {}

    // 822 obf: bootstrap.ye._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cmh
        field_3507: typeof PlayerGroupManager;
        // 822 obf: bootstrap._ir
        field_1488: {
            method_1858: (arg0: unknown, arg1: number) => { method_1836: () => { field_1528: unknown }; id: number };
            method_2417: (arg0: number) => { method_1695: (arg0: unknown) => number; method_1696: () => unknown };
        };

        // 822 obf: bootstrap._cke
        method_1809: () => { method_1928: () => number };
    }): void {
        field_6712 = arg0;
    }
}

// 822 obf: bootstrap.wt._tde._bcg
ClientScriptOpCode._player_group_find.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = field_6712.field_3507.method_3412() === undefined ? 0 : 1;
};

// 822 obf: bootstrap.wt._tdg._bcg
ClientScriptOpCode._player_group_member_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (
        field_6712.field_3507.method_3412() as { method_3605: () => { length: number } }
    ).method_3605().length;
};

// 822 obf: bootstrap.wt._tdi._bcg
ClientScriptOpCode._player_group_member_get_same_world_var.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1] === 1;
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = (field_6712.field_3507.method_3412() as { method_3939: (arg0: number) => unknown }).method_3939(var1);
    if ((var4 as { method_2947: () => unknown }).method_2947() === undefined) {
        (var4 as { method_2949: () => void }).method_2949();
    }
    if (var2) {
        const var5 = field_6712.field_1488.method_1858(VarDomainType.field_1548, var3);
        if (var5 === null) {
            arg0.field_2680 += 3;
            return true;
        }
        const selector = var5.method_1836().field_1528;
        if (selector === BaseVarType.field_1522) {
            arg0.field_2679[arg0.field_2680++] = (var4 as { method_2947: () => { method_1698: (arg0: number) => number } })
                .method_2947()
                .method_1698(var5.id);
        } else if (selector === BaseVarType.field_1523) {
            arg0.longStack[arg0.longStackPointer++] = (var4 as { method_2947: () => { method_1698: (arg0: number) => unknown } })
                .method_2947()
                .method_1698(var5.id) as NonNullable<typeof arg0.longStack>[number];
        } else {
            arg0.field_2681[arg0.field_2682++] = (var4 as { method_2947: () => { method_1698: (arg0: number) => string } })
                .method_2947()
                .method_1698(var5.id);
        }
    } else {
        const var6 = field_6712.field_1488.method_2417(var3);
        if (var6 === null) {
            arg0.field_2680 += 3;
            return true;
        }
        arg0.field_2679[arg0.field_2680++] = var6.method_1695(
            (var4 as { method_2947: () => { method_1698: (arg0: unknown) => unknown } }).method_2947().method_1698(var6.method_1696())
        );
    }
};

// 822 obf: bootstrap.wt._tdk._bcg
ClientScriptOpCode._player_group_member_get_rank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = (
        field_6712.field_3507.method_3412() as { method_3939: (arg0: number) => { method_2191: () => number } }
    )
        .method_3939(var1)
        .method_2191();
};

// 822 obf: bootstrap.wt._tdl._bcg
ClientScriptOpCode._player_group_member_get_team.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = (
        field_6712.field_3507.method_3412() as { method_3939: (arg0: number) => { method_1839: () => number } }
    )
        .method_3939(var1)
        .method_1839();
};

// 822 obf: bootstrap.wt._tdm._bcg
ClientScriptOpCode._player_group_member_get_last_seen_node_id.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = (
        field_6712.field_3507.method_3412() as { method_3939: (arg0: number) => { method_2941: () => number } }
    )
        .method_3939(var1)
        .method_2941();
};

// 822 obf: bootstrap.wt._tdn._bcg
ClientScriptOpCode._player_group_member_get_status.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = (
        field_6712.field_3507.method_3412() as { method_3939: (arg0: number) => { method_1420: () => number } }
    )
        .method_3939(var1)
        .method_1420();
};

// 822 obf: bootstrap.wt._tdp._bcg
ClientScriptOpCode._player_group_member_is_online.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = (
        field_6712.field_3507.method_3412() as { method_3939: (arg0: number) => { method_2943: () => unknown } }
    )
        .method_3939(var1)
        .method_2943()
        ? 1
        : 0;
};

// 822 obf: bootstrap.wt._tdq._bcg
ClientScriptOpCode._player_group_member_is_member.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] = (
        field_6712.field_3507.method_3412() as { method_3939: (arg0: number) => { method_2940: () => unknown } }
    )
        .method_3939(var1)
        .method_2940()
        ? 1
        : 0;
};

// 822 obf: bootstrap.wt._tdr._bcg
ClientScriptOpCode._player_group_member_get_displayname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2681[arg0.field_2682++] = (
        field_6712.field_3507.method_3412() as { method_3939: (arg0: number) => { getDisplayName: () => string } }
    )
        .method_3939(var1)
        .getDisplayName();
};

// 822 obf: bootstrap.wt._tdt._bcg
ClientScriptOpCode._player_group_member_get_join_xp.execute = (arg0: ClientScriptState): void => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2] === 1;
    const var4 = (field_6712.field_3507.method_3412() as { method_3939: (arg0: number) => { method_2939: (arg0: number) => PlayerStat } })
        .method_3939(var1)
        .method_2939(var2);
    arg0.field_2679[arg0.field_2680++] = var3 ? var4.method_2288() : var4.method_2282();
};

// 822 obf: bootstrap.wt._tdv._bcg
ClientScriptOpCode._player_group_member_is_owner.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2679[arg0.field_2680++] =
        (field_6712.field_3507.method_3412() as { method_3941: () => number }).method_3941() == var1 ? 1 : 0;
};

// 822 obf: bootstrap.wt._tdx._bcg
ClientScriptOpCode._player_group_banned_count.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (
        field_6712.field_3507.method_3412() as { method_3942: () => { length: number } }
    ).method_3942().length;
};

// 822 obf: bootstrap.wt._tdy._bcg
ClientScriptOpCode._player_group_banned_get_displayname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    arg0.field_2681[arg0.field_2682++] = (
        field_6712.field_3507.method_3412() as { method_3942: () => { get: (arg0: number) => { getDisplayName: () => string } } }
    )
        .method_3942()
        .get(var1)
        .getDisplayName();
};

// 822 obf: bootstrap.wt._tea._bcg
ClientScriptOpCode._player_group_get_displayname.execute = (arg0: ClientScriptState): void => {
    arg0.field_2681[arg0.field_2682++] = (field_6712.field_3507.method_3412() as { getDisplayName: () => string }).getDisplayName();
};

// 822 obf: bootstrap.wt._tec._bcg
ClientScriptOpCode._player_group_get_max_size.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (field_6712.field_3507.method_3412() as { method_3943: () => number }).method_3943();
};

// 822 obf: bootstrap.wt._ted._bcg
ClientScriptOpCode._player_group_get_create_mins_since_epoch.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] =
        (field_6712.field_3507.method_3412() as { method_3944: () => number }).method_3944() / TimeFormatter.field_2772;
};

// 822 obf: bootstrap.wt._tee._bcg
ClientScriptOpCode._player_group_get_create_seconds_to_now.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] =
        (SystemTimer.method_2157() -
            (field_6712.field_3507.method_3412() as { method_3944: () => number }).method_3944() -
            field_6712.method_1809().method_1928()) /
        TimeFormatter.field_2771;
};

// 822 obf: bootstrap.wt._tef._bcg
ClientScriptOpCode._player_group_is_members_only.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (field_6712.field_3507.method_3412() as { method_2289: () => unknown }).method_2289() ? 1 : 0;
};

// 822 obf: bootstrap.wt._teh._bcg
ClientScriptOpCode._player_group_get_overall_status.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (field_6712.field_3507.method_3412() as { method_3945: () => number }).method_3945();
};

// 822 obf: bootstrap.wt._tej._bcg
ClientScriptOpCode._player_group_get_owner_slot.execute = (arg0: ClientScriptState): void => {
    arg0.field_2679[arg0.field_2680++] = (field_6712.field_3507.method_3412() as { method_3941: () => number }).method_3941();
};
