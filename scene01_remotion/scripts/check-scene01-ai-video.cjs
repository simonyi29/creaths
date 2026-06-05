const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const scenePath = path.join(root, 'src', 'Scene01.tsx');
const sceneSource = fs.readFileSync(scenePath, 'utf8');

const requiredAssets = [
  'public/assets/generated_keyframes/scene01_ai_wide_entry.png',
  'public/assets/generated_keyframes/scene01_ai_close_pass.png',
  'public/assets/generated_keyframes/scene01_ai_tail_departure.png',
];

for (const asset of requiredAssets) {
  const fullPath = path.join(root, asset);
  assert.ok(fs.existsSync(fullPath), `Missing AI keyframe asset: ${asset}`);
  assert.ok(fs.statSync(fullPath).size > 500000, `AI keyframe asset is unexpectedly small: ${asset}`);
}

assert.ok(
  sceneSource.includes('scene01_ai_wide_entry.png'),
  'Scene should use the wide entry AI keyframe'
);
assert.ok(
  sceneSource.includes('scene01_ai_close_pass.png'),
  'Scene should use the close pass AI keyframe'
);
assert.ok(
  sceneSource.includes('scene01_ai_tail_departure.png'),
  'Scene should use the tail departure AI keyframe'
);
assert.ok(sceneSource.includes('<Sequence from={54}>'), 'Close pass shot should start after the wide entry');
assert.ok(sceneSource.includes('<Sequence from={130}>'), 'Tail departure shot should start after the close pass');
assert.ok(
  !sceneSource.includes('galaxy_express_train_cutout.png'),
  'Scene must not use the old single train cutout asset'
);

console.log('scene01 AI video contract passed');
