// 858 bootstrap.cba (module 693)
import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { StockmarketConstants } from './StockmarketConstants';
import { StockmarketListing } from './StockmarketListing';

export class StockmarketManager {
    static changeMainState(_oldState: number, _newState: number) {
        for (let h = 0; h < listings.length; h++) {
            for (let i = 0; i < listings[h].length; i++) {
                listings[h][i] = undefined;
            }
        }
    }

    static member9459(h: number, i: number) {
        return listings[h][i];
    }

    static init(gameClient: typeof Client) {
        client = gameClient;
    }

    static updateData(packet: Packet) {
        const i = packet.g1();
        const h = packet.g1();
        if (packet.g1() === 0) {
            listings[i][h] = new StockmarketListing({
                member8288: true
            });
        } else {
            packet.setPos(packet.getPos() - 1);
            listings[i][h] = new StockmarketListing({
                data: packet
            });
        }
        client.transmissionManager.setStockTransmitted();
    }
}
let client: typeof Client;
const listings: (StockmarketListing | undefined)[][] = new Array(StockmarketConstants.member9446);
for (let a = 0; a < StockmarketConstants.member9446; a++) {
    listings[a] = new Array(StockmarketConstants.member9445);
}
