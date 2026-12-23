import { graphicsSetup } from './graphics-setup.mjs';
import { primitiveModels } from './primitive-models.mjs';
import { renderTargets } from './render-targets.mjs';
import { renderEffects } from './render-effects.mjs';
import { finishContracts } from './finish-contracts.mjs';

await finishContracts([graphicsSetup, primitiveModels, renderTargets, renderEffects]);
