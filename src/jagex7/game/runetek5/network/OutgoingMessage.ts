import { Packet } from '../../../bytepacking/Packet';

// 854 obf: bootstrap.bjy
export interface OutgoingMessage {
    // 854 obf: bootstrap.bjy._efb
    method_2931: () => number;

    // 854 obf: bootstrap.bjy._efd
    method_2932: (arg0: number) => void;
    // 854 obf: bootstrap.bjy._efe
    packet: Packet;

    // 854 obf: bootstrap.bjy.setup
    setup: (arg0: number, arg1: number, arg2?: unknown) => void;
}

// 854 obf: bootstrap.bjy
export const OutgoingMessage = (arg0?: unknown) => {
    let var1: number;
    let var2: number;
    let var3: Packet;
    let var4: number;

    const var5 = {
        // 854 obf: bootstrap.bjy._efb
        method_2931(): number {
            return var4;
        },

        // 854 obf: bootstrap.bjy._efd
        method_2932(arg0: number): void {
            var4 = arg0;
        },

        setup(arg0: number, arg1: number, arg2?: unknown): void {
            var1 = arg0;
            var2 = arg1;
            if (var2 === -1) {
                var3 = Packet(260, undefined, arg2);
            } else if (var2 === -2) {
                var3 = Packet(1e4, undefined, arg2);
            } else if (var2 <= 18) {
                var3 = Packet(20, undefined, arg2);
            } else if (var2 <= 98) {
                var3 = Packet(100, undefined, arg2);
            } else {
                var3 = Packet(260, undefined, arg2);
            }

            var5.packet = var3;
            var4 = 0;
            if (arg2 !== undefined) {
                var3.method_150(var1);
            } else {
                var3.method_149(var1);
            }
        }
    } as OutgoingMessage;

    return var5;
};
