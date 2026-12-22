// 858 bootstrap.bfw (module 639)
import { ScriptVarType } from '../../game/runetek5/config/vartype/ScriptVarType';
export class JavaScriptCommand {
    declare static REQUEST_PROFANITY_FILTER_RESULT: any;
    declare static SET_LAST_JOINED_CHAT_REPLY: any;
    declare static IS_MUTED_REPLY: any;
    declare static FRIEND_CHAT_NAME_REPLY: any;
    declare static FRIEND_MIN_ENTER_RANK_REPLY: any;
    declare static FRIEND_MIN_TALK_RANK_REPLY: any;
    declare static FRINED_MIN_KICK_REPLY: any;
    declare static GET_CLAN_STATUS: any;
    declare static REQUEST_ALL_CHAT_FILTERS_REPLY: any;
    declare static REQUEST_PRIVATE_CHAT_FILTER_REPLY: any;
    declare static REQUEST_FRIEND_CHAT_FILTER_REPLY: any;
    declare static REQUEST_CLAN_CHAT_FILTER_REPLY: any;
    declare static GET_CHAT_CROWN_IMAGE_ID_REPLY: any;
    declare static REQUEST_GE_SINGLE_SLOT_REPLY: any;
    declare static GE_UPDATE_NOTIFICATION: any;
    declare static IS_TRADE_RESTRICTED_REPLY: any;
    declare static REQUEST_DDS_LIST_ITEM_REPLY: any;
    declare static REQUEST_DD_INFO_REPLY: any;
    declare static REQUEST_BANK_TABS_REPLY: any;
    declare static REQUEST_BANK_SLOT_REPLY: any;
    declare static SET_BANK_DETAILS: any;
    declare static REQUEST_BANK_SEARCH_REPLY: any;
    declare static GET_ITEM_DETAILS_REPLY: any;
    declare static MAKE_BUY_OFFER_REPLY: any;
    declare static MAKE_SELL_OFFER_REPLY: any;
    declare static MESSAGE_REPLY: any;
    declare static ABORT_OFFER_REPLY: any;
    declare static COLLECT_SLOT_REPLY: any;
    declare static PIN_ENTERED_REPLY: any;
    declare static PIN_STATUS_REPLY: any;
    declare static REQUEST_GE_HISTORY_REPLY: any;
    declare static REQUEST_GE_COMPLETED_TRANSACTION_COUNT_REPLY: any;
    declare static IS_2_FACTOR_AUTH_ENABLED_REPLY: any;
    declare static IS_COMAPP_TRADING_ENABLED_REPLY: any;
    declare static CAN_ACCESS_GE_BUY_SELL_REPLY: any;
    static init(h, g, d, e, b, c) {
        JavaScriptCommand.REQUEST_PROFANITY_FILTER_RESULT = {
            id: 1,
            execute: d.requestProfanityFilterResult,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.SET_LAST_JOINED_CHAT_REPLY = {
            id: 2,
            execute: g.setLastJoinedChatReply,
            params: [ScriptVarType.STRING]
        };
        JavaScriptCommand.IS_MUTED_REPLY = {
            id: 3,
            execute: h.isMutedReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.FRIEND_CHAT_NAME_REPLY = {
            id: 4,
            execute: d.friendChatNameReply,
            params: [ScriptVarType.STRING]
        };
        JavaScriptCommand.FRIEND_MIN_ENTER_RANK_REPLY = {
            id: 5,
            execute: d.friendMinEnterRankReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.FRIEND_MIN_TALK_RANK_REPLY = {
            id: 6,
            execute: d.friendMinTalkRankReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.FRINED_MIN_KICK_REPLY = {
            id: 7,
            execute: d.friendMinKickRankReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.GET_CLAN_STATUS = {
            id: 8,
            execute: h.getClanStatus,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.REQUEST_ALL_CHAT_FILTERS_REPLY = {
            id: 9,
            execute: d.requestAllChatFiltersReply,
            params: [ScriptVarType.INT, ScriptVarType.INT, ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_PRIVATE_CHAT_FILTER_REPLY = {
            id: 10,
            execute: d.requestPrivateChatFilterReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_FRIEND_CHAT_FILTER_REPLY = {
            id: 11,
            execute: d.requestFriendChatFilterReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_CLAN_CHAT_FILTER_REPLY = {
            id: 12,
            execute: d.requestClanChatFilterReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.GET_CHAT_CROWN_IMAGE_ID_REPLY = {
            id: 13,
            execute: h.getChatCrownImageIdReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_GE_SINGLE_SLOT_REPLY = {
            id: 14,
            execute: e.requestGESingleSlotReply,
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
            execute: e.geUpdateNotification,
            params: [ScriptVarType.INT, ScriptVarType.INT, ScriptVarType.INT]
        };
        JavaScriptCommand.IS_TRADE_RESTRICTED_REPLY = {
            id: 16,
            execute: h.isTradeRestrictedReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.REQUEST_DDS_LIST_ITEM_REPLY = {
            id: 17,
            execute: b.requestDDsListItemReply,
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
            execute: b.requestDDInfoReply,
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
            execute: c.requestBankTabsReply,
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
            execute: c.requestBankSlotReply,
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
            execute: c.setBankDetails,
            params: [ScriptVarType.INV, ScriptVarType.INT, ScriptVarType.INV]
        };
        JavaScriptCommand.REQUEST_BANK_SEARCH_REPLY = {
            id: 22,
            execute: c.requestBankSearchReply,
            params: [ScriptVarType.INT, ScriptVarType.OBJ, ScriptVarType.INT, ScriptVarType.INT]
        };
        JavaScriptCommand.GET_ITEM_DETAILS_REPLY = {
            id: 23,
            execute: e.getItemDetailsReply,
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
            execute: e.makeBuyOfferReply,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.INT]
        };
        JavaScriptCommand.MAKE_SELL_OFFER_REPLY = {
            id: 25,
            execute: e.makeSellOfferReply,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.INT]
        };
        JavaScriptCommand.MESSAGE_REPLY = {
            id: 26,
            execute: e.messageReply,
            params: [ScriptVarType.INT, ScriptVarType.STRING]
        };
        JavaScriptCommand.ABORT_OFFER_REPLY = {
            id: 27,
            execute: e.abortOfferReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.COLLECT_SLOT_REPLY = {
            id: 28,
            execute: e.collectSlotReply,
            params: []
        };
        JavaScriptCommand.PIN_ENTERED_REPLY = {
            id: 29,
            execute: c.pinEnteredReply,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.STRING, ScriptVarType.INT, ScriptVarType.BOOLEAN, ScriptVarType.INT]
        };
        JavaScriptCommand.PIN_STATUS_REPLY = {
            id: 30,
            execute: c.pinStatusReply,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.INT, ScriptVarType.INT, ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_GE_HISTORY_REPLY = {
            id: 31,
            execute: e.requestGEHistoryReply,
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
            execute: e.requestGECompletedTransactionCountReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.IS_2_FACTOR_AUTH_ENABLED_REPLY = {
            id: 33,
            execute: h.is2FactorAuthEnabledReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.IS_COMAPP_TRADING_ENABLED_REPLY = {
            id: 34,
            execute: h.isComappTradingEnabledReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.CAN_ACCESS_GE_BUY_SELL_REPLY = {
            id: 35,
            execute: h.canAccessGEBuySellReply,
            params: [ScriptVarType.BOOLEAN]
        };
    }
}
