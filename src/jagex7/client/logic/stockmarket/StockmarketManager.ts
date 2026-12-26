import type { Packet } from '../../../bytepacking/Packet';
import type { TransmissionManager } from '../../network/TransmissionManager';
import { class_21 } from '../../../unidentified/class_21';
import { StockmarketConstants } from './StockmarketConstants';

// Candidate method: _bur = updateData

// 854 obf: bootstrap.lv.b
let field_7069: {
    // 854 obf: bootstrap._cno
    field_3351: typeof TransmissionManager;
};
// 854 obf: bootstrap.lv.c
const field_7070 = new Array<unknown[]>(StockmarketConstants.field_3827);
for (let var1 = 0; var1 < StockmarketConstants.field_3827; var1++) {
    field_7070[var1] = new Array<undefined>(StockmarketConstants.field_3826);
}

// 854 obf: bootstrap.lv.d
// 854 obf: bootstrap.lv
export class StockmarketManager {
    private constructor() {}

    // 854 obf: bootstrap.lv._wxu
    static method_3647(arg0: number, arg1: number): unknown {
        return field_7070[arg0][arg1];
    }

    // 854 obf: bootstrap.lv.e
    // 854 obf: bootstrap.lv._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cno
        field_3351: typeof TransmissionManager;
    }): void {
        field_7069 = arg0;
    }

    // 854 obf: bootstrap.lv._cau
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        for (let var1 = 0; var1 < field_7070.length; var1++) {
            for (let var2 = 0; var2 < field_7070[var1].length; var2++) {
                field_7070[var1][var2] = undefined;
            }
        }
    }

    // 854 obf: bootstrap.lv._bur
    static method_1047(arg0: Packet): void {
        const var1 = arg0.g1();
        const var2 = arg0.g1();
        if (arg0.g1() === 0) {
            field_7070[var1][var2] = new class_21({ field_3582: true });
        } else {
            arg0.setPos(arg0.getPos() - 1);
            field_7070[var1][var2] = new class_21({
                data: arg0
            });
        }
        field_7069.field_3351.method_3360();
    }
}
