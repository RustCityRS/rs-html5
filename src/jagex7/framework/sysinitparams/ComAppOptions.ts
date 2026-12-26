import { Packet } from '../../bytepacking/Packet';

// 858 obf: bootstrap.tq

// 858 obf: bootstrap.tq

// 858 obf: bootstrap.tq.a
// 858 obf: bootstrap.tq
export const ComAppOptions = (() => {
    const var1: {
        // 858 obf: bootstrap.tq._ebu
        field_817: { getValue: () => number };

        // 858 obf: bootstrap.tq._ech
        encode$0: () => Packet;
    } = {
        field_817: {
            // 858 obf: bootstrap.tq.getValue
            getValue(): number {
                return 4;
            }
        },

        encode$0() {
            const var1 = new Packet(ComAppOptions.field_816);
            var1.p1(ComAppOptions.field_815);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            var1.p1(0);
            return var1;
        }
    };

    return var1;
}) as (() => { field_817: { getValue: () => number }; encode$0: () => Packet }) & {
    // 858 obf: bootstrap.tq._xxo
    field_815: number;
    // 858 obf: bootstrap.tq._xxp
    field_816: number;
};
// 858 obf: bootstrap.tq._xxo
ComAppOptions.field_815 = 34;
// 858 obf: bootstrap.tq._xxp
ComAppOptions.field_816 = 44;
