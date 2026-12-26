import type { LoadedClientScript, ScriptOperands } from '../../game/runetek5/script/ClientScript';
import { ActiveComponent } from '../../game/runetek5/script/activepointers/ActiveComponent';

// 858 obf: bootstrap.bgv
export interface ClientScriptState extends ScriptOperands {
    // 858 obf: bootstrap.bgv._ud
    script: LoadedClientScript | null;
    // 858 obf: bootstrap.bgv._un
    dotCommand: boolean;
    // 858 obf: bootstrap.bgv._ub
    commandPointer: number;
    // 858 obf: bootstrap.bgv._nss
    intLocals: number[];
    // 858 obf: bootstrap.bgv._nst
    stringLocals: unknown[];
    // 858 obf: bootstrap.bgv._nsv
    longLocals: unknown[];
    // 858 obf: bootstrap.bgv.arraySize
    arraySize: Int32Array;
    // 858 obf: bootstrap.bgv.arrayData
    arrayData: Int32Array[];
    // 858 obf: bootstrap.bgv._wgs
    intStack: Int32Array;
    // 858 obf: bootstrap.bgv._tu
    intStackPointer: number;
    // 858 obf: bootstrap.bgv._wgu
    objectStack: unknown[];
    // 858 obf: bootstrap.bgv._tv
    objectStackPointer: number;
    // 858 obf: bootstrap.bgv._wgw
    longStack: unknown[];
    // 858 obf: bootstrap.bgv._wgx
    longStackPointer: number;
    // 858 obf: bootstrap.bgv._uk
    gosubFrameCursor: number;
    // 858 obf: bootstrap.bgv._wgz
    gosubFrames: unknown[];
    // 858 obf: bootstrap.bgv._iez
    activeComponent: ActiveComponent;
    // 858 obf: bootstrap.bgv._iey
    dotActiveComponent: ActiveComponent;
    // 858 obf: bootstrap.bgv._ukb
    activeChatPhrase: null;
    // 858 obf: bootstrap.bgv._um
    activeClanSettings: undefined;
    // 858 obf: bootstrap.bgv._bde
    activeClanChannel: undefined;
    // 858 obf: bootstrap.bgv._sz
    field_1931: undefined;
    // 858 obf: bootstrap.bgv._te
    field_1932: null;
    // 858 obf: bootstrap.bgv._whb
    field_1933: null;
    // 858 obf: bootstrap.bgv._ti
    field_1934: null;
    // 858 obf: bootstrap.bgv._tq
    field_1914: number;
    // 858 obf: bootstrap.bgv._tn
    field_1935: undefined;
    // 858 obf: bootstrap.bgv._whd
    primaryVarDomains: unknown[];
    // 858 obf: bootstrap.bgv._whf
    secondaryVarDomains: unknown[];
}

// 858 obf: bootstrap.bgv

// 858 obf: bootstrap.bgv.a
const method_3752 = function initializeClientScriptState(
    this: ClientScriptState,
    arg0: unknown,
    arg1: {
        // 858 obf: bootstrap._xh
        getIntLocalCount: () => number;

        // 858 obf: bootstrap._xi
        getStringLocalCount: () => number;

        // 858 obf: bootstrap._xj
        getLongLocalCount: () => number;
    }
): void {
    this.script = null;
    this.dotCommand = false;
    this.instructions = null;
    this.intOperands = null;
    this.objectOperands = null;
    this.commandPointer = -1;
    this.intLocals = new Array<number>(arg1.getIntLocalCount());
    this.stringLocals = new Array<unknown>(arg1.getStringLocalCount());
    this.longLocals = new Array<unknown>(arg1.getLongLocalCount());
    this.arraySize = new Int32Array(5);
    this.arrayData = new Array<Int32Array>(5);
    this.intStack = new Int32Array(1e3);
    this.intStackPointer = 0;
    this.objectStack = new Array<unknown>(1e3);
    this.objectStackPointer = 0;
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
    this.field_1931 = undefined;
    this.field_1932 = null;
    this.field_1933 = null;
    this.field_1934 = null;
    this.field_1914 = 0;
    this.field_1935 = undefined;
    this.primaryVarDomains = new Array<unknown>(0);
    this.secondaryVarDomains = new Array<unknown>(0);
    for (let var1 = 0; var1 < this.arrayData.length; var1++) {
        this.arrayData[var1] = new Int32Array(5e3);
    }
} as {
    // 858 obf: bootstrap.bgv.<init>
    new (
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._xh
            getIntLocalCount: () => number;

            // 858 obf: bootstrap._xi
            getStringLocalCount: () => number;

            // 858 obf: bootstrap._xj
            getLongLocalCount: () => number;
        }
    ): ClientScriptState;

    // 858 obf: bootstrap.bgv.<init>
    (
        this: ClientScriptState,
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._xh
            getIntLocalCount: () => number;

            // 858 obf: bootstrap._xi
            getStringLocalCount: () => number;

            // 858 obf: bootstrap._xj
            getLongLocalCount: () => number;
        }
    ): void;
    // 858 mapped synthetic member
    prototype: object;
};

// 858 obf: bootstrap.bgv
export const ClientScriptState = (
    arg0: unknown,
    arg1: {
        // 858 obf: bootstrap._xh
        getIntLocalCount: () => number;

        // 858 obf: bootstrap._xi
        getStringLocalCount: () => number;

        // 858 obf: bootstrap._xj
        getLongLocalCount: () => number;
    }
) => {
    return new method_3752(arg0, arg1);
};
