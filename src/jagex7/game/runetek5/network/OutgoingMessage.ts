import type { Isaac } from '../../../encryption/Isaac';
import { Packet } from '../../../bytepacking/Packet';

// 831 obf: bootstrap.beh
export interface OutgoingMessage {
    // 831 obf: bootstrap.beh._ehz
    method_2368: () => number;

    // 831 obf: bootstrap.beh._eia
    method_2369: (arg0: number) => void;
    // 831 obf: bootstrap.beh._eib
    packet: Packet;

    // 831 obf: bootstrap.beh.setup
    setup: (arg0: number, arg1: number, arg2?: Isaac) => void;
}

// 831 obf: bootstrap.beh
export const OutgoingMessage = (arg0?: unknown) => {
    let var1: number;
    let var2: number;
    let var3: Packet;
    let var4: number;

    const var5 = {
        // 831 obf: bootstrap.beh._ehz
        method_2368(): number {
            return var4;
        },

        // 831 obf: bootstrap.beh._eia
        method_2369(arg0: number): void {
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
                var3.method_211(var1);
            } else {
                var3.method_210(var1);
            }
        }
    } as OutgoingMessage;

    return var5;
};
