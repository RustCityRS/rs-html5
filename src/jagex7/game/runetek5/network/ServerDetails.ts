import type { Client } from '../../../../Client';
// 858 obf: bootstrap.bho
export interface ServerDetails {
    // 858 obf: bootstrap.bho._ri
    isMapQuickchat: () => boolean;

    // 858 obf: bootstrap.bho._rj
    setMapQuickChat: (arg0: boolean) => void;

    // 858 obf: bootstrap.bho._rn
    getRebootTimer: () => number;

    // 858 obf: bootstrap.bho._ro
    setRebootTimer: (arg0: number) => void;

    // 858 obf: bootstrap.bho._rq
    isMapMembers: () => boolean;

    // 858 obf: bootstrap.bho._rt
    setMapMembers: (arg0: boolean) => void;

    // 858 obf: bootstrap.bho._rv
    mainLogic: () => void;
}

// 858 obf: bootstrap.bho
export const ServerDetails = (arg0: {
    // 858 obf: bootstrap._hf
    field_1686: typeof Client;
}) => {
    let var1: typeof Client;
    let var2 = false;

    let var3 = 0;

    let var4 = false;

    if (arg0.field_1686 !== undefined) {
        var1 = arg0.field_1686;
    } else {
        throw new Error('869 ');
    }
    const var5: ServerDetails = {
        // 858 obf: bootstrap.bho._ri
        isMapQuickchat(): boolean {
            return var2;
        },

        // 858 obf: bootstrap.bho._rj
        setMapQuickChat(arg0: boolean): void {
            var2 = arg0;
        },

        // 858 obf: bootstrap.bho._rn
        getRebootTimer(): number {
            return var3;
        },

        // 858 obf: bootstrap.bho._ro
        setRebootTimer(arg0: number): void {
            var3 = arg0;
            var1.transmissionManager.method_2390();
        },

        // 858 obf: bootstrap.bho._rq
        isMapMembers(): boolean {
            return var4;
        },

        // 858 obf: bootstrap.bho._rt
        setMapMembers(arg0: boolean): void {
            var4 = arg0;
            var1.configProvider.method_2152(var4);
        },

        // 858 obf: bootstrap.bho._rv
        mainLogic(): void {
            if (var3 > 1) {
                var3--;
                var1.transmissionManager.method_2390();
            }
        }
    };
    return var5;
};
