// 855 obf: bootstrap.ij
export interface DrawCommand {
    // 855 obf: bootstrap.ij._bbz
    execute(): never;
    // 855 obf: bootstrap.ij._bqi
    shaderTypeID: unknown;
    // 855 obf: bootstrap.ij._dub
    field_749: unknown;
    // 855 obf: bootstrap.ij._brl
    drawEyeDepth: number;
    // 855 obf: bootstrap.ij._gaj
    field_811: boolean;
    // 855 obf: bootstrap.ij._paw
    field_812: number;
    // 855 obf: bootstrap.ij._gak
    field_813: boolean;
}

// 855 obf: bootstrap.ij

// 855 obf: bootstrap.ij.<init>
// 855 obf: bootstrap.ij
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_749 = arg1;
    this.drawEyeDepth = 0;
    this.field_811 = false;
    if (arg2 !== undefined) {
        this.field_811 = arg2;
    }
    this.field_812 = -1;
    if (arg3 !== undefined) {
        this.field_812 = arg3;
    }
    this.field_813 = true;
    if (arg4 !== undefined) {
        this.field_813 = arg4;
    }
} as {
    // 855 obf: bootstrap.ij.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 855 obf: bootstrap.ij.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 855 obf: bootstrap.ij.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 855 obf: bootstrap.ij
class DrawCommandMethods {
    // 855 obf: bootstrap.ij._bbz
    execute(): never {
        throw new Error('1473 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
