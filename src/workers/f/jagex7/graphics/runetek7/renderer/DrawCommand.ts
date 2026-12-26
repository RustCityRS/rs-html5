// 855 obf: f.dfu
export interface DrawCommand {
    // 855 obf: f.dfu._cdf
    execute(): never;
    // 855 obf: f.dfu._ccl
    shaderTypeID: unknown;
    // 855 obf: f.dfu._ewx
    field_7371: unknown;
    // 855 obf: f.dfu._cdr
    drawEyeDepth: number;
    // 855 obf: f.dfu._fem
    field_7492: boolean;
    // 855 obf: f.dfu._fen
    field_7493: number;
    // 855 obf: f.dfu._fep
    field_7494: boolean;
}

// 855 obf: f.dfu

// 855 obf: f.dfu.<init>
// 855 obf: f.dfu
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_7371 = arg1;
    this.drawEyeDepth = 0;
    this.field_7492 = false;
    if (arg2 !== undefined) {
        this.field_7492 = arg2;
    }
    this.field_7493 = -1;
    if (arg3 !== undefined) {
        this.field_7493 = arg3;
    }
    this.field_7494 = true;
    if (arg4 !== undefined) {
        this.field_7494 = arg4;
    }
} as {
    // 855 obf: f.dfu.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 855 obf: f.dfu.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 855 obf: f.dfu.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 855 obf: f.dfu
class DrawCommandMethods {
    // 855 obf: f.dfu._cdf
    execute(): never {
        throw new Error('1756 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
