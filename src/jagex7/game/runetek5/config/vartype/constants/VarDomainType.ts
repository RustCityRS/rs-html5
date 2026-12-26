import { class_56 } from '../../../../../unidentified/class_56';
import { Js5ConfigGroup_ } from '../../Js5ConfigGroup';

// 780 obf: bootstrap.sd
export type VarDomainType = NonNullable<ReturnType<typeof VarDomainType.getByID>>;

// 780 obf: bootstrap.sd.a
const field_5348 = {
    // 780 obf: bootstrap.sd._drf
    field_1440: {
        configGroup: Js5ConfigGroup_.field_368,
        serialID: 0,
        field_2561: true,
        field_2562: true,

        // 780 obf: bootstrap.sd._irj
        method_1873(arg0: { field_2563?: boolean; field_2564: class_56 }) {
            if (arg0.field_2563 && arg0.field_2564 === class_56.field_2544) {
                return -1;
            } else {
                return arg0.field_2564.defaultValue;
            }
        }
    },
    // 780 obf: bootstrap.sd._drd
    field_1439: {
        configGroup: Js5ConfigGroup_.field_369,
        serialID: 1,
        field_2561: false,
        field_2562: true,

        // 780 obf: bootstrap.sd._irj
        method_1873(arg0: { field_2563?: boolean; field_2564: class_56 }) {
            if (arg0.field_2563 && arg0.field_2564 === class_56.field_2544) {
                return -1;
            } else {
                return arg0.field_2564.defaultValue;
            }
        }
    },
    // 780 obf: bootstrap.sd._uzu
    field_2565: {
        configGroup: Js5ConfigGroup_.field_370,
        serialID: 2,
        field_2561: true,
        field_2562: true,

        // 780 obf: bootstrap.sd._irj
        method_1873(arg0: { field_2563?: boolean; field_2564: class_56 }) {
            if (arg0.field_2563 && (arg0.field_2564 === class_56.field_2541 || arg0.field_2564 === class_56.field_2544)) {
                return -1;
            } else {
                return arg0.field_2564.defaultValue;
            }
        }
    },
    // 780 obf: bootstrap.sd._uzv
    field_2566: {
        configGroup: Js5ConfigGroup_.field_374,
        serialID: 6,
        field_2561: true,
        field_2562: true,

        // 780 obf: bootstrap.sd._irj
        method_1873(arg0: { field_2564: class_56 }) {
            return arg0.field_2564.defaultValue;
        }
    },
    // 780 obf: bootstrap.sd._uzw
    field_2567: {
        configGroup: Js5ConfigGroup_.field_375,
        serialID: 7,
        field_2561: true,
        field_2562: false,

        // 780 obf: bootstrap.sd._irj
        method_1873(arg0: { field_2564: class_56 }) {
            return arg0.field_2564.defaultValue;
        }
    }
};

// 780 mapped synthetic type
type Entry = (typeof field_5348)[keyof typeof field_5348];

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

// 780 obf: bootstrap.sd.b
const method_4437 = (arg0: number): Entry | null => {
    for (const var1 in field_5348) {
        const var2 = (field_5348 as Record<string, Member>)[var1];
        if (var2.serialID === arg0) {
            return var2;
        }
    }
    return null;
};
// 780 obf: bootstrap.sd.getByID
(
    field_5348 as typeof field_5348 & {
        // 780 obf: bootstrap.getByID
        getByID(key: number): Entry | null;
    }
).getByID = method_4437;

// 780 obf: bootstrap.sd
export const VarDomainType = field_5348 as typeof field_5348 & {
    // 780 obf: bootstrap.getByID
    getByID(key: number): Entry | null;
};
