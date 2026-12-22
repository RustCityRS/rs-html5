// 858 bootstrap.bgk (module 766)
import { VarContainerSparse } from '../../../game/runetek5/config/vartype/VarContainerSparse';
import { VarLifetime } from '../../../game/runetek5/config/vartype/constants/VarLifetime';
import { BaseVarType } from '../../../game/runetek5/config/vartype/BaseVarType';
import { LocalStoragePath } from '../../../hal/paths/LocalStoragePath';
import { VarDomainType } from '../../../game/runetek5/config/vartype/constants/VarDomainType';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
export function ClientVarDomain(i) {
    const o = {} as {
        member10302: () => any;
        member10303: typeof v;
        getVarValue: typeof m;
        setVarValue: typeof j;
        getVarBitValue: typeof h;
        setVarBitValue: typeof e;
        member10304: typeof u;
        service: typeof k;
        member10088: typeof s;
    };
    let q;
    let configProvider;
    let b;
    o.member10302 = function () {
        return b;
    };
    let n;
    let x = 0;
    let g = [];
    let d = -1;
    let r = undefined;
    let a = 0;
    const v = function () {
        b = VarContainerSparse();
        n = [];
        x = 0;
        g = [];
        d = -1;
        r = undefined;
    };
    o.member10303 = v;
    if (i.client !== undefined && i.configProvider !== undefined) {
        q = i.client;
        configProvider = i.configProvider;
        v();
    } else {
        throw new Error('1742 ');
    }
    const m = function (y) {
        const z = y.getID();
        if (n[z] === undefined) {
            if (y.getLifetime() === VarLifetime.PERMANENT) {
                let item: string | number = localStorage.getItem(t(z));
                if (item !== null) {
                    if (y.getScriptVarType().baseVarType === BaseVarType.INTEGER || y.getScriptVarType().baseVarType === BaseVarType.LONG) {
                        item = parseInt(item);
                    }
                    b.setVarValue(y, item);
                }
            }
            n[z] = true;
        }
        return b.getVarValue(y);
    };
    o.getVarValue = m;
    const j = function (y, z) {
        if (y.getLifetime() === VarLifetime.PERMANENT) {
            localStorage.setItem(t(y.getID()), z);
        } else if (y.getLifetime() === VarLifetime.SERVERPERMANENT) {
            if (y.scriptVarType.baseVarType === BaseVarType.STRING) {
                if (z.length > 80) {
                    z = z.substring(0, 80);
                }
            }
            if (!g[y.getID()] && b.getVarValue(y, z) !== z) {
                x++;
                g[y.getID()] = true;
            }
        }
        b.setVarValue(y, z);
    };
    o.setVarValue = j;
    var t = function (y) {
        return LocalStoragePath.resolve('vt') + VarDomainType.CLIENT.serialID + '.' + y;
    };
    const h = function (y) {
        return y.member2922(m(y.getBaseVar()));
    };
    o.getVarBitValue = h;
    const e = function (A, z) {
        const baseVar = A.getBaseVar();
        j(baseVar, A.member2925(m(baseVar), z));
    };
    o.setVarBitValue = e;
    const u = function () {
        a = 0;
    };
    o.member10304 = u;
    const k = function () {
        if (Date.now() < d) {
            return;
        }
        if (r === undefined) {
            if (x === 0) {
                return;
            }
            r = new Array(x);
            let D = 0;
            var F = q.configProvider.getVarClientTypeList();
            for (let B in g) {
                if (g.hasOwnProperty(B)) {
                    r[D++] = {
                        id: B,
                        value: b.member2920(B)
                    };
                }
            }
            a = 0;
            x = 0;
            g = [];
        }
        if (r !== undefined && a < r.length) {
            const connection = q.connectionManager.getConnection();
            if (connection !== undefined) {
                const C = connection.member10077();
                if (C > 1200) {
                    return;
                }
                const z = connection.createGameMessage(ClientProt.STORE_SERVERPERM_VARCS);
                z.packet.p2(0);
                const E = z.packet.pos;
                z.packet.pos += 1;
                var F = q.configProvider.getVarClientTypeList();
                while (a < r.length) {
                    const y = r[a];
                    if (C + z.packet.pos > 1500) {
                        break;
                    }
                    F.member10306(y, z.packet);
                    a++;
                }
                z.packet.psize2(z.packet.pos - E);
                if (a >= r.length) {
                    z.packet.arr[E] = 1;
                } else {
                    z.packet.arr[E] = 0;
                }
                connection.sendClientMessage(z);
                d = Date.now() + 1000;
            }
        }
    };
    o.service = k;
    const s = function () {
        if (r !== undefined && a >= r.length) {
            r = undefined;
            a = 0;
        }
    };
    o.member10088 = s;
    i = undefined;
    return o;
}
