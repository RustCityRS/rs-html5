// 780 obf: e.dfu
export interface DrawCommand {
    // 780 obf: e.dfu._cdf
    execute(): never;
    // 780 obf: e.dfu._ccl
    shaderTypeID: unknown;
    // 780 obf: e.dfu._ewx
    field_7037: unknown;
    // 780 obf: e.dfu._cdr
    drawEyeDepth: number;
    // 780 obf: e.dfu._fem
    field_7157: boolean;
    // 780 obf: e.dfu._fen
    field_7158: number;
    // 780 obf: e.dfu._fep
    field_7159: boolean;
}

// 780 obf: e.dfu

// 780 obf: e.dfu.<init>
// 780 obf: e.dfu
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_7037 = arg1;
    this.drawEyeDepth = 0;
    this.field_7157 = false;
    if (arg2 !== undefined) {
        this.field_7157 = arg2;
    }
    this.field_7158 = -1;
    if (arg3 !== undefined) {
        this.field_7158 = arg3;
    }
    this.field_7159 = true;
    if (arg4 !== undefined) {
        this.field_7159 = arg4;
    }
} as {
    // 780 obf: e.dfu.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 780 obf: e.dfu.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 780 obf: e.dfu.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 780 obf: e.dfu
class DrawCommandMethods {
    // 780 obf: e.dfu._cdf
    execute(): never {
        throw new Error('1756 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
