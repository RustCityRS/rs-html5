import { ScriptVarType } from '../../game/runetek5/config/vartype/ScriptVarType';

// Candidate method: _bf = init

// 858 obf: bootstrap.bfw.a
// 858 obf: bootstrap.bfw
export class JavaScriptCommand {
    private constructor() {}

    // 858 obf: bootstrap.bfw._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap.isMutedReply
            isMutedReply: unknown;
            // 858 obf: bootstrap.getClanStatus
            getClanStatus: unknown;
            // 858 obf: bootstrap.getChatCrownImageIdReply
            getChatCrownImageIdReply: unknown;
            // 858 obf: bootstrap.isTradeRestrictedReply
            isTradeRestrictedReply: unknown;
            // 858 obf: bootstrap.is2FactorAuthEnabledReply
            is2FactorAuthEnabledReply: unknown;
            // 858 obf: bootstrap.isComappTradingEnabledReply
            isComappTradingEnabledReply: unknown;
            // 858 obf: bootstrap.canAccessGEBuySellReply
            canAccessGEBuySellReply: unknown;
        },
        arg1: {
            // 858 obf: bootstrap.setLastJoinedChatReply
            setLastJoinedChatReply: unknown;
        },
        arg2: {
            // 858 obf: bootstrap.requestProfanityFilterResult
            requestProfanityFilterResult: unknown;
            // 858 obf: bootstrap.friendChatNameReply
            friendChatNameReply: unknown;
            // 858 obf: bootstrap.friendMinEnterRankReply
            friendMinEnterRankReply: unknown;
            // 858 obf: bootstrap.friendMinTalkRankReply
            friendMinTalkRankReply: unknown;
            // 858 obf: bootstrap.friendMinKickRankReply
            friendMinKickRankReply: unknown;
            // 858 obf: bootstrap.requestAllChatFiltersReply
            requestAllChatFiltersReply: unknown;
            // 858 obf: bootstrap.requestPrivateChatFilterReply
            requestPrivateChatFilterReply: unknown;
            // 858 obf: bootstrap.requestFriendChatFilterReply
            requestFriendChatFilterReply: unknown;
            // 858 obf: bootstrap.requestClanChatFilterReply
            requestClanChatFilterReply: unknown;
        },
        arg3: {
            // 858 obf: bootstrap.requestGESingleSlotReply
            requestGESingleSlotReply: unknown;
            // 858 obf: bootstrap.geUpdateNotification
            geUpdateNotification: unknown;
            // 858 obf: bootstrap.getItemDetailsReply
            getItemDetailsReply: unknown;
            // 858 obf: bootstrap.makeBuyOfferReply
            makeBuyOfferReply: unknown;
            // 858 obf: bootstrap.makeSellOfferReply
            makeSellOfferReply: unknown;
            // 858 obf: bootstrap.messageReply
            messageReply: unknown;
            // 858 obf: bootstrap.abortOfferReply
            abortOfferReply: unknown;
            // 858 obf: bootstrap.collectSlotReply
            collectSlotReply: unknown;
            // 858 obf: bootstrap.requestGEHistoryReply
            requestGEHistoryReply: unknown;
            // 858 obf: bootstrap.requestGECompletedTransactionCountReply
            requestGECompletedTransactionCountReply: unknown;
        },
        arg4: {
            // 858 obf: bootstrap.requestDDsListItemReply
            requestDDsListItemReply: unknown;
            // 858 obf: bootstrap.requestDDInfoReply
            requestDDInfoReply: unknown;
        },
        arg5: {
            // 858 obf: bootstrap.requestBankTabsReply
            requestBankTabsReply: unknown;
            // 858 obf: bootstrap.requestBankSlotReply
            requestBankSlotReply: unknown;
            // 858 obf: bootstrap.setBankDetails
            setBankDetails: unknown;
            // 858 obf: bootstrap.requestBankSearchReply
            requestBankSearchReply: unknown;
            // 858 obf: bootstrap.pinEnteredReply
            pinEnteredReply: unknown;
            // 858 obf: bootstrap.pinStatusReply
            pinStatusReply: unknown;
        }
    ): void {
        JavaScriptCommand.REQUEST_PROFANITY_FILTER_RESULT = {
            id: 1,
            execute: arg2.requestProfanityFilterResult,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.SET_LAST_JOINED_CHAT_REPLY = {
            id: 2,
            execute: arg1.setLastJoinedChatReply,
            params: [ScriptVarType.STRING]
        };
        JavaScriptCommand.IS_MUTED_REPLY = {
            id: 3,
            execute: arg0.isMutedReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.FRIEND_CHAT_NAME_REPLY = {
            id: 4,
            execute: arg2.friendChatNameReply,
            params: [ScriptVarType.STRING]
        };
        JavaScriptCommand.FRIEND_MIN_ENTER_RANK_REPLY = {
            id: 5,
            execute: arg2.friendMinEnterRankReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.FRIEND_MIN_TALK_RANK_REPLY = {
            id: 6,
            execute: arg2.friendMinTalkRankReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.FRINED_MIN_KICK_REPLY = {
            id: 7,
            execute: arg2.friendMinKickRankReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.GET_CLAN_STATUS = {
            id: 8,
            execute: arg0.getClanStatus,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.REQUEST_ALL_CHAT_FILTERS_REPLY = {
            id: 9,
            execute: arg2.requestAllChatFiltersReply,
            params: [ScriptVarType.INT, ScriptVarType.INT, ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_PRIVATE_CHAT_FILTER_REPLY = {
            id: 10,
            execute: arg2.requestPrivateChatFilterReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_FRIEND_CHAT_FILTER_REPLY = {
            id: 11,
            execute: arg2.requestFriendChatFilterReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_CLAN_CHAT_FILTER_REPLY = {
            id: 12,
            execute: arg2.requestClanChatFilterReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.GET_CHAT_CROWN_IMAGE_ID_REPLY = {
            id: 13,
            execute: arg0.getChatCrownImageIdReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_GE_SINGLE_SLOT_REPLY = {
            id: 14,
            execute: arg3.requestGESingleSlotReply,
            params: [
                ScriptVarType.INT,
                ScriptVarType.OBJ,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.BOOLEAN,
                ScriptVarType.OBJ,
                ScriptVarType.INT,
                ScriptVarType.OBJ,
                ScriptVarType.INT
            ]
        };
        JavaScriptCommand.GE_UPDATE_NOTIFICATION = {
            id: 15,
            execute: arg3.geUpdateNotification,
            params: [ScriptVarType.INT, ScriptVarType.INT, ScriptVarType.INT]
        };
        JavaScriptCommand.IS_TRADE_RESTRICTED_REPLY = {
            id: 16,
            execute: arg0.isTradeRestrictedReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.REQUEST_DDS_LIST_ITEM_REPLY = {
            id: 17,
            execute: arg4.requestDDsListItemReply,
            params: [
                ScriptVarType.INT,
                ScriptVarType.STRING,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.BOOLEAN,
                ScriptVarType.INT
            ]
        };
        JavaScriptCommand.REQUEST_DD_INFO_REPLY = {
            id: 18,
            execute: arg4.requestDDInfoReply,
            params: [
                ScriptVarType.BOOLEAN,
                ScriptVarType.INT,
                ScriptVarType.STRING,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.BOOLEAN,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING
            ]
        };
        JavaScriptCommand.REQUEST_BANK_TABS_REPLY = {
            id: 19,
            execute: arg5.requestBankTabsReply,
            params: [
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.INT,
                ScriptVarType.INT
            ]
        };
        JavaScriptCommand.REQUEST_BANK_SLOT_REPLY = {
            id: 20,
            execute: arg5.requestBankSlotReply,
            params: [
                ScriptVarType.INT,
                ScriptVarType.OBJ,
                ScriptVarType.STRING,
                ScriptVarType.INT,
                ScriptVarType.BOOLEAN,
                ScriptVarType.BOOLEAN,
                ScriptVarType.INT
            ]
        };
        JavaScriptCommand.SET_BANK_DETAILS = {
            id: 21,
            execute: arg5.setBankDetails,
            params: [ScriptVarType.INV, ScriptVarType.INT, ScriptVarType.INV]
        };
        JavaScriptCommand.REQUEST_BANK_SEARCH_REPLY = {
            id: 22,
            execute: arg5.requestBankSearchReply,
            params: [ScriptVarType.INT, ScriptVarType.OBJ, ScriptVarType.INT, ScriptVarType.INT]
        };
        JavaScriptCommand.GET_ITEM_DETAILS_REPLY = {
            id: 23,
            execute: arg3.getItemDetailsReply,
            params: [
                ScriptVarType.OBJ,
                ScriptVarType.STRING,
                ScriptVarType.STRING,
                ScriptVarType.INT,
                ScriptVarType.BOOLEAN,
                ScriptVarType.BOOLEAN,
                ScriptVarType.INT,
                ScriptVarType.BOOLEAN
            ]
        };
        JavaScriptCommand.MAKE_BUY_OFFER_REPLY = {
            id: 24,
            execute: arg3.makeBuyOfferReply,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.INT]
        };
        JavaScriptCommand.MAKE_SELL_OFFER_REPLY = {
            id: 25,
            execute: arg3.makeSellOfferReply,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.INT]
        };
        JavaScriptCommand.MESSAGE_REPLY = {
            id: 26,
            execute: arg3.messageReply,
            params: [ScriptVarType.INT, ScriptVarType.STRING]
        };
        JavaScriptCommand.ABORT_OFFER_REPLY = {
            id: 27,
            execute: arg3.abortOfferReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.COLLECT_SLOT_REPLY = {
            id: 28,
            execute: arg3.collectSlotReply,
            params: []
        };
        JavaScriptCommand.PIN_ENTERED_REPLY = {
            id: 29,
            execute: arg5.pinEnteredReply,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.STRING, ScriptVarType.INT, ScriptVarType.BOOLEAN, ScriptVarType.INT]
        };
        JavaScriptCommand.PIN_STATUS_REPLY = {
            id: 30,
            execute: arg5.pinStatusReply,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.INT, ScriptVarType.INT, ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_GE_HISTORY_REPLY = {
            id: 31,
            execute: arg3.requestGEHistoryReply,
            params: [
                ScriptVarType.OBJ,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.STRING,
                ScriptVarType.INT,
                ScriptVarType.BOOLEAN,
                ScriptVarType.OBJ,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.STRING,
                ScriptVarType.INT,
                ScriptVarType.BOOLEAN,
                ScriptVarType.OBJ,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.STRING,
                ScriptVarType.INT,
                ScriptVarType.BOOLEAN,
                ScriptVarType.OBJ,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.STRING,
                ScriptVarType.INT,
                ScriptVarType.BOOLEAN,
                ScriptVarType.OBJ,
                ScriptVarType.INT,
                ScriptVarType.INT,
                ScriptVarType.STRING,
                ScriptVarType.INT,
                ScriptVarType.BOOLEAN
            ]
        };
        JavaScriptCommand.REQUEST_GE_COMPLETED_TRANSACTION_COUNT_REPLY = {
            id: 32,
            execute: arg3.requestGECompletedTransactionCountReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.IS_2_FACTOR_AUTH_ENABLED_REPLY = {
            id: 33,
            execute: arg0.is2FactorAuthEnabledReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.IS_COMAPP_TRADING_ENABLED_REPLY = {
            id: 34,
            execute: arg0.isComappTradingEnabledReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.CAN_ACCESS_GE_BUY_SELL_REPLY = {
            id: 35,
            execute: arg0.canAccessGEBuySellReply,
            params: [ScriptVarType.BOOLEAN]
        };
    }

    // 858 obf: bootstrap.bfw._tvy
    static REQUEST_PROFANITY_FILTER_RESULT: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._tvz
    static SET_LAST_JOINED_CHAT_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twa
    static IS_MUTED_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twb
    static FRIEND_CHAT_NAME_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twc
    static FRIEND_MIN_ENTER_RANK_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twd
    static FRIEND_MIN_TALK_RANK_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twe
    static FRINED_MIN_KICK_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twg
    static GET_CLAN_STATUS: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twi
    static REQUEST_ALL_CHAT_FILTERS_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twk
    static REQUEST_PRIVATE_CHAT_FILTER_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twl
    static REQUEST_FRIEND_CHAT_FILTER_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twm
    static REQUEST_CLAN_CHAT_FILTER_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twn
    static GET_CHAT_CROWN_IMAGE_ID_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twp
    static REQUEST_GE_SINGLE_SLOT_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twq
    static GE_UPDATE_NOTIFICATION: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twr
    static IS_TRADE_RESTRICTED_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._tws
    static REQUEST_DDS_LIST_ITEM_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twt
    static REQUEST_DD_INFO_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twu
    static REQUEST_BANK_TABS_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twv
    static REQUEST_BANK_SLOT_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twx
    static SET_BANK_DETAILS: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._twz
    static REQUEST_BANK_SEARCH_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._txa
    static GET_ITEM_DETAILS_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._txc
    static MAKE_BUY_OFFER_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._txd
    static MAKE_SELL_OFFER_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._txe
    static MESSAGE_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._txg
    static ABORT_OFFER_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._txh
    static COLLECT_SLOT_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._txi
    static PIN_ENTERED_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._txj
    static PIN_STATUS_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._txl
    static REQUEST_GE_HISTORY_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._txp
    static REQUEST_GE_COMPLETED_TRANSACTION_COUNT_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._txq
    static IS_2_FACTOR_AUTH_ENABLED_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._txr
    static IS_COMAPP_TRADING_ENABLED_REPLY: { id: number; execute: unknown; params: unknown[] };

    // 858 obf: bootstrap.bfw._txs
    static CAN_ACCESS_GE_BUY_SELL_REPLY: { id: number; execute: unknown; params: unknown[] };
}
