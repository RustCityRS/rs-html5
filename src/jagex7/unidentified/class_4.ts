import type { Client } from '../../Client';
import { ClientScriptOpCode, type ClientScriptState } from '../game/runetek5/script/ClientScriptOpCode';
import { StockmarketConstants } from '../client/logic/stockmarket/StockmarketConstants';

// 855 obf: bootstrap.bbv.a
let field_6494: typeof Client;
// 855 obf: bootstrap.bbv.d
let field_6495: {
    // 855 obf: bootstrap._wxr
    method_3742(
        arg1: number,
        arg2: number
    ): {
        method_458(): number;
        method_460(): number;
        method_462(): number;
        method_463(): number;
        method_464(): number;
        method_465(): number;
        method_466(): number;
    };
};

// 855 obf: bootstrap.bbv.b
// 855 obf: bootstrap.bbv
export const class_4: {
    method_1(
        arg0: typeof Client,
        arg1: {
            // 855 obf: bootstrap._wxr
            method_3742(
                arg1: number,
                arg2: number
            ): {
                method_458(): number;
                method_460(): number;
                method_462(): number;
                method_463(): number;
                method_464(): number;
                method_465(): number;
                method_466(): number;
            };
        }
    ): void;
} = {
    // 855 obf: bootstrap.bbv.c
    // 855 obf: bootstrap.bbv._bg
    method_1(
        arg0: typeof Client,
        arg1: {
            // 855 obf: bootstrap._wxr
            method_3742(
                arg1: number,
                arg2: number
            ): {
                method_458(): number;
                method_460(): number;
                method_462(): number;
                method_463(): number;
                method_464(): number;
                method_465(): number;
                method_466(): number;
            };
        }
    ) {
        field_6494 = arg0;
        field_6495 = arg1;
    }
};

// 855 obf: bootstrap.cbk._spy._bbz
ClientScriptOpCode._stockmarket_getoffertype.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = field_6495.method_3742(var2, var1).method_460();
};

// 855 obf: bootstrap.cbk._sqa._bbz
ClientScriptOpCode._stockmarket_getofferitem.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = field_6495.method_3742(var2, var1).method_462();
};

// 855 obf: bootstrap.cbk._sqb._bbz
ClientScriptOpCode._stockmarket_getofferprice.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = field_6495.method_3742(var2, var1).method_463();
};

// 855 obf: bootstrap.cbk._sqc._bbz
ClientScriptOpCode._stockmarket_getoffercount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = field_6495.method_3742(var2, var1).method_464();
};

// 855 obf: bootstrap.cbk._sqd._bbz
ClientScriptOpCode._stockmarket_getoffercompletedcount.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = field_6495.method_3742(var2, var1).method_465();
};

// 855 obf: bootstrap.cbk._sqf._bbz
ClientScriptOpCode._stockmarket_getoffercompletedgold.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    arg0.field_2758[arg0.field_2759++] = field_6495.method_3742(var2, var1).method_466();
};

// 855 obf: bootstrap.cbk._sqg._bbz
ClientScriptOpCode._stockmarket_isofferempty.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6495.method_3742(var2, var1).method_458();
    arg0.field_2758[arg0.field_2759++] = var3 === StockmarketConstants.field_3845 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._sqi._bbz
ClientScriptOpCode._stockmarket_isofferstable.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6495.method_3742(var2, var1).method_458();
    arg0.field_2758[arg0.field_2759++] = var3 === StockmarketConstants.field_3847 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._sqj._bbz
ClientScriptOpCode._stockmarket_isofferfinished.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6495.method_3742(var2, var1).method_458();
    arg0.field_2758[arg0.field_2759++] = var3 === StockmarketConstants.field_3850 ? 1 : 0;
};

// 855 obf: bootstrap.cbk._sql._bbz
ClientScriptOpCode._stockmarket_isofferadding.execute = (arg0: ClientScriptState): void => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6495.method_3742(var2, var1).method_458();
    arg0.field_2758[arg0.field_2759++] = var3 === StockmarketConstants.field_3846 ? 1 : 0;
};
