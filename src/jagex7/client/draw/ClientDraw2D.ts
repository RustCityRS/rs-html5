import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';

// 789 obf: bootstrap.wn.b
// 789 obf: bootstrap.wn
export class ClientDraw2D {
    // 789 obf: bootstrap.wn.a
    static #field_6127: {
        // 789 obf: bootstrap._bj
        field_259: {
            field_928: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    };

    // 789 obf: bootstrap.wn.c
    static #field_6128: typeof ClientDraw2D;

    private constructor() {}

    // 789 obf: bootstrap.wn._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bj
        field_259: {
            field_928: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    }): void {
        ClientDraw2D.#field_6127 = arg0;
        ClientDraw2D.#field_6128 = ClientDraw2D.#field_6127.field_259.field_928;
    }

    // 789 obf: bootstrap.wn._llm
    static method_1191(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_6127.field_259.field_928.method_1191(
            arg0,
            ClientDraw2D.#field_6127.field_259.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 789 obf: bootstrap.wn._lln
    static method_810(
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
        ClientDraw2D.#field_6127.field_259.field_928.method_810(
            arg0,
            ClientDraw2D.#field_6127.field_259.getCanvasHeight() - arg1 - arg3,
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

    // 789 obf: bootstrap.wn._llp
    static method_1195(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown, arg6: unknown): void {
        ClientDraw2D.#field_6127.field_259.field_928.method_1195(
            arg0,
            ClientDraw2D.#field_6127.field_259.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5,
            arg6
        );
    }

    // 789 obf: bootstrap.wn._llq
    static method_1196(arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_6127.field_259.field_928.method_1196(
            arg0,
            ClientDraw2D.#field_6127.field_259.getCanvasHeight() - arg1 - arg2,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 789 obf: bootstrap.wn._lls
    static method_811(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_6127.field_259.field_928.method_811(
            arg0,
            ClientDraw2D.#field_6127.field_259.getCanvasHeight() - arg1,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 789 obf: bootstrap.wn._ojy
    static method_823(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 789 obf: bootstrap._xw
            method_813: () => unknown;
        },
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: number,
        arg8: unknown,
        arg9: unknown
    ): void {
        const var1 = arg3.method_813();
        (
            FontRenderer.method_823 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_813: () => { method_814: () => unknown };
                    method_815: () => unknown;
                    method_816: (arg0: number) => unknown;
                    method_817: (
                        arg0: number,
                        arg1: number
                    ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                    method_818: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5_2: typeof arg5,
                arg6: number,
                arg7: number,
                arg8_2: typeof arg8,
                arg9_2: typeof arg9
            ) => void) &
                typeof FontRenderer.method_823
        )(
            arg0,
            arg1,
            ClientDraw2D.#field_6127.field_259.getCanvasHeight() - arg2,
            arg3 as {
                method_813: () => { method_814: () => unknown };
                method_815: () => unknown;
                method_816: (arg0: number) => unknown;
                method_817: (
                    arg0: number,
                    arg1: number
                ) => { field_319: unknown; field_321: unknown; field_320: unknown; field_322: unknown };
                method_818: (arg0: number) => { left: number; top: number };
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
