import type { Int64Parts } from '../../../../bytepacking/Packet';
import { CoordFine } from '../../../shared/movement/CoordFine';

// 783 obf: bootstrap.us
export type BaseVarType = NonNullable<ReturnType<typeof BaseVarType.getByID>>;
// 783 mapped synthetic type
type OptionKeys<T> = T extends object ? keyof T : never;
// 783 mapped synthetic type
type FactoryOption<T, K extends OptionKeys<T>> = T extends object ? NonNullable<T[K & keyof T]> : never;

// 783 obf: bootstrap.us.a
const field_5185 = {
    // 783 obf: bootstrap.us._izf
    field_1786: {
        serialID: 0,

        // 783 obf: bootstrap.us.decode
        decode(arg0: { g4s(): number }): number {
            return arg0.g4s();
        }
    },
    // 783 obf: bootstrap.us._izh
    field_1787: {
        serialID: 1,

        // 783 obf: bootstrap.us.decode
        decode(arg0: { method_472(): Int64Parts }): Int64Parts {
            return arg0.method_472();
        }
    },
    // 783 obf: bootstrap.us._hku
    field_1788: {
        serialID: 2,

        // 783 obf: bootstrap.us.decode
        decode<Value>(arg0: { method_190(arg0: boolean): Value }): Value {
            return arg0.method_190(true);
        }
    },
    // 783 obf: bootstrap.us._izi
    field_1789: {
        serialID: 3,

        // 783 obf: bootstrap.us.decode
        decode(arg0: FactoryOption<Parameters<typeof CoordFine>[0], 'field_1518'>) {
            return CoordFine({ field_1518: arg0 });
        }
    }
};

// 783 mapped synthetic type
type Entry = (typeof field_5185)[keyof typeof field_5185];

// 783 mapped synthetic type
type Member =
    | Entry
    | ({
          // 783 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 783 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 783 obf: bootstrap.us.getByID
(
    field_5185 as typeof field_5185 & {
        // 783 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = (arg0: number): Entry | null => {
    for (const var1 in field_5185) {
        const var2 = (field_5185 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 783 obf: bootstrap.us.b
const method_4450 = (
    field_5185 as typeof field_5185 & {
        // 783 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID;

// 783 obf: bootstrap.us
export const BaseVarType = field_5185 as typeof field_5185 & {
    // 783 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
