// 858 f.eim, g.fkw, bootstrap.mh (module 174)
import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType } from './BillboardType';
export class BillboardManager {
    static member1709() {
        return c;
    }
    static init(client) {
        if (client.js5ResourceProvider !== undefined) {
            js5ResourceProvider = client.js5ResourceProvider;
            h = client.configBillboardJs5;
            d = BillboardRawLoader;
            d.init(js5ResourceProvider, h);
        } else {
            c = client.member1689;
            g = client.member1898;
            b = client.member1899;
            for (let i = 0; i < g; i++) {
                if (b[i] !== undefined) {
                    b[i] = new BillboardType({
                        member680: b[i]
                    });
                }
            }
        }
    }
    static serialize() {
        const j = new Array(g);
        for (let i = 0; i < g; i++) {
            if (b[i] !== undefined) {
                j[i] = b[i].serialize();
            }
        }
        return {
            member1689: c,
            member1898: g,
            member1899: j
        };
    }
    static member1900() {
        return b !== null;
    }
    static member1719(i) {
        if (b === null) {
            throw new Error('1744 ');
        }
        return b[i];
    }
    static mainLogic() {
        if (b === null) {
            const j = d.service();
            if (j) {
                g = d.member1894();
                c = d.member1709();
                const k = d.member1895();
                b = new Array(g);
                for (let i = 0; i < g; i++) {
                    if (k[i] !== undefined) {
                        b[i] = new BillboardType({
                            myID: i,
                            textureID: k[i].getMaterialID(),
                            member1676: k[i].member1680(),
                            member1677: k[i].member1681(),
                            blendMode: k[i].getBlendMode(),
                            member1678: k[i].member1682(),
                            member1679: k[i].member1893(),
                            member654: k[i].member1783()
                        });
                    } else {
                        b[i] = null;
                    }
                }
                d.destroy();
                d = null;
            }
        }
    }
}
var js5ResourceProvider;
var h;
var d;
var c;
var g;
var b = null;
