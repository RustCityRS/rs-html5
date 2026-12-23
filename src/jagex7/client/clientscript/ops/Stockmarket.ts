// 858 bootstrap.ou (module 624)
import { client } from '../ScriptContext';
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { StockmarketConstants } from '../../logic/stockmarket/StockmarketConstants';

ClientScriptOpCode._stockmarket_getoffertype.execute = (state) => {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = client.stockmarketManager.member9459(h, e).member8281();
};
ClientScriptOpCode._stockmarket_getofferitem.execute = (state) => {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = client.stockmarketManager.member9459(h, e).member8283();
};
ClientScriptOpCode._stockmarket_getofferprice.execute = (state) => {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = client.stockmarketManager.member9459(h, e).member8284();
};
ClientScriptOpCode._stockmarket_getoffercount.execute = (state) => {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = client.stockmarketManager.member9459(h, e).member8285();
};
ClientScriptOpCode._stockmarket_getoffercompletedcount.execute = (state) => {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = client.stockmarketManager.member9459(h, e).member8286();
};
ClientScriptOpCode._stockmarket_getoffercompletedgold.execute = (state) => {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = client.stockmarketManager.member9459(h, e).member8287();
};
ClientScriptOpCode._stockmarket_isofferempty.execute = (state) => {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const i = state.intStack[state.intStackPointer + 1];
    const e = client.stockmarketManager.member9459(i, g).member8279();
    state.intStack[state.intStackPointer++] = e === StockmarketConstants.member9447 ? 1 : 0;
};
ClientScriptOpCode._stockmarket_isofferstable.execute = (state) => {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const i = state.intStack[state.intStackPointer + 1];
    const e = client.stockmarketManager.member9459(i, g).member8279();
    state.intStack[state.intStackPointer++] = e === StockmarketConstants.member9449 ? 1 : 0;
};
ClientScriptOpCode._stockmarket_isofferfinished.execute = (state) => {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const i = state.intStack[state.intStackPointer + 1];
    const e = client.stockmarketManager.member9459(i, g).member8279();
    state.intStack[state.intStackPointer++] = e === StockmarketConstants.member9452 ? 1 : 0;
};
ClientScriptOpCode._stockmarket_isofferadding.execute = (state) => {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const i = state.intStack[state.intStackPointer + 1];
    const e = client.stockmarketManager.member9459(i, g).member8279();
    state.intStack[state.intStackPointer++] = e === StockmarketConstants.member9448 ? 1 : 0;
};
