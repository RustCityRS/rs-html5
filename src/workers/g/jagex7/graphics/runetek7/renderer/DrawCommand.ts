// 780 obf: g.enc
export interface DrawCommand {
    // 780 obf: g.enc._cdf
    execute(): never;
    // 780 obf: g.enc._ccl
    shaderTypeID: unknown;
    // 780 obf: g.enc._ewx
    field_8335: unknown;
    // 780 obf: g.enc._cdr
    drawEyeDepth: number;
    // 780 obf: g.enc._fem
    field_8336: boolean;
    // 780 obf: g.enc._fen
    field_8337: number;
    // 780 obf: g.enc._fep
    field_8338: boolean;
}

// 780 obf: g.enc

// 780 obf: g.enc.<init>
// 780 obf: g.enc
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_8335 = arg1;
    this.drawEyeDepth = 0;
    this.field_8336 = false;
    if (arg2 !== undefined) {
        this.field_8336 = arg2;
    }
    this.field_8337 = -1;
    if (arg3 !== undefined) {
        this.field_8337 = arg3;
    }
    this.field_8338 = true;
    if (arg4 !== undefined) {
        this.field_8338 = arg4;
    }
} as {
    // 780 obf: g.enc.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 780 obf: g.enc.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 780 obf: g.enc.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 780 obf: g.enc
class DrawCommandMethods {
    // 780 obf: g.enc._cdf
    execute(): never {
        throw new Error('2480 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
