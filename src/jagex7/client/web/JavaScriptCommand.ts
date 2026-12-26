import { ScriptVarType } from '../../game/runetek5/config/vartype/ScriptVarType';

// Candidate method: _bg = init

// 831 obf: bootstrap.bnr.a
// 831 obf: bootstrap.bnr
export class JavaScriptCommand {
    private constructor() {}

    // 831 obf: bootstrap.bnr._bg
    static method_21(
        arg0: {
            // 831 obf: bootstrap.isMutedReply
            isMutedReply: unknown;
            // 831 obf: bootstrap.getClanStatus
            getClanStatus: unknown;
            // 831 obf: bootstrap.getChatCrownImageIdReply
            getChatCrownImageIdReply: unknown;
            // 831 obf: bootstrap.isTradeRestrictedReply
            isTradeRestrictedReply: unknown;
            // 831 obf: bootstrap.is2FactorAuthEnabledReply
            is2FactorAuthEnabledReply: unknown;
            // 831 obf: bootstrap.isComappTradingEnabledReply
            isComappTradingEnabledReply: unknown;
            // 831 obf: bootstrap.canAccessGEBuySellReply
            canAccessGEBuySellReply: unknown;
        },
        arg1: {
            // 831 obf: bootstrap.setLastJoinedChatReply
            setLastJoinedChatReply: unknown;
        },
        arg2: {
            // 831 obf: bootstrap.requestProfanityFilterResult
            requestProfanityFilterResult: unknown;
            // 831 obf: bootstrap.friendChatNameReply
            friendChatNameReply: unknown;
            // 831 obf: bootstrap.friendMinEnterRankReply
            friendMinEnterRankReply: unknown;
            // 831 obf: bootstrap.friendMinTalkRankReply
            friendMinTalkRankReply: unknown;
            // 831 obf: bootstrap.friendMinKickRankReply
            friendMinKickRankReply: unknown;
            // 831 obf: bootstrap.requestAllChatFiltersReply
            requestAllChatFiltersReply: unknown;
            // 831 obf: bootstrap.requestPrivateChatFilterReply
            requestPrivateChatFilterReply: unknown;
            // 831 obf: bootstrap.requestFriendChatFilterReply
            requestFriendChatFilterReply: unknown;
            // 831 obf: bootstrap.requestClanChatFilterReply
            requestClanChatFilterReply: unknown;
        },
        arg3: {
            // 831 obf: bootstrap.requestGESingleSlotReply
            requestGESingleSlotReply: unknown;
            // 831 obf: bootstrap.geUpdateNotification
            geUpdateNotification: unknown;
            // 831 obf: bootstrap.getItemDetailsReply
            getItemDetailsReply: unknown;
            // 831 obf: bootstrap.makeBuyOfferReply
            makeBuyOfferReply: unknown;
            // 831 obf: bootstrap.makeSellOfferReply
            makeSellOfferReply: unknown;
            // 831 obf: bootstrap.messageReply
            messageReply: unknown;
            // 831 obf: bootstrap.abortOfferReply
            abortOfferReply: unknown;
            // 831 obf: bootstrap.collectSlotReply
            collectSlotReply: unknown;
            // 831 obf: bootstrap.requestGEHistoryReply
            requestGEHistoryReply: unknown;
            // 831 obf: bootstrap.requestGECompletedTransactionCountReply
            requestGECompletedTransactionCountReply: unknown;
        },
        arg4: {
            // 831 obf: bootstrap.requestDDsListItemReply
            requestDDsListItemReply: unknown;
            // 831 obf: bootstrap.requestDDInfoReply
            requestDDInfoReply: unknown;
        },
        arg5: {
            // 831 obf: bootstrap.requestBankTabsReply
            requestBankTabsReply: unknown;
            // 831 obf: bootstrap.requestBankSlotReply
            requestBankSlotReply: unknown;
            // 831 obf: bootstrap.setBankDetails
            setBankDetails: unknown;
            // 831 obf: bootstrap.requestBankSearchReply
            requestBankSearchReply: unknown;
            // 831 obf: bootstrap.pinEnteredReply
            pinEnteredReply: unknown;
            // 831 obf: bootstrap.pinStatusReply
            pinStatusReply: unknown;
        }
    ): void {
        JavaScriptCommand.field_3860 = {
            id: 1,
            execute: arg2.requestProfanityFilterResult,
            params: [ScriptVarType.field_1999]
        };
        JavaScriptCommand.field_3861 = {
            id: 2,
            execute: arg1.setLastJoinedChatReply,
            params: [ScriptVarType.field_1994]
        };
        JavaScriptCommand.field_3862 = {
            id: 3,
            execute: arg0.isMutedReply,
            params: [ScriptVarType.field_1999]
        };
        JavaScriptCommand.field_3863 = {
            id: 4,
            execute: arg2.friendChatNameReply,
            params: [ScriptVarType.field_1994]
        };
        JavaScriptCommand.field_3864 = {
            id: 5,
            execute: arg2.friendMinEnterRankReply,
            params: [ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3865 = {
            id: 6,
            execute: arg2.friendMinTalkRankReply,
            params: [ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3866 = {
            id: 7,
            execute: arg2.friendMinKickRankReply,
            params: [ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3867 = {
            id: 8,
            execute: arg0.getClanStatus,
            params: [ScriptVarType.field_1999, ScriptVarType.field_1999]
        };
        JavaScriptCommand.field_3868 = {
            id: 9,
            execute: arg2.requestAllChatFiltersReply,
            params: [ScriptVarType.field_1996, ScriptVarType.field_1996, ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3869 = {
            id: 10,
            execute: arg2.requestPrivateChatFilterReply,
            params: [ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3870 = {
            id: 11,
            execute: arg2.requestFriendChatFilterReply,
            params: [ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3871 = {
            id: 12,
            execute: arg2.requestClanChatFilterReply,
            params: [ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3872 = {
            id: 13,
            execute: arg0.getChatCrownImageIdReply,
            params: [ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3873 = {
            id: 14,
            execute: arg3.requestGESingleSlotReply,
            params: [
                ScriptVarType.field_1996,
                ScriptVarType.field_290,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1999,
                ScriptVarType.field_290,
                ScriptVarType.field_1996,
                ScriptVarType.field_290,
                ScriptVarType.field_1996
            ]
        };
        JavaScriptCommand.field_3874 = {
            id: 15,
            execute: arg3.geUpdateNotification,
            params: [ScriptVarType.field_1996, ScriptVarType.field_1996, ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3875 = {
            id: 16,
            execute: arg0.isTradeRestrictedReply,
            params: [ScriptVarType.field_1999]
        };
        JavaScriptCommand.field_3876 = {
            id: 17,
            execute: arg4.requestDDsListItemReply,
            params: [
                ScriptVarType.field_1996,
                ScriptVarType.field_1994,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1999,
                ScriptVarType.field_1996
            ]
        };
        JavaScriptCommand.field_3877 = {
            id: 18,
            execute: arg4.requestDDInfoReply,
            params: [
                ScriptVarType.field_1999,
                ScriptVarType.field_1996,
                ScriptVarType.field_1994,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1999,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994
            ]
        };
        JavaScriptCommand.field_3878 = {
            id: 19,
            execute: arg5.requestBankTabsReply,
            params: [
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996
            ]
        };
        JavaScriptCommand.field_3879 = {
            id: 20,
            execute: arg5.requestBankSlotReply,
            params: [
                ScriptVarType.field_1996,
                ScriptVarType.field_290,
                ScriptVarType.field_1994,
                ScriptVarType.field_1996,
                ScriptVarType.field_1999,
                ScriptVarType.field_1999,
                ScriptVarType.field_1996
            ]
        };
        JavaScriptCommand.field_3880 = {
            id: 21,
            execute: arg5.setBankDetails,
            params: [ScriptVarType.field_2027, ScriptVarType.field_1996, ScriptVarType.field_2027]
        };
        JavaScriptCommand.field_3881 = {
            id: 22,
            execute: arg5.requestBankSearchReply,
            params: [ScriptVarType.field_1996, ScriptVarType.field_290, ScriptVarType.field_1996, ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3882 = {
            id: 23,
            execute: arg3.getItemDetailsReply,
            params: [
                ScriptVarType.field_290,
                ScriptVarType.field_1994,
                ScriptVarType.field_1994,
                ScriptVarType.field_1996,
                ScriptVarType.field_1999,
                ScriptVarType.field_1999,
                ScriptVarType.field_1996,
                ScriptVarType.field_1999
            ]
        };
        JavaScriptCommand.field_3883 = {
            id: 24,
            execute: arg3.makeBuyOfferReply,
            params: [ScriptVarType.field_1999, ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3884 = {
            id: 25,
            execute: arg3.makeSellOfferReply,
            params: [ScriptVarType.field_1999, ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3885 = {
            id: 26,
            execute: arg3.messageReply,
            params: [ScriptVarType.field_1996, ScriptVarType.field_1994]
        };
        JavaScriptCommand.field_3886 = {
            id: 27,
            execute: arg3.abortOfferReply,
            params: [ScriptVarType.field_1999]
        };
        JavaScriptCommand.field_3887 = {
            id: 28,
            execute: arg3.collectSlotReply,
            params: []
        };
        JavaScriptCommand.field_3888 = {
            id: 29,
            execute: arg5.pinEnteredReply,
            params: [
                ScriptVarType.field_1999,
                ScriptVarType.field_1994,
                ScriptVarType.field_1996,
                ScriptVarType.field_1999,
                ScriptVarType.field_1996
            ]
        };
        JavaScriptCommand.field_3889 = {
            id: 30,
            execute: arg5.pinStatusReply,
            params: [ScriptVarType.field_1999, ScriptVarType.field_1996, ScriptVarType.field_1996, ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3890 = {
            id: 31,
            execute: arg3.requestGEHistoryReply,
            params: [
                ScriptVarType.field_290,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1994,
                ScriptVarType.field_1996,
                ScriptVarType.field_1999,
                ScriptVarType.field_290,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1994,
                ScriptVarType.field_1996,
                ScriptVarType.field_1999,
                ScriptVarType.field_290,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1994,
                ScriptVarType.field_1996,
                ScriptVarType.field_1999,
                ScriptVarType.field_290,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1994,
                ScriptVarType.field_1996,
                ScriptVarType.field_1999,
                ScriptVarType.field_290,
                ScriptVarType.field_1996,
                ScriptVarType.field_1996,
                ScriptVarType.field_1994,
                ScriptVarType.field_1996,
                ScriptVarType.field_1999
            ]
        };
        JavaScriptCommand.field_3891 = {
            id: 32,
            execute: arg3.requestGECompletedTransactionCountReply,
            params: [ScriptVarType.field_1996]
        };
        JavaScriptCommand.field_3892 = {
            id: 33,
            execute: arg0.is2FactorAuthEnabledReply,
            params: [ScriptVarType.field_1999]
        };
        JavaScriptCommand.field_3893 = {
            id: 34,
            execute: arg0.isComappTradingEnabledReply,
            params: [ScriptVarType.field_1999]
        };
        JavaScriptCommand.field_3894 = {
            id: 35,
            execute: arg0.canAccessGEBuySellReply,
            params: [ScriptVarType.field_1999]
        };
    }

    // 831 obf: bootstrap.bnr._tvf
    static field_3860: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvh
    static field_3861: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvj
    static field_3862: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvk
    static field_3863: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvl
    static field_3864: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvn
    static field_3865: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvp
    static field_3866: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvq
    static field_3867: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvr
    static field_3868: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvs
    static field_3869: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvt
    static field_3870: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvv
    static field_3871: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvw
    static field_3872: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvy
    static field_3873: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tvz
    static field_3874: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._twa
    static field_3875: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._twb
    static field_3876: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._twc
    static field_3877: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._twe
    static field_3878: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._twg
    static field_3879: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._twi
    static field_3880: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._twk
    static field_3881: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._twm
    static field_3882: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._two
    static field_3883: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._twp
    static field_3884: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._twr
    static field_3885: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tws
    static field_3886: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._twu
    static field_3887: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._tww
    static field_3888: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._twx
    static field_3889: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._twy
    static field_3890: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._txa
    static field_3891: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._txb
    static field_3892: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._txc
    static field_3893: { id: number; execute: unknown; params: unknown[] };

    // 831 obf: bootstrap.bnr._txe
    static field_3894: { id: number; execute: unknown; params: unknown[] };
}
