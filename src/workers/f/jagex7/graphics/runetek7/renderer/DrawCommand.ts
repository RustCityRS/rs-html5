// 854 obf: f.dfu
export interface DrawCommand {
    // 854 obf: f.dfu._cdf
    execute(): never;
    // 854 obf: f.dfu._ccl
    shaderTypeID: unknown;
    // 854 obf: f.dfu._ewx
    field_7381: unknown;
    // 854 obf: f.dfu._cdr
    drawEyeDepth: number;
    // 854 obf: f.dfu._internal_fem
    _internal_fem: boolean;
    // 854 obf: f.dfu._fen
    field_7501: number;
    // 854 obf: f.dfu._internal_fep
    _internal_fep: boolean;
}

// 854 obf: f.dfu

// 854 obf: f.dfu.<init>
// 854 obf: f.dfu
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_7381 = arg1;
    this.drawEyeDepth = 0;
    this._internal_fem = false;
    if (arg2 !== undefined) {
        this._internal_fem = arg2;
    }
    this.field_7501 = -1;
    if (arg3 !== undefined) {
        this.field_7501 = arg3;
    }
    this._internal_fep = true;
    if (arg4 !== undefined) {
        this._internal_fep = arg4;
    }
} as {
    // 854 obf: f.dfu.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 854 obf: f.dfu.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 854 obf: f.dfu.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 854 obf: f.dfu
class DrawCommandMethods {
    // 854 obf: f.dfu._cdf
    execute(): never {
        throw new Error('1756 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
