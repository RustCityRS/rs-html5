import { JavascriptFunctionIDs } from './JavascriptFunctionIDs';

// 858 obf: bootstrap.bvo.a
// 858 obf: bootstrap.bvo
export class JavascriptFunction {
    private constructor() {}

    // 858 obf: bootstrap.bvo._isi
    static readonly field_2130: { id: number } = {
        // 858 obf: bootstrap.bvo.id
        id: JavascriptFunctionIDs.field_2093
    };

    // 858 obf: bootstrap.bvo._isk
    static readonly SET_LOGGED_IN_STATE_TRUE: { id: number } = {
        // 858 obf: bootstrap.bvo.id
        id: JavascriptFunctionIDs.field_2094
    };

    // 858 obf: bootstrap.bvo._isl
    static readonly field_2131: { id: number } = {
        // 858 obf: bootstrap.bvo.id
        id: JavascriptFunctionIDs.field_2095
    };

    // 858 obf: bootstrap.bvo._ism
    static readonly field_2132: { id: number } = {
        // 858 obf: bootstrap.bvo.id
        id: JavascriptFunctionIDs.field_2096
    };

    // 858 obf: bootstrap.bvo._iso
    static readonly field_2133: { id: number } = {
        // 858 obf: bootstrap.bvo.id
        id: JavascriptFunctionIDs.field_2097
    };

    // 858 obf: bootstrap.bvo._isq
    static readonly field_2134: { id: number } = {
        // 858 obf: bootstrap.bvo.id
        id: JavascriptFunctionIDs.field_2098
    };

    // 858 obf: bootstrap.bvo._isr
    static readonly field_2135: { id: number } = {
        // 858 obf: bootstrap.bvo.id
        id: JavascriptFunctionIDs.field_2099
    };

    // 858 obf: bootstrap.bvo._ist
    static readonly field_2136: { id: number } = {
        // 858 obf: bootstrap.bvo.id
        id: JavascriptFunctionIDs.field_2100
    };

    // 858 obf: bootstrap.bvo._isv
    static readonly field_2137: { id: number } = {
        // 858 obf: bootstrap.bvo.id
        id: JavascriptFunctionIDs.field_2101
    };

    // 858 obf: bootstrap.bvo._isx
    static readonly SOCIAL_NETWORK_LOGIN: { id: number } = {
        // 858 obf: bootstrap.bvo.id
        id: JavascriptFunctionIDs.field_2102
    };

    // 858 obf: bootstrap.bvo._isy
    static readonly field_2138: { id: unknown } = {
        // 858 obf: bootstrap.bvo.id
        id: (JavascriptFunctionIDs as typeof JavascriptFunctionIDs & { field_2138: unknown }).field_2138
    };

    // 858 obf: bootstrap.bvo._ita
    static readonly field_2139: { id: number } = {
        // 858 obf: bootstrap.bvo.id
        id: JavascriptFunctionIDs.field_2104
    };

    // 858 obf: bootstrap.bvo._itc
    static readonly field_2140: { id: number } = {
        // 858 obf: bootstrap.bvo.id
        id: JavascriptFunctionIDs.field_2105
    };

    // 858 obf: bootstrap.bvo._ite
    static method_2575(
        arg0: {
            // 858 obf: bootstrap.id
            id: number;
        },
        arg1?: unknown
    ): unknown {
        const var1 = '_' + arg0.id;
        try {
            return (window as typeof window & Record<string, { apply: (arg0: unknown, arg1: unknown) => unknown }>)[var1].apply(
                undefined,
                arg1
            );
        } catch ($ex) {}
        return null;
    }
}
