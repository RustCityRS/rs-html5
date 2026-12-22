// 858 bootstrap.hj (module 536)
import { Js5Archive } from '../Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
export function MSIType(j) {
    const g = {} as {
        getGraphic$0: () => any;
        member8634: () => any;
        getResize: () => boolean;
        decode: (m?: any) => void;
        member8635: (m?: any, r?: any, o?: any) => any;
    };
    let e;
    let h;
    if (j.myID !== undefined && j.myList !== undefined) {
        h = j.myID;
        e = j.myList;
    } else {
        throw new Error('1208 ');
    }
    let i;
    g.getGraphic$0 = function () {
        return i;
    };
    let c;
    g.member8634 = function () {
        return c;
    };
    let d = false;
    g.getResize = function () {
        return d;
    };
    g.decode = function (packet) {
        while (true) {
            const k = packet.g1();
            if (k === undefined) {
                throw new Error('1209 ');
                break;
            }
            if (k === 0) {
                break;
            }
            a(packet, k);
        }
    };
    const b = g.decode;
    var a = function (packet, k) {
        if (k === 1) {
            i = packet.gSmart2or4null();
        } else if (k === 2) {
            c = packet.g3();
        } else if (k === 3) {
            d = true;
        } else if (k === 4) {
            i = -1;
        }
    };
    g.member8635 = function (m, r, o) {
        if (i === -1) {
            return undefined;
        }
        let texture2D = e.member8636(i);
        if (texture2D === null) {
            const q = e.getResourceProvider();
            const file = q.getFile(Js5Archive.JS5_SPRITES, i, 0, Js5FetchPriority.member840);
            if (file !== null) {
                const n = RAWDecoder.loadSpriteGroup(file);
                n[0].member604();
                if (o) {
                    n[0].member601();
                }
                for (let s = 0; s < r; s++) {
                    n[0].member602();
                }
                const rgba = n[0].getRGBA();
                texture2D = new Texture2D(m, n[0].getWidth(), n[0].getHeight(), rgba, false);
                texture2D.uploadState();
                e.member8637(texture2D, i);
            }
        }
        return texture2D;
    };
    j = undefined;
    return g;
}
