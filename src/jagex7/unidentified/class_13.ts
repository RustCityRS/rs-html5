import { ActiveComponent } from '../game/runetek5/script/activepointers/ActiveComponent';

// 783 obf: bootstrap.ber
export interface class_13 {
    // 783 obf: bootstrap.ber._tq
    field_3039: null;
    // 783 obf: bootstrap.ber._ud
    field_3043: boolean;
    // 783 obf: bootstrap.ber._ts
    field_3010: unknown;
    // 783 obf: bootstrap.ber._tu
    intOperands: unknown;
    // 783 obf: bootstrap.ber._tw
    objectOperands: unknown;
    // 783 obf: bootstrap.ber._tp
    commandPointer: number;
    // 783 obf: bootstrap.ber._myl
    field_3040: unknown[];
    // 783 obf: bootstrap.ber._myn
    field_3041: unknown[];
    // 783 obf: bootstrap.ber._myo
    field_3042: unknown[];
    // 783 obf: bootstrap.ber.arraySize
    arraySize: Int32Array;
    // 783 obf: bootstrap.ber.arrayData
    arrayData: Int32Array[];
    // 783 obf: bootstrap.ber._uss
    field_822: Int32Array;
    // 783 obf: bootstrap.ber._tk
    field_823: number;
    // 783 obf: bootstrap.ber._usu
    field_824: unknown[];
    // 783 obf: bootstrap.ber._tn
    field_825: number;
    // 783 obf: bootstrap.ber._usv
    field_826: unknown[];
    // 783 obf: bootstrap.ber._usw
    field_827: number;
    // 783 obf: bootstrap.ber._ty
    field_3974: number;
    // 783 obf: bootstrap.ber._usx
    field_3975: unknown[];
    // 783 obf: bootstrap.ber._dwh
    field_3045: ActiveComponent;
    // 783 obf: bootstrap.ber._dwf
    field_3044: ActiveComponent;
    // 783 obf: bootstrap.ber._sze
    activeChatPhrase: null;
    // 783 obf: bootstrap.ber._ua
    field_4067: undefined;
    // 783 obf: bootstrap.ber._bcs
    field_4068: undefined;
    // 783 obf: bootstrap.ber._sn
    field_1695: undefined;
    // 783 obf: bootstrap.ber._sr
    field_4069: null;
    // 783 obf: bootstrap.ber._usy
    field_4070: null;
    // 783 obf: bootstrap.ber._sy
    field_4071: null;
    // 783 obf: bootstrap.ber._th
    field_3132: number;
    // 783 obf: bootstrap.ber._tf
    field_4072: undefined;
    // 783 obf: bootstrap.ber._usz
    field_3972: unknown[];
    // 783 obf: bootstrap.ber._utb
    field_3973: unknown[];
}

// 783 obf: bootstrap.ber

// 783 obf: bootstrap.ber.a
const method_5121 = function initializeClass705(
    this: class_13,
    arg0: unknown,
    arg1: {
        // 783 obf: bootstrap._wq
        method_2512: () => number;

        // 783 obf: bootstrap._wr
        method_2513: () => number;

        // 783 obf: bootstrap._wt
        method_2514: () => number;
    }
): void {
    this.field_3039 = null;
    this.field_3043 = false;
    this.field_3010 = null;
    this.intOperands = null;
    this.objectOperands = null;
    this.commandPointer = -1;
    this.field_3040 = new Array<unknown>(arg1.method_2512());
    this.field_3041 = new Array<unknown>(arg1.method_2513());
    this.field_3042 = new Array<unknown>(arg1.method_2514());
    this.arraySize = new Int32Array(5);
    this.arrayData = new Array<Int32Array>(5);
    this.field_822 = new Int32Array(1e3);
    this.field_823 = 0;
    this.field_824 = new Array<unknown>(1e3);
    this.field_825 = 0;
    this.field_826 = new Array<unknown>(1e3);
    this.field_827 = 0;
    this.field_3974 = 0;
    this.field_3975 = new Array<unknown>(50);
    this.field_3045 = new ActiveComponent({ field_1694: arg0 });
    this.field_3044 = new ActiveComponent({ field_1694: arg0 });
    this.activeChatPhrase = null;
    this.field_4067 = undefined;
    this.field_4068 = undefined;
    this.field_1695 = undefined;
    this.field_4069 = null;
    this.field_4070 = null;
    this.field_4071 = null;
    this.field_3132 = 0;
    this.field_4072 = undefined;
    this.field_3972 = new Array<unknown>(0);
    this.field_3973 = new Array<unknown>(0);
    for (let var1 = 0; var1 < this.arrayData.length; var1++) {
        this.arrayData[var1] = new Int32Array(5e3);
    }
} as {
    // 783 obf: bootstrap.ber.<init>
    new (
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._wq
            method_2512: () => number;

            // 783 obf: bootstrap._wr
            method_2513: () => number;

            // 783 obf: bootstrap._wt
            method_2514: () => number;
        }
    ): class_13;

    // 783 obf: bootstrap.ber.<init>
    (
        this: class_13,
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._wq
            method_2512: () => number;

            // 783 obf: bootstrap._wr
            method_2513: () => number;

            // 783 obf: bootstrap._wt
            method_2514: () => number;
        }
    ): void;
    // 783 mapped synthetic member
    prototype: object;
};

// 783 obf: bootstrap.ber
export const class_13 = (
    arg0: unknown,
    arg1: {
        // 783 obf: bootstrap._wq
        method_2512: () => number;

        // 783 obf: bootstrap._wr
        method_2513: () => number;

        // 783 obf: bootstrap._wt
        method_2514: () => number;
    }
) => {
    return new method_5121(arg0, arg1);
};
