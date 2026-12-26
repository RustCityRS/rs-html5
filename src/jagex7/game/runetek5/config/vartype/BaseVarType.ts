import type { Int64Parts } from '../../../../bytepacking/Packet';
import { CoordFine } from '../../../shared/movement/CoordFine';

// 854 obf: bootstrap.cbh
export type BaseVarType = NonNullable<ReturnType<typeof BaseVarType.getByID>>;
// 854 mapped synthetic type
type OptionKeys<T> = T extends object ? keyof T : never;
// 854 mapped synthetic type
type FactoryOption<T, K extends OptionKeys<T>> = T extends object ? NonNullable<T[K & keyof T]> : never;

// 854 obf: bootstrap.cbh.a
const field_5522 = {
    // 854 obf: bootstrap.cbh._jjz
    field_1915: {
        serialID: 0,

        // 854 obf: bootstrap.cbh.decode
        decode(arg0: { g4s(): number }): number {
            return arg0.g4s();
        }
    },
    // 854 obf: bootstrap.cbh._hvc
    field_1916: {
        serialID: 1,

        // 854 obf: bootstrap.cbh.decode
        decode(arg0: { method_114(): Int64Parts }): Int64Parts {
            return arg0.method_114();
        }
    },
    // 854 obf: bootstrap.cbh._hsg
    field_1917: {
        serialID: 2,

        // 854 obf: bootstrap.cbh.decode
        decode<Value>(arg0: { method_111(arg0: boolean): Value }): Value {
            return arg0.method_111(true);
        }
    },
    // 854 obf: bootstrap.cbh._htd
    field_1918: {
        serialID: 3,

        // 854 obf: bootstrap.cbh.decode
        decode(arg0: FactoryOption<Parameters<typeof CoordFine>[0], 'field_1519'>) {
            return CoordFine({ field_1519: arg0 });
        }
    }
};

// 854 mapped synthetic type
type Entry = (typeof field_5522)[keyof typeof field_5522];

// 854 mapped synthetic type
type Member =
    | Entry
    | ({
          // 854 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 854 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 854 obf: bootstrap.cbh.getByID
(
    field_5522 as typeof field_5522 & {
        // 854 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = (arg0: number): Entry | null => {
    for (const var1 in field_5522) {
        const var2 = (field_5522 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 854 obf: bootstrap.cbh.b
const method_4659 = (
    field_5522 as typeof field_5522 & {
        // 854 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID;

// 854 obf: bootstrap.cbh
export const BaseVarType = field_5522 as typeof field_5522 & {
    // 854 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
