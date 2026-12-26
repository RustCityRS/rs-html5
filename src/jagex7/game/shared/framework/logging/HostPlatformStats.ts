import { Packet } from '../../../../bytepacking/Packet';

// 789 obf: bootstrap.bnv
export class HostPlatformStats {
    // 789 obf: bootstrap.bnv._bch
    readonly serialize: () => Packet;

    // 789 obf: bootstrap.bnv._pvn
    readonly method_3785: () => number;

    // 789 obf: bootstrap.bnv._bi
    method_27: (arg0: {
        // 789 obf: bootstrap._bj
        field_259: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
    }) => void;

    // 789 obf: bootstrap.bnv.<init>
    constructor(arg0: unknown) {
        let method_7864: () => number;
        const var3 = 7;
        const var4 = '';
        let var5 = '';
        const var6 = '';
        let var7 = '';
        const var8 = '';
        const var9 = '';
        let var10 = navigator.userAgent;
        let var11: {
            // 789 obf: bootstrap._bj
            field_259: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        };
        const var12 = new Array<unknown>(3);
        method_7864 = (): number => {
            let var1 = 38;
            var1 += Packet.method_273(var4, true);
            var1 += Packet.method_273(var5, true);
            var1 += Packet.method_273(var6, true);
            var1 += Packet.method_273(var7, true);
            var1 += Packet.method_273(var8, true);
            var1 += Packet.method_273(var9, true);
            var1 += Packet.method_273(var10, true);
            return var1;
        };
        this.serialize = () => {
            const var1_2 = new Packet(method_7864());
            var1_2.method_187(var3);
            var1_2.method_187(0);
            var1_2.method_187(0);
            var1_2.method_187(0);
            var1_2.method_187(0);
            var1_2.method_187(0);
            var1_2.method_187(0);
            var1_2.method_187(0);
            var1_2.method_187(0);
            var1_2.method_186(0);
            var1_2.method_187(1);
            var1_2.method_280(0);
            var1_2.method_186(0);
            var1_2.method_287(var4, true);
            var1_2.method_287(var5, true);
            var1_2.method_287(var6, true);
            var1_2.method_287(var7, true);
            var1_2.method_187(0);
            var1_2.method_186(0);
            var1_2.method_287(var8, true);
            var1_2.method_287(var9, true);
            var1_2.method_187(0);
            var1_2.method_187(0);
            for (let var2 = 0; var2 < var12.length; var2++) {
                var1_2.method_196(0);
            }
            var1_2.method_196(0);
            var1_2.method_287(var10, true);
            return var1_2;
        };
        this.method_3785 = method_7864;
        this.method_27 = (arg0: {
            // 789 obf: bootstrap._bj
            field_259: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        }) => {
            var11 = arg0;
            if (var11.field_259 !== undefined && var11.field_259.gl !== undefined) {
                const var1 = var11.field_259.gl;
                var5 = var1.getParameter(var1.RENDERER);
                var7 = var1.getParameter(var1.VERSION);
            }
            if (var10.length > 120) {
                var10 = var10.substr(0, 120);
            }
        };
    }
}
