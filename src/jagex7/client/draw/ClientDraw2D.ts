import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';

// 780 obf: bootstrap.bgi.c
// 780 obf: bootstrap.bgi
export class ClientDraw2D {
    // 780 obf: bootstrap.bgi.a
    static #field_6540: {
        // 780 obf: bootstrap._bk
        field_266: {
            field_927: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    };

    // 780 obf: bootstrap.bgi.b
    static #field_6541: typeof ClientDraw2D;

    private constructor() {}

    // 780 obf: bootstrap.bgi._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bk
        field_266: {
            field_927: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    }): void {
        ClientDraw2D.#field_6540 = arg0;
        ClientDraw2D.#field_6541 = ClientDraw2D.#field_6540.field_266.field_927;
    }

    // 780 obf: bootstrap.bgi._lhl
    static method_1217(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_6540.field_266.field_927.method_1217(
            arg0,
            ClientDraw2D.#field_6540.field_266.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 780 obf: bootstrap.bgi._lhm
    static method_226(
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
        ClientDraw2D.#field_6540.field_266.field_927.method_226(
            arg0,
            ClientDraw2D.#field_6540.field_266.getCanvasHeight() - arg1 - arg3,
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

    // 780 obf: bootstrap.bgi._lhn
    static method_1221(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown, arg6: unknown): void {
        ClientDraw2D.#field_6540.field_266.field_927.method_1221(
            arg0,
            ClientDraw2D.#field_6540.field_266.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5,
            arg6
        );
    }

    // 780 obf: bootstrap.bgi._lhp
    static method_1222(arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_6540.field_266.field_927.method_1222(
            arg0,
            ClientDraw2D.#field_6540.field_266.getCanvasHeight() - arg1 - arg2,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 780 obf: bootstrap.bgi._lhq
    static method_227(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_6540.field_266.field_927.method_227(
            arg0,
            ClientDraw2D.#field_6540.field_266.getCanvasHeight() - arg1,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 780 obf: bootstrap.bgi._oed
    static method_239(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 780 obf: bootstrap._yl
            method_229: () => unknown;
        },
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: number,
        arg8: unknown,
        arg9: unknown
    ): void {
        const var1 = arg3.method_229();
        (
            FontRenderer.method_239 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_229: () => { method_230: () => unknown };
                    method_231: () => unknown;
                    method_232: (arg0: number) => unknown;
                    method_233: (
                        arg0: number,
                        arg1: number
                    ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                    method_234: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5_2: typeof arg5,
                arg6: number,
                arg7: number,
                arg8_2: typeof arg8,
                arg9_2: typeof arg9
            ) => void) &
                typeof FontRenderer.method_239
        )(
            arg0,
            arg1,
            ClientDraw2D.#field_6540.field_266.getCanvasHeight() - arg2,
            arg3 as {
                method_229: () => { method_230: () => unknown };
                method_231: () => unknown;
                method_232: (arg0: number) => unknown;
                method_233: (
                    arg0: number,
                    arg1: number
                ) => { field_461: unknown; field_462: unknown; field_463: unknown; field_464: unknown };
                method_234: (arg0: number) => { left: number; top: number };
            },
            arg4,
            arg5,
            arg6,
            arg7,
            arg8,
            arg9
        );
    }
}
