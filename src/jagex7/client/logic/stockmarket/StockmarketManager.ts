import type { Packet } from '../../../bytepacking/Packet';
import type { TransmissionManager } from '../../network/TransmissionManager';
import { class_114 } from '../../../unidentified/class_114';
import { StockmarketConstants } from './StockmarketConstants';

// Candidate method: _bub = updateData

// 855 obf: bootstrap.bbx.b
let field_7028: {
    // 855 obf: bootstrap._cmt
    field_2489: typeof TransmissionManager;
};
// 855 obf: bootstrap.bbx.c
const field_7029 = new Array<unknown[]>(StockmarketConstants.field_3844);
for (let var1 = 0; var1 < StockmarketConstants.field_3844; var1++) {
    field_7029[var1] = new Array<undefined>(StockmarketConstants.field_3843);
}

// 855 obf: bootstrap.bbx.e
// 855 obf: bootstrap.bbx
export class StockmarketManager {
    private constructor() {}

    // 855 obf: bootstrap.bbx._wxr
    static method_3742(arg0: number, arg1: number): unknown {
        return field_7029[arg0][arg1];
    }

    // 855 obf: bootstrap.bbx.g
    // 855 obf: bootstrap.bbx._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cmt
        field_2489: typeof TransmissionManager;
    }): void {
        field_7028 = arg0;
    }

    // 855 obf: bootstrap.bbx._cag
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < field_7029.length; var1++) {
            for (let var2 = 0; var2 < field_7029[var1].length; var2++) {
                field_7029[var1][var2] = undefined;
            }
        }
    }

    // 855 obf: bootstrap.bbx._bub
    static method_1407(arg0: Packet): void {
        const var1 = arg0.g1();
        const var2 = arg0.g1();
        if (arg0.g1() === 0) {
            field_7029[var1][var2] = new class_114({ field_799: true });
        } else {
            arg0.setPos(arg0.getPos() - 1);
            field_7029[var1][var2] = new class_114({
                data: arg0
            });
        }
        field_7028.field_2489.method_3291();
    }
}
