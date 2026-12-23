// 858 bootstrap.cap (module 440)
import type { ServerReply } from '../../network/packethandlers/ServerReply';
import type { Client } from '../../../../Client';
import { StringTools } from '../../../core/stringtools/StringTools';
import { ModeGame } from '../../../constants/ModeGame';
import { ClientState } from '../../ClientState';
import { ChatHistory } from '../../chat/ChatHistory';
import { ChatType } from '../../../game/shared/framework/chat/ChatType';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';

interface ChatListEntry {
    name: string;
    member7117: string;
    member7143: string;
}

interface FriendEntry extends ChatListEntry {
    status: number;
    member9329: string;
    member8321: number;
    member9330: number;
    member7112: boolean;
    member7113: boolean;
    member9325: number;
}

interface IgnoreEntry extends ChatListEntry {
    temp: boolean;
}

interface FriendWorldChange {
    member3535: number;
    name: string;
    member7141: number;
}

type ReplyHandler = (reply: ServerReply) => void;

export class RelationshipManager {
    static member7107: number;
    static member7108: number;
    static member7109: number;
    static member7122: number;
    static member7123: number;
    static member7124: number;
    static member7130: number;
    static member7131: number;
    static member7132: number;

    static init(gameClient: typeof Client) {
        client = gameClient;
        const game = client.clientParameters.MODE_GAME.value;
        if (game === ModeGame.RUNESCAPE) {
            namespace = StringTools.Namespacing.Namespace.RUNESCAPE;
        } else if (game === ModeGame.TRANSFORMERS) {
            namespace = StringTools.Namespacing.Namespace.TRANSFORMERS;
        } else {
            namespace = 0;
        }
    }

    static changeMainState(y: number, _newState: number) {
        if (y === ClientState.LOGINSCREEN) {
            friends.length = 0;
            ignores.length = 0;
        }
    }

    static mainLogic() {
        for (let x = 0; x < worldChanges.length; x++) {
            if (worldChanges[x].member3535 < Date.now() / 1000 - 5) {
                if (worldChanges[x].member7141 > 0) {
                    ChatHistory.addChat(
                        ChatType.LOGINLOGOUTNOTIFICATION,
                        0,
                        '',
                        '',
                        '',
                        worldChanges[x].name.concat(LocalisedText._LOGGED_IN[client.clientParameters.LANG.value.id])
                    );
                }
                if (worldChanges[x].member7141 == 0) {
                    ChatHistory.addChat(
                        ChatType.LOGINLOGOUTNOTIFICATION,
                        0,
                        '',
                        '',
                        '',
                        worldChanges[x].name.concat(LocalisedText._LOGGED_OUT[client.clientParameters.LANG.value.id])
                    );
                }
                worldChanges.splice(x, 1);
            }
        }
    }

    static member7092() {
        return namespace;
    }

    static member7093(x: ReplyHandler | null) {
        u = x;
    }

    static member7094(x: ServerReply) {
        if (u !== null) {
            u(x);
        }
    }

    static member7095(x: ReplyHandler | null) {
        v = x;
    }

    static member7096(x: ServerReply) {
        if (v !== null) {
            v(x);
        }
    }

    static member7097(x: ReplyHandler | null) {
        d = x;
    }

    static member7098(x: ServerReply) {
        if (d !== null) {
            d(x);
        }
    }

    static member7099(x: ReplyHandler | null) {
        e = x;
    }

    static member7100(x: ServerReply) {
        if (e !== null) {
            e(x);
        }
    }

    static member7101(x: ReplyHandler | null) {
        o = x;
    }

    static member7102(x: ServerReply) {
        if (o !== null) {
            o(x);
        }
    }

    static member7103(x: number) {
        return friends[x];
    }

    static member7104(x: FriendEntry) {
        friends[friends.length] = x;
    }

    static member7105(x: number) {
        friends.splice(x, 1);
    }

    static member7106() {
        return friends.length;
    }

    static member7114() {
        friends.sort(compareFriends);
    }

    static member7115(y: string) {
        const z = StringTools.toBaseDisplayName(y, namespace);
        if (z === undefined) {
            return false;
        }
        if (client.getUserDetails() === undefined) {
            return false;
        }
        if (RelationshipManager.member7140(y, client.getUserDetails().getDisplayName())) {
            return true;
        }
        for (let x = 0; x < friends.length; x++) {
            if (RelationshipManager.member7140(y, friends[x].name)) {
                return true;
            }
            if (RelationshipManager.member7140(y, friends[x].member7117)) {
                return true;
            }
        }
        return false;
    }

    static member7118(x: number) {
        return ignores[x];
    }

    static member7119(x: IgnoreEntry) {
        ignores[ignores.length] = x;
    }

    static member7120(x: number) {
        ignores.splice(x, 1);
    }

    static member7121() {
        return ignores.length;
    }

    static member7125(y: string) {
        const z = StringTools.toBaseDisplayName(y, namespace);
        if (z === null) {
            return false;
        }
        for (let x = 0; x < ignores.length; x++) {
            if (RelationshipManager.member7140(y, ignores[x].name)) {
                return true;
            }
            if (RelationshipManager.member7140(y, ignores[x].member7117)) {
                return true;
            }
        }
        return false;
    }

    static member7126(x: number) {
        return worldChanges[x];
    }

    static member7127(x: FriendWorldChange) {
        worldChanges[worldChanges.length] = x;
    }

    static member7128(x: number) {
        worldChanges.splice(x, 1);
    }

    static member7129() {
        return worldChanges.length;
    }

    static member7133() {
        return a;
    }

    static member7134(x: number) {
        a = x;
    }

    static member7135() {
        return i;
    }

    static setPrivateChatFilter(x: number) {
        i = x;
    }

    static member7137(x: (() => void) | null) {
        onListChanged = x;
    }

    static member7138() {
        if (onListChanged !== null) {
            onListChanged();
        }
    }

    static member7140(A: string | undefined | null, z: string | undefined | null) {
        if (A === undefined || z === undefined) {
            return false;
        }
        const y = StringTools.toBaseDisplayName(A, namespace);
        const x = StringTools.toBaseDisplayName(z, namespace);
        if (A === null || z === null) {
            return false;
        }
        if (A.charAt(0) === '#' || z.charAt(0) === '#') {
            return A === z;
        }
        if (y === null || x === null) {
            return false;
        }
        return y === x;
    }
}
let client: typeof Client;
let namespace = -1;
let u: ReplyHandler | null = null;
let v: ReplyHandler | null = null;
let d: ReplyHandler | null = null;
let e: ReplyHandler | null = null;
let o: ReplyHandler | null = null;
const friends: FriendEntry[] = [];
RelationshipManager.member7107 = 400;
RelationshipManager.member7108 = RelationshipManager.member7107;
RelationshipManager.member7109 = 200;
function compareFriends(y: FriendEntry, x: FriendEntry) {
    if (y.status !== client.worldSwitcher.member7110().getWorldID() && x.status === client.worldSwitcher.member7110().getWorldID()) {
        return 1;
    }
    if (y.status === client.worldSwitcher.member7110().getWorldID() && x.status !== client.worldSwitcher.member7110().getWorldID()) {
        return -1;
    }
    if (y.status === 0 && x.status !== 0) {
        return 1;
    }
    if (y.status !== 0 && x.status === 0) {
        return -1;
    }
    if (!y.member7112 && x.member7112) {
        return 1;
    }
    if (y.member7112 && !x.member7112) {
        return -1;
    }
    if (!y.member7113 && x.member7113) {
        return 1;
    }
    if (y.member7113 && !x.member7113) {
        return -1;
    }
    return 0;
}
const ignores: IgnoreEntry[] = [];
RelationshipManager.member7122 = 400;
RelationshipManager.member7123 = RelationshipManager.member7122;
RelationshipManager.member7124 = 200;
const worldChanges: FriendWorldChange[] = [];
RelationshipManager.member7130 = 0;
RelationshipManager.member7131 = 1;
RelationshipManager.member7132 = 2;
let a = RelationshipManager.member7130;
let i = 0;
let onListChanged: (() => void) | null = null;
