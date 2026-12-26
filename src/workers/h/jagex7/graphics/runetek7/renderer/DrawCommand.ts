// 855 obf: h.enc
export interface DrawCommand {
    // 855 obf: h.enc._cdf
    execute(): never;
    // 855 obf: h.enc._ccl
    shaderTypeID: unknown;
    // 855 obf: h.enc._ewx
    field_8671: unknown;
    // 855 obf: h.enc._cdr
    drawEyeDepth: number;
    // 855 obf: h.enc._fem
    field_8672: boolean;
    // 855 obf: h.enc._fen
    field_8673: number;
    // 855 obf: h.enc._fep
    field_8674: boolean;
}

// 855 obf: h.enc

// 855 obf: h.enc.<init>
// 855 obf: h.enc
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_8671 = arg1;
    this.drawEyeDepth = 0;
    this.field_8672 = false;
    if (arg2 !== undefined) {
        this.field_8672 = arg2;
    }
    this.field_8673 = -1;
    if (arg3 !== undefined) {
        this.field_8673 = arg3;
    }
    this.field_8674 = true;
    if (arg4 !== undefined) {
        this.field_8674 = arg4;
    }
} as {
    // 855 obf: h.enc.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 855 obf: h.enc.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 855 obf: h.enc.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 855 obf: h.enc
class DrawCommandMethods {
    // 855 obf: h.enc._cdf
    execute(): never {
        throw new Error('2480 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
