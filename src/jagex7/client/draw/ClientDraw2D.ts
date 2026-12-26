import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';

// 854 obf: bootstrap.pf.b
// 854 obf: bootstrap.pf
export class ClientDraw2D {
    // 854 obf: bootstrap.pf.a
    static #field_5507: {
        // 854 obf: bootstrap._bi
        field_261: {
            field_1369: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    };

    // 854 obf: bootstrap.pf.c
    static #field_5508: typeof ClientDraw2D;

    private constructor() {}

    // 854 obf: bootstrap.pf._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bi
        field_261: {
            field_1369: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    }): void {
        ClientDraw2D.#field_5507 = arg0;
        ClientDraw2D.#field_5508 = ClientDraw2D.#field_5507.field_261.field_1369;
    }

    // 854 obf: bootstrap.pf._lvi
    static method_1244(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_5507.field_261.field_1369.method_1244(
            arg0,
            ClientDraw2D.#field_5507.field_261.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 854 obf: bootstrap.pf._lvk
    static method_1248(
        arg0: unknown,
        arg1: number,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: unknown,
        arg10: unknown
    ): void {
        ClientDraw2D.#field_5507.field_261.field_1369.method_1248(
            arg0,
            ClientDraw2D.#field_5507.field_261.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5,
            arg6,
            arg7,
            arg8,
            arg9,
            arg10
        );
    }

    // 854 obf: bootstrap.pf._lvm
    static method_1249(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown, arg6: unknown): void {
        ClientDraw2D.#field_5507.field_261.field_1369.method_1249(
            arg0,
            ClientDraw2D.#field_5507.field_261.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5,
            arg6
        );
    }

    // 854 obf: bootstrap.pf._lvn
    static method_1250(arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_5507.field_261.field_1369.method_1250(
            arg0,
            ClientDraw2D.#field_5507.field_261.getCanvasHeight() - arg1 - arg2,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 854 obf: bootstrap.pf._lvo
    static method_1251(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_5507.field_261.field_1369.method_1251(
            arg0,
            ClientDraw2D.#field_5507.field_261.getCanvasHeight() - arg1,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 854 obf: bootstrap.pf._oya
    static method_1325(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 854 obf: bootstrap._yu
            method_1320: () => unknown;
        },
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: unknown,
        arg9: unknown
    ): void {
        const var1 = arg3.method_1320();
        (
            FontRenderer.method_1325 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3_2: typeof arg3,
                arg4_2: typeof arg4,
                arg5_2: typeof arg5,
                arg6_2: typeof arg6,
                arg7_2: typeof arg7,
                arg8_2: typeof arg8,
                arg9_2: typeof arg9
            ) => void) &
                typeof FontRenderer.method_1325
        )(arg0, arg1, ClientDraw2D.#field_5507.field_261.getCanvasHeight() - arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
    }
}
