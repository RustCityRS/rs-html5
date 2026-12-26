import type { Isaac } from '../../../encryption/Isaac';
import { Packet } from '../../../bytepacking/Packet';

// 858 obf: bootstrap.bdd
export interface OutgoingMessage {
    // 858 obf: bootstrap.bdd._eex
    method_1430: () => number;

    // 858 obf: bootstrap.bdd._eez
    method_1431: (arg0: number) => void;
    // 858 obf: bootstrap.bdd._efb
    packet: Packet;

    // 858 obf: bootstrap.bdd.setup
    setup: (arg0: number, arg1: number, arg2?: Isaac) => void;
}

// 858 obf: bootstrap.bdd
export const OutgoingMessage = (arg0?: unknown) => {
    let var1: number;
    let var2: number;
    let var3: Packet;
    let var4: number;

    const var5 = {
        // 858 obf: bootstrap.bdd._eex
        method_1430(): number {
            return var4;
        },

        // 858 obf: bootstrap.bdd._eez
        method_1431(arg0: number): void {
            var4 = arg0;
        },

        setup(arg0: number, arg1: number, arg2?: Isaac): void {
            var1 = arg0;
            var2 = arg1;
            if (var2 === -1) {
                var3 = new Packet(260, undefined, arg2);
            } else if (var2 === -2) {
                var3 = new Packet(1e4, undefined, arg2);
            } else if (var2 <= 18) {
                var3 = new Packet(20, undefined, arg2);
            } else if (var2 <= 98) {
                var3 = new Packet(100, undefined, arg2);
            } else {
                var3 = new Packet(260, undefined, arg2);
            }

            var5.packet = var3;
            var4 = 0;
            if (arg2 !== undefined) {
                var3.p1enc(var1);
            } else {
                var3.p1(var1);
            }
        }
    } as OutgoingMessage;

    return var5;
};
