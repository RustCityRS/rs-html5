import { ActiveComponent } from '../../game/runetek5/script/activepointers/ActiveComponent';

// 854 obf: bootstrap.bvg
export interface ClientScriptState {
    // 854 obf: bootstrap.bvg._tw
    field_3303: null;
    // 854 obf: bootstrap.bvg._uk
    dotCommand: boolean;
    // 854 obf: bootstrap.bvg._ty
    field_3294: unknown;
    // 854 obf: bootstrap.bvg._ua
    intOperands: unknown;
    // 854 obf: bootstrap.bvg._ud
    objectOperands: unknown;
    // 854 obf: bootstrap.bvg._tv
    commandPointer: number;
    // 854 obf: bootstrap.bvg._nsq
    field_3304: unknown[];
    // 854 obf: bootstrap.bvg._nss
    field_3305: unknown[];
    // 854 obf: bootstrap.bvg._nsu
    field_3306: unknown[];
    // 854 obf: bootstrap.bvg.arraySize
    arraySize: Int32Array;
    // 854 obf: bootstrap.bvg.arrayData
    arrayData: Int32Array[];
    // 854 obf: bootstrap.bvg._whq
    field_2643: Int32Array;
    // 854 obf: bootstrap.bvg._tp
    field_2644: number;
    // 854 obf: bootstrap.bvg._whs
    field_2645: unknown[];
    // 854 obf: bootstrap.bvg._tq
    field_2646: number;
    // 854 obf: bootstrap.bvg._whu
    longStack: unknown[];
    // 854 obf: bootstrap.bvg._whw
    longStackPointer: number;
    // 854 obf: bootstrap.bvg._uf
    gosubFrameCursor: number;
    // 854 obf: bootstrap.bvg._whx
    gosubFrames: unknown[];
    // 854 obf: bootstrap.bvg._ifa
    activeComponent: ActiveComponent;
    // 854 obf: bootstrap.bvg._iez
    dotActiveComponent: ActiveComponent;
    // 854 obf: bootstrap.bvg._ull
    activeChatPhrase: null;
    // 854 obf: bootstrap.bvg._uh
    activeClanSettings: undefined;
    // 854 obf: bootstrap.bvg._bcz
    activeClanChannel: undefined;
    // 854 obf: bootstrap.bvg._sv
    field_2930: undefined;
    // 854 obf: bootstrap.bvg._sz
    field_3307: null;
    // 854 obf: bootstrap.bvg._why
    field_3747: null;
    // 854 obf: bootstrap.bvg._te
    field_3308: null;
    // 854 obf: bootstrap.bvg._tj
    field_3330: number;
    // 854 obf: bootstrap.bvg._ti
    field_3748: undefined;
    // 854 obf: bootstrap.bvg._whz
    primaryVarDomains: unknown[];
    // 854 obf: bootstrap.bvg._wia
    secondaryVarDomains: unknown[];
}

// 854 obf: bootstrap.bvg

// 854 obf: bootstrap.bvg.a
const method_5054 = function initializeClientScriptState(
    this: ClientScriptState,
    arg0: unknown,
    arg1: {
        // 854 obf: bootstrap._xe
        method_2723: () => number;

        // 854 obf: bootstrap._xg
        method_2724: () => number;

        // 854 obf: bootstrap._xi
        method_2725: () => number;
    }
): void {
    this.field_3303 = null;
    this.dotCommand = false;
    this.field_3294 = null;
    this.intOperands = null;
    this.objectOperands = null;
    this.commandPointer = -1;
    this.field_3304 = new Array<unknown>(arg1.method_2723());
    this.field_3305 = new Array<unknown>(arg1.method_2724());
    this.field_3306 = new Array<unknown>(arg1.method_2725());
    this.arraySize = new Int32Array(5);
    this.arrayData = new Array<Int32Array>(5);
    this.field_2643 = new Int32Array(1e3);
    this.field_2644 = 0;
    this.field_2645 = new Array<unknown>(1e3);
    this.field_2646 = 0;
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
    this.field_2930 = undefined;
    this.field_3307 = null;
    this.field_3747 = null;
    this.field_3308 = null;
    this.field_3330 = 0;
    this.field_3748 = undefined;
    this.primaryVarDomains = new Array<unknown>(0);
    this.secondaryVarDomains = new Array<unknown>(0);
    for (let var1 = 0; var1 < this.arrayData.length; var1++) {
        this.arrayData[var1] = new Int32Array(5e3);
    }
} as {
    // 854 obf: bootstrap.bvg.<init>
    new (
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._xe
            method_2723: () => number;

            // 854 obf: bootstrap._xg
            method_2724: () => number;

            // 854 obf: bootstrap._xi
            method_2725: () => number;
        }
    ): ClientScriptState;

    // 854 obf: bootstrap.bvg.<init>
    (
        this: ClientScriptState,
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._xe
            method_2723: () => number;

            // 854 obf: bootstrap._xg
            method_2724: () => number;

            // 854 obf: bootstrap._xi
            method_2725: () => number;
        }
    ): void;
    // 854 mapped synthetic member
    prototype: object;
};

// 854 obf: bootstrap.bvg
export const ClientScriptState = (
    arg0: unknown,
    arg1: {
        // 854 obf: bootstrap._xe
        method_2723: () => number;

        // 854 obf: bootstrap._xg
        method_2724: () => number;

        // 854 obf: bootstrap._xi
        method_2725: () => number;
    }
) => {
    return new method_5054(arg0, arg1);
};
