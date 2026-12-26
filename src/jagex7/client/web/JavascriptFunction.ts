import { class_117 } from '../../unidentified/class_117';

// 822 obf: bootstrap.bea.a
// 822 obf: bootstrap.bea
export class JavascriptFunction {
    private constructor() {}

    // 822 obf: bootstrap.bea._iow
    static readonly field_2082: { id: number } = {
        // 822 obf: bootstrap.bea.id
        id: class_117.field_2069
    };

    // 822 obf: bootstrap.bea._iox
    static readonly field_2083: { id: number } = {
        // 822 obf: bootstrap.bea.id
        id: class_117.field_2070
    };

    // 822 obf: bootstrap.bea._ioy
    static readonly field_2084: { id: number } = {
        // 822 obf: bootstrap.bea.id
        id: class_117.field_2071
    };

    // 822 obf: bootstrap.bea._ioz
    static readonly field_2085: { id: number } = {
        // 822 obf: bootstrap.bea.id
        id: class_117.field_2072
    };

    // 822 obf: bootstrap.bea._ipb
    static readonly field_2086: { id: number } = {
        // 822 obf: bootstrap.bea.id
        id: class_117.field_2073
    };

    // 822 obf: bootstrap.bea._ipd
    static readonly field_2087: { id: number } = {
        // 822 obf: bootstrap.bea.id
        id: class_117.field_2074
    };

    // 822 obf: bootstrap.bea._ipe
    static readonly field_2088: { id: number } = {
        // 822 obf: bootstrap.bea.id
        id: class_117.field_2075
    };

    // 822 obf: bootstrap.bea._ipf
    static readonly field_2089: { id: number } = {
        // 822 obf: bootstrap.bea.id
        id: class_117.field_2076
    };

    // 822 obf: bootstrap.bea._iph
    static readonly field_2090: { id: number } = {
        // 822 obf: bootstrap.bea.id
        id: class_117.field_2077
    };

    // 822 obf: bootstrap.bea._ipj
    static readonly field_2091: { id: number } = {
        // 822 obf: bootstrap.bea.id
        id: class_117.field_2078
    };

    // 822 obf: bootstrap.bea._ipk
    static readonly field_2092: { id: unknown } = {
        // 822 obf: bootstrap.bea.id
        id: (class_117 as typeof class_117 & { field_2092: unknown }).field_2092
    };

    // 822 obf: bootstrap.bea._ipm
    static readonly field_2093: { id: number } = {
        // 822 obf: bootstrap.bea.id
        id: class_117.field_2080
    };

    // 822 obf: bootstrap.bea._ipo
    static readonly field_2094: { id: number } = {
        // 822 obf: bootstrap.bea.id
        id: class_117.field_2081
    };

    // 822 obf: bootstrap.bea._ipq
    static method_2038(
        arg0: {
            // 822 obf: bootstrap.id
            id: number;
        },
        arg1?: unknown
    ): boolean | null {
        const var1 = '_' + arg0.id;
        try {
            return (window as typeof window & Record<string, { apply: (arg0: unknown, arg1: unknown) => boolean }>)[var1].apply(
                undefined,
                arg1
            );
        } catch ($ex) {}
        return null;
    }
}
