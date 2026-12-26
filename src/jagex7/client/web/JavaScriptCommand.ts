import { ScriptVarType } from '../../game/runetek5/config/vartype/ScriptVarType';

// Candidate method: _bg = init

// 854 obf: bootstrap.bpy.a
// 854 obf: bootstrap.bpy
export class JavaScriptCommand {
    private constructor() {}

    // 854 obf: bootstrap.bpy._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap.isMutedReply
            isMutedReply: unknown;
            // 854 obf: bootstrap.getClanStatus
            getClanStatus: unknown;
            // 854 obf: bootstrap.getChatCrownImageIdReply
            getChatCrownImageIdReply: unknown;
            // 854 obf: bootstrap.isTradeRestrictedReply
            isTradeRestrictedReply: unknown;
            // 854 obf: bootstrap.is2FactorAuthEnabledReply
            is2FactorAuthEnabledReply: unknown;
            // 854 obf: bootstrap.isComappTradingEnabledReply
            isComappTradingEnabledReply: unknown;
            // 854 obf: bootstrap.canAccessGEBuySellReply
            canAccessGEBuySellReply: unknown;
        },
        arg1: {
            // 854 obf: bootstrap.setLastJoinedChatReply
            setLastJoinedChatReply: unknown;
        },
        arg2: {
            // 854 obf: bootstrap.requestProfanityFilterResult
            requestProfanityFilterResult: unknown;
            // 854 obf: bootstrap.friendChatNameReply
            friendChatNameReply: unknown;
            // 854 obf: bootstrap.friendMinEnterRankReply
            friendMinEnterRankReply: unknown;
            // 854 obf: bootstrap.friendMinTalkRankReply
            friendMinTalkRankReply: unknown;
            // 854 obf: bootstrap.friendMinKickRankReply
            friendMinKickRankReply: unknown;
            // 854 obf: bootstrap.requestAllChatFiltersReply
            requestAllChatFiltersReply: unknown;
            // 854 obf: bootstrap.requestPrivateChatFilterReply
            requestPrivateChatFilterReply: unknown;
            // 854 obf: bootstrap.requestFriendChatFilterReply
            requestFriendChatFilterReply: unknown;
            // 854 obf: bootstrap.requestClanChatFilterReply
            requestClanChatFilterReply: unknown;
        },
        arg3: {
            // 854 obf: bootstrap.requestGESingleSlotReply
            requestGESingleSlotReply: unknown;
            // 854 obf: bootstrap.geUpdateNotification
            geUpdateNotification: unknown;
            // 854 obf: bootstrap.getItemDetailsReply
            getItemDetailsReply: unknown;
            // 854 obf: bootstrap.makeBuyOfferReply
            makeBuyOfferReply: unknown;
            // 854 obf: bootstrap.makeSellOfferReply
            makeSellOfferReply: unknown;
            // 854 obf: bootstrap.messageReply
            messageReply: unknown;
            // 854 obf: bootstrap.abortOfferReply
            abortOfferReply: unknown;
            // 854 obf: bootstrap.collectSlotReply
            collectSlotReply: unknown;
            // 854 obf: bootstrap.requestGEHistoryReply
            requestGEHistoryReply: unknown;
            // 854 obf: bootstrap.requestGECompletedTransactionCountReply
            requestGECompletedTransactionCountReply: unknown;
        },
        arg4: {
            // 854 obf: bootstrap.requestDDsListItemReply
            requestDDsListItemReply: unknown;
            // 854 obf: bootstrap.requestDDInfoReply
            requestDDInfoReply: unknown;
        },
        arg5: {
            // 854 obf: bootstrap.requestBankTabsReply
            requestBankTabsReply: unknown;
            // 854 obf: bootstrap.requestBankSlotReply
            requestBankSlotReply: unknown;
            // 854 obf: bootstrap.setBankDetails
            setBankDetails: unknown;
            // 854 obf: bootstrap.requestBankSearchReply
            requestBankSearchReply: unknown;
            // 854 obf: bootstrap.pinEnteredReply
            pinEnteredReply: unknown;
            // 854 obf: bootstrap.pinStatusReply
            pinStatusReply: unknown;
        }
    ): void {
        JavaScriptCommand.field_3699 = {
            id: 1,
            execute: arg2.requestProfanityFilterResult,
            params: [ScriptVarType.field_1922]
        };
        JavaScriptCommand.field_3700 = {
            id: 2,
            execute: arg1.setLastJoinedChatReply,
            params: [ScriptVarType.field_1917]
        };
        JavaScriptCommand.field_3701 = {
            id: 3,
            execute: arg0.isMutedReply,
            params: [ScriptVarType.field_1922]
        };
        JavaScriptCommand.field_3702 = {
            id: 4,
            execute: arg2.friendChatNameReply,
            params: [ScriptVarType.field_1917]
        };
        JavaScriptCommand.field_3703 = {
            id: 5,
            execute: arg2.friendMinEnterRankReply,
            params: [ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3704 = {
            id: 6,
            execute: arg2.friendMinTalkRankReply,
            params: [ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3705 = {
            id: 7,
            execute: arg2.friendMinKickRankReply,
            params: [ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3706 = {
            id: 8,
            execute: arg0.getClanStatus,
            params: [ScriptVarType.field_1922, ScriptVarType.field_1922]
        };
        JavaScriptCommand.field_3707 = {
            id: 9,
            execute: arg2.requestAllChatFiltersReply,
            params: [ScriptVarType.field_1919, ScriptVarType.field_1919, ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3708 = {
            id: 10,
            execute: arg2.requestPrivateChatFilterReply,
            params: [ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3709 = {
            id: 11,
            execute: arg2.requestFriendChatFilterReply,
            params: [ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3710 = {
            id: 12,
            execute: arg2.requestClanChatFilterReply,
            params: [ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3711 = {
            id: 13,
            execute: arg0.getChatCrownImageIdReply,
            params: [ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3712 = {
            id: 14,
            execute: arg3.requestGESingleSlotReply,
            params: [
                ScriptVarType.field_1919,
                ScriptVarType.field_1947,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1922,
                ScriptVarType.field_1947,
                ScriptVarType.field_1919,
                ScriptVarType.field_1947,
                ScriptVarType.field_1919
            ]
        };
        JavaScriptCommand.field_3713 = {
            id: 15,
            execute: arg3.geUpdateNotification,
            params: [ScriptVarType.field_1919, ScriptVarType.field_1919, ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3714 = {
            id: 16,
            execute: arg0.isTradeRestrictedReply,
            params: [ScriptVarType.field_1922]
        };
        JavaScriptCommand.field_3715 = {
            id: 17,
            execute: arg4.requestDDsListItemReply,
            params: [
                ScriptVarType.field_1919,
                ScriptVarType.field_1917,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1922,
                ScriptVarType.field_1919
            ]
        };
        JavaScriptCommand.field_3716 = {
            id: 18,
            execute: arg4.requestDDInfoReply,
            params: [
                ScriptVarType.field_1922,
                ScriptVarType.field_1919,
                ScriptVarType.field_1917,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1922,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917
            ]
        };
        JavaScriptCommand.field_3717 = {
            id: 19,
            execute: arg5.requestBankTabsReply,
            params: [
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919
            ]
        };
        JavaScriptCommand.field_3718 = {
            id: 20,
            execute: arg5.requestBankSlotReply,
            params: [
                ScriptVarType.field_1919,
                ScriptVarType.field_1947,
                ScriptVarType.field_1917,
                ScriptVarType.field_1919,
                ScriptVarType.field_1922,
                ScriptVarType.field_1922,
                ScriptVarType.field_1919
            ]
        };
        JavaScriptCommand.field_3719 = {
            id: 21,
            execute: arg5.setBankDetails,
            params: [ScriptVarType.field_1950, ScriptVarType.field_1919, ScriptVarType.field_1950]
        };
        JavaScriptCommand.field_3720 = {
            id: 22,
            execute: arg5.requestBankSearchReply,
            params: [ScriptVarType.field_1919, ScriptVarType.field_1947, ScriptVarType.field_1919, ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3721 = {
            id: 23,
            execute: arg3.getItemDetailsReply,
            params: [
                ScriptVarType.field_1947,
                ScriptVarType.field_1917,
                ScriptVarType.field_1917,
                ScriptVarType.field_1919,
                ScriptVarType.field_1922,
                ScriptVarType.field_1922,
                ScriptVarType.field_1919,
                ScriptVarType.field_1922
            ]
        };
        JavaScriptCommand.field_3722 = {
            id: 24,
            execute: arg3.makeBuyOfferReply,
            params: [ScriptVarType.field_1922, ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3723 = {
            id: 25,
            execute: arg3.makeSellOfferReply,
            params: [ScriptVarType.field_1922, ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3724 = {
            id: 26,
            execute: arg3.messageReply,
            params: [ScriptVarType.field_1919, ScriptVarType.field_1917]
        };
        JavaScriptCommand.field_3725 = {
            id: 27,
            execute: arg3.abortOfferReply,
            params: [ScriptVarType.field_1922]
        };
        JavaScriptCommand.field_3726 = {
            id: 28,
            execute: arg3.collectSlotReply,
            params: []
        };
        JavaScriptCommand.field_3727 = {
            id: 29,
            execute: arg5.pinEnteredReply,
            params: [
                ScriptVarType.field_1922,
                ScriptVarType.field_1917,
                ScriptVarType.field_1919,
                ScriptVarType.field_1922,
                ScriptVarType.field_1919
            ]
        };
        JavaScriptCommand.field_3728 = {
            id: 30,
            execute: arg5.pinStatusReply,
            params: [ScriptVarType.field_1922, ScriptVarType.field_1919, ScriptVarType.field_1919, ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3729 = {
            id: 31,
            execute: arg3.requestGEHistoryReply,
            params: [
                ScriptVarType.field_1947,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1917,
                ScriptVarType.field_1919,
                ScriptVarType.field_1922,
                ScriptVarType.field_1947,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1917,
                ScriptVarType.field_1919,
                ScriptVarType.field_1922,
                ScriptVarType.field_1947,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1917,
                ScriptVarType.field_1919,
                ScriptVarType.field_1922,
                ScriptVarType.field_1947,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1917,
                ScriptVarType.field_1919,
                ScriptVarType.field_1922,
                ScriptVarType.field_1947,
                ScriptVarType.field_1919,
                ScriptVarType.field_1919,
                ScriptVarType.field_1917,
                ScriptVarType.field_1919,
                ScriptVarType.field_1922
            ]
        };
        JavaScriptCommand.field_3730 = {
            id: 32,
            execute: arg3.requestGECompletedTransactionCountReply,
            params: [ScriptVarType.field_1919]
        };
        JavaScriptCommand.field_3731 = {
            id: 33,
            execute: arg0.is2FactorAuthEnabledReply,
            params: [ScriptVarType.field_1922]
        };
        JavaScriptCommand.field_3732 = {
            id: 34,
            execute: arg0.isComappTradingEnabledReply,
            params: [ScriptVarType.field_1922]
        };
        JavaScriptCommand.field_3733 = {
            id: 35,
            execute: arg0.canAccessGEBuySellReply,
            params: [ScriptVarType.field_1922]
        };
    }

    // 854 obf: bootstrap.bpy._txf
    static field_3699: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._txh
    static field_3700: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._txi
    static field_3701: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._txj
    static field_3702: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._txk
    static field_3703: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._txl
    static field_3704: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._txp
    static field_3705: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._txq
    static field_3706: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._txr
    static field_3707: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._txt
    static field_3708: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._txu
    static field_3709: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._txv
    static field_3710: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._txx
    static field_3711: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._txz
    static field_3712: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyb
    static field_3713: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyc
    static field_3714: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyd
    static field_3715: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tye
    static field_3716: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyf
    static field_3717: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyh
    static field_3718: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyi
    static field_3719: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyk
    static field_3720: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyl
    static field_3721: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tym
    static field_3722: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyo
    static field_3723: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyq
    static field_3724: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyr
    static field_3725: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tys
    static field_3726: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyt
    static field_3727: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyv
    static field_3728: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyx
    static field_3729: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tyy
    static field_3730: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tza
    static field_3731: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tzb
    static field_3732: { id: number; execute: unknown; params: unknown[] };

    // 854 obf: bootstrap.bpy._tzd
    static field_3733: { id: number; execute: unknown; params: unknown[] };
}
