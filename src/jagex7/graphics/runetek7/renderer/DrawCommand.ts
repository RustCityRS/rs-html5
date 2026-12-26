// 822 obf: bootstrap.nf
export interface DrawCommand {
    // 822 obf: bootstrap.nf._bcg
    execute(): never;
    // 822 obf: bootstrap.nf._bqi
    shaderTypeID: unknown;
    // 822 obf: bootstrap.nf._dxe
    field_480: unknown;
    // 822 obf: bootstrap.nf._brl
    drawEyeDepth: number;
    // 822 obf: bootstrap.nf._gbt
    field_482: boolean;
    // 822 obf: bootstrap.nf._osy
    field_483: number;
    // 822 obf: bootstrap.nf._gbu
    field_484: boolean;
}

// 822 obf: bootstrap.nf

// 822 obf: bootstrap.nf.<init>
// 822 obf: bootstrap.nf
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_480 = arg1;
    this.drawEyeDepth = 0;
    this.field_482 = false;
    if (arg2 !== undefined) {
        this.field_482 = arg2;
    }
    this.field_483 = -1;
    if (arg3 !== undefined) {
        this.field_483 = arg3;
    }
    this.field_484 = true;
    if (arg4 !== undefined) {
        this.field_484 = arg4;
    }
} as {
    // 822 obf: bootstrap.nf.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 822 obf: bootstrap.nf.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 822 obf: bootstrap.nf.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 822 obf: bootstrap.nf
class DrawCommandMethods {
    // 822 obf: bootstrap.nf._bcg
    execute(): never {
        throw new Error('1414 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
