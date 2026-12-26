import { ActiveComponent } from '../../game/runetek5/script/activepointers/ActiveComponent';

// 822 obf: bootstrap.pz
export interface ClientScriptState {
    // 822 obf: bootstrap.pz._tq
    field_3734: null;
    // 822 obf: bootstrap.pz._ud
    dotCommand: boolean;
    // 822 obf: bootstrap.pz._ts
    field_3724: unknown;
    // 822 obf: bootstrap.pz._tu
    intOperands: unknown;
    // 822 obf: bootstrap.pz._tv
    objectOperands: unknown;
    // 822 obf: bootstrap.pz._tn
    commandPointer: number;
    // 822 obf: bootstrap.pz._nnu
    field_3735: unknown[];
    // 822 obf: bootstrap.pz._nnv
    field_3736: unknown[];
    // 822 obf: bootstrap.pz._nnw
    field_3737: unknown[];
    // 822 obf: bootstrap.pz.arraySize
    arraySize: Int32Array;
    // 822 obf: bootstrap.pz.arrayData
    arrayData: Int32Array[];
    // 822 obf: bootstrap.pz._vue
    field_2679: Int32Array;
    // 822 obf: bootstrap.pz._ti
    field_2680: number;
    // 822 obf: bootstrap.pz._vuf
    field_2681: unknown[];
    // 822 obf: bootstrap.pz._tj
    field_2682: number;
    // 822 obf: bootstrap.pz._vuh
    longStack: unknown[];
    // 822 obf: bootstrap.pz._vui
    longStackPointer: number;
    // 822 obf: bootstrap.pz._ty
    gosubFrameCursor: number;
    // 822 obf: bootstrap.pz._vuj
    gosubFrames: unknown[];
    // 822 obf: bootstrap.pz._eap
    activeComponent: ActiveComponent;
    // 822 obf: bootstrap.pz._ean
    dotActiveComponent: ActiveComponent;
    // 822 obf: bootstrap.pz._tyi
    activeChatPhrase: null;
    // 822 obf: bootstrap.pz._ub
    activeClanSettings: undefined;
    // 822 obf: bootstrap.pz._bdh
    activeClanChannel: undefined;
    // 822 obf: bootstrap.pz._sm
    field_3723: undefined;
    // 822 obf: bootstrap.pz._su
    field_3852: null;
    // 822 obf: bootstrap.pz._vul
    field_3853: null;
    // 822 obf: bootstrap.pz._tc
    field_3854: null;
    // 822 obf: bootstrap.pz._tg
    field_3405: number;
    // 822 obf: bootstrap.pz._tf
    field_3855: undefined;
    // 822 obf: bootstrap.pz._vun
    primaryVarDomains: unknown[];
    // 822 obf: bootstrap.pz._vup
    secondaryVarDomains: unknown[];
}

// 822 obf: bootstrap.pz

// 822 obf: bootstrap.pz.a
const method_5025 = function initializeClientScriptState(
    this: ClientScriptState,
    arg0: unknown,
    arg1: {
        // 822 obf: bootstrap._wu
        method_3655: () => number;

        // 822 obf: bootstrap._ww
        method_3656: () => number;

        // 822 obf: bootstrap._xe
        method_3657: () => number;
    }
): void {
    this.field_3734 = null;
    this.dotCommand = false;
    this.field_3724 = null;
    this.intOperands = null;
    this.objectOperands = null;
    this.commandPointer = -1;
    this.field_3735 = new Array<unknown>(arg1.method_3655());
    this.field_3736 = new Array<unknown>(arg1.method_3656());
    this.field_3737 = new Array<unknown>(arg1.method_3657());
    this.arraySize = new Int32Array(5);
    this.arrayData = new Array<Int32Array>(5);
    this.field_2679 = new Int32Array(1e3);
    this.field_2680 = 0;
    this.field_2681 = new Array<unknown>(1e3);
    this.field_2682 = 0;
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
    this.field_3723 = undefined;
    this.field_3852 = null;
    this.field_3853 = null;
    this.field_3854 = null;
    this.field_3405 = 0;
    this.field_3855 = undefined;
    this.primaryVarDomains = new Array<unknown>(0);
    this.secondaryVarDomains = new Array<unknown>(0);
    for (let var1 = 0; var1 < this.arrayData.length; var1++) {
        this.arrayData[var1] = new Int32Array(5e3);
    }
} as {
    // 822 obf: bootstrap.pz.<init>
    new (
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._wu
            method_3655: () => number;

            // 822 obf: bootstrap._ww
            method_3656: () => number;

            // 822 obf: bootstrap._xe
            method_3657: () => number;
        }
    ): ClientScriptState;

    // 822 obf: bootstrap.pz.<init>
    (
        this: ClientScriptState,
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._wu
            method_3655: () => number;

            // 822 obf: bootstrap._ww
            method_3656: () => number;

            // 822 obf: bootstrap._xe
            method_3657: () => number;
        }
    ): void;
    // 822 mapped synthetic member
    prototype: object;
};

// 822 obf: bootstrap.pz
export const ClientScriptState = (
    arg0: unknown,
    arg1: {
        // 822 obf: bootstrap._wu
        method_3655: () => number;

        // 822 obf: bootstrap._ww
        method_3656: () => number;

        // 822 obf: bootstrap._xe
        method_3657: () => number;
    }
) => {
    return new method_5025(arg0, arg1);
};
