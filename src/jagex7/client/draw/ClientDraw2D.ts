import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';

// 831 obf: bootstrap.bzd.b
// 831 obf: bootstrap.bzd
export class ClientDraw2D {
    // 831 obf: bootstrap.bzd.a
    static #field_7129: {
        // 831 obf: bootstrap._bh
        field_936: {
            field_1543: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    };

    // 831 obf: bootstrap.bzd.c
    static #field_7130: typeof ClientDraw2D;

    private constructor() {}

    // 831 obf: bootstrap.bzd._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bh
        field_936: {
            field_1543: typeof ClientDraw2D;
            getCanvasHeight: () => number;
        };
    }): void {
        ClientDraw2D.#field_7129 = arg0;
        ClientDraw2D.#field_7130 = ClientDraw2D.#field_7129.field_936.field_1543;
    }

    // 831 obf: bootstrap.bzd._lwa
    static method_1063(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_7129.field_936.field_1543.method_1063(
            arg0,
            ClientDraw2D.#field_7129.field_936.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 831 obf: bootstrap.bzd._lwc
    static method_1067(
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
        ClientDraw2D.#field_7129.field_936.field_1543.method_1067(
            arg0,
            ClientDraw2D.#field_7129.field_936.getCanvasHeight() - arg1 - arg3,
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

    // 831 obf: bootstrap.bzd._lwe
    static method_1068(arg0: unknown, arg1: number, arg2: unknown, arg3: number, arg4: unknown, arg5: unknown, arg6: unknown): void {
        ClientDraw2D.#field_7129.field_936.field_1543.method_1068(
            arg0,
            ClientDraw2D.#field_7129.field_936.getCanvasHeight() - arg1 - arg3,
            arg2,
            arg3,
            arg4,
            arg5,
            arg6
        );
    }

    // 831 obf: bootstrap.bzd._lwf
    static method_1069(arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_7129.field_936.field_1543.method_1069(
            arg0,
            ClientDraw2D.#field_7129.field_936.getCanvasHeight() - arg1 - arg2,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 831 obf: bootstrap.bzd._lwh
    static method_1070(arg0: unknown, arg1: number, arg2: unknown, arg3: unknown, arg4: unknown, arg5: unknown): void {
        ClientDraw2D.#field_7129.field_936.field_1543.method_1070(
            arg0,
            ClientDraw2D.#field_7129.field_936.getCanvasHeight() - arg1,
            arg2,
            arg3,
            arg4,
            arg5
        );
    }

    // 831 obf: bootstrap.bzd._oyo
    static method_1395(
        arg0: string,
        arg1: number,
        arg2: number,
        arg3: {
            // 831 obf: bootstrap._zi
            method_1385: () => unknown;
        },
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: number,
        arg8: unknown,
        arg9: unknown
    ): void {
        const var1 = arg3.method_1385();
        (
            FontRenderer.method_1395 as ((
                arg0: string,
                arg1: number,
                arg2: number,
                arg3: {
                    method_1385: () => { method_1386: () => unknown };
                    method_1387: () => unknown;
                    method_1388: (arg0: number) => unknown;
                    method_1389: (
                        arg0: number,
                        arg1: number
                    ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                    method_1390: (arg0: number) => { left: number; top: number };
                },
                arg4: number,
                arg5_2: typeof arg5,
                arg6: number,
                arg7: number,
                arg8_2: typeof arg8,
                arg9_2: typeof arg9
            ) => void) &
                typeof FontRenderer.method_1395
        )(
            arg0,
            arg1,
            ClientDraw2D.#field_7129.field_936.getCanvasHeight() - arg2,
            arg3 as {
                method_1385: () => { method_1386: () => unknown };
                method_1387: () => unknown;
                method_1388: (arg0: number) => unknown;
                method_1389: (
                    arg0: number,
                    arg1: number
                ) => { field_1094: unknown; field_1095: unknown; field_1096: unknown; field_1097: unknown };
                method_1390: (arg0: number) => { left: number; top: number };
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
