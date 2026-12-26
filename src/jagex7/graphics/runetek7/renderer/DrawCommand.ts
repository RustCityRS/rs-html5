// 783 obf: bootstrap.bzt
export interface DrawCommand {
    // 783 obf: bootstrap.bzt._bbq
    execute(): never;
    // 783 obf: bootstrap.bzt._bpz
    shaderTypeID: unknown;
    // 783 obf: bootstrap.bzt._duc
    field_912: unknown;
    // 783 obf: bootstrap.bzt._brb
    drawEyeDepth: number;
    // 783 obf: bootstrap.bzt._fwb
    field_1197: boolean;
    // 783 obf: bootstrap.bzt._oex
    field_1198: number;
    // 783 obf: bootstrap.bzt._fwc
    field_1199: boolean;
}

// 783 obf: bootstrap.bzt

// 783 obf: bootstrap.bzt.<init>
// 783 obf: bootstrap.bzt
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_912 = arg1;
    this.drawEyeDepth = 0;
    this.field_1197 = false;
    if (arg2 !== undefined) {
        this.field_1197 = arg2;
    }
    this.field_1198 = -1;
    if (arg3 !== undefined) {
        this.field_1198 = arg3;
    }
    this.field_1199 = true;
    if (arg4 !== undefined) {
        this.field_1199 = arg4;
    }
} as {
    // 783 obf: bootstrap.bzt.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 783 obf: bootstrap.bzt.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 783 obf: bootstrap.bzt.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 783 obf: bootstrap.bzt
class DrawCommandMethods {
    // 783 obf: bootstrap.bzt._bbq
    execute(): never {
        throw new Error('1564 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
