// 858 obf: bootstrap.mv.a
// 858 obf: bootstrap.mv
export const ClientDebugOverlay_Layer = function method_3782(arg0: {
    // 858 obf: bootstrap._dyi
    drawComponent: (arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown) => void;

    // 858 obf: bootstrap._bw
    method_1463: () => boolean;

    // 858 obf: bootstrap._hoq
    updateContent: (
        arg0: unknown,
        arg1: { debugOverlay: { setPos: (arg0: unknown, arg1: unknown) => void } },
        arg2: number,
        arg3: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown,
        arg7?: unknown,
        arg8?: unknown,
        arg9?: unknown,
        arg10?: unknown,
        arg11?: unknown,
        arg12?: unknown,
        arg13?: unknown
    ) => void;
}): void {
    arg0.drawComponent = (arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown): void => {};

    arg0.method_1463 = (): boolean => true;

    arg0.updateContent = function updateContent(
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._cpk
            debugOverlay: { setPos: (arg0: number, arg1: unknown) => void };
        },
        arg2: number,
        arg3: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown,
        arg7?: unknown,
        arg8?: unknown,
        arg9?: unknown,
        arg10?: unknown,
        arg11?: unknown,
        arg12?: unknown,
        arg13?: unknown
    ): void {
        arg1.debugOverlay.setPos(
            arg2 +
                (
                    this as {
                        // 858 obf: bootstrap._dyi
                        drawComponent: (arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown) => void;

                        // 858 obf: bootstrap._bw
                        method_1463: () => boolean;

                        // 858 obf: bootstrap._hoq
                        updateContent: (
                            arg0: unknown,
                            arg1: { debugOverlay: { setPos: (arg0: unknown, arg1: unknown) => void } },
                            arg2: number,
                            arg3: unknown,
                            arg4?: unknown,
                            arg5?: unknown,
                            arg6?: unknown,
                            arg7?: unknown,
                            arg8?: unknown,
                            arg9?: unknown,
                            arg10?: unknown,
                            arg11?: unknown,
                            arg12?: unknown,
                            arg13?: unknown
                        ) => void;
                    } & { getDataWidth: () => number }
                ).getDataWidth(),
            arg3
        );
    };
};
