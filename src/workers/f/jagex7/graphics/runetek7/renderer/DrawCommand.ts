// 831 obf: f.enc
export interface DrawCommand {
    // 831 obf: f.enc._cdf
    execute(): never;
    // 831 obf: f.enc._ccl
    shaderTypeID: unknown;
    // 831 obf: f.enc._ewx
    field_8743: unknown;
    // 831 obf: f.enc._cdr
    drawEyeDepth: number;
    // 831 obf: f.enc._fem
    field_8744: boolean;
    // 831 obf: f.enc._fen
    field_8745: number;
    // 831 obf: f.enc._fep
    field_8746: boolean;
}

// 831 obf: f.enc

// 831 obf: f.enc.<init>
// 831 obf: f.enc
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_8743 = arg1;
    this.drawEyeDepth = 0;
    this.field_8744 = false;
    if (arg2 !== undefined) {
        this.field_8744 = arg2;
    }
    this.field_8745 = -1;
    if (arg3 !== undefined) {
        this.field_8745 = arg3;
    }
    this.field_8746 = true;
    if (arg4 !== undefined) {
        this.field_8746 = arg4;
    }
} as {
    // 831 obf: f.enc.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 831 obf: f.enc.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 831 obf: f.enc.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 831 obf: f.enc
class DrawCommandMethods {
    // 831 obf: f.enc._cdf
    execute(): never {
        throw new Error('2480 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
