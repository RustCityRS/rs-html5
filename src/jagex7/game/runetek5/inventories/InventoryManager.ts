// 858 bootstrap.th (module 512)
import { Inventory } from './Inventory';
export class InventoryManager {
    static init(_client) {
        client = _client;
    }
    static reset() {
        c = {};
    }
    static createInventory(j, m) {
        const k = (c[(j << 1) | (m ? 1 : 0)] = Inventory({
            configProvider: client,
            member8351: j
        }));
        return k;
    }
    static getInventory(j, m) {
        const k = c[(j << 1) | (m ? 1 : 0)];
        if (k === undefined) {
            return null;
        } else {
            return k;
        }
    }
    static closeInventory(j, k) {
        c[(j << 1) | (k ? 1 : 0)] = undefined;
    }
}
var client;
var c = {} as Record<string, any>;
const i = InventoryManager.init;
const h = InventoryManager.reset;
const d = InventoryManager.createInventory;
const b = InventoryManager.getInventory;
const a = InventoryManager.closeInventory;
