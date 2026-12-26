// 822 obf: bootstrap.bsx.e
// 822 obf: bootstrap.bsx
export class class_60 {
    // 822 obf: bootstrap.bsx.d
    static #field_4705 = false;

    // 822 obf: bootstrap.bsx.g
    static #field_4706: number[] | null = null;

    // 822 obf: bootstrap.bsx.a
    static readonly #field_4707 = 0.2;

    // 822 obf: bootstrap.bsx.i
    static #field_4708: boolean[] | null = null;

    private constructor() {}

    // 822 obf: bootstrap.bsx._wnd
    static method_793(): number {
        return class_60.#field_4707;
    }

    // 822 obf: bootstrap.bsx._wne
    static readonly field_850: number = 0;

    // 822 obf: bootstrap.bsx._wng
    static readonly field_851: number = 1;

    // 822 obf: bootstrap.bsx._wnh
    static readonly field_852: number = 2;

    // 822 obf: bootstrap.bsx._wni
    static readonly field_853: number = 3;

    // 822 obf: bootstrap.bsx._wnk
    static readonly field_854: number = 0;

    // 822 obf: bootstrap.bsx._wnm
    static readonly field_855: number = 1;

    // 822 obf: bootstrap.bsx._wnn
    static readonly field_856: number = 2;

    // 822 obf: bootstrap.bsx._wno
    static readonly field_857: number = 3;

    // 822 obf: bootstrap.bsx._wnp
    static readonly field_858: number = 4;

    // 822 obf: bootstrap.bsx._wnr
    static readonly field_859: number = 5;

    // 822 obf: bootstrap.bsx._wnt
    static readonly field_860: number = 6;

    // 822 obf: bootstrap.bsx._wnv
    static readonly field_861: number = 7;

    // 822 obf: bootstrap.bsx._wnx
    static readonly field_862: number = 8;

    // 822 obf: bootstrap.bsx._wnz
    static readonly field_863: number = 9;

    // 822 obf: bootstrap.bsx._woa
    static readonly field_864: number = 12;

    // 822 obf: bootstrap.bsx._woc
    static readonly field_865: number = 13;

    // 822 obf: bootstrap.bsx._wod
    static readonly field_866: number = 14;

    // 822 obf: bootstrap.bsx._wof
    static readonly field_867: number = 15;

    // 822 obf: bootstrap.bsx._bg
    static method_1(): void {
        (window as typeof window & { gamepadconnected: (event: GamepadEvent) => void }).gamepadconnected = class_60.#method_4277;
        (window as typeof window & { gamepaddisconnected: (event: GamepadEvent) => void }).gamepaddisconnected = class_60.#method_4278;
    }

    // 822 obf: bootstrap.bsx._woh
    static method_794(arg0: number): number {
        if (class_60.#field_4706 === null) {
            return 0;
        } else {
            return class_60.#field_4706[arg0];
        }
    }

    // 822 obf: bootstrap.bsx._woj
    static method_795(arg0: number): boolean {
        if (class_60.#field_4708 === null) {
            return false;
        } else {
            return class_60.#field_4708[arg0];
        }
    }

    // 822 obf: bootstrap.bsx._pj
    static service(): void {
        try {
            const var1 = (navigator as typeof navigator & { webkitGetGamepads: typeof navigator.getGamepads }).webkitGetGamepads();
            const var2 = var1[0];
            if (var2 !== undefined) {
                if (class_60.#field_4706 === null) {
                    class_60.#field_4706 = new Array<number>(var2!.axes.length);
                }
                for (let var3 = 0; var3 < var2!.axes.length; var3++) {
                    class_60.#field_4706[var3] = var2!.axes[var3];
                }
                if (class_60.#field_4708 === null) {
                    class_60.#field_4708 = new Array<boolean>(var2!.buttons.length);
                }
                for (let var4 = 0; var4 < var2!.buttons.length; var4++) {
                    class_60.#field_4708[var4] = +var2!.buttons[var4] > 0 ? true : false;
                }
            } else {
                class_60.#field_4706 = null;
                class_60.#field_4708 = null;
            }
        } catch ($ex) {
            if (!class_60.#field_4705) {
                class_60.#field_4705 = true;
            }
        }
    }

    // 822 obf: bootstrap.bsx.j
    static #method_4277(arg0?: unknown): void {}

    // 822 obf: bootstrap.bsx.h
    static #method_4278(arg0?: unknown): void {}
}
