import { ActiveComponent } from '../../game/runetek5/script/activepointers/ActiveComponent';

// 855 obf: bootstrap.qc
export interface ClientScriptState {
    // 855 obf: bootstrap.qc._ty
    field_3001: null;
    // 855 obf: bootstrap.qc._uj
    dotCommand: boolean;
    // 855 obf: bootstrap.qc._ub
    field_2979: unknown;
    // 855 obf: bootstrap.qc._ud
    intOperands: unknown;
    // 855 obf: bootstrap.qc._ue
    objectOperands: unknown;
    // 855 obf: bootstrap.qc._tw
    commandPointer: number;
    // 855 obf: bootstrap.qc._nsv
    field_3002: unknown[];
    // 855 obf: bootstrap.qc._nsx
    field_3003: unknown[];
    // 855 obf: bootstrap.qc._nsy
    field_3004: unknown[];
    // 855 obf: bootstrap.qc.arraySize
    arraySize: Int32Array;
    // 855 obf: bootstrap.qc.arrayData
    arrayData: Int32Array[];
    // 855 obf: bootstrap.qc._whe
    field_2758: Int32Array;
    // 855 obf: bootstrap.qc._tu
    field_2759: number;
    // 855 obf: bootstrap.qc._whf
    field_2760: unknown[];
    // 855 obf: bootstrap.qc._tv
    field_2761: number;
    // 855 obf: bootstrap.qc._whg
    longStack: unknown[];
    // 855 obf: bootstrap.qc._whh
    longStackPointer: number;
    // 855 obf: bootstrap.qc._ug
    gosubFrameCursor: number;
    // 855 obf: bootstrap.qc._whj
    gosubFrames: unknown[];
    // 855 obf: bootstrap.qc._ifg
    activeComponent: ActiveComponent;
    // 855 obf: bootstrap.qc._iff
    dotActiveComponent: ActiveComponent;
    // 855 obf: bootstrap.qc._ulp
    activeChatPhrase: null;
    // 855 obf: bootstrap.qc._uh
    activeClanSettings: undefined;
    // 855 obf: bootstrap.qc._bcs
    activeClanChannel: undefined;
    // 855 obf: bootstrap.qc._sx
    field_3005: undefined;
    // 855 obf: bootstrap.qc._ta
    field_3006: null;
    // 855 obf: bootstrap.qc._whk
    field_3007: null;
    // 855 obf: bootstrap.qc._tg
    field_3008: null;
    // 855 obf: bootstrap.qc._tq
    field_1616: number;
    // 855 obf: bootstrap.qc._tn
    field_3009: undefined;
    // 855 obf: bootstrap.qc._whl
    primaryVarDomains: unknown[];
    // 855 obf: bootstrap.qc._whm
    secondaryVarDomains: unknown[];
}

// 855 obf: bootstrap.qc

// 855 obf: bootstrap.qc.a
const method_4777 = function initializeClientScriptState(
    this: ClientScriptState,
    arg0: unknown,
    arg1: {
        // 855 obf: bootstrap._wv
        method_2764: () => number;

        // 855 obf: bootstrap._xb
        method_2765: () => number;

        // 855 obf: bootstrap._xe
        method_2766: () => number;
    }
): void {
    this.field_3001 = null;
    this.dotCommand = false;
    this.field_2979 = null;
    this.intOperands = null;
    this.objectOperands = null;
    this.commandPointer = -1;
    this.field_3002 = new Array<unknown>(arg1.method_2764());
    this.field_3003 = new Array<unknown>(arg1.method_2765());
    this.field_3004 = new Array<unknown>(arg1.method_2766());
    this.arraySize = new Int32Array(5);
    this.arrayData = new Array<Int32Array>(5);
    this.field_2758 = new Int32Array(1e3);
    this.field_2759 = 0;
    this.field_2760 = new Array<unknown>(1e3);
    this.field_2761 = 0;
    this.longStack = new Array<unknown>(1e3);
    this.longStackPointer = 0;
    this.gosubFrameCursor = 0;
    this.gosubFrames = new Array<unknown>(50);
    {
        this.activeComponent = new ActiveComponent({ interfaceManager: arg0 });
        this.dotActiveComponent = new ActiveComponent({ interfaceManager: arg0 });
    }
    this.activeChatPhrase = null;
    this.activeClanSettings = undefined;
    this.activeClanChannel = undefined;
    this.field_3005 = undefined;
    this.field_3006 = null;
    this.field_3007 = null;
    this.field_3008 = null;
    this.field_1616 = 0;
    this.field_3009 = undefined;
    this.primaryVarDomains = new Array<unknown>(0);
    this.secondaryVarDomains = new Array<unknown>(0);
    for (let var1 = 0; var1 < this.arrayData.length; var1++) {
        this.arrayData[var1] = new Int32Array(5e3);
    }
} as {
    // 855 obf: bootstrap.qc.<init>
    new (
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._wv
            method_2764: () => number;

            // 855 obf: bootstrap._xb
            method_2765: () => number;

            // 855 obf: bootstrap._xe
            method_2766: () => number;
        }
    ): ClientScriptState;

    // 855 obf: bootstrap.qc.<init>
    (
        this: ClientScriptState,
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._wv
            method_2764: () => number;

            // 855 obf: bootstrap._xb
            method_2765: () => number;

            // 855 obf: bootstrap._xe
            method_2766: () => number;
        }
    ): void;
    // 855 mapped synthetic member
    prototype: object;
};

// 855 obf: bootstrap.qc
export const ClientScriptState = (
    arg0: unknown,
    arg1: {
        // 855 obf: bootstrap._wv
        method_2764: () => number;

        // 855 obf: bootstrap._xb
        method_2765: () => number;

        // 855 obf: bootstrap._xe
        method_2766: () => number;
    }
) => {
    return new method_4777(arg0, arg1);
};
