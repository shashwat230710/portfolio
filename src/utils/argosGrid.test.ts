import test from 'node:test';
import assert from 'node:assert/strict';
import { buildHexPoints, computeArgosRoute, GRID_COLS, GRID_ROWS } from './argosGrid';

test('computeArgosRoute produces valid contiguous start-to-goal paths across forecast times', () => {
  const allLayers = { ice: true, iceberg: true, weather: true, ocean: true };
  const result0 = computeArgosRoute(0, allLayers);
  const result36 = computeArgosRoute(36, allLayers);

  assert.equal(result0.cells.length, GRID_COLS * GRID_ROWS);
  assert.ok(result0.dynamicPath.length >= 6);
  assert.ok(result0.staticPath.length >= 6);

  // Verify endpoints
  assert.equal(result0.dynamicPath[0].id, '0,3');
  assert.equal(result0.dynamicPath[result0.dynamicPath.length - 1].id, '8,0');
  assert.equal(result36.dynamicPath[0].id, '0,3');
  assert.equal(result36.dynamicPath[result36.dynamicPath.length - 1].id, '8,0');

  // Dynamic time-dependent A* must have equal or lower hazard exposure than static baseline
  assert.ok(
    result0.dynamicRiskAvg <= result0.staticRiskAvg,
    `Expected dynamic risk (${result0.dynamicRiskAvg}) <= static risk (${result0.staticRiskAvg})`,
  );
  assert.ok(
    result36.dynamicRiskAvg <= result36.staticRiskAvg,
    `Expected dynamic risk (${result36.dynamicRiskAvg}) <= static risk (${result36.staticRiskAvg})`,
  );
});

test('disabling all hazard layers collapses dynamic risk to minimal baseline', () => {
  const noLayers = { ice: false, iceberg: false, weather: false, ocean: false };
  const result = computeArgosRoute(24, noLayers);

  assert.ok(result.dynamicRiskAvg <= 5);
  assert.equal(result.avoidedHazardPct, 0);
});

test('buildHexPoints generates 6 vertex coordinate pairs', () => {
  const pts = buildHexPoints(100, 100, 20).split(' ');
  assert.equal(pts.length, 6);
});
