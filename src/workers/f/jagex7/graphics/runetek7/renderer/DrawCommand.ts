// 789 obf: f.enc
export interface DrawCommand {
    // 789 obf: f.enc._cdf
    execute(): never;
    // 789 obf: f.enc._ccl
    shaderTypeID: unknown;
    // 789 obf: f.enc._ewx
    field_8471: unknown;
    // 789 obf: f.enc._cdr
    drawEyeDepth: number;
    // 789 obf: f.enc._fem
    field_8472: boolean;
    // 789 obf: f.enc._fen
    field_8473: number;
    // 789 obf: f.enc._fep
    field_8474: boolean;
}

// 789 obf: f.enc

// 789 obf: f.enc.<init>
// 789 obf: f.enc
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_8471 = arg1;
    this.drawEyeDepth = 0;
    this.field_8472 = false;
    if (arg2 !== undefined) {
        this.field_8472 = arg2;
    }
    this.field_8473 = -1;
    if (arg3 !== undefined) {
        this.field_8473 = arg3;
    }
    this.field_8474 = true;
    if (arg4 !== undefined) {
        this.field_8474 = arg4;
    }
} as {
    // 789 obf: f.enc.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 789 obf: f.enc.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 789 obf: f.enc.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 789 obf: f.enc
class DrawCommandMethods {
    // 789 obf: f.enc._cdf
    execute(): never {
        throw new Error('2480 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
