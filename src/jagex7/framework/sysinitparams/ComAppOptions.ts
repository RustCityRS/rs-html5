import { Packet } from '../../bytepacking/Packet';

// 855 obf: bootstrap.ct

// 855 obf: bootstrap.ct

// 855 obf: bootstrap.ct.a
// 855 obf: bootstrap.ct
export const ComAppOptions = (() => {
    const var1: {
        // 855 obf: bootstrap.ct._eax
        field_1867: { getValue: () => number };

        // 855 obf: bootstrap.ct._ebk
        encode$0: () => Packet;
    } = {
        field_1867: {
            // 855 obf: bootstrap.ct.getValue
            getValue(): number {
                return 4;
            }
        },

        encode$0() {
            const var1 = Packet(ComAppOptions.field_1866);
            var1.method_179(ComAppOptions.field_1865);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            var1.method_179(0);
            return var1;
        }
    };

    return var1;
}) as (() => { field_1867: { getValue: () => number }; encode$0: () => Packet }) & {
    // 855 obf: bootstrap.ct._xyc
    field_1865: number;
    // 855 obf: bootstrap.ct._xye
    field_1866: number;
};
// 855 obf: bootstrap.ct._xyc
ComAppOptions.field_1865 = 34;
// 855 obf: bootstrap.ct._xye
ComAppOptions.field_1866 = 44;
