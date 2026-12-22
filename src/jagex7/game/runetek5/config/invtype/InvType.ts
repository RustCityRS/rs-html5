// 858 bootstrap.byf (module 720)
import type { Packet } from '../../../../bytepacking/Packet';

export interface InvType {
    getSize(): number;
    getStockLength(): number;
    getStockObjs(): number[] | null;
    getStockCounts(index: number): number;
    decode(packet: Packet): void;
}

// ConfigTypeList constructs each config through a callable factory.
export function InvType({ myID, myList }: { myID: number; myList: unknown }): InvType {
    if (myID === undefined || myList === undefined) throw new Error('884 ');

    let size = 0;
    let stockLength = 0;
    let stockObjs: number[] | null = null;
    let stockCounts: number[] | null = null;

    function decode(packet: Packet): void {
        for (;;) {
            const tag = packet.g1();
            if (tag === undefined) throw new Error('885 ');
            if (tag === 0) return;
            if (tag === 2) {
                size = packet.g2();
            } else if (tag === 4) {
                stockLength = packet.g1();
                stockObjs = new Array<number>(stockLength);
                stockCounts = new Array<number>(stockLength);
                for (let i = 0; i < stockLength; i++) {
                    stockObjs[i] = packet.g2();
                    stockCounts[i] = packet.g2();
                }
            }
        }
    }

    return {
        getSize: () => size,
        getStockLength: () => stockLength,
        getStockObjs: () => stockObjs,
        getStockCounts: (index) => stockCounts![index],
        decode
    };
}
