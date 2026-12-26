// 780 obf: bootstrap.gr.c
// 780 obf: bootstrap.gr
export class class_120 {
    // 780 obf: bootstrap.gr.b
    static #field_4397 = false;

    // 780 obf: bootstrap.gr.d
    static #field_4398: number[] | null = null;

    // 780 obf: bootstrap.gr.a
    static readonly #field_4399 = 0.2;

    // 780 obf: bootstrap.gr.h
    static #field_4400: boolean[] | null = null;

    private constructor() {}

    // 780 obf: bootstrap.gr._via
    static method_449(): number {
        return class_120.#field_4399;
    }

    // 780 obf: bootstrap.gr._vic
    static readonly field_675: number = 0;

    // 780 obf: bootstrap.gr._vie
    static readonly field_676: number = 1;

    // 780 obf: bootstrap.gr._vif
    static readonly field_677: number = 2;

    // 780 obf: bootstrap.gr._vig
    static readonly field_678: number = 3;

    // 780 obf: bootstrap.gr._vih
    static readonly field_679: number = 0;

    // 780 obf: bootstrap.gr._vii
    static readonly field_680: number = 1;

    // 780 obf: bootstrap.gr._vik
    static readonly field_681: number = 2;

    // 780 obf: bootstrap.gr._vim
    static readonly field_682: number = 3;

    // 780 obf: bootstrap.gr._vin
    static readonly field_683: number = 4;

    // 780 obf: bootstrap.gr._vip
    static readonly field_684: number = 5;

    // 780 obf: bootstrap.gr._vir
    static readonly field_685: number = 6;

    // 780 obf: bootstrap.gr._vit
    static readonly field_686: number = 7;

    // 780 obf: bootstrap.gr._viu
    static readonly field_687: number = 8;

    // 780 obf: bootstrap.gr._viw
    static readonly field_688: number = 9;

    // 780 obf: bootstrap.gr._viy
    static readonly field_689: number = 12;

    // 780 obf: bootstrap.gr._viz
    static readonly field_690: number = 13;

    // 780 obf: bootstrap.gr._vja
    static readonly field_691: number = 14;

    // 780 obf: bootstrap.gr._vjb
    static readonly field_692: number = 15;

    // 780 obf: bootstrap.gr._bi
    static method_7(): void {
        (window as typeof window & { gamepadconnected: (event: GamepadEvent) => void }).gamepadconnected = class_120.#method_4093;
        (window as typeof window & { gamepaddisconnected: (event: GamepadEvent) => void }).gamepaddisconnected = class_120.#method_4094;
    }

    // 780 obf: bootstrap.gr._vjc
    static method_450(arg0: number): number {
        if (class_120.#field_4398 === null) {
            return 0;
        } else {
            return class_120.#field_4398[arg0];
        }
    }

    // 780 obf: bootstrap.gr._vje
    static method_451(arg0: number): boolean {
        if (class_120.#field_4400 === null) {
            return false;
        } else {
            return class_120.#field_4400[arg0];
        }
    }

    // 780 obf: bootstrap.gr._oy
    static method_452(): void {
        try {
            const var1 = (navigator as typeof navigator & { webkitGetGamepads: typeof navigator.getGamepads }).webkitGetGamepads();
            const var2 = var1[0];
            if (var2 !== undefined) {
                if (class_120.#field_4398 === null) {
                    class_120.#field_4398 = new Array<number>(var2!.axes.length);
                }
                for (let var3 = 0; var3 < var2!.axes.length; var3++) {
                    class_120.#field_4398[var3] = var2!.axes[var3];
                }
                if (class_120.#field_4400 === null) {
                    class_120.#field_4400 = new Array<boolean>(var2!.buttons.length);
                }
                for (let var4 = 0; var4 < var2!.buttons.length; var4++) {
                    class_120.#field_4400[var4] = +var2!.buttons[var4] > 0 ? true : false;
                }
            } else {
                class_120.#field_4398 = null;
                class_120.#field_4400 = null;
            }
        } catch ($ex) {
            if (!class_120.#field_4397) {
                class_120.#field_4397 = true;
            }
        }
    }

    // 780 obf: bootstrap.gr.i
    static #method_4093(arg0?: unknown): void {}

    // 780 obf: bootstrap.gr.e
    static #method_4094(arg0?: unknown): void {}
}
