// 858 bootstrap.blf (module 795)
import type { Client } from '../../../Client';
import type { ServerConnection } from '../../game/runetek5/network/ServerConnection';
import { HardCodedSprites } from './HardCodedSprites';
import { MessageBox } from '../../game/runetek5/load/MessageBox';
import { DeferredActionQueue } from '../logic/DeferredActionQueue';
import { ClientProt } from '../../game/runetek5/network/protocol/ClientProt';
import { GraphicsAutoSetup } from '../../game/runetek5/clientoptions/GraphicsAutoSetup';
import { EffectManager } from '../../graphics/runetek7/effects/EffectManager';
import { LocalisedText } from '../../core/stringtools/LocalisedText';
import { ShaderManager } from '../../graphics/runetek7/materials/shaders/ShaderManager';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { RenderResourceTracker } from '../../graphics/runetek7/RenderResourceTracker';

let client: typeof Client;
let gameCycle = 0;
let profiling = false;

export class GameActivityOverlay {
    static init(gameClient: typeof Client) {
        client = gameClient;
        HardCodedSprites.init(client);
        MessageBox.init(client.rt7Core, client.js5ResourceProvider, client.fontProvider);
    }

    static mainDraw() {
        HardCodedSprites.mainDraw();
        client.rt7Core.mainDraw();
        client.rt7Core.setViewport(0, 0, client.rt7Core.getCanvasWidth(), client.rt7Core.getCanvasHeight());
        client.rt7Core.setClipping(0, 0, client.rt7Core.getCanvasWidth(), client.rt7Core.getCanvasHeight());
        client.assetBuilder.service();
        client.assetBuilder2.service();
        client.mainLogicManager.member7278(gameCycle, client.gameStateManager.getGameCycle());
        const activeWorld = client.sceneManager.getActiveWorld();
        if (activeWorld !== null) {
            EffectManager.member1267(activeWorld.getEffectState());
        }
        if (GraphicsAutoSetup.isProfiling()) {
            profiling = true;
            MessageBox.member3606(MessageBox.member3605, LocalisedText._PROFILING[client.clientParameters.LANG.value.id]);
            GraphicsAutoSetup.mainDraw();
        } else {
            if (profiling) {
                MessageBox.member3607(MessageBox.member3605);
                client.getOptions().applyProfileResults(client.rt7Core, client.mainLogicManager.member5985());
                sendProfileResults(client.connectionManager.getWorldConnection());
                profiling = false;
            }
            client.interfaceManager.mainDraw(gameCycle);
        }
        if (client.mainLogicManager.member8959()) {
            MessageBox.member3606(
                MessageBox.member3602,
                LocalisedText._PRELOADING_WORLD[client.clientParameters.LANG.value.id] + client.mainLogicManager.member8671() + '%'
            );
        } else {
            MessageBox.member3607(MessageBox.member3602);
        }
        if (ShaderManager.isWarmingUp()) {
            MessageBox.member3606(
                MessageBox.member3603,
                LocalisedText._PRELOADING_SHADERS[client.clientParameters.LANG.value.id] + ShaderManager.getWarmupPercent() + '%'
            );
        } else {
            MessageBox.member3607(MessageBox.member3603);
        }
        if (ShaderManager.showShaderProgress()) {
            MessageBox.member3606(MessageBox.member3604, LocalisedText._LOADING_SHADERS[client.clientParameters.LANG.value.id]);
        } else {
            MessageBox.member3607(MessageBox.member3604);
        }
        MessageBox.mainDraw();
        updateDebugStats();
        client.rt7Core.member3825();
        gameCycle++;
        if (client.debugTopBar.member10259()) {
            client.debugTopBar.member10260(client.rt7Core.getDebugEvents());
        }
        client.rt7Core.clearDebugEvents();
    }
}

function sendProfileResults(connection: ServerConnection) {
    DeferredActionQueue.enqueue({
        run() {
            const message = connection.createGameMessage(ClientProt.AUTO_SETUP_HTML5_RESULT);
            message.packet.p1_alt3(client.getOptions().autoSetup.getValue());
            message.packet.p1_alt1(Math.min(Math.floor(GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.FXAA)), 255));
            message.packet.p1_alt1(Math.min(Math.floor(GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.member3739)), 255));
            message.packet.p1_alt1(Math.min(Math.floor(GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.member3738)), 255));
            message.packet.p1_alt2(Math.min(Math.floor(GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.member3737)), 255));
            message.packet.p2_alt2(Math.min(Math.floor(GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.member3740)), 65535));
            message.packet.p1_alt3(Math.min(Math.floor(GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.member3736)), 255));
            message.packet.p1_alt1(Math.min(Math.floor(GraphicsAutoSetup.getProfileResult(GraphicsAutoSetup.member502)), 255));
            connection.sendClientMessage(message);
        }
    });
}

function updateDebugStats() {
    const elementById = DebugMonitor.document.getElementById('gameactivity');
    if (elementById !== null && gameCycle % 20 === 0) {
        const stats = RenderResourceTracker.getStats();
        const texDebug =
            'Tex:' +
            Math.floor(stats.texMemoryUsage / 1024 / 1024) +
            ' (' +
            Math.floor(stats.member71 / 1024 / 1024) +
            ',' +
            Math.floor(stats.member72 / 1024 / 1024) +
            ')';
        const vboDebug =
            'VBO:' +
            Math.floor(stats.vboMemoryUsage / 1024 / 1024) +
            ' (' +
            Math.floor(stats.member74 / 1024 / 1024) +
            ',' +
            Math.floor(stats.member75 / 1024 / 1024) +
            ',' +
            Math.floor(stats.member76 / 1024 / 1024) +
            ')';
        const fboDebug = 'FBO:' + Math.floor(stats.fboMemoryUsage / 1024 / 1024) + ' (' + stats.allocatedFramebufferCount + ')';
        const vAttArrDebug =
            ' VAttArr: ' + client.rt7Core.getEnabledVAttArrCount() + ' enabled, ' + client.rt7Core.getDisabledVAttArrCount() + ' disabled';
        const oncardDebug = ' OnCard: ' + texDebug + ' ' + vboDebug + ' ' + fboDebug + ' MB (Entities: ' + stats.member68 + ')';
        const particlesDebug =
            ' Particles: ' +
            client.rt7Core.member2062() +
            ' (' +
            client.rt7Core.getParticleEmitters() +
            ',' +
            client.rt7Core.member3842() +
            ',' +
            client.rt7Core.member3841() +
            ',' +
            client.rt7Core.member3840() +
            ',' +
            client.rt7Core.member2046() +
            ')';
        elementById.textContent =
            'Batches: ' +
            client.rt7Core.getActiveBatchesCount() +
            '/' +
            client.rt7Core.getTotalBatchesCount() +
            ' Tris: ' +
            client.rt7Core.getTrianglesCount() +
            ' TexBinds: ' +
            client.rt7Core.getTexBindsCount() +
            particlesDebug +
            oncardDebug +
            vAttArrDebug;
    }
}
