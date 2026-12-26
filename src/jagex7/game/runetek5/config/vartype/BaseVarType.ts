import type { Int64Parts } from '../../../../bytepacking/Packet';
import { CoordFine } from '../../../shared/movement/CoordFine';

// 855 obf: bootstrap.bwy
export type BaseVarType = NonNullable<ReturnType<typeof BaseVarType.getByID>>;
// 855 mapped synthetic type
type OptionKeys<T> = T extends object ? keyof T : never;
// 855 mapped synthetic type
type FactoryOption<T, K extends OptionKeys<T>> = T extends object ? NonNullable<T[K & keyof T]> : never;

// 855 obf: bootstrap.bwy.a
const field_5625 = {
    // 855 obf: bootstrap.bwy._jkb
    field_2143: {
        serialID: 0,

        // 855 obf: bootstrap.bwy.decode
        decode(arg0: { g4s(): number }): number {
            return arg0.g4s();
        }
    },
    // 855 obf: bootstrap.bwy._hvm
    field_2144: {
        serialID: 1,

        // 855 obf: bootstrap.bwy.decode
        decode(arg0: { method_651(): Int64Parts }): Int64Parts {
            return arg0.method_651();
        }
    },
    // 855 obf: bootstrap.bwy._hsu
    field_2145: {
        serialID: 2,

        // 855 obf: bootstrap.bwy.decode
        decode<Value>(arg0: { method_661(arg0: boolean): Value }): Value {
            return arg0.method_661(true);
        }
    },
    // 855 obf: bootstrap.bwy._hto
    field_2146: {
        serialID: 3,

        // 855 obf: bootstrap.bwy.decode
        decode(arg0: FactoryOption<Parameters<typeof CoordFine>[0], 'field_2063'>) {
            return CoordFine({ field_2063: arg0 });
        }
    }
};

// 855 mapped synthetic type
type Entry = (typeof field_5625)[keyof typeof field_5625];

// 855 mapped synthetic type
type Member =
    | Entry
    | ({
          // 855 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 855 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 855 obf: bootstrap.bwy.getByID
(
    field_5625 as typeof field_5625 & {
        // 855 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = (arg0: number): Entry | null => {
    for (const var1 in field_5625) {
        const var2 = (field_5625 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 855 obf: bootstrap.bwy.b
const method_4681 = (
    field_5625 as typeof field_5625 & {
        // 855 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID;

// 855 obf: bootstrap.bwy
export const BaseVarType = field_5625 as typeof field_5625 & {
    // 855 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
