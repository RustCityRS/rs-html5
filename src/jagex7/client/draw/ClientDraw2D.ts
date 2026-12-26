import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';

// 855 obf: bootstrap.bcl.c
// 855 obf: bootstrap.bcl
export class ClientDraw2D {
    // 855 obf: bootstrap.bcl.b
    static #field_7025: {
        // 855 obf: bootstrap._bi
        field_129: {
            field_1107: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    };

    // 855 obf: bootstrap.bcl.a
    static #field_7026: typeof ClientDraw2D;

    private constructor() {}

    // 855 obf: bootstrap.bcl._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bi
        field_129: {
            field_1107: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    }): void {
        ClientDraw2D.#field_7025 = arg0;
        ClientDraw2D.#field_7026 = ClientDraw2D.#field_7025.field_129.field_1107;
    }

    // 855 obf: bootstrap.bcl._lvc
    static method_469(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_7025.field_129.field_1107.method_469(
            arg0,
            ClientDraw2D.#field_7025.field_129.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 855 obf: bootstrap.bcl._lve
    static method_473(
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
        ClientDraw2D.#field_7025.field_129.field_1107.method_473(
            arg0,
            ClientDraw2D.#field_7025.field_129.getCanvasHeight() - arg1 - arg3,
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

    // 855 obf: bootstrap.bcl._lvf
    static method_474(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown, arg6: unknown): void {
        ClientDraw2D.#field_7025.field_129.field_1107.method_474(
            arg0,
            ClientDraw2D.#field_7025.field_129.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5,
            arg6
        );
    }

    // 855 obf: bootstrap.bcl._lvg
    static method_475(arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_7025.field_129.field_1107.method_475(
            arg0,
            ClientDraw2D.#field_7025.field_129.getCanvasHeight() - arg1 - arg2,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 855 obf: bootstrap.bcl._lvh
    static method_476(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_7025.field_129.field_1107.method_476(
            arg0,
            ClientDraw2D.#field_7025.field_129.getCanvasHeight() - arg1,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 855 obf: bootstrap.bcl._ozf
    static method_1187(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 855 obf: bootstrap._yl
            method_1177: () => unknown;
        },
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: number,
        arg8: unknown,
        arg9: unknown
    ): void {
        const var1 = arg3.method_1177();
        (
            FontRenderer.method_1187 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1177: () => { method_1178: () => unknown };
                    method_1179: () => unknown;
                    method_1180: (arg0: number) => unknown;
                    method_1181: (
                        arg0: number,
                        arg1: number
                    ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                    method_1182: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5_2: typeof arg5,
                arg6: number,
                arg7: number,
                arg8_2: typeof arg8,
                arg9_2: typeof arg9
            ) => void) &
                typeof FontRenderer.method_1187
        )(
            arg0,
            arg1,
            ClientDraw2D.#field_7025.field_129.getCanvasHeight() - arg2,
            arg3 as {
                method_1177: () => { method_1178: () => unknown };
                method_1179: () => unknown;
                method_1180: (arg0: number) => unknown;
                method_1181: (
                    arg0: number,
                    arg1: number
                ) => { field_144: unknown; field_146: unknown; field_145: unknown; field_147: unknown };
                method_1182: (arg0: number) => { left: number; top: number };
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
