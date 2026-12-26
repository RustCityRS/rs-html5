import { class_122 } from '../../unidentified/class_122';

// 854 obf: bootstrap.bln.a
// 854 obf: bootstrap.bln
export class JavascriptFunction {
    private constructor() {}

    // 854 obf: bootstrap.bln._isl
    static readonly field_3366: { id: number } = {
        // 854 obf: bootstrap.bln.id
        id: class_122.field_3353
    };

    // 854 obf: bootstrap.bln._isn
    static readonly field_3367: { id: number } = {
        // 854 obf: bootstrap.bln.id
        id: class_122.field_3354
    };

    // 854 obf: bootstrap.bln._isp
    static readonly field_3368: { id: number } = {
        // 854 obf: bootstrap.bln.id
        id: class_122.field_3355
    };

    // 854 obf: bootstrap.bln._isr
    static readonly field_3369: { id: number } = {
        // 854 obf: bootstrap.bln.id
        id: class_122.field_3356
    };

    // 854 obf: bootstrap.bln._ist
    static readonly field_3370: { id: number } = {
        // 854 obf: bootstrap.bln.id
        id: class_122.field_3357
    };

    // 854 obf: bootstrap.bln._isu
    static readonly field_3371: { id: number } = {
        // 854 obf: bootstrap.bln.id
        id: class_122.field_3358
    };

    // 854 obf: bootstrap.bln._isv
    static readonly field_3372: { id: number } = {
        // 854 obf: bootstrap.bln.id
        id: class_122.field_3359
    };

    // 854 obf: bootstrap.bln._isw
    static readonly field_3373: { id: number } = {
        // 854 obf: bootstrap.bln.id
        id: class_122.field_3360
    };

    // 854 obf: bootstrap.bln._isy
    static readonly field_3374: { id: number } = {
        // 854 obf: bootstrap.bln.id
        id: class_122.field_3361
    };

    // 854 obf: bootstrap.bln._isz
    static readonly field_3375: { id: number } = {
        // 854 obf: bootstrap.bln.id
        id: class_122.field_3362
    };

    // 854 obf: bootstrap.bln._ita
    static readonly field_3376: { id: unknown } = {
        // 854 obf: bootstrap.bln.id
        id: (class_122 as typeof class_122 & { field_3376: unknown }).field_3376
    };

    // 854 obf: bootstrap.bln._itc
    static readonly field_3377: { id: number } = {
        // 854 obf: bootstrap.bln.id
        id: class_122.field_3364
    };

    // 854 obf: bootstrap.bln._itd
    static readonly field_3378: { id: number } = {
        // 854 obf: bootstrap.bln.id
        id: class_122.field_3365
    };

    // 854 obf: bootstrap.bln._ite
    static method_2879(
        arg0: {
            // 854 obf: bootstrap.id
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
