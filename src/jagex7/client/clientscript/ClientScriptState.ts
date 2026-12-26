import { ActiveComponent } from '../../game/runetek5/script/activepointers/ActiveComponent';

// 831 obf: bootstrap.ep
export interface ClientScriptState {
    // 831 obf: bootstrap.ep._uk
    field_2723: null;
    // 831 obf: bootstrap.ep._uw
    dotCommand: boolean;
    // 831 obf: bootstrap.ep._ul
    field_2728: unknown;
    // 831 obf: bootstrap.ep._um
    intOperands: unknown;
    // 831 obf: bootstrap.ep._uo
    objectOperands: unknown;
    // 831 obf: bootstrap.ep._uj
    commandPointer: number;
    // 831 obf: bootstrap.ep._ntv
    field_2724: unknown[];
    // 831 obf: bootstrap.ep._ntw
    field_2725: unknown[];
    // 831 obf: bootstrap.ep._nty
    field_2726: unknown[];
    // 831 obf: bootstrap.ep.arraySize
    arraySize: Int32Array;
    // 831 obf: bootstrap.ep.arrayData
    arrayData: Int32Array[];
    // 831 obf: bootstrap.ep._weg
    field_639: Int32Array;
    // 831 obf: bootstrap.ep._uf
    field_640: number;
    // 831 obf: bootstrap.ep._wei
    field_641: unknown[];
    // 831 obf: bootstrap.ep._uh
    field_642: number;
    // 831 obf: bootstrap.ep._wek
    longStack: unknown[];
    // 831 obf: bootstrap.ep._wem
    longStackPointer: number;
    // 831 obf: bootstrap.ep._ur
    gosubFrameCursor: number;
    // 831 obf: bootstrap.ep._wen
    gosubFrames: unknown[];
    // 831 obf: bootstrap.ep._eav
    activeComponent: ActiveComponent;
    // 831 obf: bootstrap.ep._eau
    dotActiveComponent: ActiveComponent;
    // 831 obf: bootstrap.ep._uiy
    activeChatPhrase: null;
    // 831 obf: bootstrap.ep._ut
    activeClanSettings: undefined;
    // 831 obf: bootstrap.ep._bds
    activeClanChannel: undefined;
    // 831 obf: bootstrap.ep._th
    field_3417: undefined;
    // 831 obf: bootstrap.ep._tj
    field_3418: null;
    // 831 obf: bootstrap.ep._wep
    field_4221: null;
    // 831 obf: bootstrap.ep._tp
    field_3419: null;
    // 831 obf: bootstrap.ep._ub
    field_2814: number;
    // 831 obf: bootstrap.ep._ty
    field_4222: undefined;
    // 831 obf: bootstrap.ep._wer
    primaryVarDomains: unknown[];
    // 831 obf: bootstrap.ep._wet
    secondaryVarDomains: unknown[];
}

// 831 obf: bootstrap.ep

// 831 obf: bootstrap.ep.a
const method_5125 = function initializeClientScriptState(
    this: ClientScriptState,
    arg0: unknown,
    arg1: {
        // 831 obf: bootstrap._xq
        method_2165: () => number;

        // 831 obf: bootstrap._xr
        method_2166: () => number;

        // 831 obf: bootstrap._xs
        method_2167: () => number;
    }
): void {
    this.field_2723 = null;
    this.dotCommand = false;
    this.field_2728 = null;
    this.intOperands = null;
    this.objectOperands = null;
    this.commandPointer = -1;
    this.field_2724 = new Array<unknown>(arg1.method_2165());
    this.field_2725 = new Array<unknown>(arg1.method_2166());
    this.field_2726 = new Array<unknown>(arg1.method_2167());
    this.arraySize = new Int32Array(5);
    this.arrayData = new Array<Int32Array>(5);
    this.field_639 = new Int32Array(1e3);
    this.field_640 = 0;
    this.field_641 = new Array<unknown>(1e3);
    this.field_642 = 0;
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
    this.field_3417 = undefined;
    this.field_3418 = null;
    this.field_4221 = null;
    this.field_3419 = null;
    this.field_2814 = 0;
    this.field_4222 = undefined;
    this.primaryVarDomains = new Array<unknown>(0);
    this.secondaryVarDomains = new Array<unknown>(0);
    for (let var1 = 0; var1 < this.arrayData.length; var1++) {
        this.arrayData[var1] = new Int32Array(5e3);
    }
} as {
    // 831 obf: bootstrap.ep.<init>
    new (
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._xq
            method_2165: () => number;

            // 831 obf: bootstrap._xr
            method_2166: () => number;

            // 831 obf: bootstrap._xs
            method_2167: () => number;
        }
    ): ClientScriptState;

    // 831 obf: bootstrap.ep.<init>
    (
        this: ClientScriptState,
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._xq
            method_2165: () => number;

            // 831 obf: bootstrap._xr
            method_2166: () => number;

            // 831 obf: bootstrap._xs
            method_2167: () => number;
        }
    ): void;
    // 831 mapped synthetic member
    prototype: object;
};

// 831 obf: bootstrap.ep
export const ClientScriptState = (
    arg0: unknown,
    arg1: {
        // 831 obf: bootstrap._xq
        method_2165: () => number;

        // 831 obf: bootstrap._xr
        method_2166: () => number;

        // 831 obf: bootstrap._xs
        method_2167: () => number;
    }
) => {
    return new method_5125(arg0, arg1);
};
