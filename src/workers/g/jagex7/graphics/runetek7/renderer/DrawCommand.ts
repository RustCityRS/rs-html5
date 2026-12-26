// 854 obf: g.enc
export interface DrawCommand {
    // 854 obf: g.enc._cdf
    execute(): never;
    // 854 obf: g.enc._ccl
    shaderTypeID: unknown;
    // 854 obf: g.enc._ewx
    field_8678: unknown;
    // 854 obf: g.enc._cdr
    drawEyeDepth: number;
    // 854 obf: g.enc._fem
    field_8679: boolean;
    // 854 obf: g.enc._fen
    field_8680: number;
    // 854 obf: g.enc._fep
    field_8681: boolean;
}

// 854 obf: g.enc

// 854 obf: g.enc.<init>
// 854 obf: g.enc
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_8678 = arg1;
    this.drawEyeDepth = 0;
    this.field_8679 = false;
    if (arg2 !== undefined) {
        this.field_8679 = arg2;
    }
    this.field_8680 = -1;
    if (arg3 !== undefined) {
        this.field_8680 = arg3;
    }
    this.field_8681 = true;
    if (arg4 !== undefined) {
        this.field_8681 = arg4;
    }
} as {
    // 854 obf: g.enc.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 854 obf: g.enc.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 854 obf: g.enc.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 854 obf: g.enc
class DrawCommandMethods {
    // 854 obf: g.enc._cdf
    execute(): never {
        throw new Error('2480 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
