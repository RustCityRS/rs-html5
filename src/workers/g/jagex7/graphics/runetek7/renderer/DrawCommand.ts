// 783 obf: g.enc
export interface DrawCommand {
    // 783 obf: g.enc._cdf
    execute(): never;
    // 783 obf: g.enc._ccl
    shaderTypeID: unknown;
    // 783 obf: g.enc._ewx
    field_8363: unknown;
    // 783 obf: g.enc._cdr
    drawEyeDepth: number;
    // 783 obf: g.enc._fem
    field_8364: boolean;
    // 783 obf: g.enc._fen
    field_8365: number;
    // 783 obf: g.enc._fep
    field_8366: boolean;
}

// 783 obf: g.enc

// 783 obf: g.enc.<init>
// 783 obf: g.enc
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_8363 = arg1;
    this.drawEyeDepth = 0;
    this.field_8364 = false;
    if (arg2 !== undefined) {
        this.field_8364 = arg2;
    }
    this.field_8365 = -1;
    if (arg3 !== undefined) {
        this.field_8365 = arg3;
    }
    this.field_8366 = true;
    if (arg4 !== undefined) {
        this.field_8366 = arg4;
    }
} as {
    // 783 obf: g.enc.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 783 obf: g.enc.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 783 obf: g.enc.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 783 obf: g.enc
class DrawCommandMethods {
    // 783 obf: g.enc._cdf
    execute(): never {
        throw new Error('2480 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
