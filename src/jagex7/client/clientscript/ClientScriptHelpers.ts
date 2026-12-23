// 858 bootstrap.zk (module 453)
import type { Client } from '../../../Client';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { Priority } from '../../constants/Priority';
import { LRUCache } from '../../datastructure/LRUCache';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { ClientScript } from '../../game/runetek5/script/ClientScript';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';

let client: typeof Client;
const scripts = new LRUCache<ClientScript>({ cacheSize: 1024 });
const triggers = new LRUCache<ClientScript>({ cacheSize: 128 });
const pendingScripts: Record<number, number> = {};

export class ClientScriptHelpers {
    static init(gameClient: typeof Client): void {
        client = gameClient;
    }

    static service(): void {
        for (const id of Object.values(pendingScripts)) {
            ClientScriptHelpers.getByID(id);
        }
        scripts.clean(500);
        triggers.clean(500);
    }

    static requestScript(id: number): void {
        if (pendingScripts[id] !== undefined || scripts.find(id) !== null) {
            return;
        }
        pendingScripts[id] = id;
        ClientScriptHelpers.getByID(id);
    }

    static getByID(id: number): ClientScript | null | undefined {
        const cached = scripts.find(id);
        if (cached !== null) {
            return cached;
        }
        const script = loadScript(id, id);
        if (script) {
            delete pendingScripts[id];
            scripts.put(script, 1, id);
        }
        return script;
    }

    static getByTrigger(trigger: ClientTriggerType, typeId: number, categoryId: number): ClientScript | null | undefined {
        // A missing group falls back to the category and then the global trigger. A pending group waits.
        const type = loadTrigger(trigger.id | (typeId << ClientTriggerType.TRIGGER_BITS));
        if (type !== undefined) {
            return type;
        }
        const category = loadTrigger(trigger.id | ((categoryId + 65536) << ClientTriggerType.TRIGGER_BITS));
        if (category !== undefined) {
            return category;
        }
        return loadTrigger(trigger.id | (65535 << ClientTriggerType.TRIGGER_BITS));
    }
}

function loadTrigger(hash: number): ClientScript | null | undefined {
    const cached = triggers.find(hash);
    if (cached !== null) {
        return cached;
    }
    const index = client.js5ResourceProvider.getIndex(Js5Archive.JS5_CLIENTSCRIPTS);
    if (index === null) {
        return null;
    }
    const groupId = index.getGroupNamesLookup(hash);
    if (groupId === undefined) {
        return undefined;
    }
    const script = loadScript(hash, groupId);
    if (script) {
        triggers.put(script, 1, hash);
    }
    return script;
}

function loadScript(scriptID: number, groupId: number): ClientScript | null | undefined {
    const data = client.js5ResourceProvider.getFile(Js5Archive.JS5_CLIENTSCRIPTS, groupId, 0, Js5FetchPriority.SHARED, Priority.HIGHEST);
    if (data === undefined) {
        return undefined;
    }
    if (data === null || data.getSize() <= 1) {
        return null;
    }
    return ClientScript.decode({ scriptID, data, configProvider: client.configProvider });
}
