// 858 bootstrap.bce (module 756)
import type { Client } from '../../../../Client';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
import { GameShell } from '../../../framework/baseapp/GameShell';

export class ClientDebugOverlay {
    static setOpen(_open: boolean) {
        open = _open;
    }

    static toggleOpen() {
        open = !open;
    }

    static isOpen() {
        return open;
    }

    static setWorldActivity(_worldActivity: string) {
        worldActivity = _worldActivity;
    }

    static setLobbyActivity(_lobbyActivity: string) {
        lobbyActivity = _lobbyActivity;
    }

    static member10271(r: string) {
        j = r;
    }

    static init(gameClient: typeof Client) {
        client = gameClient;
        open = false;
    }

    static setPos(r: number, s: number) {
        d = r;
        b = s + 15;
    }

    static mainDraw() {
        if (!open) {
            return;
        }
        const r = 2;
        const groupId = HardCodedSprites.member5998.member5989.groupId;
        if (groupId === -1) {
            return;
        }
        const t = client.fontProvider.member3610(groupId);
        if (t === null) {
            return;
        }
        const v = t.member3569().member3570() + t.member3569().member3574();
        let s = b;
        let text = 'FPS : ' + fps;
        FontRenderer.member3572(text, d, s, t, FontRenderer.member3580(text, t), TextAlignment.member3567, 4294902015, 255);
        s += v + r;
        if (GameShell.member3547() > 0) {
            text =
                (GameShell.member3546() ? 'Filtered FPS' : 'FPS') +
                ' over ' +
                GameShell.member3547() +
                ' seconds: Min: ' +
                minFPS +
                ', Max: ' +
                maxFPS +
                ', Mean: ' +
                meanFPS;
            FontRenderer.member3572(text, d, s, t, FontRenderer.member3580(text, t), TextAlignment.member3567, 4294902015, 255);
            s += v + r;
        }
        text = 'Game : ' + worldActivity;
        FontRenderer.member3572(text, d, s, t, FontRenderer.member3580(text, t), TextAlignment.member3567, 4294902015, 255);
        s += v + r;
        text = 'Lobby : ' + lobbyActivity;
        FontRenderer.member3572(text, d, s, t, FontRenderer.member3580(text, t), TextAlignment.member3567, 4294902015, 255);
        s += v + r;
        text = 'Cache : ' + j;
        FontRenderer.member3572(text, d, s, t, FontRenderer.member3580(text, t), TextAlignment.member3567, 4294902015, 255);
        s += v + r;
        text = 'Preload : ' + h;
        FontRenderer.member3572(text, d, s, t, FontRenderer.member3580(text, t), TextAlignment.member3567, 4294902015, 255);
        s += v + r;
        text = 'Build state : ' + e;
        let u = 4294902015;
        if (e !== '100%') {
            u = 4278190335;
        }
        FontRenderer.member3572(text, d, s, t, FontRenderer.member3580(text, t), TextAlignment.member3567, u, 255);
    }

    static mainLogic() {
        if (!open) {
            return;
        }
        fps = Math.floor(GameShell.getFPS());
        meanFPS = Math.floor(GameShell.getMeanFPS());
        minFPS = Math.floor(GameShell.getMinFPS());
        maxFPS = Math.floor(GameShell.getMaxFPS());
        j = client.js5ResourceProvider.member3238();
        h = client.js5Preloader.member3238();
        e = client.mainLogicManager.member8671() + '%';
    }
}
let client: typeof Client;
let open = false;
let fps = 0;
let minFPS = 0;
let maxFPS = 0;
let meanFPS = 0;
let worldActivity = 'Disconnected';
let lobbyActivity = 'Disconnected';
let j = 'Disconnected';
let h = 'Disconnected';
let e = '100%';
let d = 0;
let b = 0;
