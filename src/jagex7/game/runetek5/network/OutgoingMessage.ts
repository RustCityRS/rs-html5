import { Packet } from '../../../bytepacking/Packet';

// 855 obf: bootstrap.et
export interface OutgoingMessage {
    // 855 obf: bootstrap.et._eej
    method_3119: () => number;

    // 855 obf: bootstrap.et._eel
    method_3120: (arg0: number) => void;
    // 855 obf: bootstrap.et._eem
    packet: Packet;

    // 855 obf: bootstrap.et.setup
    setup: (arg0: number, arg1: number, arg2?: unknown) => void;
}

// 855 obf: bootstrap.et
export const OutgoingMessage = (arg0?: unknown) => {
    let var1: number;
    let var2: number;
    let var3: Packet;
    let var4: number;

    const var5 = {
        // 855 obf: bootstrap.et._eej
        method_3119(): number {
            return var4;
        },

        // 855 obf: bootstrap.et._eel
        method_3120(arg0: number): void {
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
                var3.method_635(var1);
            } else {
                var3.method_179(var1);
            }
        }
    } as OutgoingMessage;

    return var5;
};
