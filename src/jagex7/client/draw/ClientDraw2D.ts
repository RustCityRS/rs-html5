import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';

// 822 obf: bootstrap.gx.c
// 822 obf: bootstrap.gx
export class ClientDraw2D {
    // 822 obf: bootstrap.gx.b
    static #field_6344: {
        // 822 obf: bootstrap._bi
        field_236: {
            field_844: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    };

    // 822 obf: bootstrap.gx.a
    static #field_6345: typeof ClientDraw2D;

    private constructor() {}

    // 822 obf: bootstrap.gx._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bi
        field_236: {
            field_844: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    }): void {
        ClientDraw2D.#field_6344 = arg0;
        ClientDraw2D.#field_6345 = ClientDraw2D.#field_6344.field_236.field_844;
    }

    // 822 obf: bootstrap.gx._lqd
    static method_1206(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_6344.field_236.field_844.method_1206(
            arg0,
            ClientDraw2D.#field_6344.field_236.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 822 obf: bootstrap.gx._lqe
    static method_760(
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
        ClientDraw2D.#field_6344.field_236.field_844.method_760(
            arg0,
            ClientDraw2D.#field_6344.field_236.getCanvasHeight() - arg1 - arg3,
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

    // 822 obf: bootstrap.gx._lqf
    static method_1210(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown, arg6: unknown): void {
        ClientDraw2D.#field_6344.field_236.field_844.method_1210(
            arg0,
            ClientDraw2D.#field_6344.field_236.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5,
            arg6
        );
    }

    // 822 obf: bootstrap.gx._lqg
    static method_1211(arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_6344.field_236.field_844.method_1211(
            arg0,
            ClientDraw2D.#field_6344.field_236.getCanvasHeight() - arg1 - arg2,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 822 obf: bootstrap.gx._lqi
    static method_761(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_6344.field_236.field_844.method_761(
            arg0,
            ClientDraw2D.#field_6344.field_236.getCanvasHeight() - arg1,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 822 obf: bootstrap.gx._orf
    static method_773(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 822 obf: bootstrap._yn
            method_763: () => unknown;
        },
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: number,
        arg8: unknown,
        arg9: unknown
    ): void {
        const var1 = arg3.method_763();
        (
            FontRenderer.method_773 as ((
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
                typeof FontRenderer.method_773
        )(arg0, arg1, ClientDraw2D.#field_6344.field_236.getCanvasHeight() - arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9);
    }
}
