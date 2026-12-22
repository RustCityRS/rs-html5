// 858 bootstrap.lv (module 782)
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { QuestType } from './QuestType';
export function QuestTypeList(client) {
    const c = {} as {
        getResourceProvider: () => any;
        getCapacity: () => number;
        getVarTypeProvider: () => any;
        list: typeof g;
        getAllowMembers: typeof a;
        resetCache: typeof e;
        cleanCache: typeof d;
    };
    let j = null;
    let i = null;
    let js5ResourceProvider = null;
    c.getResourceProvider = function () {
        return js5ResourceProvider;
    };
    let highestGroupId = 0;
    c.getCapacity = function () {
        return highestGroupId;
    };
    let configProvider = null;
    c.getVarTypeProvider = function () {
        return configProvider;
    };
    let lruCache;
    if (
        client.modeGame !== undefined &&
        client.language !== undefined &&
        client.js5ResourceProvider !== null &&
        client.configProvider !== undefined
    ) {
        j = client.modeGame;
        i = client.language;
        js5ResourceProvider = client.js5ResourceProvider;
        configProvider = client.configProvider;
        highestGroupId = js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG, Js5ConfigGroup.QUESTTYPE.groupId).getHighestGroupId();
        lruCache = new LRUCache({
            cacheSize: highestGroupId
        });
    } else {
        throw new Error('1679 ');
    }
    const g = function (r) {
        let questType = lruCache.find(r);
        if (questType === null) {
            const file = js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup.QUESTTYPE.groupId,
                r,
                Js5FetchPriority.member840,
                Js5ConfigGroup.QUESTTYPE.priority
            );
            if (file === null) {
                return null;
            }
            questType = new QuestType(r, c);
            if (file !== undefined) {
                questType.decode(file);
            }
            questType.postDecode();
            lruCache.put(questType, 1, r);
        }
        return questType;
    };
    c.list = g;
    const a = function () {
        return configProvider.getObjTypeList().getAllowMembers();
    };
    c.getAllowMembers = a;
    const e = function () {
        lruCache.reset();
    };
    c.resetCache = e;
    const d = function (o) {
        lruCache.clean(o);
    };
    c.cleanCache = d;
    client = undefined;
    return c;
}
