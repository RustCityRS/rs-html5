import { ActiveComponent } from '../../game/runetek5/script/activepointers/ActiveComponent';

// 789 obf: bootstrap.tu
export interface ClientScriptState {
    // 789 obf: bootstrap.tu._th
    field_3865: null;
    // 789 obf: bootstrap.tu._tv
    dotCommand: boolean;
    // 789 obf: bootstrap.tu._ti
    field_3869: unknown;
    // 789 obf: bootstrap.tu._tj
    intOperands: unknown;
    // 789 obf: bootstrap.tu._tn
    objectOperands: unknown;
    // 789 obf: bootstrap.tu._tg
    commandPointer: number;
    // 789 obf: bootstrap.tu._ngk
    field_3866: unknown[];
    // 789 obf: bootstrap.tu._ngl
    field_3867: unknown[];
    // 789 obf: bootstrap.tu._ngm
    field_3868: unknown[];
    // 789 obf: bootstrap.tu.arraySize
    arraySize: Int32Array;
    // 789 obf: bootstrap.tu.arrayData
    arrayData: Int32Array[];
    // 789 obf: bootstrap.tu._vew
    field_2153: Int32Array;
    // 789 obf: bootstrap.tu._td
    field_2154: number;
    // 789 obf: bootstrap.tu._vey
    field_2155: unknown[];
    // 789 obf: bootstrap.tu._tf
    field_2156: number;
    // 789 obf: bootstrap.tu._vfa
    longStack: unknown[];
    // 789 obf: bootstrap.tu._vfb
    longStackPointer: number;
    // 789 obf: bootstrap.tu._tq
    gosubFrameCursor: number;
    // 789 obf: bootstrap.tu._vfc
    gosubFrames: unknown[];
    // 789 obf: bootstrap.tu._dyk
    activeComponent: ActiveComponent;
    // 789 obf: bootstrap.tu._dyj
    dotActiveComponent: ActiveComponent;
    // 789 obf: bootstrap.tu._tjt
    activeChatPhrase: null;
    // 789 obf: bootstrap.tu._ts
    activeClanSettings: undefined;
    // 789 obf: bootstrap.tu._bcl
    field_4118: undefined;
    // 789 obf: bootstrap.tu._sk
    field_3814: undefined;
    // 789 obf: bootstrap.tu._sn
    field_4119: null;
    // 789 obf: bootstrap.tu._vfe
    field_4120: null;
    // 789 obf: bootstrap.tu._sr
    field_4121: null;
    // 789 obf: bootstrap.tu._sy
    field_3539: number;
    // 789 obf: bootstrap.tu._sx
    field_4122: undefined;
    // 789 obf: bootstrap.tu._vfg
    primaryVarDomains: unknown[];
    // 789 obf: bootstrap.tu._vfh
    secondaryVarDomains: unknown[];
}

// 789 obf: bootstrap.tu

// 789 obf: bootstrap.tu.a
const method_5122 = function initializeClientScriptState(
    this: ClientScriptState,
    arg0: unknown,
    arg1: {
        // 789 obf: bootstrap._wn
        method_3617: () => number;

        // 789 obf: bootstrap._wo
        method_3618: () => number;

        // 789 obf: bootstrap._wq
        method_3619: () => number;
    }
): void {
    this.field_3865 = null;
    this.dotCommand = false;
    this.field_3869 = null;
    this.intOperands = null;
    this.objectOperands = null;
    this.commandPointer = -1;
    this.field_3866 = new Array<unknown>(arg1.method_3617());
    this.field_3867 = new Array<unknown>(arg1.method_3618());
    this.field_3868 = new Array<unknown>(arg1.method_3619());
    this.arraySize = new Int32Array(5);
    this.arrayData = new Array<Int32Array>(5);
    this.field_2153 = new Int32Array(1e3);
    this.field_2154 = 0;
    this.field_2155 = new Array<unknown>(1e3);
    this.field_2156 = 0;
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
    this.field_4118 = undefined;
    this.field_3814 = undefined;
    this.field_4119 = null;
    this.field_4120 = null;
    this.field_4121 = null;
    this.field_3539 = 0;
    this.field_4122 = undefined;
    this.primaryVarDomains = new Array<unknown>(0);
    this.secondaryVarDomains = new Array<unknown>(0);
    for (let var1 = 0; var1 < this.arrayData.length; var1++) {
        this.arrayData[var1] = new Int32Array(5e3);
    }
} as {
    // 789 obf: bootstrap.tu.<init>
    new (
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._wn
            method_3617: () => number;

            // 789 obf: bootstrap._wo
            method_3618: () => number;

            // 789 obf: bootstrap._wq
            method_3619: () => number;
        }
    ): ClientScriptState;

    // 789 obf: bootstrap.tu.<init>
    (
        this: ClientScriptState,
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._wn
            method_3617: () => number;

            // 789 obf: bootstrap._wo
            method_3618: () => number;

            // 789 obf: bootstrap._wq
            method_3619: () => number;
        }
    ): void;
    // 789 mapped synthetic member
    prototype: object;
};

// 789 obf: bootstrap.tu
export const ClientScriptState = (
    arg0: unknown,
    arg1: {
        // 789 obf: bootstrap._wn
        method_3617: () => number;

        // 789 obf: bootstrap._wo
        method_3618: () => number;

        // 789 obf: bootstrap._wq
        method_3619: () => number;
    }
) => {
    return new method_5122(arg0, arg1);
};
