// 822 obf: g.enc
export interface DrawCommand {
    // 822 obf: g.enc._cdf
    execute(): never;
    // 822 obf: g.enc._ccl
    shaderTypeID: unknown;
    // 822 obf: g.enc._ewx
    field_8698: unknown;
    // 822 obf: g.enc._cdr
    drawEyeDepth: number;
    // 822 obf: g.enc._fem
    field_8699: boolean;
    // 822 obf: g.enc._fen
    field_8700: number;
    // 822 obf: g.enc._fep
    field_8701: boolean;
}

// 822 obf: g.enc

// 822 obf: g.enc.<init>
// 822 obf: g.enc
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_8698 = arg1;
    this.drawEyeDepth = 0;
    this.field_8699 = false;
    if (arg2 !== undefined) {
        this.field_8699 = arg2;
    }
    this.field_8700 = -1;
    if (arg3 !== undefined) {
        this.field_8700 = arg3;
    }
    this.field_8701 = true;
    if (arg4 !== undefined) {
        this.field_8701 = arg4;
    }
} as {
    // 822 obf: g.enc.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 822 obf: g.enc.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 822 obf: g.enc.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 822 obf: g.enc
class DrawCommandMethods {
    // 822 obf: g.enc._cdf
    execute(): never {
        throw new Error('2480 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
