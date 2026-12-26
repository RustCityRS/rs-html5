import type { TelemetryGridGroup } from './TelemetryGridGroup';

// 854 obf: bootstrap.bog.g
// 854 obf: bootstrap.bog
export class TelemetryGrid {
    // 854 obf: bootstrap.bog.h
    static readonly #field_6164 = 5;

    // 854 obf: bootstrap.bog.b
    static #field_6165: { id: number }[] = [];

    private constructor() {}

    // 854 obf: bootstrap.bog._cyw
    static method_2998(): { id: number }[] {
        return TelemetryGrid.#field_6165;
    }

    // 854 obf: bootstrap.bog._cyy
    static method_2999(arg0: number): number {
        for (let var1 = 0; var1 < TelemetryGrid.#field_6165.length; var1++) {
            if (TelemetryGrid.#field_6165[var1].id === arg0) {
                return var1;
            }
        }
        return -1;
    }

    // 854 obf: bootstrap.bog.i
    // 854 obf: bootstrap.bog._cyz
    static method_1224(arg0?: number): { id: number } {
        if (arg0! < 0 || arg0! >= TelemetryGrid.#field_6165.length || arg0 === undefined || arg0 === null) {
            throw new Error('1063 ');
        }
        return TelemetryGrid.#field_6165[arg0];
    }

    // 854 obf: bootstrap.bog.d
    // 854 obf: bootstrap.bog._czb
    static method_3000(arg0: TelemetryGridGroup, arg1?: number): number {
        if (arg1! < -1 || arg1! > TelemetryGrid.#field_6165.length) {
            throw new Error('1064 ');
        }
        if (TelemetryGrid.#field_6165.length === TelemetryGrid.#field_6164) {
            throw new Error('1065 ');
        }
        if (TelemetryGrid.#method_4853(arg0.id) !== -1) {
            throw new Error('1066 ' + arg0.id);
        }
        if (arg1 === undefined || arg1 === null || arg1 === -1) {
            arg1 = TelemetryGrid.#field_6165.length;
        }
        TelemetryGrid.#field_6165.splice(arg1, 0, arg0);
        return arg1;
    }

    // 854 obf: bootstrap.bog.c
    // 854 obf: bootstrap.bog._czd
    static method_3001(arg0?: number): void {
        if (arg0! < 0 || arg0! >= TelemetryGrid.#field_6165.length || arg0 === undefined || arg0 === null) {
            throw new Error('1067 ');
        }
        TelemetryGrid.#field_6165.splice(arg0, 1);
    }

    // 854 obf: bootstrap.bog.e
    // 854 obf: bootstrap.bog._beq
    static method_64(): void {
        TelemetryGrid.#field_6165 = [];
    }

    // 854 obf: bootstrap.bog.a
    static readonly #method_4853 = TelemetryGrid.method_2999;
}
