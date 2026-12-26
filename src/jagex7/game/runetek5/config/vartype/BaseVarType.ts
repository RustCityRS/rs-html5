import type { Int64Parts } from '../../../../bytepacking/Packet';
import { CoordFine } from '../../../shared/movement/CoordFine';

// 789 obf: bootstrap.le
export type BaseVarType = NonNullable<ReturnType<typeof BaseVarType.getByID>>;
// 789 mapped synthetic type
type OptionKeys<T> = T extends object ? keyof T : never;
// 789 mapped synthetic type
type FactoryOption<T, K extends OptionKeys<T>> = T extends object ? NonNullable<T[K & keyof T]> : never;

// 789 obf: bootstrap.le.a
const field_5259 = {
    // 789 obf: bootstrap.le._jbh
    field_1593: {
        serialID: 0,

        // 789 obf: bootstrap.le.decode
        decode(arg0: { g4s(): number }): number {
            return arg0.g4s();
        }
    },
    // 789 obf: bootstrap.le._jbj
    field_1594: {
        serialID: 1,

        // 789 obf: bootstrap.le.decode
        decode(arg0: { method_295(): Int64Parts }): Int64Parts {
            return arg0.method_295();
        }
    },
    // 789 obf: bootstrap.le._hnj
    field_1595: {
        serialID: 2,

        // 789 obf: bootstrap.le.decode
        decode<Value>(arg0: { method_305(arg0: boolean): Value }): Value {
            return arg0.method_305(true);
        }
    },
    // 789 obf: bootstrap.le._jbl
    field_1596: {
        serialID: 3,

        // 789 obf: bootstrap.le.decode
        decode(arg0: FactoryOption<Parameters<typeof CoordFine>[0], 'field_120'>) {
            return CoordFine({ field_120: arg0 });
        }
    }
};

// 789 mapped synthetic type
type Entry = (typeof field_5259)[keyof typeof field_5259];

// 789 mapped synthetic type
type Member =
    | Entry
    | ({
          // 789 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 789 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 789 obf: bootstrap.le.getByID
(
    field_5259 as typeof field_5259 & {
        // 789 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = (arg0: number): Entry | null => {
    for (const var1 in field_5259) {
        const var2 = (field_5259 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 789 obf: bootstrap.le.b
const method_4535 = (
    field_5259 as typeof field_5259 & {
        // 789 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID;

// 789 obf: bootstrap.le
export const BaseVarType = field_5259 as typeof field_5259 & {
    // 789 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
