// 831 obf: d.dfu
export interface DrawCommand {
    // 831 obf: d.dfu._cdf
    execute(): never;
    // 831 obf: d.dfu._ccl
    shaderTypeID: unknown;
    // 831 obf: d.dfu._ewx
    field_7449: unknown;
    // 831 obf: d.dfu._cdr
    drawEyeDepth: number;
    // 831 obf: d.dfu._fem
    field_7567: boolean;
    // 831 obf: d.dfu._fen
    field_7568: number;
    // 831 obf: d.dfu._fep
    field_7569: boolean;
}

// 831 obf: d.dfu

// 831 obf: d.dfu.<init>
// 831 obf: d.dfu
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_7449 = arg1;
    this.drawEyeDepth = 0;
    this.field_7567 = false;
    if (arg2 !== undefined) {
        this.field_7567 = arg2;
    }
    this.field_7568 = -1;
    if (arg3 !== undefined) {
        this.field_7568 = arg3;
    }
    this.field_7569 = true;
    if (arg4 !== undefined) {
        this.field_7569 = arg4;
    }
} as {
    // 831 obf: d.dfu.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 831 obf: d.dfu.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 831 obf: d.dfu.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 831 obf: d.dfu
class DrawCommandMethods {
    // 831 obf: d.dfu._cdf
    execute(): never {
        throw new Error('1756 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
