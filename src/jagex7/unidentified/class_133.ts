// 783 obf: bootstrap.mc.e
// 783 obf: bootstrap.mc
export class class_133 {
    // 783 obf: bootstrap.mc.d
    static #field_4233 = false;

    // 783 obf: bootstrap.mc.f
    static #field_4234: number[] | null = null;

    // 783 obf: bootstrap.mc.a
    static readonly #field_4235 = 0.2;

    // 783 obf: bootstrap.mc.h
    static #field_4236: boolean[] | null = null;

    private constructor() {}

    // 783 obf: bootstrap.mc._vjk
    static method_362(): number {
        return class_133.#field_4235;
    }

    // 783 obf: bootstrap.mc._vjm
    static readonly field_523: number = 0;

    // 783 obf: bootstrap.mc._vjn
    static readonly field_524: number = 1;

    // 783 obf: bootstrap.mc._vjp
    static readonly field_525: number = 2;

    // 783 obf: bootstrap.mc._vjq
    static readonly field_526: number = 3;

    // 783 obf: bootstrap.mc._vjr
    static readonly field_527: number = 0;

    // 783 obf: bootstrap.mc._vjs
    static readonly field_528: number = 1;

    // 783 obf: bootstrap.mc._vju
    static readonly field_529: number = 2;

    // 783 obf: bootstrap.mc._vjv
    static readonly field_530: number = 3;

    // 783 obf: bootstrap.mc._vjw
    static readonly field_531: number = 4;

    // 783 obf: bootstrap.mc._vjy
    static readonly field_532: number = 5;

    // 783 obf: bootstrap.mc._vjz
    static readonly field_533: number = 6;

    // 783 obf: bootstrap.mc._vkb
    static readonly field_534: number = 7;

    // 783 obf: bootstrap.mc._vkc
    static readonly field_535: number = 8;

    // 783 obf: bootstrap.mc._vkd
    static readonly field_536: number = 9;

    // 783 obf: bootstrap.mc._vke
    static readonly field_537: number = 12;

    // 783 obf: bootstrap.mc._vkf
    static readonly field_538: number = 13;

    // 783 obf: bootstrap.mc._vkh
    static readonly field_539: number = 14;

    // 783 obf: bootstrap.mc._vkj
    static readonly field_540: number = 15;

    // 783 obf: bootstrap.mc._bg
    static method_1(): void {
        (window as typeof window & { gamepadconnected: (event: GamepadEvent) => void }).gamepadconnected = class_133.#method_3957;
        (window as typeof window & { gamepaddisconnected: (event: GamepadEvent) => void }).gamepaddisconnected = class_133.#method_3958;
    }

    // 783 obf: bootstrap.mc._vkk
    static method_363(arg0: number): number {
        if (class_133.#field_4234 === null) {
            return 0;
        } else {
            return class_133.#field_4234[arg0];
        }
    }

    // 783 obf: bootstrap.mc._vkl
    static method_364(arg0: number): boolean {
        if (class_133.#field_4236 === null) {
            return false;
        } else {
            return class_133.#field_4236[arg0];
        }
    }

    // 783 obf: bootstrap.mc._pf
    static method_46(): void {
        try {
            const var1 = (navigator as typeof navigator & { webkitGetGamepads: typeof navigator.getGamepads }).webkitGetGamepads();
            const var2 = var1[0];
            if (var2 !== undefined) {
                if (class_133.#field_4234 === null) {
                    class_133.#field_4234 = new Array<number>(var2!.axes.length);
                }
                for (let var3 = 0; var3 < var2!.axes.length; var3++) {
                    class_133.#field_4234[var3] = var2!.axes[var3];
                }
                if (class_133.#field_4236 === null) {
                    class_133.#field_4236 = new Array<boolean>(var2!.buttons.length);
                }
                for (let var4 = 0; var4 < var2!.buttons.length; var4++) {
                    class_133.#field_4236[var4] = +var2!.buttons[var4] > 0 ? true : false;
                }
            } else {
                class_133.#field_4234 = null;
                class_133.#field_4236 = null;
            }
        } catch ($ex) {
            if (!class_133.#field_4233) {
                class_133.#field_4233 = true;
            }
        }
    }

    // 783 obf: bootstrap.mc.i
    static #method_3957(arg0?: unknown): void {}

    // 783 obf: bootstrap.mc.g
    static #method_3958(arg0?: unknown): void {}
}
