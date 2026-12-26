import type { Packet } from '../../../bytepacking/Packet';
import type { Client } from '../../../../Client';
import type { TransmissionManager } from '../../network/TransmissionManager';
import { StockmarketConstants } from './StockmarketConstants';
import { StockmarketListing } from './StockmarketListing';

// 858 obf: bootstrap.cba.b
let field_4841: {
    // 858 obf: bootstrap._cob
    transmissionManager: typeof TransmissionManager;
};
// 858 obf: bootstrap.cba.c
const field_4842 = new Array<unknown[]>(StockmarketConstants.field_2117);
for (let var1 = 0; var1 < StockmarketConstants.field_2117; var1++) {
    field_4842[var1] = new Array<undefined>(StockmarketConstants.field_2116);
}

// 858 obf: bootstrap.cba.e
// 858 obf: bootstrap.cba
export class StockmarketManager {
    private constructor() {}

    // 858 obf: bootstrap.cba._wxc
    static method_2568(arg0: number, arg1: number): unknown {
        return field_4842[arg0][arg1];
    }

    // 858 obf: bootstrap.cba.g
    // 858 obf: bootstrap.cba._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cob
        transmissionManager: typeof TransmissionManager;
    }): void {
        field_4841 = arg0;
    }

    // 858 obf: bootstrap.cba._cbq
    static changeMainState = (arg0?: unknown, arg1?: unknown): void => {
        for (let var1 = 0; var1 < field_4842.length; var1++) {
            for (let var2 = 0; var2 < field_4842[var1].length; var2++) {
                field_4842[var1][var2] = undefined;
            }
        }
    };

    // 858 obf: bootstrap.cba._bvf
    static updateData = (arg0: Packet): void => {
        const var1 = arg0.g1();
        const var2 = arg0.g1();
        if (arg0.g1() === 0) {
            field_4842[var1][var2] = new StockmarketListing({ field_1783: true });
        } else {
            arg0.setPos(arg0.getPos() - 1);
            field_4842[var1][var2] = new StockmarketListing({ data: arg0 });
        }
        field_4841.transmissionManager.method_2398();
    };
}
