import { Packet } from '../../../../bytepacking/Packet';

// 783 obf: bootstrap.bli
export class HostPlatformStats {
    // 783 obf: bootstrap.bli._bcp
    readonly serialize: () => Packet;

    // 783 obf: bootstrap.bli._pnl
    readonly method_3862: () => number;

    // 783 obf: bootstrap.bli._bg
    method_1: (arg0: {
        // 783 obf: bootstrap._bh
        field_159: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
    }) => void;

    // 783 obf: bootstrap.bli.<init>
    constructor(arg0: unknown) {
        let method_7774: () => number;
        const var3 = 7;
        const var4 = '';
        let var5 = '';
        const var6 = '';
        let var7 = '';
        const var8 = '';
        const var9 = '';
        let var10 = navigator.userAgent;
        let var11: {
            // 783 obf: bootstrap._bh
            field_159: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        };
        const var12 = new Array<unknown>(3);
        method_7774 = (): number => {
            let var1 = 38;
            var1 += Packet.method_449(var4, true);
            var1 += Packet.method_449(var5, true);
            var1 += Packet.method_449(var6, true);
            var1 += Packet.method_449(var7, true);
            var1 += Packet.method_449(var8, true);
            var1 += Packet.method_449(var9, true);
            var1 += Packet.method_449(var10, true);
            return var1;
        };
        this.serialize = () => {
            const var1_2 = new Packet(method_7774());
            var1_2.method_454(var3);
            var1_2.method_454(0);
            var1_2.method_454(0);
            var1_2.method_454(0);
            var1_2.method_454(0);
            var1_2.method_454(0);
            var1_2.method_454(0);
            var1_2.method_454(0);
            var1_2.method_454(0);
            var1_2.method_456(0);
            var1_2.method_454(1);
            var1_2.method_457(0);
            var1_2.method_456(0);
            var1_2.method_465(var4, true);
            var1_2.method_465(var5, true);
            var1_2.method_465(var6, true);
            var1_2.method_465(var7, true);
            var1_2.method_454(0);
            var1_2.method_456(0);
            var1_2.method_465(var8, true);
            var1_2.method_465(var9, true);
            var1_2.method_454(0);
            var1_2.method_454(0);
            for (let var2 = 0; var2 < var12.length; var2++) {
                var1_2.method_458(0);
            }
            var1_2.method_458(0);
            var1_2.method_465(var10, true);
            return var1_2;
        };
        this.method_3862 = method_7774;
        this.method_1 = (arg0: {
            // 783 obf: bootstrap._bh
            field_159: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        }) => {
            var11 = arg0;
            const var1 = var11.field_159.gl;
            if (var1 !== undefined) {
                var5 = var1.getParameter(var1.RENDERER);
                var7 = var1.getParameter(var1.VERSION);
            }
            if (var10.length > 120) {
                var10 = var10.substr(0, 120);
            }
        };
    }
}
