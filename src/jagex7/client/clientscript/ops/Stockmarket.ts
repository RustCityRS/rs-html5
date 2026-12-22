// 858 bootstrap.ou (module 624)
import { ClientScriptOpCode } from '../../../game/runetek5/script/ClientScriptOpCode';
import { StockmarketConstants } from '../../logic/stockmarket/StockmarketConstants';
export const Stockmarket = {} as { init: typeof d };
let a;
let b;
const d = function (g, e) {
    a = g;
    b = e;
};
Stockmarket.init = d;
ClientScriptOpCode._stockmarket_getoffertype.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = b.member9459(h, e).member8281();
};
ClientScriptOpCode._stockmarket_getofferitem.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = b.member9459(h, e).member8283();
};
ClientScriptOpCode._stockmarket_getofferprice.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = b.member9459(h, e).member8284();
};
ClientScriptOpCode._stockmarket_getoffercount.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = b.member9459(h, e).member8285();
};
ClientScriptOpCode._stockmarket_getoffercompletedcount.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = b.member9459(h, e).member8286();
};
ClientScriptOpCode._stockmarket_getoffercompletedgold.execute = function (state) {
    state.intStackPointer -= 2;
    const e = state.intStack[state.intStackPointer];
    const h = state.intStack[state.intStackPointer + 1];
    state.intStack[state.intStackPointer++] = b.member9459(h, e).member8287();
};
ClientScriptOpCode._stockmarket_isofferempty.execute = function (state) {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const i = state.intStack[state.intStackPointer + 1];
    const e = b.member9459(i, g).member8279();
    state.intStack[state.intStackPointer++] = e === StockmarketConstants.member9447 ? 1 : 0;
};
ClientScriptOpCode._stockmarket_isofferstable.execute = function (state) {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const i = state.intStack[state.intStackPointer + 1];
    const e = b.member9459(i, g).member8279();
    state.intStack[state.intStackPointer++] = e === StockmarketConstants.member9449 ? 1 : 0;
};
ClientScriptOpCode._stockmarket_isofferfinished.execute = function (state) {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const i = state.intStack[state.intStackPointer + 1];
    const e = b.member9459(i, g).member8279();
    state.intStack[state.intStackPointer++] = e === StockmarketConstants.member9452 ? 1 : 0;
};
ClientScriptOpCode._stockmarket_isofferadding.execute = function (state) {
    state.intStackPointer -= 2;
    const g = state.intStack[state.intStackPointer];
    const i = state.intStack[state.intStackPointer + 1];
    const e = b.member9459(i, g).member8279();
    state.intStack[state.intStackPointer++] = e === StockmarketConstants.member9448 ? 1 : 0;
};
