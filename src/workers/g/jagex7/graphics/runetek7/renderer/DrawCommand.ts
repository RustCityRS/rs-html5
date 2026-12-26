// 858 obf: g.enc
export interface DrawCommand {
    // 858 obf: g.enc._cdf
    execute(): never;
    // 858 obf: g.enc._ccl
    shaderTypeID: unknown;
    // 858 obf: g.enc._ewx
    field_6955: unknown;
    // 858 obf: g.enc._cdr
    drawEyeDepth: number;
    // 858 obf: g.enc._fem
    field_6956: boolean;
    // 858 obf: g.enc._fen
    field_6957: number;
    // 858 obf: g.enc._fep
    field_6958: boolean;
}

// 858 obf: g.enc

// 858 obf: g.enc.<init>
// 858 obf: g.enc
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_6955 = arg1;
    this.drawEyeDepth = 0;
    this.field_6956 = false;
    if (arg2 !== undefined) {
        this.field_6956 = arg2;
    }
    this.field_6957 = -1;
    if (arg3 !== undefined) {
        this.field_6957 = arg3;
    }
    this.field_6958 = true;
    if (arg4 !== undefined) {
        this.field_6958 = arg4;
    }
} as {
    // 858 obf: g.enc.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 858 obf: g.enc.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 858 obf: g.enc.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 858 obf: g.enc
class DrawCommandMethods {
    // 858 obf: g.enc._cdf
    execute(): never {
        throw new Error('2480 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
