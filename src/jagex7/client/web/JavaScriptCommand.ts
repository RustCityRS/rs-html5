// 858 bootstrap.bfw (module 639)
import type { PacketLong } from '../../bytepacking/Packet';
import { ScriptVarType } from '../../game/runetek5/config/vartype/ScriptVarType';

export type ScriptArgument = number | string | PacketLong;
type ScriptCallback = (args: ScriptArgument[]) => void;

export interface ScriptCommand {
    id: number;
    execute: ScriptCallback;
    params: ScriptVarType[];
}

interface AccountReplies {
    isMutedReply: ScriptCallback;
    getClanStatus: ScriptCallback;
    getChatCrownImageIdReply: ScriptCallback;
    isTradeRestrictedReply: ScriptCallback;
    is2FactorAuthEnabledReply: ScriptCallback;
    isComappTradingEnabledReply: ScriptCallback;
    canAccessGEBuySellReply: ScriptCallback;
}

interface SocialReplies {
    setLastJoinedChatReply: ScriptCallback;
}

interface ChatReplies {
    requestProfanityFilterResult: ScriptCallback;
    friendChatNameReply: ScriptCallback;
    friendMinEnterRankReply: ScriptCallback;
    friendMinTalkRankReply: ScriptCallback;
    friendMinKickRankReply: ScriptCallback;
    requestAllChatFiltersReply: ScriptCallback;
    requestPrivateChatFilterReply: ScriptCallback;
    requestFriendChatFilterReply: ScriptCallback;
    requestClanChatFilterReply: ScriptCallback;
}

interface ExchangeReplies {
    requestGESingleSlotReply: ScriptCallback;
    geUpdateNotification: ScriptCallback;
    getItemDetailsReply: ScriptCallback;
    makeBuyOfferReply: ScriptCallback;
    makeSellOfferReply: ScriptCallback;
    messageReply: ScriptCallback;
    abortOfferReply: ScriptCallback;
    collectSlotReply: ScriptCallback;
    requestGEHistoryReply: ScriptCallback;
    requestGECompletedTransactionCountReply: ScriptCallback;
}

interface DistractionReplies {
    requestDDsListItemReply: ScriptCallback;
    requestDDInfoReply: ScriptCallback;
}

interface BankReplies {
    requestBankTabsReply: ScriptCallback;
    requestBankSlotReply: ScriptCallback;
    setBankDetails: ScriptCallback;
    requestBankSearchReply: ScriptCallback;
    pinEnteredReply: ScriptCallback;
    pinStatusReply: ScriptCallback;
}

export class JavaScriptCommand {
    static REQUEST_PROFANITY_FILTER_RESULT: ScriptCommand;
    static SET_LAST_JOINED_CHAT_REPLY: ScriptCommand;
    static IS_MUTED_REPLY: ScriptCommand;
    static FRIEND_CHAT_NAME_REPLY: ScriptCommand;
    static FRIEND_MIN_ENTER_RANK_REPLY: ScriptCommand;
    static FRIEND_MIN_TALK_RANK_REPLY: ScriptCommand;
    static FRINED_MIN_KICK_REPLY: ScriptCommand;
    static GET_CLAN_STATUS: ScriptCommand;
    static REQUEST_ALL_CHAT_FILTERS_REPLY: ScriptCommand;
    static REQUEST_PRIVATE_CHAT_FILTER_REPLY: ScriptCommand;
    static REQUEST_FRIEND_CHAT_FILTER_REPLY: ScriptCommand;
    static REQUEST_CLAN_CHAT_FILTER_REPLY: ScriptCommand;
    static GET_CHAT_CROWN_IMAGE_ID_REPLY: ScriptCommand;
    static REQUEST_GE_SINGLE_SLOT_REPLY: ScriptCommand;
    static GE_UPDATE_NOTIFICATION: ScriptCommand;
    static IS_TRADE_RESTRICTED_REPLY: ScriptCommand;
    static REQUEST_DDS_LIST_ITEM_REPLY: ScriptCommand;
    static REQUEST_DD_INFO_REPLY: ScriptCommand;
    static REQUEST_BANK_TABS_REPLY: ScriptCommand;
    static REQUEST_BANK_SLOT_REPLY: ScriptCommand;
    static SET_BANK_DETAILS: ScriptCommand;
    static REQUEST_BANK_SEARCH_REPLY: ScriptCommand;
    static GET_ITEM_DETAILS_REPLY: ScriptCommand;
    static MAKE_BUY_OFFER_REPLY: ScriptCommand;
    static MAKE_SELL_OFFER_REPLY: ScriptCommand;
    static MESSAGE_REPLY: ScriptCommand;
    static ABORT_OFFER_REPLY: ScriptCommand;
    static COLLECT_SLOT_REPLY: ScriptCommand;
    static PIN_ENTERED_REPLY: ScriptCommand;
    static PIN_STATUS_REPLY: ScriptCommand;
    static REQUEST_GE_HISTORY_REPLY: ScriptCommand;
    static REQUEST_GE_COMPLETED_TRANSACTION_COUNT_REPLY: ScriptCommand;
    static IS_2_FACTOR_AUTH_ENABLED_REPLY: ScriptCommand;
    static IS_COMAPP_TRADING_ENABLED_REPLY: ScriptCommand;
    static CAN_ACCESS_GE_BUY_SELL_REPLY: ScriptCommand;

    static getByID(id: number): ScriptCommand | undefined {
        return Object.values(JavaScriptCommand).find((command: ScriptCommand | undefined) => command?.id === id);
    }

    static init(
        account: AccountReplies,
        social: SocialReplies,
        chat: ChatReplies,
        exchange: ExchangeReplies,
        distractions: DistractionReplies,
        bank: BankReplies
    ) {
        JavaScriptCommand.REQUEST_PROFANITY_FILTER_RESULT = {
            id: 1,
            execute: chat.requestProfanityFilterResult,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.SET_LAST_JOINED_CHAT_REPLY = {
            id: 2,
            execute: social.setLastJoinedChatReply,
            params: [ScriptVarType.STRING]
        };
        JavaScriptCommand.IS_MUTED_REPLY = {
            id: 3,
            execute: account.isMutedReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.FRIEND_CHAT_NAME_REPLY = {
            id: 4,
            execute: chat.friendChatNameReply,
            params: [ScriptVarType.STRING]
        };
        JavaScriptCommand.FRIEND_MIN_ENTER_RANK_REPLY = {
            id: 5,
            execute: chat.friendMinEnterRankReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.FRIEND_MIN_TALK_RANK_REPLY = {
            id: 6,
            execute: chat.friendMinTalkRankReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.FRINED_MIN_KICK_REPLY = {
            id: 7,
            execute: chat.friendMinKickRankReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.GET_CLAN_STATUS = {
            id: 8,
            execute: account.getClanStatus,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.REQUEST_ALL_CHAT_FILTERS_REPLY = {
            id: 9,
            execute: chat.requestAllChatFiltersReply,
            params: [ScriptVarType.INT, ScriptVarType.INT, ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_PRIVATE_CHAT_FILTER_REPLY = {
            id: 10,
            execute: chat.requestPrivateChatFilterReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_FRIEND_CHAT_FILTER_REPLY = {
            id: 11,
            execute: chat.requestFriendChatFilterReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_CLAN_CHAT_FILTER_REPLY = {
            id: 12,
            execute: chat.requestClanChatFilterReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.GET_CHAT_CROWN_IMAGE_ID_REPLY = {
            id: 13,
            execute: account.getChatCrownImageIdReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_GE_SINGLE_SLOT_REPLY = {
            id: 14,
            execute: exchange.requestGESingleSlotReply,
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
            execute: exchange.geUpdateNotification,
            params: [ScriptVarType.INT, ScriptVarType.INT, ScriptVarType.INT]
        };
        JavaScriptCommand.IS_TRADE_RESTRICTED_REPLY = {
            id: 16,
            execute: account.isTradeRestrictedReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.REQUEST_DDS_LIST_ITEM_REPLY = {
            id: 17,
            execute: distractions.requestDDsListItemReply,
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
            execute: distractions.requestDDInfoReply,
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
            execute: bank.requestBankTabsReply,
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
            execute: bank.requestBankSlotReply,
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
            execute: bank.setBankDetails,
            params: [ScriptVarType.INV, ScriptVarType.INT, ScriptVarType.INV]
        };
        JavaScriptCommand.REQUEST_BANK_SEARCH_REPLY = {
            id: 22,
            execute: bank.requestBankSearchReply,
            params: [ScriptVarType.INT, ScriptVarType.OBJ, ScriptVarType.INT, ScriptVarType.INT]
        };
        JavaScriptCommand.GET_ITEM_DETAILS_REPLY = {
            id: 23,
            execute: exchange.getItemDetailsReply,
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
            execute: exchange.makeBuyOfferReply,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.INT]
        };
        JavaScriptCommand.MAKE_SELL_OFFER_REPLY = {
            id: 25,
            execute: exchange.makeSellOfferReply,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.INT]
        };
        JavaScriptCommand.MESSAGE_REPLY = {
            id: 26,
            execute: exchange.messageReply,
            params: [ScriptVarType.INT, ScriptVarType.STRING]
        };
        JavaScriptCommand.ABORT_OFFER_REPLY = {
            id: 27,
            execute: exchange.abortOfferReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.COLLECT_SLOT_REPLY = {
            id: 28,
            execute: exchange.collectSlotReply,
            params: []
        };
        JavaScriptCommand.PIN_ENTERED_REPLY = {
            id: 29,
            execute: bank.pinEnteredReply,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.STRING, ScriptVarType.INT, ScriptVarType.BOOLEAN, ScriptVarType.INT]
        };
        JavaScriptCommand.PIN_STATUS_REPLY = {
            id: 30,
            execute: bank.pinStatusReply,
            params: [ScriptVarType.BOOLEAN, ScriptVarType.INT, ScriptVarType.INT, ScriptVarType.INT]
        };
        JavaScriptCommand.REQUEST_GE_HISTORY_REPLY = {
            id: 31,
            execute: exchange.requestGEHistoryReply,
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
            execute: exchange.requestGECompletedTransactionCountReply,
            params: [ScriptVarType.INT]
        };
        JavaScriptCommand.IS_2_FACTOR_AUTH_ENABLED_REPLY = {
            id: 33,
            execute: account.is2FactorAuthEnabledReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.IS_COMAPP_TRADING_ENABLED_REPLY = {
            id: 34,
            execute: account.isComappTradingEnabledReply,
            params: [ScriptVarType.BOOLEAN]
        };
        JavaScriptCommand.CAN_ACCESS_GE_BUY_SELL_REPLY = {
            id: 35,
            execute: account.canAccessGEBuySellReply,
            params: [ScriptVarType.BOOLEAN]
        };
    }
}
