import { ScriptVarType } from '../../game/runetek5/config/vartype/ScriptVarType';

// Candidate method: _bg = init

// 855 obf: bootstrap.cu.a
// 855 obf: bootstrap.cu
export class JavaScriptCommand {
    private constructor() {}

    // 855 obf: bootstrap.cu._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap.isMutedReply
            isMutedReply: unknown;
            // 855 obf: bootstrap.getClanStatus
            getClanStatus: unknown;
            // 855 obf: bootstrap.getChatCrownImageIdReply
            getChatCrownImageIdReply: unknown;
            // 855 obf: bootstrap.isTradeRestrictedReply
            isTradeRestrictedReply: unknown;
            // 855 obf: bootstrap.is2FactorAuthEnabledReply
            is2FactorAuthEnabledReply: unknown;
            // 855 obf: bootstrap.isComappTradingEnabledReply
            isComappTradingEnabledReply: unknown;
            // 855 obf: bootstrap.canAccessGEBuySellReply
            canAccessGEBuySellReply: unknown;
        },
        arg1: {
            // 855 obf: bootstrap.setLastJoinedChatReply
            setLastJoinedChatReply: unknown;
        },
        arg2: {
            // 855 obf: bootstrap.requestProfanityFilterResult
            requestProfanityFilterResult: unknown;
            // 855 obf: bootstrap.friendChatNameReply
            friendChatNameReply: unknown;
            // 855 obf: bootstrap.friendMinEnterRankReply
            friendMinEnterRankReply: unknown;
            // 855 obf: bootstrap.friendMinTalkRankReply
            friendMinTalkRankReply: unknown;
            // 855 obf: bootstrap.friendMinKickRankReply
            friendMinKickRankReply: unknown;
            // 855 obf: bootstrap.requestAllChatFiltersReply
            requestAllChatFiltersReply: unknown;
            // 855 obf: bootstrap.requestPrivateChatFilterReply
            requestPrivateChatFilterReply: unknown;
            // 855 obf: bootstrap.requestFriendChatFilterReply
            requestFriendChatFilterReply: unknown;
            // 855 obf: bootstrap.requestClanChatFilterReply
            requestClanChatFilterReply: unknown;
        },
        arg3: {
            // 855 obf: bootstrap.requestGESingleSlotReply
            requestGESingleSlotReply: unknown;
            // 855 obf: bootstrap.geUpdateNotification
            geUpdateNotification: unknown;
            // 855 obf: bootstrap.getItemDetailsReply
            getItemDetailsReply: unknown;
            // 855 obf: bootstrap.makeBuyOfferReply
            makeBuyOfferReply: unknown;
            // 855 obf: bootstrap.makeSellOfferReply
            makeSellOfferReply: unknown;
            // 855 obf: bootstrap.messageReply
            messageReply: unknown;
            // 855 obf: bootstrap.abortOfferReply
            abortOfferReply: unknown;
            // 855 obf: bootstrap.collectSlotReply
            collectSlotReply: unknown;
            // 855 obf: bootstrap.requestGEHistoryReply
            requestGEHistoryReply: unknown;
            // 855 obf: bootstrap.requestGECompletedTransactionCountReply
            requestGECompletedTransactionCountReply: unknown;
        },
        arg4: {
            // 855 obf: bootstrap.requestDDsListItemReply
            requestDDsListItemReply: unknown;
            // 855 obf: bootstrap.requestDDInfoReply
            requestDDInfoReply: unknown;
        },
        arg5: {
            // 855 obf: bootstrap.requestBankTabsReply
            requestBankTabsReply: unknown;
            // 855 obf: bootstrap.requestBankSlotReply
            requestBankSlotReply: unknown;
            // 855 obf: bootstrap.setBankDetails
            setBankDetails: unknown;
            // 855 obf: bootstrap.requestBankSearchReply
            requestBankSearchReply: unknown;
            // 855 obf: bootstrap.pinEnteredReply
            pinEnteredReply: unknown;
            // 855 obf: bootstrap.pinStatusReply
            pinStatusReply: unknown;
        }
    ): void {
        JavaScriptCommand.field_3713 = {
            id: 1,
            execute: arg2.requestProfanityFilterResult,
            params: [ScriptVarType.field_2170]
        };
        JavaScriptCommand.field_3714 = {
            id: 2,
            execute: arg1.setLastJoinedChatReply,
            params: [ScriptVarType.field_2145]
        };
        JavaScriptCommand.field_3715 = {
            id: 3,
            execute: arg0.isMutedReply,
            params: [ScriptVarType.field_2170]
        };
        JavaScriptCommand.field_3716 = {
            id: 4,
            execute: arg2.friendChatNameReply,
            params: [ScriptVarType.field_2145]
        };
        JavaScriptCommand.field_3717 = {
            id: 5,
            execute: arg2.friendMinEnterRankReply,
            params: [ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3718 = {
            id: 6,
            execute: arg2.friendMinTalkRankReply,
            params: [ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3719 = {
            id: 7,
            execute: arg2.friendMinKickRankReply,
            params: [ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3720 = {
            id: 8,
            execute: arg0.getClanStatus,
            params: [ScriptVarType.field_2170, ScriptVarType.field_2170]
        };
        JavaScriptCommand.field_3721 = {
            id: 9,
            execute: arg2.requestAllChatFiltersReply,
            params: [ScriptVarType.field_2167, ScriptVarType.field_2167, ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3722 = {
            id: 10,
            execute: arg2.requestPrivateChatFilterReply,
            params: [ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3723 = {
            id: 11,
            execute: arg2.requestFriendChatFilterReply,
            params: [ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3724 = {
            id: 12,
            execute: arg2.requestClanChatFilterReply,
            params: [ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3725 = {
            id: 13,
            execute: arg0.getChatCrownImageIdReply,
            params: [ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3726 = {
            id: 14,
            execute: arg3.requestGESingleSlotReply,
            params: [
                ScriptVarType.field_2167,
                ScriptVarType.field_1336,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2170,
                ScriptVarType.field_1336,
                ScriptVarType.field_2167,
                ScriptVarType.field_1336,
                ScriptVarType.field_2167
            ]
        };
        JavaScriptCommand.field_3727 = {
            id: 15,
            execute: arg3.geUpdateNotification,
            params: [ScriptVarType.field_2167, ScriptVarType.field_2167, ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3728 = {
            id: 16,
            execute: arg0.isTradeRestrictedReply,
            params: [ScriptVarType.field_2170]
        };
        JavaScriptCommand.field_3729 = {
            id: 17,
            execute: arg4.requestDDsListItemReply,
            params: [
                ScriptVarType.field_2167,
                ScriptVarType.field_2145,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2170,
                ScriptVarType.field_2167
            ]
        };
        JavaScriptCommand.field_3730 = {
            id: 18,
            execute: arg4.requestDDInfoReply,
            params: [
                ScriptVarType.field_2170,
                ScriptVarType.field_2167,
                ScriptVarType.field_2145,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2170,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145
            ]
        };
        JavaScriptCommand.field_3731 = {
            id: 19,
            execute: arg5.requestBankTabsReply,
            params: [
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167
            ]
        };
        JavaScriptCommand.field_3732 = {
            id: 20,
            execute: arg5.requestBankSlotReply,
            params: [
                ScriptVarType.field_2167,
                ScriptVarType.field_1336,
                ScriptVarType.field_2145,
                ScriptVarType.field_2167,
                ScriptVarType.field_2170,
                ScriptVarType.field_2170,
                ScriptVarType.field_2167
            ]
        };
        JavaScriptCommand.field_3733 = {
            id: 21,
            execute: arg5.setBankDetails,
            params: [ScriptVarType.field_2195, ScriptVarType.field_2167, ScriptVarType.field_2195]
        };
        JavaScriptCommand.field_3734 = {
            id: 22,
            execute: arg5.requestBankSearchReply,
            params: [ScriptVarType.field_2167, ScriptVarType.field_1336, ScriptVarType.field_2167, ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3735 = {
            id: 23,
            execute: arg3.getItemDetailsReply,
            params: [
                ScriptVarType.field_1336,
                ScriptVarType.field_2145,
                ScriptVarType.field_2145,
                ScriptVarType.field_2167,
                ScriptVarType.field_2170,
                ScriptVarType.field_2170,
                ScriptVarType.field_2167,
                ScriptVarType.field_2170
            ]
        };
        JavaScriptCommand.field_3736 = {
            id: 24,
            execute: arg3.makeBuyOfferReply,
            params: [ScriptVarType.field_2170, ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3737 = {
            id: 25,
            execute: arg3.makeSellOfferReply,
            params: [ScriptVarType.field_2170, ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3738 = {
            id: 26,
            execute: arg3.messageReply,
            params: [ScriptVarType.field_2167, ScriptVarType.field_2145]
        };
        JavaScriptCommand.field_3739 = {
            id: 27,
            execute: arg3.abortOfferReply,
            params: [ScriptVarType.field_2170]
        };
        JavaScriptCommand.field_3740 = {
            id: 28,
            execute: arg3.collectSlotReply,
            params: []
        };
        JavaScriptCommand.field_3741 = {
            id: 29,
            execute: arg5.pinEnteredReply,
            params: [
                ScriptVarType.field_2170,
                ScriptVarType.field_2145,
                ScriptVarType.field_2167,
                ScriptVarType.field_2170,
                ScriptVarType.field_2167
            ]
        };
        JavaScriptCommand.field_3742 = {
            id: 30,
            execute: arg5.pinStatusReply,
            params: [ScriptVarType.field_2170, ScriptVarType.field_2167, ScriptVarType.field_2167, ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3743 = {
            id: 31,
            execute: arg3.requestGEHistoryReply,
            params: [
                ScriptVarType.field_1336,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2145,
                ScriptVarType.field_2167,
                ScriptVarType.field_2170,
                ScriptVarType.field_1336,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2145,
                ScriptVarType.field_2167,
                ScriptVarType.field_2170,
                ScriptVarType.field_1336,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2145,
                ScriptVarType.field_2167,
                ScriptVarType.field_2170,
                ScriptVarType.field_1336,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2145,
                ScriptVarType.field_2167,
                ScriptVarType.field_2170,
                ScriptVarType.field_1336,
                ScriptVarType.field_2167,
                ScriptVarType.field_2167,
                ScriptVarType.field_2145,
                ScriptVarType.field_2167,
                ScriptVarType.field_2170
            ]
        };
        JavaScriptCommand.field_3744 = {
            id: 32,
            execute: arg3.requestGECompletedTransactionCountReply,
            params: [ScriptVarType.field_2167]
        };
        JavaScriptCommand.field_3745 = {
            id: 33,
            execute: arg0.is2FactorAuthEnabledReply,
            params: [ScriptVarType.field_2170]
        };
        JavaScriptCommand.field_3746 = {
            id: 34,
            execute: arg0.isComappTradingEnabledReply,
            params: [ScriptVarType.field_2170]
        };
        JavaScriptCommand.field_3747 = {
            id: 35,
            execute: arg0.canAccessGEBuySellReply,
            params: [ScriptVarType.field_2170]
        };
    }

    // 855 obf: bootstrap.cu._twy
    static field_3713: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txa
    static field_3714: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txb
    static field_3715: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txc
    static field_3716: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txe
    static field_3717: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txg
    static field_3718: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txh
    static field_3719: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txj
    static field_3720: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txl
    static field_3721: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txm
    static field_3722: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txo
    static field_3723: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txq
    static field_3724: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txr
    static field_3725: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txt
    static field_3726: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txu
    static field_3727: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txw
    static field_3728: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txx
    static field_3729: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txy
    static field_3730: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._txz
    static field_3731: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tyb
    static field_3732: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tyd
    static field_3733: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tye
    static field_3734: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tyf
    static field_3735: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tyg
    static field_3736: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tyh
    static field_3737: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tyj
    static field_3738: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tyk
    static field_3739: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tym
    static field_3740: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tyo
    static field_3741: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._typ
    static field_3742: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tyr
    static field_3743: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tyt
    static field_3744: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tyu
    static field_3745: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tyw
    static field_3746: { id: number; execute: unknown; params: unknown[] };

    // 855 obf: bootstrap.cu._tyy
    static field_3747: { id: number; execute: unknown; params: unknown[] };
}
