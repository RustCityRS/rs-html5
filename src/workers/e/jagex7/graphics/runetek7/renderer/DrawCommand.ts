// 789 obf: e.dfu
export interface DrawCommand {
    // 789 obf: e.dfu._cdf
    execute(): never;
    // 789 obf: e.dfu._ccl
    shaderTypeID: unknown;
    // 789 obf: e.dfu._ewx
    field_7181: unknown;
    // 789 obf: e.dfu._cdr
    drawEyeDepth: number;
    // 789 obf: e.dfu._fem
    field_7302: boolean;
    // 789 obf: e.dfu._fen
    field_7303: number;
    // 789 obf: e.dfu._fep
    field_7304: boolean;
}

// 789 obf: e.dfu

// 789 obf: e.dfu.<init>
// 789 obf: e.dfu
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_7181 = arg1;
    this.drawEyeDepth = 0;
    this.field_7302 = false;
    if (arg2 !== undefined) {
        this.field_7302 = arg2;
    }
    this.field_7303 = -1;
    if (arg3 !== undefined) {
        this.field_7303 = arg3;
    }
    this.field_7304 = true;
    if (arg4 !== undefined) {
        this.field_7304 = arg4;
    }
} as {
    // 789 obf: e.dfu.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 789 obf: e.dfu.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 789 obf: e.dfu.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 789 obf: e.dfu
class DrawCommandMethods {
    // 789 obf: e.dfu._cdf
    execute(): never {
        throw new Error('1756 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
