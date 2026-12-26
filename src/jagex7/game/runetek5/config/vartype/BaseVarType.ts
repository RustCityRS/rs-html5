import type { Int64Parts } from '../../../../bytepacking/Packet';
import { CoordFine } from '../../../shared/movement/CoordFine';

// 780 obf: bootstrap.bmt
export type BaseVarType = NonNullable<ReturnType<typeof BaseVarType.getByID>>;
// 780 mapped synthetic type
type OptionKeys<T> = T extends object ? keyof T : never;
// 780 mapped synthetic type
type FactoryOption<T, K extends OptionKeys<T>> = T extends object ? NonNullable<T[K & keyof T]> : never;

// 780 obf: bootstrap.bmt.a
const field_5346 = {
    // 780 obf: bootstrap.bmt._izp
    field_2537: {
        serialID: 0,

        // 780 obf: bootstrap.bmt.decode
        decode(arg0: { g4s(): number }): number {
            return arg0.g4s();
        }
    },
    // 780 obf: bootstrap.bmt._izr
    field_2538: {
        serialID: 1,

        // 780 obf: bootstrap.bmt.decode
        decode(arg0: { method_305(): Int64Parts }): Int64Parts {
            return arg0.method_305();
        }
    },
    // 780 obf: bootstrap.bmt._hlf
    field_2539: {
        serialID: 2,

        // 780 obf: bootstrap.bmt.decode
        decode<Value>(arg0: { method_315(arg0: boolean): Value }): Value {
            return arg0.method_315(true);
        }
    },
    // 780 obf: bootstrap.bmt._izs
    field_2540: {
        serialID: 3,

        // 780 obf: bootstrap.bmt.decode
        decode(arg0: FactoryOption<Parameters<typeof CoordFine>[0], 'field_49'>) {
            return CoordFine({ field_49: arg0 });
        }
    }
};

// 780 mapped synthetic type
type Entry = (typeof field_5346)[keyof typeof field_5346];

// 780 mapped synthetic type
type Member =
    | Entry
    | ({
          // 780 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 780 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 780 obf: bootstrap.bmt.getByID
(
    field_5346 as typeof field_5346 & {
        // 780 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = (arg0: number): Entry | null => {
    for (const var1 in field_5346) {
        const var2 = (field_5346 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 780 obf: bootstrap.bmt.b
const method_4435 = (
    field_5346 as typeof field_5346 & {
        // 780 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID;

// 780 obf: bootstrap.bmt
export const BaseVarType = field_5346 as typeof field_5346 & {
    // 780 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
