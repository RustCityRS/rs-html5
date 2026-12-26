import type { Client } from '../../../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { StockmarketConstants } from '../../logic/stockmarket/StockmarketConstants';

// 858 obf: bootstrap.ou.a
let field_4547: typeof Client;
// 858 obf: bootstrap.ou.b
let field_4548: {
    // 858 obf: bootstrap._wxc
    method_2568(
        arg1: number,
        arg2: number
    ): {
        method_2064(): number;
        method_2066(): number;
        method_2068(): number;
        method_2069(): number;
        method_2070(): number;
        method_2071(): number;
        method_2072(): number;
    };
};

// 858 obf: bootstrap.ou.c
// 858 obf: bootstrap.ou
export const Stockmarket: {
    method_7(
        arg0: typeof Client,
        arg1: {
            // 858 obf: bootstrap._wxc
            method_2568(
                arg1: number,
                arg2: number
            ): {
                method_2064(): number;
                method_2066(): number;
                method_2068(): number;
                method_2069(): number;
                method_2070(): number;
                method_2071(): number;
                method_2072(): number;
            };
        }
    ): void;
} = {
    // 858 obf: bootstrap.ou.d
    // 858 obf: bootstrap.ou._bf
    method_7(
        arg0: typeof Client,
        arg1: {
            // 858 obf: bootstrap._wxc
            method_2568(
                arg1: number,
                arg2: number
            ): {
                method_2064(): number;
                method_2066(): number;
                method_2068(): number;
                method_2069(): number;
                method_2070(): number;
                method_2071(): number;
                method_2072(): number;
            };
        }
    ) {
        field_4547 = arg0;
        field_4548 = arg1;
    }
};

// 858 obf: bootstrap.bli._sow._bcc
ClientScriptOpCode._stockmarket_getoffertype.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = field_4548.method_2568(var2, var1).method_2066();
};

// 858 obf: bootstrap.bli._sox._bcc
ClientScriptOpCode._stockmarket_getofferitem.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = field_4548.method_2568(var2, var1).method_2068();
};

// 858 obf: bootstrap.bli._soz._bcc
ClientScriptOpCode._stockmarket_getofferprice.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = field_4548.method_2568(var2, var1).method_2069();
};

// 858 obf: bootstrap.bli._spb._bcc
ClientScriptOpCode._stockmarket_getoffercount.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = field_4548.method_2568(var2, var1).method_2070();
};

// 858 obf: bootstrap.bli._spc._bcc
ClientScriptOpCode._stockmarket_getoffercompletedcount.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = field_4548.method_2568(var2, var1).method_2071();
};

// 858 obf: bootstrap.bli._spe._bcc
ClientScriptOpCode._stockmarket_getoffercompletedgold.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    arg0.intStack[arg0.intStackPointer++] = field_4548.method_2568(var2, var1).method_2072();
};

// 858 obf: bootstrap.bli._spf._bcc
ClientScriptOpCode._stockmarket_isofferempty.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4548.method_2568(var2, var1).method_2064();
    arg0.intStack[arg0.intStackPointer++] = var3 === StockmarketConstants.field_2118 ? 1 : 0;
};

// 858 obf: bootstrap.bli._sph._bcc
ClientScriptOpCode._stockmarket_isofferstable.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4548.method_2568(var2, var1).method_2064();
    arg0.intStack[arg0.intStackPointer++] = var3 === StockmarketConstants.field_2120 ? 1 : 0;
};

// 858 obf: bootstrap.bli._spj._bcc
ClientScriptOpCode._stockmarket_isofferfinished.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4548.method_2568(var2, var1).method_2064();
    arg0.intStack[arg0.intStackPointer++] = var3 === StockmarketConstants.field_2123 ? 1 : 0;
};

// 858 obf: bootstrap.bli._spl._bcc
ClientScriptOpCode._stockmarket_isofferadding.execute = (arg0: ClientScriptState): void => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4548.method_2568(var2, var1).method_2064();
    arg0.intStack[arg0.intStackPointer++] = var3 === StockmarketConstants.field_2119 ? 1 : 0;
};
