import type { TelemetryGridGroup } from './TelemetryGridGroup';

// 855 obf: bootstrap.bqi.d
// 855 obf: bootstrap.bqi
export class TelemetryGrid {
    // 855 obf: bootstrap.bqi.g
    static readonly #field_6000 = 5;

    // 855 obf: bootstrap.bqi.a
    static #field_6001: { id: number }[] = [];

    private constructor() {}

    // 855 obf: bootstrap.bqi._cym
    static method_3181(): { id: number }[] {
        return TelemetryGrid.#field_6001;
    }

    // 855 obf: bootstrap.bqi._cyo
    static method_3182(arg0: number): number {
        for (let var1 = 0; var1 < TelemetryGrid.#field_6001.length; var1++) {
            if (TelemetryGrid.#field_6001[var1].id === arg0) {
                return var1;
            }
        }
        return -1;
    }

    // 855 obf: bootstrap.bqi.e
    // 855 obf: bootstrap.bqi._cyq
    static method_1607(arg0?: number): { id: number } {
        if (arg0! < 0 || arg0! >= TelemetryGrid.#field_6001.length || arg0 === undefined || arg0 === null) {
            throw new Error('854 ');
        }
        return TelemetryGrid.#field_6001[arg0];
    }

    // 855 obf: bootstrap.bqi.c
    // 855 obf: bootstrap.bqi._cys
    static method_3183(arg0: TelemetryGridGroup, arg1?: number): number {
        if (arg1! < -1 || arg1! > TelemetryGrid.#field_6001.length) {
            throw new Error('855 ');
        }
        if (TelemetryGrid.#field_6001.length === TelemetryGrid.#field_6000) {
            throw new Error('856 ');
        }
        if (TelemetryGrid.#method_4823(arg0.id) !== -1) {
            throw new Error('857 ' + arg0.id);
        }
        if (arg1 === undefined || arg1 === null || arg1 === -1) {
            arg1 = TelemetryGrid.#field_6001.length;
        }
        TelemetryGrid.#field_6001.splice(arg1, 0, arg0);
        return arg1;
    }

    // 855 obf: bootstrap.bqi.b
    // 855 obf: bootstrap.bqi._cyu
    static method_3184(arg0?: number): void {
        if (arg0! < 0 || arg0! >= TelemetryGrid.#field_6001.length || arg0 === undefined || arg0 === null) {
            throw new Error('858 ');
        }
        TelemetryGrid.#field_6001.splice(arg0, 1);
    }

    // 855 obf: bootstrap.bqi.h
    // 855 obf: bootstrap.bqi._bel
    static method_380(): void {
        TelemetryGrid.#field_6001 = [];
    }

    // 855 obf: bootstrap.bqi.i
    static readonly #method_4823 = TelemetryGrid.method_3182;
}
