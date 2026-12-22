// 858 bootstrap.cba (module 693)
import { StockmarketConstants } from './StockmarketConstants';
import { StockmarketListing } from './StockmarketListing';
export class StockmarketManager {
    declare static changeMainState: typeof d;
    static member9459(h, i) {
        return c[h][i];
    }
    static init(h) {
        b = h;
    }
    static updateData(packet) {
        const i = packet.g1();
        const h = packet.g1();
        if (packet.g1() === 0) {
            c[i][h] = StockmarketListing({
                member8288: true
            });
        } else {
            packet.setPos(packet.getPos() - 1);
            c[i][h] = StockmarketListing({
                data: packet
            });
        }
        b.transmissionManager.member9043();
    }
}
var b;
var c = new Array(StockmarketConstants.member9446);
for (let a = 0; a < StockmarketConstants.member9446; a++) {
    c[a] = new Array(StockmarketConstants.member9445);
}
const g = StockmarketManager.init;
const d = function (m, k) {
    for (let h = 0; h < c.length; h++) {
        for (let i = 0; i < c[h].length; i++) {
            c[h][i] = undefined;
        }
    }
};
StockmarketManager.changeMainState = d;
