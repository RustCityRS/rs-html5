import type { PlayerGroupManager } from '../../network/packethandlers/PlayerGroupManager';
import type { PlayerStat } from '../../../game/runetek5/player/PlayerStat';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { TimeFormatter } from '../../../game/runetek5/time/TimeFormatter';
import { SystemTimer } from '../../../hal/time/SystemTimer';

// 858 obf: bootstrap.ccf.a
let field_4617: {
    // 858 obf: bootstrap._cnl
    playerGroupManager: { method_2099: () => unknown };
    // 858 obf: bootstrap._ib
    configProvider: {
        getVarType: (arg0: unknown, arg1: number) => { getScriptVarType: () => { baseVarType: unknown }; id: number };
        getVarBitType: (arg0: number) => { getVarbitValue: (arg0: unknown) => number; getBaseVar: () => unknown };
    };

    // 858 obf: bootstrap._cll
    getUserDetails: () => { method_1997: () => number };
};
// 858 obf: bootstrap.ccf.b
// 858 obf: bootstrap.ccf
export class PlayerGroups {
    private constructor() {}

    // 858 obf: bootstrap.ccf._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cnl
        playerGroupManager: typeof PlayerGroupManager;
        // 858 obf: bootstrap._ib
        configProvider: {
            getVarType: (arg0: unknown, arg1: number) => { getScriptVarType: () => { baseVarType: unknown }; id: number };
            getVarBitType: (arg0: number) => { getVarbitValue: (arg0: unknown) => number; getBaseVar: () => unknown };
        };

        // 858 obf: bootstrap._cll
        getUserDetails: () => { method_1997: () => number };
    }): void {
        field_4617 = arg0;
    }
}

// 858 obf: bootstrap.bli._tmg._bcc
ClientScriptOpCode._player_group_find.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4617.playerGroupManager.method_2099() === undefined ? 0 : 1;
};

// 858 obf: bootstrap.bli._tmh._bcc
ClientScriptOpCode._player_group_member_count.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (
        field_4617.playerGroupManager.method_2099() as { getMembers: () => { length: number } }
    ).getMembers().length;
};

// 858 obf: bootstrap.bli._tmi._bcc
ClientScriptOpCode._player_group_member_get_same_world_var.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1] === 1;
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = (field_4617.playerGroupManager.method_2099() as { method_2081: (arg0: number) => unknown }).method_2081(var1);
    if ((var4 as { method_655: () => unknown }).method_655() === undefined) {
        (var4 as { method_657: () => void }).method_657();
    }
    if (var2) {
        const var5 = field_4617.configProvider.getVarType(VarDomainType.PLAYER, var3);
        if (var5 === null) {
            arg0.intStackPointer += 3;
            return true;
        }
        const selector = var5.getScriptVarType().baseVarType;
        if (selector === BaseVarType.INTEGER) {
            arg0.intStack[arg0.intStackPointer++] = (var4 as { method_655: () => { getVarValue: (arg0: number) => number } })
                .method_655()
                .getVarValue(var5.id);
        } else if (selector === BaseVarType.LONG) {
            arg0.longStack[arg0.longStackPointer++] = (var4 as { method_655: () => { getVarValue: (arg0: number) => unknown } })
                .method_655()
                .getVarValue(var5.id) as NonNullable<typeof arg0.longStack>[number];
        } else {
            arg0.objectStack[arg0.objectStackPointer++] = (var4 as { method_655: () => { getVarValue: (arg0: number) => string } })
                .method_655()
                .getVarValue(var5.id);
        }
    } else {
        const var6 = field_4617.configProvider.getVarBitType(var3);
        if (var6 === null) {
            arg0.intStackPointer += 3;
            return true;
        }
        arg0.intStack[arg0.intStackPointer++] = var6.getVarbitValue(
            (var4 as { method_655: () => { getVarValue: (arg0: unknown) => unknown } }).method_655().getVarValue(var6.getBaseVar())
        );
    }
};

// 858 obf: bootstrap.bli._tmk._bcc
ClientScriptOpCode._player_group_member_get_rank.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = (
        field_4617.playerGroupManager.method_2099() as { method_2081: (arg0: number) => { getRank: () => number } }
    )
        .method_2081(var1)
        .getRank();
};

// 858 obf: bootstrap.bli._tml._bcc
ClientScriptOpCode._player_group_member_get_team.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = (
        field_4617.playerGroupManager.method_2099() as { method_2081: (arg0: number) => { getTeam: () => number } }
    )
        .method_2081(var1)
        .getTeam();
};

// 858 obf: bootstrap.bli._tmn._bcc
ClientScriptOpCode._player_group_member_get_last_seen_node_id.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = (
        field_4617.playerGroupManager.method_2099() as { method_2081: (arg0: number) => { method_650: () => number } }
    )
        .method_2081(var1)
        .method_650();
};

// 858 obf: bootstrap.bli._tmq._bcc
ClientScriptOpCode._player_group_member_get_status.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = (
        field_4617.playerGroupManager.method_2099() as { method_2081: (arg0: number) => { getStatus: () => number } }
    )
        .method_2081(var1)
        .getStatus();
};

// 858 obf: bootstrap.bli._tmr._bcc
ClientScriptOpCode._player_group_member_is_online.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = (
        field_4617.playerGroupManager.method_2099() as { method_2081: (arg0: number) => { method_652: () => unknown } }
    )
        .method_2081(var1)
        .method_652()
        ? 1
        : 0;
};

// 858 obf: bootstrap.bli._tmt._bcc
ClientScriptOpCode._player_group_member_is_member.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] = (
        field_4617.playerGroupManager.method_2099() as { method_2081: (arg0: number) => { method_648: () => unknown } }
    )
        .method_2081(var1)
        .method_648()
        ? 1
        : 0;
};

// 858 obf: bootstrap.bli._tmu._bcc
ClientScriptOpCode._player_group_member_get_displayname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] = (
        field_4617.playerGroupManager.method_2099() as { method_2081: (arg0: number) => { getDisplayName: () => string } }
    )
        .method_2081(var1)
        .getDisplayName();
};

// 858 obf: bootstrap.bli._tmw._bcc
ClientScriptOpCode._player_group_member_get_join_xp.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2] === 1;
    const var4 = (
        field_4617.playerGroupManager.method_2099() as { method_2081: (arg0: number) => { method_647: (arg0: number) => PlayerStat } }
    )
        .method_2081(var1)
        .method_647(var2);
    arg0.intStack[arg0.intStackPointer++] = var3 ? var4.getXPLevel() : var4.getXP();
};

// 858 obf: bootstrap.bli._tmx._bcc
ClientScriptOpCode._player_group_member_is_owner.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.intStack[arg0.intStackPointer++] =
        (field_4617.playerGroupManager.method_2099() as { method_2077: () => number }).method_2077() == var1 ? 1 : 0;
};

// 858 obf: bootstrap.bli._tmy._bcc
ClientScriptOpCode._player_group_banned_count.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (
        field_4617.playerGroupManager.method_2099() as { method_2076: () => { length: number } }
    ).method_2076().length;
};

// 858 obf: bootstrap.bli._tna._bcc
ClientScriptOpCode._player_group_banned_get_displayname.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    arg0.objectStack[arg0.objectStackPointer++] = (
        field_4617.playerGroupManager.method_2099() as { method_2076: () => { get: (arg0: number) => { getDisplayName: () => string } } }
    )
        .method_2076()
        .get(var1)
        .getDisplayName();
};

// 858 obf: bootstrap.bli._tnc._bcc
ClientScriptOpCode._player_group_get_displayname.execute = (arg0: ClientScriptState): void => {
    arg0.objectStack[arg0.objectStackPointer++] = (
        field_4617.playerGroupManager.method_2099() as { getDisplayName: () => string }
    ).getDisplayName();
};

// 858 obf: bootstrap.bli._tne._bcc
ClientScriptOpCode._player_group_get_max_size.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (field_4617.playerGroupManager.method_2099() as { method_2074: () => number }).method_2074();
};

// 858 obf: bootstrap.bli._tng._bcc
ClientScriptOpCode._player_group_get_create_mins_since_epoch.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] =
        (field_4617.playerGroupManager.method_2099() as { method_2073: () => number }).method_2073() / TimeFormatter.field_2110;
};

// 858 obf: bootstrap.bli._tnh._bcc
ClientScriptOpCode._player_group_get_create_seconds_to_now.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] =
        (SystemTimer.method_1639() -
            (field_4617.playerGroupManager.method_2099() as { method_2073: () => number }).method_2073() -
            field_4617.getUserDetails().method_1997()) /
        TimeFormatter.field_2109;
};

// 858 obf: bootstrap.bli._tni._bcc
ClientScriptOpCode._player_group_is_members_only.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (field_4617.playerGroupManager.method_2099() as { membersOnly: () => unknown }).membersOnly()
        ? 1
        : 0;
};

// 858 obf: bootstrap.bli._tnj._bcc
ClientScriptOpCode._player_group_get_overall_status.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (field_4617.playerGroupManager.method_2099() as { method_2080: () => number }).method_2080();
};

// 858 obf: bootstrap.bli._tnk._bcc
ClientScriptOpCode._player_group_get_owner_slot.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = (field_4617.playerGroupManager.method_2099() as { method_2077: () => number }).method_2077();
};
