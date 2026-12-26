// 822 obf: e.dfu
export interface DrawCommand {
    // 822 obf: e.dfu._cdf
    execute(): never;
    // 822 obf: e.dfu._ccl
    shaderTypeID: unknown;
    // 822 obf: e.dfu._ewx
    field_7404: unknown;
    // 822 obf: e.dfu._cdr
    drawEyeDepth: number;
    // 822 obf: e.dfu._fem
    field_7520: boolean;
    // 822 obf: e.dfu._fen
    field_7521: number;
    // 822 obf: e.dfu._fep
    field_7522: boolean;
}

// 822 obf: e.dfu

// 822 obf: e.dfu.<init>
// 822 obf: e.dfu
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_7404 = arg1;
    this.drawEyeDepth = 0;
    this.field_7520 = false;
    if (arg2 !== undefined) {
        this.field_7520 = arg2;
    }
    this.field_7521 = -1;
    if (arg3 !== undefined) {
        this.field_7521 = arg3;
    }
    this.field_7522 = true;
    if (arg4 !== undefined) {
        this.field_7522 = arg4;
    }
} as {
    // 822 obf: e.dfu.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 822 obf: e.dfu.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 822 obf: e.dfu.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 822 obf: e.dfu
class DrawCommandMethods {
    // 822 obf: e.dfu._cdf
    execute(): never {
        throw new Error('1756 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
