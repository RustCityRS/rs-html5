// 858 bootstrap.byf (module 720)
import type { Packet } from '../../../../bytepacking/Packet';

// ConfigTypeList constructs each config through a callable factory.

export class InvType {
    private size: number = 0;
    private stockCount: number = 0;
    private stockObjIds: number[] | null = null;
    private stockCounts: number[] | null = null;

    getSize(): number {
        return this.size;
    }

    getStockLength(): number {
        return this.stockCount;
    }

    getStockObjs(): number[] | null {
        return this.stockObjIds;
    }

    getStockCounts(index: number): number {
        return this.stockCounts![index];
    }

    decode(packet: Packet): void {
        for (;;) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('885 ');
            }
            if (opcode === 0) {
                return;
            }
            if (opcode === 2) {
                this.size = packet.g2();
            } else if (opcode === 4) {
                this.stockCount = packet.g1();
                this.stockObjIds = new Array<number>(this.stockCount);
                this.stockCounts = new Array<number>(this.stockCount);
                for (let i = 0; i < this.stockCount; i++) {
                    this.stockObjIds[i] = packet.g2();
                    this.stockCounts[i] = packet.g2();
                }
            }
        }
    }
}
