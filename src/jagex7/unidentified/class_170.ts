import { BaseVarType } from '../game/runetek5/config/vartype/BaseVarType';

// 789 obf: bootstrap.vs.a
// 789 obf: bootstrap.vs
export class class_170 {
    private constructor() {}

    // 789 obf: bootstrap.vs._bi
    static method_27(
        arg0: {
            // 789 obf: bootstrap.isMutedReply
            isMutedReply: unknown;
            // 789 obf: bootstrap.getClanStatus
            getClanStatus: unknown;
        },
        arg1: {
            // 789 obf: bootstrap.setLastJoinedChatReply
            setLastJoinedChatReply: unknown;
        },
        arg2: {
            // 789 obf: bootstrap.requestProfanityFilterResult
            requestProfanityFilterResult: unknown;
            // 789 obf: bootstrap.friendChatNameReply
            friendChatNameReply: unknown;
            // 789 obf: bootstrap.friendMinEnterRankReply
            friendMinEnterRankReply: unknown;
            // 789 obf: bootstrap.friendMinTalkRankReply
            friendMinTalkRankReply: unknown;
            // 789 obf: bootstrap.friendMinKickRankReply
            friendMinKickRankReply: unknown;
            // 789 obf: bootstrap.requestAllChatFiltersReply
            requestAllChatFiltersReply: unknown;
            // 789 obf: bootstrap.requestPrivateChatFilterReply
            requestPrivateChatFilterReply: unknown;
            // 789 obf: bootstrap.requestFriendChatFilterReply
            requestFriendChatFilterReply: unknown;
            // 789 obf: bootstrap.requestClanChatFilterReply
            requestClanChatFilterReply: unknown;
        }
    ): void {
        class_170.field_4034 = {
            id: 1,
            execute: arg2.requestProfanityFilterResult,
            field_4035: 1,
            field_4036: 0,
            field_4037: 0,
            params: [BaseVarType.field_1593]
        };
        class_170.field_4038 = {
            id: 2,
            execute: arg1.setLastJoinedChatReply,
            field_4035: 0,
            field_4036: 0,
            field_4037: 1,
            params: [(BaseVarType as typeof BaseVarType & { field_1612: unknown }).field_1612]
        };
        class_170.field_4039 = {
            id: 3,
            execute: arg0.isMutedReply,
            field_4035: 1,
            field_4036: 0,
            field_4037: 0,
            params: [BaseVarType.field_1593]
        };
        class_170.field_4040 = {
            id: 4,
            execute: arg2.friendChatNameReply,
            field_4035: 0,
            field_4036: 0,
            field_4037: 1,
            params: [(BaseVarType as typeof BaseVarType & { field_1612: unknown }).field_1612]
        };
        class_170.field_4041 = {
            id: 5,
            execute: arg2.friendMinEnterRankReply,
            field_4035: 1,
            field_4036: 0,
            field_4037: 0,
            params: [BaseVarType.field_1593]
        };
        class_170.field_4042 = {
            id: 6,
            execute: arg2.friendMinTalkRankReply,
            field_4035: 1,
            field_4036: 0,
            field_4037: 0,
            params: [BaseVarType.field_1593]
        };
        class_170.field_4043 = {
            id: 7,
            execute: arg2.friendMinKickRankReply,
            field_4035: 1,
            field_4036: 0,
            field_4037: 0,
            params: [BaseVarType.field_1593]
        };
        class_170.field_4044 = {
            id: 8,
            execute: arg0.getClanStatus,
            field_4035: 2,
            field_4036: 0,
            field_4037: 0,
            params: [BaseVarType.field_1593, BaseVarType.field_1593]
        };
        class_170.field_4045 = {
            id: 9,
            execute: arg2.requestAllChatFiltersReply,
            field_4035: 3,
            field_4036: 0,
            field_4037: 0,
            params: [BaseVarType.field_1593, BaseVarType.field_1593, BaseVarType.field_1593]
        };
        class_170.field_4046 = {
            id: 10,
            execute: arg2.requestPrivateChatFilterReply,
            field_4035: 1,
            field_4036: 0,
            field_4037: 0,
            params: [BaseVarType.field_1593]
        };
        class_170.field_4047 = {
            id: 11,
            execute: arg2.requestFriendChatFilterReply,
            field_4035: 1,
            field_4036: 0,
            field_4037: 0,
            params: [BaseVarType.field_1593]
        };
        class_170.field_4048 = {
            id: 12,
            execute: arg2.requestClanChatFilterReply,
            field_4035: 1,
            field_4036: 0,
            field_4037: 0,
            params: [BaseVarType.field_1593]
        };
    }

    // 789 obf: bootstrap.vs._syc
    static field_4034: { id: number; execute: unknown; field_4035: number; field_4036: number; field_4037: number; params: unknown[] };

    // 789 obf: bootstrap.vs._syh
    static field_4038: { id: number; execute: unknown; field_4035: number; field_4036: number; field_4037: number; params: unknown[] };

    // 789 obf: bootstrap.vs._syi
    static field_4039: { id: number; execute: unknown; field_4035: number; field_4036: number; field_4037: number; params: unknown[] };

    // 789 obf: bootstrap.vs._syj
    static field_4040: { id: number; execute: unknown; field_4035: number; field_4036: number; field_4037: number; params: unknown[] };

    // 789 obf: bootstrap.vs._syl
    static field_4041: { id: number; execute: unknown; field_4035: number; field_4036: number; field_4037: number; params: unknown[] };

    // 789 obf: bootstrap.vs._sym
    static field_4042: { id: number; execute: unknown; field_4035: number; field_4036: number; field_4037: number; params: unknown[] };

    // 789 obf: bootstrap.vs._syn
    static field_4043: { id: number; execute: unknown; field_4035: number; field_4036: number; field_4037: number; params: unknown[] };

    // 789 obf: bootstrap.vs._syo
    static field_4044: { id: number; execute: unknown; field_4035: number; field_4036: number; field_4037: number; params: unknown[] };

    // 789 obf: bootstrap.vs._syp
    static field_4045: { id: number; execute: unknown; field_4035: number; field_4036: number; field_4037: number; params: unknown[] };

    // 789 obf: bootstrap.vs._syq
    static field_4046: { id: number; execute: unknown; field_4035: number; field_4036: number; field_4037: number; params: unknown[] };

    // 789 obf: bootstrap.vs._syr
    static field_4047: { id: number; execute: unknown; field_4035: number; field_4036: number; field_4037: number; params: unknown[] };

    // 789 obf: bootstrap.vs._sys
    static field_4048: { id: number; execute: unknown; field_4035: number; field_4036: number; field_4037: number; params: unknown[] };
}
