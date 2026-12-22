// 858 bootstrap.ej (module 708)
import { GameShell } from '../../framework/baseapp/GameShell';
export function WorldLobbyData(d) {
    const WorldLobbyData = {} as {
        getWorldID: () => any;
        setWorldID: (i?: any) => void;
        member8152: () => any;
        member9937: (i?: any) => void;
        member9938: () => any;
        member9939: (i?: any) => void;
        member9940: () => any;
        member9941: (i?: any) => void;
        member8153: () => any;
        equals: (i?: any) => boolean;
        getHTTPURL: () => string;
        getWSURL: () => string;
    };
    let worldId;
    WorldLobbyData.getWorldID = function () {
        return worldId;
    };
    WorldLobbyData.setWorldID = function (i) {
        worldId = i;
    };
    let b;
    WorldLobbyData.member8152 = function () {
        return b;
    };
    WorldLobbyData.member9937 = function (i) {
        b = i;
    };
    let h;
    WorldLobbyData.member9938 = function () {
        return h;
    };
    WorldLobbyData.member9939 = function (i) {
        h = i;
    };
    let g;
    WorldLobbyData.member9940 = function () {
        return g;
    };
    WorldLobbyData.member9941 = function (i) {
        g = i;
    };
    WorldLobbyData.member8153 = function () {
        const settings = GameShell.getSettings();
        return settings.isSecure() ? g : h;
    };
    WorldLobbyData.equals = function (i) {
        if (worldId !== i.getWorldID()) {
            return false;
        }
        if (b !== i.member8152()) {
            return false;
        }
        if (h !== i.member9938()) {
            return false;
        }
        if (g !== i.member9940()) {
            return false;
        }
        return true;
    };
    if (d.worldId !== undefined && d.host !== undefined && d.port !== undefined && d.securePort !== undefined) {
        worldId = d.worldId;
        b = d.host;
        h = d.port;
        g = d.securePort;
    } else {
        throw new Error('1530 ');
    }
    WorldLobbyData.getHTTPURL = function () {
        return (GameShell.getSettings().isSecure() ? 'https://' : 'http://') + b + ':' + WorldLobbyData.member8153();
    };
    WorldLobbyData.getWSURL = function () {
        return (GameShell.getSettings().isSecure() ? 'wss://' : 'ws://') + b + ':' + WorldLobbyData.member8153();
    };
    d = undefined;
    return WorldLobbyData;
}
