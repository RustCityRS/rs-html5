// 831 obf: bootstrap.bor
export interface DrawCommand {
    // 831 obf: bootstrap.bor._bcq
    execute(): never;
    // 831 obf: bootstrap.bor._brf
    shaderTypeID: unknown;
    // 831 obf: bootstrap.bor._dxl
    field_1023: unknown;
    // 831 obf: bootstrap.bor._bsk
    drawEyeDepth: number;
    // 831 obf: bootstrap.bor._gcr
    field_1105: boolean;
    // 831 obf: bootstrap.bor._pah
    field_1106: number;
    // 831 obf: bootstrap.bor._gct
    field_1107: boolean;
}

// 831 obf: bootstrap.bor

// 831 obf: bootstrap.bor.<init>
// 831 obf: bootstrap.bor
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_1023 = arg1;
    this.drawEyeDepth = 0;
    this.field_1105 = false;
    if (arg2 !== undefined) {
        this.field_1105 = arg2;
    }
    this.field_1106 = -1;
    if (arg3 !== undefined) {
        this.field_1106 = arg3;
    }
    this.field_1107 = true;
    if (arg4 !== undefined) {
        this.field_1107 = arg4;
    }
} as {
    // 831 obf: bootstrap.bor.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 831 obf: bootstrap.bor.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 831 obf: bootstrap.bor.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 831 obf: bootstrap.bor
class DrawCommandMethods {
    // 831 obf: bootstrap.bor._bcq
    execute(): never {
        throw new Error('677 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
