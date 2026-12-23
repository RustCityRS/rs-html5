// 858 f.eim, g.fkw, bootstrap.mh (module 174)
import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { BillboardRawLoader } from '../../../runetek5/BillboardRawLoader';
import { BillboardType, type BillboardData } from './BillboardType';

interface BillboardSource {
    js5ResourceProvider: typeof Js5ResourceProvider;
    configBillboardJs5: Js5ArchiveSettings;
}
interface BillboardSnapshot {
    js5ResourceProvider?: undefined;
    member1689: number;
    member1898: number;
    member1899: BillboardData[];
}
function hasResources(client: BillboardSource | BillboardSnapshot): client is BillboardSource {
    return client.js5ResourceProvider !== undefined;
}

export class BillboardManager {
    static member1709() {
        return c;
    }

    static init(client: BillboardSource | BillboardSnapshot) {
        if (hasResources(client)) {
            d = BillboardRawLoader;
            d.init(client.js5ResourceProvider, client.configBillboardJs5);
        } else {
            c = client.member1689;
            g = client.member1898;
            b = client.member1899 as BillboardType[];
            for (let i = 0; i < g; i++) {
                if (b[i] !== undefined) {
                    b[i] = new BillboardType({
                        member680: b[i]
                    });
                }
            }
        }
    }

    static serialize(): BillboardSnapshot {
        const j = new Array<BillboardData>(g);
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

    static member1719(i: number) {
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
let d: typeof BillboardRawLoader | null;
let c: number;
let g: number;
let b: (BillboardType | null | undefined)[] | null = null;
