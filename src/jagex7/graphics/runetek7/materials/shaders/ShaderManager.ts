// 858 f.eig, g.esi, bootstrap.og (module 68)
import { LocalStoragePath } from '../../../../hal/paths/LocalStoragePath';
import { GLProgram, type ShaderInput } from '../../../../hal/render/shaders/GLProgram';
import type { RT7Core } from '../../RT7Core';
import { EffectList } from '../../effects/EffectList';
import { ShaderCache } from './ShaderCache';
import { ShaderHistory } from './ShaderHistory';
import { ShaderType } from './ShaderType';

interface ShaderOptions {
    rt7Core: typeof RT7Core;
    member472?: boolean; // Preload shader variants during startup.
    member473?: ShaderHistory; // Initial set for a new installation.
    member474?: readonly number[]; // Effects disabled by the graphics settings.
}

interface ShaderVariant {
    member424: { id: number };
    member425: EffectList;
    member426?: number;
}

interface ShaderStage {
    getSource(effects: EffectList): string;
    getShaderConstants(effects: EffectList): readonly ShaderInput[];
    member283(): string;
}

export interface ShaderDefinition {
    id: number;
    vertexShader: ShaderStage;
    fragmentShader: ShaderStage;
    effectList$1?: EffectList;
}

const cache = new ShaderCache();
const noEffects = new EffectList(undefined);
let core: typeof RT7Core;

// During a draw, compile requested variants until the measured time reaches
// the budget. A single WebGL compile may take longer and cannot be interrupted.
const COMPILE_BUDGET_MS = 2;
const PROGRESS_DELAY_MS = 250;
let compileMs = 0;
let deferred = false;
let pendingSince: number | undefined;

const SHADERS_VERSION = '0.3';
const HISTORY_MAX_AGE_MS = 3 * 24 * 60 * 60 * 1000;
const WARMUP_PAUSE_MS = 1000;
let warmupAllowed = true;
let warmupBudgetMs = 500;
let warmup: ShaderHistory | undefined;
let warmupIndex = 0;
let warmupTimer: ReturnType<typeof setTimeout> | undefined;

let boundProgram: GLProgram | undefined;
let boundId: number | undefined;
let boundEffects: EffectList | undefined;
let previousAttributeLimit = -1;

export class ShaderManager {
    static init({ rt7Core, member472: preload, member473: defaults, member474: disabled }: ShaderOptions): void {
        core = rt7Core;
        ShaderManager.compileFallbacks();
        if (preload) {
            startWarmup(defaults, disabled);
        }
    }

    /** CS2 shader_preload_allow controls the history replay independently of live draws. */
    static member470(allowed: boolean): void {
        warmupAllowed = allowed;
    }

    /** The CS2 shader_preload_throttle handler converts its argument to milliseconds. */
    static member471(milliseconds: number): void {
        warmupBudgetMs = milliseconds;
    }

    static resetPool(): void {
        if (!core) {
            return;
        }
        const prefix = LocalStoragePath.resolve(undefined);
        localStorage[prefix + 'usedShaders'] = ShaderManager.getUsedShaders().member430();
        localStorage[prefix + 'usedShadersVersion'] = SHADERS_VERSION;
    }

    static getUsedShaders(): ShaderHistory {
        const history = new ShaderHistory(undefined);
        const cutoff = Date.now() - HISTORY_MAX_AGE_MS;
        for (const program of cache.getShaders() as GLProgram[]) {
            const lastUsed = program.member451();
            if (lastUsed <= cutoff) {
                continue;
            }

            const type = ShaderType.getById(program.getID());
            if (type) {
                history.addShader(type, program.getEffectList(), lastUsed);
            }
        }
        return history;
    }

    static isWarmingUp(): boolean {
        return warmupTimer !== undefined;
    }

    static getWarmupPercent(): number {
        const count = warmup?.getSize() ?? 0;
        return count === 0 ? 100 : Math.floor((warmupIndex * 100) / count);
    }

    static hasDeferredShaders(): boolean {
        return deferred;
    }

    static showShaderProgress(): boolean {
        return deferred && pendingSince !== undefined && performance.now() - pendingSince >= PROGRESS_DELAY_MS;
    }

    static resetBinding(): void {
        boundId = undefined;
        boundEffects = undefined;
        boundProgram = undefined;
    }

    static clearShaders(): void {
        cache.clear();
        ShaderManager.resetBinding();
    }

    static compileFallbacks(): void {
        for (const type of Object.values(ShaderType)) {
            if (typeof type === 'object' && 'effectList$1' in type && type.effectList$1 !== undefined) {
                compile(type.id, type.effectList$1, true);
            }
        }
    }

    static getShader(id: number, effects: EffectList = noEffects): GLProgram {
        if (boundProgram && id === boundId && effects.member303(boundEffects)) {
            return boundProgram;
        }
        return cache.getShader(id, effects) ?? compile(id, effects, false);
    }

    static bindShader(program: GLProgram, manageAttributes: boolean): void {
        const changed = program !== boundProgram;
        if (changed || manageAttributes) {
            if (manageAttributes) {
                bindWithAttributes(program, changed);
            } else {
                // A vertex array object owns the attribute enables for this draw.
                // Save the old limit for the next draw using the default array.
                if (boundProgram) {
                    previousAttributeLimit = Math.max(previousAttributeLimit, boundProgram.getHighestAttributeLocation());
                }
                useProgram(program);
            }
            program.member449();
            boundId = program.getID();
            boundEffects = program.getEffectList();
            boundProgram = program;
        }
        program.member454();
    }

    static mainDraw(): void {
        // Keep the first deferral time across consecutive busy frames. A full
        // frame without a fallback clears the delay for the progress message.
        if (!deferred) {
            pendingSince = undefined;
        }
        deferred = false;
        compileMs = 0;
        ShaderManager.resetBinding();
    }

    static mainLogic(): void {}
}

function startWarmup(defaults?: ShaderHistory, disabledEffects?: readonly number[]): void {
    if (warmupTimer !== undefined) {
        clearTimeout(warmupTimer);
    }
    warmupTimer = undefined;
    warmupIndex = 0;

    const prefix = LocalStoragePath.resolve(undefined);
    const stored: string | undefined = localStorage[prefix + 'usedShaders'];
    const version: string | undefined = localStorage[prefix + 'usedShadersVersion'];
    warmup = stored !== undefined && version === SHADERS_VERSION ? new ShaderHistory(stored) : undefined;
    if (!warmup?.getSize()) {
        warmup = defaults;
    }
    if (!warmup) {
        return;
    }

    warmup.member429(Date.now() - HISTORY_MAX_AGE_MS);
    for (const effect of disabledEffects ?? []) {
        warmup.member428(effect);
    }
    runWarmupBatch();
}

function runWarmupBatch(): void {
    if (!warmup) {
        return;
    }
    const startedAt = Date.now();
    const variants: ShaderVariant[] = warmup.getRecents();
    while (warmupIndex < variants.length) {
        if (!warmupAllowed) {
            warmupTimer = setTimeout(runWarmupBatch, WARMUP_PAUSE_MS);
            return;
        }

        const { member424: type, member425: effects, member426: lastUsed } = variants[warmupIndex++];
        if (type && cache.getShader(type.id, effects) === undefined) {
            const program = compile(type.id, effects, true);
            // Replaying history should not keep an unused variant alive forever.
            if (lastUsed !== undefined) {
                program.member450(lastUsed);
            }
        }
        if (Date.now() - startedAt >= warmupBudgetMs) {
            warmupTimer = setTimeout(runWarmupBatch, WARMUP_PAUSE_MS);
            return;
        }
    }
    warmupTimer = undefined;
    warmup = undefined;
}

function compile(id: number, effects: EffectList, preload: boolean): GLProgram {
    const type = ShaderType.getById(id);
    if (!type) {
        throw new Error('1516 ' + id);
    }

    // Preloading has its own throttle. Live draws can defer only when this
    // shader has a fallback. Leave the requested cache key empty for a retry.
    const fallback = type.effectList$1;
    if (!preload && fallback !== undefined && compileMs >= COMPILE_BUDGET_MS) {
        deferred = true;
        pendingSince ??= performance.now();
        const cached = cache.getShader(id, fallback);
        if (cached !== undefined) {
            return cached;
        }
        effects = fallback;
    }

    const startedAt = performance.now();
    const program = new GLProgram({
        id,
        rt7Core: core,
        vertexShader: type.vertexShader,
        fragmentShader: type.fragmentShader,
        effectList$0: effects.derive(undefined, true)
    });
    compileMs += performance.now() - startedAt;
    cache.addShader(id, effects, program);
    return program;
}

function useProgram(program: GLProgram): void {
    core.gl.useProgram(program.member446());
    program.member456();
}

function bindWithAttributes(program: GLProgram, changed: boolean): void {
    const afterVertexArray = previousAttributeLimit !== -1;
    const oldLimit = afterVertexArray ? previousAttributeLimit : (boundProgram?.getHighestAttributeLocation() ?? -1);
    const newLimit = program.getHighestAttributeLocation();
    for (let index = newLimit + 1; index <= oldLimit; index++) {
        core.incrementDisabledVAttAttrCount();
        core.gl.disableVertexAttribArray(index);
    }

    previousAttributeLimit = -1;
    if (changed) {
        useProgram(program);
    }
    const first = afterVertexArray ? 0 : oldLimit + 1;
    for (let index = first; index <= newLimit; index++) {
        core.incrementEnabledVAttAttrCount();
        core.gl.enableVertexAttribArray(index);
    }
}
