// 858 obf: f.dfu
export interface DrawCommand {
    // 858 obf: f.dfu._cdf
    execute(): never;
    // 858 obf: f.dfu._ccl
    shaderTypeID: unknown;
    // 858 obf: f.dfu._ewx
    field_5653: unknown;
    // 858 obf: f.dfu._cdr
    drawEyeDepth: number;
    // 858 obf: f.dfu._fem
    field_5774: boolean;
    // 858 obf: f.dfu._fen
    field_5775: number;
    // 858 obf: f.dfu._fep
    field_5776: boolean;
}

// 858 obf: f.dfu

// 858 obf: f.dfu.<init>
// 858 obf: f.dfu
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_5653 = arg1;
    this.drawEyeDepth = 0;
    this.field_5774 = false;
    if (arg2 !== undefined) {
        this.field_5774 = arg2;
    }
    this.field_5775 = -1;
    if (arg3 !== undefined) {
        this.field_5775 = arg3;
    }
    this.field_5776 = true;
    if (arg4 !== undefined) {
        this.field_5776 = arg4;
    }
} as {
    // 858 obf: f.dfu.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 858 obf: f.dfu.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 858 obf: f.dfu.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 858 obf: f.dfu
class DrawCommandMethods {
    // 858 obf: f.dfu._cdf
    execute(): never {
        throw new Error('1756 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
