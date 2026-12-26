import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';

// 783 obf: bootstrap.btw.c
// 783 obf: bootstrap.btw
export class ClientDraw2D {
    // 783 obf: bootstrap.btw.b
    static #field_6649: {
        // 783 obf: bootstrap._bh
        field_159: {
            field_215: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    };

    // 783 obf: bootstrap.btw.a
    static #field_6650: typeof ClientDraw2D;

    private constructor() {}

    // 783 obf: bootstrap.btw._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bh
        field_159: {
            field_215: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    }): void {
        ClientDraw2D.#field_6649 = arg0;
        ClientDraw2D.#field_6650 = ClientDraw2D.#field_6649.field_159.field_215;
    }

    // 783 obf: bootstrap.btw._lhb
    static method_35(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_6649.field_159.field_215.method_35(
            arg0,
            ClientDraw2D.#field_6649.field_159.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 783 obf: bootstrap.btw._lhc
    static method_769(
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
        ClientDraw2D.#field_6649.field_159.field_215.method_769(
            arg0,
            ClientDraw2D.#field_6649.field_159.getCanvasHeight() - arg1 - arg3,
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

    // 783 obf: bootstrap.btw._lhe
    static method_1465(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown, arg6: unknown): void {
        ClientDraw2D.#field_6649.field_159.field_215.method_1465(
            arg0,
            ClientDraw2D.#field_6649.field_159.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5,
            arg6
        );
    }

    // 783 obf: bootstrap.btw._lhf
    static method_1466(arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_6649.field_159.field_215.method_1466(
            arg0,
            ClientDraw2D.#field_6649.field_159.getCanvasHeight() - arg1 - arg2,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 783 obf: bootstrap.btw._lhg
    static method_770(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_6649.field_159.field_215.method_770(
            arg0,
            ClientDraw2D.#field_6649.field_159.getCanvasHeight() - arg1,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 783 obf: bootstrap.btw._odk
    static method_782(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 783 obf: bootstrap._yi
            method_772: () => unknown;
        },
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: number,
        arg8: unknown,
        arg9: unknown
    ): void {
        const var1 = arg3.method_772();
        (
            FontRenderer.method_782 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_772: () => { method_773: () => unknown };
                    method_774: () => unknown;
                    method_775: (arg0: number) => unknown;
                    method_776: (
                        arg0: number,
                        arg1: number
                    ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                    method_777: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5_2: typeof arg5,
                arg6: number,
                arg7: number,
                arg8_2: typeof arg8,
                arg9_2: typeof arg9
            ) => void) &
                typeof FontRenderer.method_782
        )(
            arg0,
            arg1,
            ClientDraw2D.#field_6649.field_159.getCanvasHeight() - arg2,
            arg3 as {
                method_772: () => { method_773: () => unknown };
                method_774: () => unknown;
                method_775: (arg0: number) => unknown;
                method_776: (
                    arg0: number,
                    arg1: number
                ) => { field_907: unknown; field_908: unknown; field_909: unknown; field_910: unknown };
                method_777: (arg0: number) => { left: number; top: number };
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
