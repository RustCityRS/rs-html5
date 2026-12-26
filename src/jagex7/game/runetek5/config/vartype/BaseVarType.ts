import type { Int64Parts } from '../../../../bytepacking/Packet';
import { CoordFine } from '../../../shared/movement/CoordFine';

// 822 obf: bootstrap.boe
export type BaseVarType = NonNullable<ReturnType<typeof BaseVarType.getByID>>;
// 822 mapped synthetic type
type OptionKeys<T> = T extends object ? keyof T : never;
// 822 mapped synthetic type
type FactoryOption<T, K extends OptionKeys<T>> = T extends object ? NonNullable<T[K & keyof T]> : never;

// 822 obf: bootstrap.boe.a
const field_5404 = {
    // 822 obf: bootstrap.boe._jgp
    field_1522: {
        serialID: 0,

        // 822 obf: bootstrap.boe.decode
        decode(arg0: { g4s(): number }): number {
            return arg0.g4s();
        }
    },
    // 822 obf: bootstrap.boe._jgr
    field_1523: {
        serialID: 1,

        // 822 obf: bootstrap.boe.decode
        decode(arg0: { method_832(): Int64Parts }): Int64Parts {
            return arg0.method_832();
        }
    },
    // 822 obf: bootstrap.boe._hqz
    field_1524: {
        serialID: 2,

        // 822 obf: bootstrap.boe.decode
        decode<Value>(arg0: { method_841(arg0: boolean): Value }): Value {
            return arg0.method_841(true);
        }
    },
    // 822 obf: bootstrap.boe._jgt
    field_1525: {
        serialID: 3,

        // 822 obf: bootstrap.boe.decode
        decode(arg0: FactoryOption<Parameters<typeof CoordFine>[0], 'field_1521'>) {
            return CoordFine({ field_1521: arg0 });
        }
    }
};

// 822 mapped synthetic type
type Entry = (typeof field_5404)[keyof typeof field_5404];

// 822 mapped synthetic type
type Member =
    | Entry
    | ({
          // 822 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 822 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 822 obf: bootstrap.boe.getByID
(
    field_5404 as typeof field_5404 & {
        // 822 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = (arg0: number): Entry | null => {
    for (const var1 in field_5404) {
        const var2 = (field_5404 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 822 obf: bootstrap.boe.b
const method_4658 = (
    field_5404 as typeof field_5404 & {
        // 822 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID;

// 822 obf: bootstrap.boe
export const BaseVarType = field_5404 as typeof field_5404 & {
    // 822 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
