import { ActiveComponent } from '../game/runetek5/script/activepointers/ActiveComponent';

// 780 obf: bootstrap.yw
export interface class_168 {
    // 780 obf: bootstrap.yw._tn
    field_3832: null;
    // 780 obf: bootstrap.yw._ug
    field_3836: boolean;
    // 780 obf: bootstrap.yw._tp
    field_3467: unknown;
    // 780 obf: bootstrap.yw._tv
    intOperands: unknown;
    // 780 obf: bootstrap.yw._ub
    objectOperands: unknown;
    // 780 obf: bootstrap.yw._tj
    commandPointer: number;
    // 780 obf: bootstrap.yw._mzj
    field_3833: unknown[];
    // 780 obf: bootstrap.yw._mzk
    field_3834: unknown[];
    // 780 obf: bootstrap.yw._mzl
    field_3835: unknown[];
    // 780 obf: bootstrap.yw.arraySize
    arraySize: Int32Array;
    // 780 obf: bootstrap.yw.arrayData
    arrayData: Int32Array[];
    // 780 obf: bootstrap.yw._uri
    field_1998: Int32Array;
    // 780 obf: bootstrap.yw._tg
    field_1999: number;
    // 780 obf: bootstrap.yw._urk
    field_2000: unknown[];
    // 780 obf: bootstrap.yw._ti
    field_2001: number;
    // 780 obf: bootstrap.yw._urn
    field_2002: unknown[];
    // 780 obf: bootstrap.yw._urp
    field_2003: number;
    // 780 obf: bootstrap.yw._ud
    field_3874: number;
    // 780 obf: bootstrap.yw._urr
    field_3875: unknown[];
    // 780 obf: bootstrap.yw._dxa
    field_3838: ActiveComponent;
    // 780 obf: bootstrap.yw._dwz
    field_3837: ActiveComponent;
    // 780 obf: bootstrap.yw._syj
    activeChatPhrase: null;
    // 780 obf: bootstrap.yw._uf
    field_3951: undefined;
    // 780 obf: bootstrap.yw._bdc
    field_3952: undefined;
    // 780 obf: bootstrap.yw._sk
    field_3540: undefined;
    // 780 obf: bootstrap.yw._sn
    field_3944: null;
    // 780 obf: bootstrap.yw._urt
    field_3953: null;
    // 780 obf: bootstrap.yw._su
    field_3945: null;
    // 780 obf: bootstrap.yw._td
    field_2992: number;
    // 780 obf: bootstrap.yw._ta
    field_3954: undefined;
    // 780 obf: bootstrap.yw._uru
    field_3872: unknown[];
    // 780 obf: bootstrap.yw._urv
    field_3873: unknown[];
}

// 780 obf: bootstrap.yw

// 780 obf: bootstrap.yw.a
const method_5020 = function initializeClass684(
    this: class_168,
    arg0: unknown,
    arg1: {
        // 780 obf: bootstrap._ww
        method_3135: () => number;

        // 780 obf: bootstrap._xb
        method_3136: () => number;

        // 780 obf: bootstrap._xf
        method_3137: () => number;
    }
): void {
    this.field_3832 = null;
    this.field_3836 = false;
    this.field_3467 = null;
    this.intOperands = null;
    this.objectOperands = null;
    this.commandPointer = -1;
    this.field_3833 = new Array<unknown>(arg1.method_3135());
    this.field_3834 = new Array<unknown>(arg1.method_3136());
    this.field_3835 = new Array<unknown>(arg1.method_3137());
    this.arraySize = new Int32Array(5);
    this.arrayData = new Array<Int32Array>(5);
    this.field_1998 = new Int32Array(1e3);
    this.field_1999 = 0;
    this.field_2000 = new Array<unknown>(1e3);
    this.field_2001 = 0;
    this.field_2002 = new Array<unknown>(1e3);
    this.field_2003 = 0;
    this.field_3874 = 0;
    this.field_3875 = new Array<unknown>(50);
    this.field_3838 = new ActiveComponent({ field_3094: arg0 });
    this.field_3837 = new ActiveComponent({ field_3094: arg0 });
    this.activeChatPhrase = null;
    this.field_3951 = undefined;
    this.field_3952 = undefined;
    this.field_3540 = undefined;
    this.field_3944 = null;
    this.field_3953 = null;
    this.field_3945 = null;
    this.field_2992 = 0;
    this.field_3954 = undefined;
    this.field_3872 = new Array<unknown>(0);
    this.field_3873 = new Array<unknown>(0);
    for (let var1 = 0; var1 < this.arrayData.length; var1++) {
        this.arrayData[var1] = new Int32Array(5e3);
    }
} as {
    // 780 obf: bootstrap.yw.<init>
    new (
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._ww
            method_3135: () => number;

            // 780 obf: bootstrap._xb
            method_3136: () => number;

            // 780 obf: bootstrap._xf
            method_3137: () => number;
        }
    ): class_168;

    // 780 obf: bootstrap.yw.<init>
    (
        this: class_168,
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._ww
            method_3135: () => number;

            // 780 obf: bootstrap._xb
            method_3136: () => number;

            // 780 obf: bootstrap._xf
            method_3137: () => number;
        }
    ): void;
    // 780 mapped synthetic member
    prototype: object;
};

// 780 obf: bootstrap.yw
export const class_168 = (
    arg0: unknown,
    arg1: {
        // 780 obf: bootstrap._ww
        method_3135: () => number;

        // 780 obf: bootstrap._xb
        method_3136: () => number;

        // 780 obf: bootstrap._xf
        method_3137: () => number;
    }
) => {
    return new method_5020(arg0, arg1);
};
