import type { Int64Parts } from '../../../../bytepacking/Packet';
import { CoordFine } from '../../../shared/movement/CoordFine';

// 831 obf: bootstrap.sl
export type BaseVarType = NonNullable<ReturnType<typeof BaseVarType.getByID>>;
// 831 mapped synthetic type
type OptionKeys<T> = T extends object ? keyof T : never;
// 831 mapped synthetic type
type FactoryOption<T, K extends OptionKeys<T>> = T extends object ? NonNullable<T[K & keyof T]> : never;

// 831 obf: bootstrap.sl.a
const field_5468 = {
    // 831 obf: bootstrap.sl._jmm
    field_1992: {
        serialID: 0,

        // 831 obf: bootstrap.sl.decode
        decode(arg0: { g4s(): number }): number {
            return arg0.g4s();
        }
    },
    // 831 obf: bootstrap.sl._hwt
    field_1993: {
        serialID: 1,

        // 831 obf: bootstrap.sl.decode
        decode(arg0: { method_231(): Int64Parts }): Int64Parts {
            return arg0.method_231();
        }
    },
    // 831 obf: bootstrap.sl._hty
    field_1994: {
        serialID: 2,

        // 831 obf: bootstrap.sl.decode
        decode<Value>(arg0: { method_241(arg0: boolean): Value }): Value {
            return arg0.method_241(true);
        }
    },
    // 831 obf: bootstrap.sl._hux
    field_1995: {
        serialID: 3,

        // 831 obf: bootstrap.sl.decode
        decode(arg0: FactoryOption<Parameters<typeof CoordFine>[0], 'field_1991'>) {
            return CoordFine({ field_1991: arg0 });
        }
    }
};

// 831 mapped synthetic type
type Entry = (typeof field_5468)[keyof typeof field_5468];

// 831 mapped synthetic type
type Member =
    | Entry
    | ({
          // 831 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 831 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 831 obf: bootstrap.sl.getByID
(
    field_5468 as typeof field_5468 & {
        // 831 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = (arg0: number): Entry | null => {
    for (const var1 in field_5468) {
        const var2 = (field_5468 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 831 obf: bootstrap.sl.b
const method_4632 = (
    field_5468 as typeof field_5468 & {
        // 831 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID;

// 831 obf: bootstrap.sl
export const BaseVarType = field_5468 as typeof field_5468 & {
    // 831 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
