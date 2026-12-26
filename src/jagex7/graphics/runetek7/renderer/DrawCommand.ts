// 858 obf: bootstrap.mp
export interface DrawCommand {
    // 858 obf: bootstrap.mp._bcc
    execute(): never;
    // 858 obf: bootstrap.mp._brb
    shaderTypeID: unknown;
    // 858 obf: bootstrap.mp._duv
    field_312: unknown;
    // 858 obf: bootstrap.mp._bsf
    drawEyeDepth: number;
    // 858 obf: bootstrap.mp._fzp
    field_412: boolean;
    // 858 obf: bootstrap.mp._ozu
    field_413: number;
    // 858 obf: bootstrap.mp._fzr
    field_414: boolean;
}

// 858 obf: bootstrap.mp

// 858 obf: bootstrap.mp.<init>
// 858 obf: bootstrap.mp
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_312 = arg1;
    this.drawEyeDepth = 0;
    this.field_412 = false;
    if (arg2 !== undefined) {
        this.field_412 = arg2;
    }
    this.field_413 = -1;
    if (arg3 !== undefined) {
        this.field_413 = arg3;
    }
    this.field_414 = true;
    if (arg4 !== undefined) {
        this.field_414 = arg4;
    }
} as {
    // 858 obf: bootstrap.mp.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 858 obf: bootstrap.mp.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 858 obf: bootstrap.mp.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 858 obf: bootstrap.mp
class DrawCommandMethods {
    // 858 obf: bootstrap.mp._bcc
    execute(): never {
        throw new Error('1546 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
