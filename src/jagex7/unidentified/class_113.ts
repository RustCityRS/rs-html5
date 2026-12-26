import type { Client } from '../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';
import { StockmarketConstants } from '../client/logic/stockmarket/StockmarketConstants';

// 854 obf: bootstrap.ut.a
let field_6485: typeof Client;
// 854 obf: bootstrap.ut.b
let field_6486: {
    // 854 obf: bootstrap._wxu
    method_3647(
        arg1: number,
        arg2: number
    ): {
        method_3282(): number;
        method_3284(): number;
        method_3286(): number;
        method_3287(): number;
        method_3288(): number;
        method_3289(): number;
        method_3290(): number;
    };
};

// 854 obf: bootstrap.ut.c
// 854 obf: bootstrap.ut
export const class_113: {
    method_1(
        arg0: typeof Client,
        arg1: {
            // 854 obf: bootstrap._wxu
            method_3647(
                arg1: number,
                arg2: number
            ): {
                method_3282(): number;
                method_3284(): number;
                method_3286(): number;
                method_3287(): number;
                method_3288(): number;
                method_3289(): number;
                method_3290(): number;
            };
        }
    ): void;
} = {
    // 854 obf: bootstrap.ut.d
    // 854 obf: bootstrap.ut._bg
    method_1(
        arg0: typeof Client,
        arg1: {
            // 854 obf: bootstrap._wxu
            method_3647(
                arg1: number,
                arg2: number
            ): {
                method_3282(): number;
                method_3284(): number;
                method_3286(): number;
                method_3287(): number;
                method_3288(): number;
                method_3289(): number;
                method_3290(): number;
            };
        }
    ) {
        field_6485 = arg0;
        field_6486 = arg1;
    }
};

// 854 obf: bootstrap.zv._sqc._bcb
ClientScriptOpCode._stockmarket_getoffertype.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = field_6486.method_3647(var2, var1).method_3284();
};

// 854 obf: bootstrap.zv._sqd._bcb
ClientScriptOpCode._stockmarket_getofferitem.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = field_6486.method_3647(var2, var1).method_3286();
};

// 854 obf: bootstrap.zv._sqf._bcb
ClientScriptOpCode._stockmarket_getofferprice.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = field_6486.method_3647(var2, var1).method_3287();
};

// 854 obf: bootstrap.zv._sqh._bcb
ClientScriptOpCode._stockmarket_getoffercount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = field_6486.method_3647(var2, var1).method_3288();
};

// 854 obf: bootstrap.zv._sqj._bcb
ClientScriptOpCode._stockmarket_getoffercompletedcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = field_6486.method_3647(var2, var1).method_3289();
};

// 854 obf: bootstrap.zv._sql._bcb
ClientScriptOpCode._stockmarket_getoffercompletedgold.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    arg0.field_2643[arg0.field_2644++] = field_6486.method_3647(var2, var1).method_3290();
};

// 854 obf: bootstrap.zv._sqm._bcb
ClientScriptOpCode._stockmarket_isofferempty.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6486.method_3647(var2, var1).method_3282();
    arg0.field_2643[arg0.field_2644++] = var3 === StockmarketConstants.field_3828 ? 1 : 0;
};

// 854 obf: bootstrap.zv._sqo._bcb
ClientScriptOpCode._stockmarket_isofferstable.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6486.method_3647(var2, var1).method_3282();
    arg0.field_2643[arg0.field_2644++] = var3 === StockmarketConstants.field_3830 ? 1 : 0;
};

// 854 obf: bootstrap.zv._sqp._bcb
ClientScriptOpCode._stockmarket_isofferfinished.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6486.method_3647(var2, var1).method_3282();
    arg0.field_2643[arg0.field_2644++] = var3 === StockmarketConstants.field_3833 ? 1 : 0;
};

// 854 obf: bootstrap.zv._sqr._bcb
ClientScriptOpCode._stockmarket_isofferadding.execute = (arg0: ClientScriptState): void => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6486.method_3647(var2, var1).method_3282();
    arg0.field_2643[arg0.field_2644++] = var3 === StockmarketConstants.field_3829 ? 1 : 0;
};
