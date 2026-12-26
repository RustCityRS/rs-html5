import type { Packet } from '../../../../bytepacking/Packet';
import type { Int64Parts } from '../../../../bytepacking/Packet';
import { CoordFine } from '../../../shared/movement/CoordFine';

// 858 obf: bootstrap.us
export type BaseVarType = NonNullable<ReturnType<typeof BaseVarType.getByID>>;
// 858 mapped synthetic type
type OptionKeys<T> = T extends object ? keyof T : never;
// 858 mapped synthetic type
type FactoryOption<T, K extends OptionKeys<T>> = T extends object ? NonNullable<T[K & keyof T]> : never;

// 858 obf: bootstrap.us.a
const field_4069 = {
    // 858 obf: bootstrap.us._jkk
    INTEGER: {
        serialID: 0,

        // 858 obf: bootstrap.us.decode
        decode(arg0: Packet): number {
            return arg0.g4s();
        }
    },
    // 858 obf: bootstrap.us._huw
    LONG: {
        serialID: 1,

        // 858 obf: bootstrap.us.decode
        decode(arg0: Packet): Int64Parts {
            return arg0.g8();
        }
    },
    // 858 obf: bootstrap.us._hsa
    STRING: {
        serialID: 2,

        // 858 obf: bootstrap.us.decode
        decode(arg0: Packet): string {
            return arg0.gjstr(true);
        }
    },
    // 858 obf: bootstrap.us._hst
    COORDFINE: {
        serialID: 3,

        // 858 obf: bootstrap.us.decode
        decode(arg0: FactoryOption<Parameters<typeof CoordFine>[0], 'field_853'>) {
            return CoordFine({ field_853: arg0 });
        }
    }
};

// 858 mapped synthetic type
type Entry = (typeof field_4069)[keyof typeof field_4069];

// 858 mapped synthetic type
type Member =
    | Entry
    | ({
          // 858 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }[keyof {
          // 858 obf: bootstrap.getByID
          getByID(key: number): Entry | null;
      }] & { serialID?: never });

// 858 obf: bootstrap.us.getByID
(
    field_4069 as typeof field_4069 & {
        // 858 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = (arg0: number): Entry | null => {
    for (const var1 in field_4069) {
        const var2 = (field_4069 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 858 obf: bootstrap.us.b
const method_3507 = (
    field_4069 as typeof field_4069 & {
        // 858 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID;

// 858 obf: bootstrap.us
export const BaseVarType = field_4069 as typeof field_4069 & {
    // 858 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
