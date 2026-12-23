// 858 bootstrap.bpn (module 284)
import { BrowserRuntime } from '../../core/platform/BrowserRuntime';
import { SystemInitParams } from '../sysinitparams/SystemInitParams';
import { DebugMonitor } from '../../core/debug/DebugMonitor';
import { WebGLSupportQuery } from '../../hal/render/WebGLSupportQuery';
import { HTTPRequest } from '../../hal/http/HTTPRequest';
import { LocalStoragePath } from '../../hal/paths/LocalStoragePath';
import { GamepadInput } from '../../game/shared/framework/input/GamepadInput';
import { Keyboard } from '../../game/shared/framework/input/Keyboard';
import { Mouse } from '../../game/shared/framework/input/Mouse';

interface BrowserCapabilities {
    webGL: {
        supported: boolean;
        data?: {
            extensions: Record<string, boolean>;
            params: Record<string, number>;
        };
    };
    supportedBrowser?: boolean;
    [feature: string]: unknown;
}

type InitialiseClient = (major: number, minor: number, containerId: string, canvasId: string) => boolean;
type ReportError = (error: unknown, message?: string) => void;

const settings = new SystemInitParams();
let capabilities: BrowserCapabilities | null = null;
let buildMajor: number;
let buildMinor: number;
let containerId: string;
let quitRequested = false;
let crashed = false;
let mainLogic: () => void;
let mainDraw: () => void;
let onShutdown: (() => void) | undefined;
let reportError: ReportError | undefined;

const requestFrame: typeof window.requestAnimationFrame = BrowserRuntime.getPrefixedProperty(window, 'requestAnimationFrame');
const cancelFrame: typeof window.cancelAnimationFrame = BrowserRuntime.getPrefixedProperty(window, 'cancelAnimationFrame');
const SECOND_MS = 1000;
const MAX_CATCH_UP_TICKS = 100;
const FPS_HISTORY_SIZE = 30;

let frameId: number;
let fallbackTimer: number;
let startTime: number;
let completedTicks = 0;
let lastLogicSample: number;
let ticksSinceSample = 0;
let ticksPerSecond = 0;
let lastFrameSample: number;
let lastFallbackTime: number;
let previousFrameWasFallback = false;
let framesSinceSample = 0;
let frameTimeSinceSample = 0;
let fps = 0;
let averageFrameMs = 0;
let totalFrameTime = 0;
let totalFrames = 0;

const fpsHistory = new Float64Array(FPS_HISTORY_SIZE);
let nextSample = 0;
let sampleCount = 0;
let filterFPS = true;
let skipNextSample = false;
let statistics: { min: number; max: number; mean: number } | undefined;
let logicLabel: HTMLElement | null;
let fpsLabel: HTMLElement | null;
let frameTimeLabel: HTMLElement | null;

/** Browser entry point, fixed-step simulation and frame statistics for revision 858. */
export class GameShell {
    static readonly member3541: number = 20; // Milliseconds per logic tick.
    static readonly member3542: number = SECOND_MS / GameShell.member3541;

    static init(
        major: number,
        minor: number,
        initialise: InitialiseClient,
        logic: () => void,
        draw: () => void,
        shutdown: () => void,
        onError: ReportError,
        container: string,
        canvasId: string,
        suppressBrowserShortcuts: boolean,
        configure?: (params: SystemInitParams) => void
    ): void {
        buildMajor = major;
        buildMinor = minor;
        containerId = container;
        mainLogic = logic;
        mainDraw = draw;
        onShutdown = shutdown;
        reportError = onError;
        window.focus();
        window.onpagehide = (event) => {
            if (!event.persisted) {
                shutdownClient();
            }
        };
        DebugMonitor.member3444((monitor: Document) => {
            logicLabel = monitor.getElementById('gamelps');
            fpsLabel = monitor.getElementById('gamefps');
            frameTimeLabel = monitor.getElementById('gameft');
        });

        try {
            configure?.(settings);
            const probes = { fileSystem: settings.getMaxDiskCacheSizeMB() };
            WebGLSupportQuery.testFeatureSet(probes, (result: BrowserCapabilities) => {
                capabilities = result;
                let whenLogged: ReturnType<typeof HTTPRequest.get> | undefined;
                try {
                    const logURL = settings.getGameLogSpecs();
                    if (logURL !== undefined) {
                        result.supportedBrowser = true;
                        whenLogged = HTTPRequest.get(logURL + encodeURIComponent(JSON.stringify(result)));
                    }
                    if (!WebGLSupportQuery.isTypedArraysSupported()) {
                        throw new Error('1085 ');
                    }
                    LocalStoragePath.init(settings.getModeGame(), settings.getStorageName());
                    if (settings.getInputEnabled()) {
                        GamepadInput.init();
                        Keyboard.init(undefined, true, suppressBrowserShortcuts);
                        Mouse.init(containerId);
                    }
                    if (!initialise(major, minor, containerId, canvasId)) {
                        quitRequested = true;
                    }
                } catch (error) {
                    handleError(error);
                }

                if (!quitRequested) {
                    startLoop();
                } else if (whenLogged) {
                    whenLogged(shutdownClient);
                } else {
                    shutdownClient();
                }
            });
        } catch (error) {
            handleError(error);
        }
    }

    static getBuildMajor() {
        return buildMajor;
    }

    static getBuildMinor() {
        return buildMinor;
    }

    static getCapabilities() {
        return capabilities;
    }

    static getSettings() {
        return settings;
    }

    static requestQuit() {
        quitRequested = true;
    }

    // Shutdown still needs the quit URL on a normal exit, but must leave a crash report visible.
    static isRunning() {
        return !crashed;
    }

    static member3540() {
        return containerId;
    }

    static member3543() {
        return ticksPerSecond;
    }

    static getFPS() {
        return fps;
    }

    static member3545() {
        filterFPS = !filterFPS;
    }

    static member3546() {
        return filterFPS;
    }

    static member3547() {
        return sampleCount;
    }

    // Loading screens reset the window. Shader warmup only excludes the current sample.
    static member3548(clearHistory: boolean) {
        if (!filterFPS) {
            return;
        }
        skipNextSample = true;
        if (clearHistory) {
            sampleCount = 0;
        }
        statistics = undefined;
    }

    static getMinFPS() {
        return getStatistics().min;
    }

    static getMaxFPS() {
        return getStatistics().max;
    }

    static getMeanFPS() {
        return getStatistics().mean;
    }

    static member3552() {
        return totalFrameTime;
    }

    static member3553() {
        return totalFrames;
    }

    // GraphicsAutoSetup can also request a measurement between regular samples.
    static member3556(now: number) {
        const elapsed = now - lastFrameSample;
        if (!(elapsed > 0)) {
            return;
        }
        statistics = undefined;
        fps = (framesSinceSample / elapsed) * SECOND_MS;
        averageFrameMs = framesSinceSample > 0 ? Math.floor(frameTimeSinceSample / framesSinceSample) : 99999;
        framesSinceSample = 0;
        frameTimeSinceSample = 0;
        lastFrameSample = now;
    }
}

function getStatistics() {
    if (statistics) {
        return statistics;
    }
    if (sampleCount === 0) {
        return (statistics = { min: 0, max: 0, mean: 0 });
    }

    let min = Infinity;
    let max = 0;
    let total = 0;
    let index = nextSample;
    for (let i = 0; i < sampleCount; i++) {
        if (index === 0) {
            index = FPS_HISTORY_SIZE;
        }
        const sample = fpsHistory[--index];
        min = Math.min(min, sample);
        max = Math.max(max, sample);
        total += sample;
    }
    return (statistics = { min, max, mean: Math.floor(total / sampleCount) });
}

function startLoop(): void {
    startTime = Date.now();
    lastLogicSample = startTime;
    lastFrameSample = startTime;
    lastFallbackTime = startTime - SECOND_MS;
    scheduleFrame();
}

// Hidden tabs can suspend requestAnimationFrame. Whichever callback fires first
// cancels the other so that simulation ticks run only once.
function scheduleFrame(): void {
    fallbackTimer = window.setInterval(runBackgroundFrame, SECOND_MS);
    frameId = requestFrame.call(window, runAnimationFrame);
}

function runBackgroundFrame(): void {
    runFrame(true);
}
function runAnimationFrame(): void {
    runFrame(false);
}

function updateCounters(now: number, fallback: boolean): void {
    const cutoff = now - SECOND_MS;
    if (previousFrameWasFallback || fallback) {
        lastFallbackTime = now;
        framesSinceSample = 0;
        frameTimeSinceSample = 0;
    }
    previousFrameWasFallback = fallback;
    if (lastLogicSample < cutoff) {
        ticksPerSecond = ticksSinceSample;
        ticksSinceSample = 0;
        lastLogicSample = now;
        if (logicLabel) {
            logicLabel.textContent = String(ticksPerSecond);
        }
    }
    if (lastFrameSample < cutoff && lastFallbackTime < cutoff) {
        GameShell.member3556(now);
        if (!skipNextSample) {
            fpsHistory[nextSample] = fps;
            nextSample = (nextSample + 1) % FPS_HISTORY_SIZE;
            sampleCount = Math.min(sampleCount + 1, FPS_HISTORY_SIZE);
        }
        skipNextSample = false;
        if (fpsLabel) {
            fpsLabel.textContent = String(fps);
        }
        if (frameTimeLabel) {
            frameTimeLabel.textContent = averageFrameMs + 'ms';
        }
    }
}

function runFrame(fallback: boolean): void {
    window.clearInterval(fallbackTimer);
    cancelFrame.call(window, frameId);
    const now = Date.now();
    updateCounters(now, fallback);

    const targetTick = Math.floor((now - startTime) / GameShell.member3541);
    completedTicks = Math.max(completedTicks, targetTick - MAX_CATCH_UP_TICKS);
    try {
        while (completedTicks < targetTick) {
            GamepadInput.service();
            mainLogic();
            ticksSinceSample++;
            completedTicks++;
        }
    } catch (error) {
        handleError(error);
    }
    try {
        mainDraw();
    } catch (error) {
        handleError(error);
    }

    const elapsed = Date.now() - now;
    framesSinceSample++;
    totalFrames++;
    frameTimeSinceSample += elapsed;
    totalFrameTime += elapsed;
    if (quitRequested) {
        shutdownClient();
    } else {
        scheduleFrame();
    }
}

function handleError(error: unknown): void {
    crashed = true;
    quitRequested = true;
    showError(error);
    reportError?.(error);
}

function showError(error: unknown): void {
    const failure = error as { stack?: string; message?: string; member3463?: string } | null;
    const message = failure?.member3463 ?? failure?.message;
    let detail = failure?.stack ?? message ?? String(error);
    if (message && !detail.includes(message)) {
        detail = message + '\n' + detail;
    }
    const container = document.getElementById(containerId);
    const parent = container ?? document.body;
    if (!parent) {
        return;
    }
    parent.replaceChildren();
    parent.style.color = 'white';
    if (container) {
        parent.style.fontSize = '16px';
    }

    const heading = document.createElement('h3');
    heading.textContent = container ? "Wowsers, something didn't quite go to plan, sorry." : 'Oops, looks like we made a mistake';
    const instructions = document.createElement('p');
    instructions.textContent =
        'Please reload the page and try again. If this keeps happening, report the error below and what you were doing at the time.';
    const stack = document.createElement('pre');
    stack.style.whiteSpace = 'pre-wrap';
    stack.textContent = detail;
    parent.append(heading, instructions, stack);
    if (!container) {
        const reload = document.createElement('button');
        reload.textContent = 'Reload';
        reload.onclick = () => window.location.reload();
        parent.append(reload);
    }
}

function shutdownClient(): void {
    if (settings.getInputEnabled()) {
        Mouse.resetPool();
    }
    window.onunload = null;
    onShutdown?.();
}
