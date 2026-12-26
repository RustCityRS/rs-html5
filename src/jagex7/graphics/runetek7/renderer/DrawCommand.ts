// 780 obf: bootstrap.gi
export interface DrawCommand {
    // 780 obf: bootstrap.gi._bce
    execute(): never;
    // 780 obf: bootstrap.gi._bqb
    shaderTypeID: unknown;
    // 780 obf: bootstrap.gi._duw
    field_793: unknown;
    // 780 obf: bootstrap.gi._brh
    drawEyeDepth: number;
    // 780 obf: bootstrap.gi._fwm
    field_909: boolean;
    // 780 obf: bootstrap.gi._ofu
    field_910: number;
    // 780 obf: bootstrap.gi._fwn
    field_911: boolean;
}

// 780 obf: bootstrap.gi

// 780 obf: bootstrap.gi.<init>
// 780 obf: bootstrap.gi
export const DrawCommand = function DrawCommandInitializer(
    this: DrawCommand,
    arg0?: unknown,
    arg1?: unknown,
    arg2?: boolean,
    arg3?: number,
    arg4?: boolean
): void {
    this.shaderTypeID = arg0;
    this.field_793 = arg1;
    this.drawEyeDepth = 0;
    this.field_909 = false;
    if (arg2 !== undefined) {
        this.field_909 = arg2;
    }
    this.field_910 = -1;
    if (arg3 !== undefined) {
        this.field_910 = arg3;
    }
    this.field_911 = true;
    if (arg4 !== undefined) {
        this.field_911 = arg4;
    }
} as {
    // 780 obf: bootstrap.gi.<init>
    new (arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): DrawCommand;

    // 780 obf: bootstrap.gi.<init>
    (this: DrawCommand, arg0?: unknown, arg1?: unknown, arg2?: boolean, arg3?: number, arg4?: boolean): void;
    // 780 obf: bootstrap.gi.prototype
    prototype: Pick<DrawCommand, 'execute'>;
};
// 780 obf: bootstrap.gi
class DrawCommandMethods {
    // 780 obf: bootstrap.gi._bce
    execute(): never {
        throw new Error('1280 ');
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(DrawCommand.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
