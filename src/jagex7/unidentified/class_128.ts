// 789 obf: bootstrap.eb.d
// 789 obf: bootstrap.eb
export class class_128 {
    // 789 obf: bootstrap.eb.c
    static #field_4633 = false;

    // 789 obf: bootstrap.eb.e
    static #field_4634: number[] | null = null;

    // 789 obf: bootstrap.eb.a
    static readonly #field_4635 = 0.2;

    // 789 obf: bootstrap.eb.g
    static #field_4636: boolean[] | null = null;

    private constructor() {}

    // 789 obf: bootstrap.eb._vwt
    static method_732(): number {
        return class_128.#field_4635;
    }

    // 789 obf: bootstrap.eb._vwv
    static readonly field_765: number = 0;

    // 789 obf: bootstrap.eb._vwx
    static readonly field_766: number = 1;

    // 789 obf: bootstrap.eb._vwy
    static readonly field_767: number = 2;

    // 789 obf: bootstrap.eb._vwz
    static readonly field_768: number = 3;

    // 789 obf: bootstrap.eb._vxa
    static readonly field_769: number = 0;

    // 789 obf: bootstrap.eb._vxb
    static readonly field_770: number = 1;

    // 789 obf: bootstrap.eb._vxd
    static readonly field_771: number = 2;

    // 789 obf: bootstrap.eb._vxf
    static readonly field_772: number = 3;

    // 789 obf: bootstrap.eb._vxh
    static readonly field_773: number = 4;

    // 789 obf: bootstrap.eb._vxi
    static readonly field_774: number = 5;

    // 789 obf: bootstrap.eb._vxk
    static readonly field_775: number = 6;

    // 789 obf: bootstrap.eb._vxl
    static readonly field_776: number = 7;

    // 789 obf: bootstrap.eb._vxm
    static readonly field_777: number = 8;

    // 789 obf: bootstrap.eb._vxo
    static readonly field_778: number = 9;

    // 789 obf: bootstrap.eb._vxq
    static readonly field_779: number = 12;

    // 789 obf: bootstrap.eb._vxs
    static readonly field_780: number = 13;

    // 789 obf: bootstrap.eb._vxu
    static readonly field_781: number = 14;

    // 789 obf: bootstrap.eb._vxv
    static readonly field_782: number = 15;

    // 789 obf: bootstrap.eb._bi
    static method_27(): void {
        (window as typeof window & { gamepadconnected: (event: GamepadEvent) => void }).gamepadconnected = class_128.#method_4233;
        (window as typeof window & { gamepaddisconnected: (event: GamepadEvent) => void }).gamepaddisconnected = class_128.#method_4234;
    }

    // 789 obf: bootstrap.eb._vxx
    static method_733(arg0: number): number {
        if (class_128.#field_4634 === null) {
            return 0;
        } else {
            return class_128.#field_4634[arg0];
        }
    }

    // 789 obf: bootstrap.eb._vxz
    static method_734(arg0: number): boolean {
        if (class_128.#field_4636 === null) {
            return false;
        } else {
            return class_128.#field_4636[arg0];
        }
    }

    // 789 obf: bootstrap.eb._ph
    static method_138(): void {
        try {
            const var1 = (navigator as typeof navigator & { webkitGetGamepads: typeof navigator.getGamepads }).webkitGetGamepads();
            const var2 = var1[0];
            if (var2 !== undefined) {
                if (class_128.#field_4634 === null) {
                    class_128.#field_4634 = new Array<number>(var2!.axes.length);
                }
                for (let var3 = 0; var3 < var2!.axes.length; var3++) {
                    class_128.#field_4634[var3] = var2!.axes[var3];
                }
                if (class_128.#field_4636 === null) {
                    class_128.#field_4636 = new Array<boolean>(var2!.buttons.length);
                }
                for (let var4 = 0; var4 < var2!.buttons.length; var4++) {
                    class_128.#field_4636[var4] = +var2!.buttons[var4] > 0 ? true : false;
                }
            } else {
                class_128.#field_4634 = null;
                class_128.#field_4636 = null;
            }
        } catch ($ex) {
            if (!class_128.#field_4633) {
                class_128.#field_4633 = true;
            }
        }
    }

    // 789 obf: bootstrap.eb.h
    static #method_4233(arg0?: unknown): void {}

    // 789 obf: bootstrap.eb.f
    static #method_4234(arg0?: unknown): void {}
}
