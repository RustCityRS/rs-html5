import type { TelemetryGridGroup } from './TelemetryGridGroup';
// 858 obf: bootstrap.pz.i
const field_4430 = 5;
// 858 obf: bootstrap.pz.g
// 858 obf: bootstrap.pz
export class TelemetryGrid {
    private constructor() {}

    // 858 obf: bootstrap.pz._czh
    static readonly method_2485: () => TelemetryGridGroup[] = () => field_4432;

    // 858 obf: bootstrap.pz._czi
    static readonly method_2486 = (arg0: number): number => {
        for (let var1 = 0; var1 < field_4432.length; var1++) {
            if (field_4432[var1].id === arg0) {
                return var1;
            }
        }
        return -1;
    };

    // 858 obf: bootstrap.pz._czk
    static readonly method_1042: (arg0?: number) => TelemetryGridGroup = (arg0?: number) => {
        if (arg0! < 0 || arg0! >= field_4432.length || arg0 === undefined || arg0 === null) {
            throw new Error('927 ');
        }
        return field_4432[arg0];
    };

    // 858 obf: bootstrap.pz._czl
    static readonly method_2487: (arg0: TelemetryGridGroup, arg1?: number) => number = (arg0, arg1?: number): number => {
        if (arg1! < -1 || arg1! > field_4432.length) {
            throw new Error('928 ');
        }
        if (field_4432.length === field_4430) {
            throw new Error('929 ');
        }
        if (field_4433(arg0.id) !== -1) {
            throw new Error('930 ' + arg0.id);
        }
        if (arg1 === undefined || arg1 === null || arg1 === -1) {
            arg1 = field_4432.length;
        }
        field_4432.splice(arg1, 0, arg0);
        return arg1;
    };

    // 858 obf: bootstrap.pz._czm
    static readonly method_2488 = (arg0?: number): void => {
        if (arg0! < 0 || arg0! >= field_4432.length || arg0 === undefined || arg0 === null) {
            throw new Error('931 ');
        }
        field_4432.splice(arg0, 1);
    };

    // 858 obf: bootstrap.pz.clear
    static readonly clear = (): void => {
        field_4432 = [];
    };
}
// 858 obf: bootstrap.pz.b
let field_4432: TelemetryGridGroup[] = [];

// 858 obf: bootstrap.pz.h
const field_4433 = TelemetryGrid.method_2486;

// 858 obf: bootstrap.pz.e
const field_4434 = TelemetryGrid.method_1042;

// 858 obf: bootstrap.pz.d
const field_4435 = TelemetryGrid.method_2487;

// 858 obf: bootstrap.pz.c
const field_4436 = TelemetryGrid.method_2488;

// 858 obf: bootstrap.pz.a
const field_4437 = (TelemetryGrid as typeof TelemetryGrid & { reset: unknown }).reset;
