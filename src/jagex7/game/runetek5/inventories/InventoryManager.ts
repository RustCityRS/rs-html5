// 858 bootstrap.th (module 512)
import type { ConfigProvider } from '../../../client/config/ConfigProvider';
import { Inventory } from './Inventory';

export class InventoryManager {
    static init(_client: typeof ConfigProvider) {
        client = _client;
    }

    static reset() {
        c = {};
    }

    static createInventory(j: number, m: boolean) {
        const k = (c[(j << 1) | (m ? 1 : 0)] = new Inventory({
            configProvider: client,
            inventoryId: j
        }));
        return k;
    }

    static getInventory(j: number, m: boolean) {
        const k = c[(j << 1) | (m ? 1 : 0)];
        if (k === undefined) {
            return null;
        } else {
            return k;
        }
    }

    static closeInventory(j: number, k: boolean) {
        c[(j << 1) | (k ? 1 : 0)] = undefined;
    }
}
let client: typeof ConfigProvider;
let c: Record<number, Inventory | undefined> = {};
