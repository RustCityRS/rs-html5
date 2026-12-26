// 783 obf: e.dfu
export interface DrawCommand {
    // 783 obf: e.dfu._cdf
    execute(): never;
    // 783 obf: e.dfu._ccl
    shaderTypeID: unknown;
    // 783 obf: e.dfu._ewx
    field_7066: unknown;
    // 783 obf: e.dfu._cdr
    drawEyeDepth: number;
    // 783 obf: e.dfu._fem
    field_7187: boolean;
    // 783 obf: e.dfu._fen
    field_7188: number;
    // 783 obf: e.dfu._fep
    field_7189: boolean;
}

// 783 obf: e.dfu

// 783 obf: e.dfu.<init>
// 783 obf: e.dfu
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_7066 = arg1;
    this.drawEyeDepth = 0;
    this.field_7187 = false;
    if (arg2 !== undefined) {
        this.field_7187 = arg2;
    }
    this.field_7188 = -1;
    if (arg3 !== undefined) {
        this.field_7188 = arg3;
    }
    this.field_7189 = true;
    if (arg4 !== undefined) {
        this.field_7189 = arg4;
    }
} as {
    // 783 obf: e.dfu.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 783 obf: e.dfu.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 783 obf: e.dfu.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 783 obf: e.dfu
class DrawCommandMethods {
    // 783 obf: e.dfu._cdf
    execute(): never {
        throw new Error('1756 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
