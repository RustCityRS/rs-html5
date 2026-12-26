import { BaseVarType } from '../game/runetek5/config/vartype/BaseVarType';

// 780 obf: bootstrap.bnc
export type class_56 = NonNullable<ReturnType<typeof class_56.getByID>>;

// 780 obf: bootstrap.bnc.a
const field_5347 = {
    // 780 obf: bootstrap.bnc._hkh
    field_2541: {
        serialID: 0,
        field_2542: 'i',
        field_2543: BaseVarType.field_2537,
        defaultValue: 0
    },
    // 780 obf: bootstrap.bnc._hkm
    field_2544: {
        serialID: 1,
        field_2542: '1',
        field_2543: BaseVarType.field_2537,
        defaultValue: 0
    },
    // 780 obf: bootstrap.bnc._hkn
    field_2545: {
        serialID: 6,
        field_2542: 'A',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hko
    field_2546: {
        serialID: 9,
        field_2542: 'I',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hkp
    field_2547: {
        serialID: 10,
        field_2542: 'K',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hkq
    field_2548: {
        serialID: 13,
        field_2542: 'O',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hks
    field_2549: {
        serialID: 17,
        field_2542: 'S',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hkt
    field_2550: {
        serialID: 22,
        field_2542: 'c',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hkv
    field_2551: {
        serialID: 23,
        field_2542: 'd',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hkx
    field_2552: {
        serialID: 24,
        field_2542: 'e',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hky
    field_2553: {
        serialID: 26,
        field_2542: 'g',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hla
    field_2554: {
        serialID: 29,
        field_2542: 'k',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._drd
    field_1439: {
        serialID: 32,
        field_2542: 'n',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hlc
    field_2209: {
        serialID: 33,
        field_2542: 'o',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hle
    field_2555: {
        serialID: 34,
        field_2542: 'p',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hlf
    field_2539: {
        serialID: 36,
        field_2542: 's',
        field_2543: BaseVarType.field_2539,
        defaultValue: ''
    },
    // 780 obf: bootstrap.bnc._hlg
    field_2556: {
        serialID: 38,
        field_2542: 'u',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hli
    field_2557: {
        serialID: 39,
        field_2542: 'v',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._dk
    field_341: {
        serialID: 41,
        field_2542: 'y',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hlk
    field_2558: {
        serialID: 44,
        field_2542: '€',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    },
    // 780 obf: bootstrap.bnc._hlm
    field_2559: {
        serialID: 56,
        field_2542: '§',
        field_2543: BaseVarType.field_2538,
        defaultValue: {
            high: 0xffffffff,
            low: 0xffffffff
        }
    },
    // 780 obf: bootstrap.bnc._hlq
    field_2560: {
        serialID: 73,
        field_2542: 'J',
        field_2543: BaseVarType.field_2537,
        defaultValue: -1
    }
};

// 780 mapped synthetic type
type Entry = (typeof field_5347)[keyof typeof field_5347];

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

// 780 obf: bootstrap.bnc.b
const method_4436 = (arg0: number): Entry | null => {
    for (const var1 in field_5347) {
        const var2 = (field_5347 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 780 obf: bootstrap.bnc.getByID
(
    field_5347 as typeof field_5347 & {
        // 780 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4436;

// 780 obf: bootstrap.bnc
export const class_56 = field_5347 as typeof field_5347 & {
    // 780 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
