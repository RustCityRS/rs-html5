import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';

// 858 obf: bootstrap.brg.c
// 858 obf: bootstrap.brg
export class ClientDraw2D {
    // 858 obf: bootstrap.brg.b
    static #field_4223: {
        // 858 obf: bootstrap._bg
        field_33: {
            field_930: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    };

    // 858 obf: bootstrap.brg.a
    static #field_4224: typeof ClientDraw2D;

    private constructor() {}

    // 858 obf: bootstrap.brg._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bg
        field_33: {
            field_930: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    }): void {
        ClientDraw2D.#field_4223 = arg0;
        ClientDraw2D.#field_4224 = ClientDraw2D.#field_4223.field_33.field_930;
    }

    // 858 obf: bootstrap.brg._luv
    static method_979(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_4223.field_33.field_930.method_979(
            arg0,
            ClientDraw2D.#field_4223.field_33.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 858 obf: bootstrap.brg._luw
    static method_880(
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
        ClientDraw2D.#field_4223.field_33.field_930.method_880(
            arg0,
            ClientDraw2D.#field_4223.field_33.getCanvasHeight() - arg1 - arg3,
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

    // 858 obf: bootstrap.brg._lux
    static method_983(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown, arg6: unknown): void {
        ClientDraw2D.#field_4223.field_33.field_930.method_983(
            arg0,
            ClientDraw2D.#field_4223.field_33.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5,
            arg6
        );
    }

    // 858 obf: bootstrap.brg._luy
    static method_984(arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_4223.field_33.field_930.method_984(
            arg0,
            ClientDraw2D.#field_4223.field_33.getCanvasHeight() - arg1 - arg2,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 858 obf: bootstrap.brg._luz
    static method_881(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_4223.field_33.field_930.method_881(
            arg0,
            ClientDraw2D.#field_4223.field_33.getCanvasHeight() - arg1,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 858 obf: bootstrap.brg._oyd
    static method_893(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 858 obf: bootstrap._yo
            method_883: () => unknown;
        },
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: number,
        arg8: unknown,
        arg9: unknown
    ): void {
        const var1 = arg3.method_883();
        (
            FontRenderer.method_893 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3_2: typeof arg3,
                arg4: number,
                arg5_2: typeof arg5,
                arg6: number,
                arg7: number,
                arg8_2: typeof arg8,
                arg9_2: typeof arg9
            ) => void) &
                typeof FontRenderer.method_893
        )(arg0, arg1, ClientDraw2D.#field_4223.field_33.getCanvasHeight() - arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
    }
}
