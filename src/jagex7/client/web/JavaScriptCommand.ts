import { ScriptVarType } from '../../game/runetek5/config/vartype/ScriptVarType';

// Candidate method: _bg = init

// 822 obf: bootstrap.fo.a
// 822 obf: bootstrap.fo
export class JavaScriptCommand {
    private constructor() {}

    // 822 obf: bootstrap.fo._bg
    static method_1(
        arg0: {
            // 822 obf: bootstrap.isMutedReply
            isMutedReply: unknown;
            // 822 obf: bootstrap.getClanStatus
            getClanStatus: unknown;
            // 822 obf: bootstrap.getChatCrownImageIdReply
            getChatCrownImageIdReply: unknown;
            // 822 obf: bootstrap.isTradeRestrictedReply
            isTradeRestrictedReply: unknown;
            // 822 obf: bootstrap.is2FactorAuthEnabledReply
            is2FactorAuthEnabledReply: unknown;
            // 822 obf: bootstrap.isComappTradingEnabledReply
            isComappTradingEnabledReply: unknown;
            // 822 obf: bootstrap.canAccessGEBuySellReply
            canAccessGEBuySellReply: unknown;
        },
        arg1: {
            // 822 obf: bootstrap.setLastJoinedChatReply
            setLastJoinedChatReply: unknown;
        },
        arg2: {
            // 822 obf: bootstrap.requestProfanityFilterResult
            requestProfanityFilterResult: unknown;
            // 822 obf: bootstrap.friendChatNameReply
            friendChatNameReply: unknown;
            // 822 obf: bootstrap.friendMinEnterRankReply
            friendMinEnterRankReply: unknown;
            // 822 obf: bootstrap.friendMinTalkRankReply
            friendMinTalkRankReply: unknown;
            // 822 obf: bootstrap.friendMinKickRankReply
            friendMinKickRankReply: unknown;
            // 822 obf: bootstrap.requestAllChatFiltersReply
            requestAllChatFiltersReply: unknown;
            // 822 obf: bootstrap.requestPrivateChatFilterReply
            requestPrivateChatFilterReply: unknown;
            // 822 obf: bootstrap.requestFriendChatFilterReply
            requestFriendChatFilterReply: unknown;
            // 822 obf: bootstrap.requestClanChatFilterReply
            requestClanChatFilterReply: unknown;
        },
        arg3: {
            // 822 obf: bootstrap.requestGESingleSlotReply
            requestGESingleSlotReply: unknown;
            // 822 obf: bootstrap.geUpdateNotification
            geUpdateNotification: unknown;
            // 822 obf: bootstrap.getItemDetailsReply
            getItemDetailsReply: unknown;
            // 822 obf: bootstrap.makeBuyOfferReply
            makeBuyOfferReply: unknown;
            // 822 obf: bootstrap.makeSellOfferReply
            makeSellOfferReply: unknown;
            // 822 obf: bootstrap.messageReply
            messageReply: unknown;
            // 822 obf: bootstrap.abortOfferReply
            abortOfferReply: unknown;
            // 822 obf: bootstrap.collectSlotReply
            collectSlotReply: unknown;
            // 822 obf: bootstrap.requestGEHistoryReply
            requestGEHistoryReply: unknown;
            // 822 obf: bootstrap.requestGECompletedTransactionCountReply
            requestGECompletedTransactionCountReply: unknown;
        },
        arg4: {
            // 822 obf: bootstrap.requestDDsListItemReply
            requestDDsListItemReply: unknown;
            // 822 obf: bootstrap.requestDDInfoReply
            requestDDInfoReply: unknown;
        },
        arg5: {
            // 822 obf: bootstrap.requestBankTabsReply
            requestBankTabsReply: unknown;
            // 822 obf: bootstrap.requestBankSlotReply
            requestBankSlotReply: unknown;
            // 822 obf: bootstrap.setBankDetails
            setBankDetails: unknown;
            // 822 obf: bootstrap.requestBankSearchReply
            requestBankSearchReply: unknown;
            // 822 obf: bootstrap.pinEnteredReply
            pinEnteredReply: unknown;
            // 822 obf: bootstrap.pinStatusReply
            pinStatusReply: unknown;
        }
    ): void {
        JavaScriptCommand.field_3762 = {
            id: 1,
            execute: arg2.requestProfanityFilterResult,
            params: [ScriptVarType.field_1529]
        };
        JavaScriptCommand.field_3763 = {
            id: 2,
            execute: arg1.setLastJoinedChatReply,
            params: [ScriptVarType.field_1524]
        };
        JavaScriptCommand.field_3764 = {
            id: 3,
            execute: arg0.isMutedReply,
            params: [ScriptVarType.field_1529]
        };
        JavaScriptCommand.field_3765 = {
            id: 4,
            execute: arg2.friendChatNameReply,
            params: [ScriptVarType.field_1524]
        };
        JavaScriptCommand.field_3766 = {
            id: 5,
            execute: arg2.friendMinEnterRankReply,
            params: [ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3767 = {
            id: 6,
            execute: arg2.friendMinTalkRankReply,
            params: [ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3768 = {
            id: 7,
            execute: arg2.friendMinKickRankReply,
            params: [ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3769 = {
            id: 8,
            execute: arg0.getClanStatus,
            params: [ScriptVarType.field_1529, ScriptVarType.field_1529]
        };
        JavaScriptCommand.field_3770 = {
            id: 9,
            execute: arg2.requestAllChatFiltersReply,
            params: [ScriptVarType.field_1526, ScriptVarType.field_1526, ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3771 = {
            id: 10,
            execute: arg2.requestPrivateChatFilterReply,
            params: [ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3772 = {
            id: 11,
            execute: arg2.requestFriendChatFilterReply,
            params: [ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3773 = {
            id: 12,
            execute: arg2.requestClanChatFilterReply,
            params: [ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3774 = {
            id: 13,
            execute: arg0.getChatCrownImageIdReply,
            params: [ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3775 = {
            id: 14,
            execute: arg3.requestGESingleSlotReply,
            params: [
                ScriptVarType.field_1526,
                ScriptVarType.field_1541,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1529,
                ScriptVarType.field_1541,
                ScriptVarType.field_1526,
                ScriptVarType.field_1541,
                ScriptVarType.field_1526
            ]
        };
        JavaScriptCommand.field_3776 = {
            id: 15,
            execute: arg3.geUpdateNotification,
            params: [ScriptVarType.field_1526, ScriptVarType.field_1526, ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3777 = {
            id: 16,
            execute: arg0.isTradeRestrictedReply,
            params: [ScriptVarType.field_1529]
        };
        JavaScriptCommand.field_3778 = {
            id: 17,
            execute: arg4.requestDDsListItemReply,
            params: [
                ScriptVarType.field_1526,
                ScriptVarType.field_1524,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1529,
                ScriptVarType.field_1526
            ]
        };
        JavaScriptCommand.field_3779 = {
            id: 18,
            execute: arg4.requestDDInfoReply,
            params: [
                ScriptVarType.field_1529,
                ScriptVarType.field_1526,
                ScriptVarType.field_1524,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1529,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524
            ]
        };
        JavaScriptCommand.field_3780 = {
            id: 19,
            execute: arg5.requestBankTabsReply,
            params: [
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526
            ]
        };
        JavaScriptCommand.field_3781 = {
            id: 20,
            execute: arg5.requestBankSlotReply,
            params: [
                ScriptVarType.field_1526,
                ScriptVarType.field_1541,
                ScriptVarType.field_1524,
                ScriptVarType.field_1526,
                ScriptVarType.field_1529,
                ScriptVarType.field_1529,
                ScriptVarType.field_1526
            ]
        };
        JavaScriptCommand.field_3782 = {
            id: 21,
            execute: arg5.setBankDetails,
            params: [ScriptVarType.field_1544, ScriptVarType.field_1526, ScriptVarType.field_1544]
        };
        JavaScriptCommand.field_3783 = {
            id: 22,
            execute: arg5.requestBankSearchReply,
            params: [ScriptVarType.field_1526, ScriptVarType.field_1541, ScriptVarType.field_1526, ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3784 = {
            id: 23,
            execute: arg3.getItemDetailsReply,
            params: [
                ScriptVarType.field_1541,
                ScriptVarType.field_1524,
                ScriptVarType.field_1524,
                ScriptVarType.field_1526,
                ScriptVarType.field_1529,
                ScriptVarType.field_1529,
                ScriptVarType.field_1526,
                ScriptVarType.field_1529
            ]
        };
        JavaScriptCommand.field_3785 = {
            id: 24,
            execute: arg3.makeBuyOfferReply,
            params: [ScriptVarType.field_1529, ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3786 = {
            id: 25,
            execute: arg3.makeSellOfferReply,
            params: [ScriptVarType.field_1529, ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3787 = {
            id: 26,
            execute: arg3.messageReply,
            params: [ScriptVarType.field_1526, ScriptVarType.field_1524]
        };
        JavaScriptCommand.field_3788 = {
            id: 27,
            execute: arg3.abortOfferReply,
            params: [ScriptVarType.field_1529]
        };
        JavaScriptCommand.field_3789 = {
            id: 28,
            execute: arg3.collectSlotReply,
            params: []
        };
        JavaScriptCommand.field_3790 = {
            id: 29,
            execute: arg5.pinEnteredReply,
            params: [
                ScriptVarType.field_1529,
                ScriptVarType.field_1524,
                ScriptVarType.field_1526,
                ScriptVarType.field_1529,
                ScriptVarType.field_1526
            ]
        };
        JavaScriptCommand.field_3791 = {
            id: 30,
            execute: arg5.pinStatusReply,
            params: [ScriptVarType.field_1529, ScriptVarType.field_1526, ScriptVarType.field_1526, ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3792 = {
            id: 31,
            execute: arg3.requestGEHistoryReply,
            params: [
                ScriptVarType.field_1541,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1524,
                ScriptVarType.field_1526,
                ScriptVarType.field_1529,
                ScriptVarType.field_1541,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1524,
                ScriptVarType.field_1526,
                ScriptVarType.field_1529,
                ScriptVarType.field_1541,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1524,
                ScriptVarType.field_1526,
                ScriptVarType.field_1529,
                ScriptVarType.field_1541,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1524,
                ScriptVarType.field_1526,
                ScriptVarType.field_1529,
                ScriptVarType.field_1541,
                ScriptVarType.field_1526,
                ScriptVarType.field_1526,
                ScriptVarType.field_1524,
                ScriptVarType.field_1526,
                ScriptVarType.field_1529
            ]
        };
        JavaScriptCommand.field_3793 = {
            id: 32,
            execute: arg3.requestGECompletedTransactionCountReply,
            params: [ScriptVarType.field_1526]
        };
        JavaScriptCommand.field_3794 = {
            id: 33,
            execute: arg0.is2FactorAuthEnabledReply,
            params: [ScriptVarType.field_1529]
        };
        JavaScriptCommand.field_3795 = {
            id: 34,
            execute: arg0.isComappTradingEnabledReply,
            params: [ScriptVarType.field_1529]
        };
        JavaScriptCommand.field_3796 = {
            id: 35,
            execute: arg0.canAccessGEBuySellReply,
            params: [ScriptVarType.field_1529]
        };
    }

    // 822 obf: bootstrap.fo._tln
    static field_3762: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tlp
    static field_3763: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tlq
    static field_3764: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tls
    static field_3765: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tlu
    static field_3766: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tlv
    static field_3767: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tlx
    static field_3768: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tly
    static field_3769: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tlz
    static field_3770: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmb
    static field_3771: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmd
    static field_3772: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmf
    static field_3773: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmg
    static field_3774: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmh
    static field_3775: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmi
    static field_3776: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmj
    static field_3777: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmk
    static field_3778: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmm
    static field_3779: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmn
    static field_3780: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmq
    static field_3781: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmr
    static field_3782: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmt
    static field_3783: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmu
    static field_3784: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmv
    static field_3785: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmw
    static field_3786: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmy
    static field_3787: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tmz
    static field_3788: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tna
    static field_3789: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tnb
    static field_3790: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tnc
    static field_3791: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tnd
    static field_3792: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tne
    static field_3793: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tnf
    static field_3794: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tng
    static field_3795: { id: number; execute: unknown; params: unknown[] };

    // 822 obf: bootstrap.fo._tni
    static field_3796: { id: number; execute: unknown; params: unknown[] };
}
