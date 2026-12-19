export type ArgosRiskLayer = 'ice' | 'iceberg' | 'weather' | 'ocean';

export interface HexCell {
  col: number;
  row: number;
  id: string;
  x: number;
  y: number;
  risk: number; // 0..1 combined hazard score
  dominantFactor: ArgosRiskLayer | 'clear';
}

export interface ArgosRouteResult {
  cells: HexCell[];
  dynamicPath: HexCell[];
  staticPath: HexCell[];
  dynamicRiskAvg: number;
  staticRiskAvg: number;
  avoidedHazardPct: number;
}

export const GRID_COLS = 9;
export const GRID_ROWS = 4;

const START_COORD = { col: 0, row: 3 };
const GOAL_COORD = { col: 8, row: 0 };

function cellId(col: number, row: number): string {
  return `${col},${row}`;
}

/**
 * Computes pixel center for an odd-q offset hex grid inside a 480x185 SVG viewport.
 */
function hexToPixel(col: number, row: number): { x: number; y: number } {
  const radius = 25;
  const xStep = radius * 1.62;
  const yStep = radius * 1.46;
  const x = 52 + col * xStep;
  const y = 34 + row * yStep + (col % 2 === 1 ? yStep * 0.45 : 0);
  return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
}

/**
 * Deterministic multi-factor hazard model for the ARGOS visual schematic.
 * Factors shift cleanly across forecast hours (0..48h) so the time-dependent A*
 * route visibly adapts relative to the fixed static baseline.
 */
function computeCellHazard(
  col: number,
  row: number,
  forecastHours: number,
  activeLayers: Record<ArgosRiskLayer, boolean>,
): { risk: number; dominantFactor: ArgosRiskLayer | 'clear' } {
  // Endpoints remain navigable ports/waypoints
  if (
    (col === START_COORD.col && row === START_COORD.row) ||
    (col === GOAL_COORD.col && row === GOAL_COORD.row)
  ) {
    return { risk: 0.05, dominantFactor: 'clear' };
  }

  const phase = forecastHours / 48; // 0..1

  // Sea-ice pack drifts southward-east across forecast horizon
  const iceCenterCol = 3.2 + phase * 1.6;
  const iceCenterRow = 1.1 + phase * 0.9;
  const iceDist = Math.hypot(col - iceCenterCol, (row - iceCenterRow) * 1.25);
  const iceRisk = activeLayers.ice ? Math.max(0, 1 - iceDist / 2.6) * 0.92 : 0;

  // Iceberg drift corridor moves along mid-east ridge
  const bergCenterCol = 5.8 - phase * 1.1;
  const bergCenterRow = 1.6 - phase * 0.5;
  const bergDist = Math.hypot(col - bergCenterCol, (row - bergCenterRow) * 1.2);
  const icebergRisk = activeLayers.iceberg ? Math.max(0, 1 - bergDist / 2.1) * 0.88 : 0;

  // Polar low weather cell sweeps across lower-middle cells
  const weatherCol = 2.0 + phase * 3.8;
  const weatherRow = 2.6 - phase * 0.8;
  const weatherDist = Math.hypot(col - weatherCol, (row - weatherRow) * 1.3);
  const weatherRisk = activeLayers.weather ? Math.max(0, 1 - weatherDist / 2.2) * 0.65 : 0;

  // Ocean swell ridge along upper-left edge
  const oceanDist = Math.hypot(col - 1.8, (row - 0.5) * 1.4);
  const oceanRisk = activeLayers.ocean ? Math.max(0, 1 - oceanDist / 2.3) * 0.55 : 0;

  const scores: Array<{ factor: ArgosRiskLayer; val: number }> = [
    { factor: 'ice', val: iceRisk },
    { factor: 'iceberg', val: icebergRisk },
    { factor: 'weather', val: weatherRisk },
    { factor: 'ocean', val: oceanRisk },
  ];

  scores.sort((a, b) => b.val - a.val);
  const combined = Math.min(1, iceRisk * 0.8 + icebergRisk * 0.75 + weatherRisk * 0.5 + oceanRisk * 0.4);
  const dominantFactor = scores[0].val > 0.22 ? scores[0].factor : 'clear';

  return {
    risk: Math.round(combined * 100) / 100,
    dominantFactor,
  };
}

function getNeighbors(col: number, row: number): Array<{ col: number; row: number }> {
  const isOdd = col % 2 === 1;
  const deltas = isOdd
    ? [
        [0, -1],
        [0, 1],
        [-1, 0],
        [-1, 1],
        [1, 0],
        [1, 1],
      ]
    : [
        [0, -1],
        [0, 1],
        [-1, -1],
        [-1, 0],
        [1, -1],
        [1, 0],
      ];

  return deltas
    .map(([dc, dr]) => ({ col: col + dc, row: row + dr }))
    .filter((n) => n.col >= 0 && n.col < GRID_COLS && n.row >= 0 && n.row < GRID_ROWS);
}

/**
 * Runs deterministic A* search over the H3-inspired hex grid.
 * When `riskWeight === 0`, computes the shortest static baseline route.
 */
function runAStar(cellMap: Map<string, HexCell>, riskWeight: number): HexCell[] {
  const startId = cellId(START_COORD.col, START_COORD.row);
  const goalId = cellId(GOAL_COORD.col, GOAL_COORD.row);
  const goalCell = cellMap.get(goalId)!;

  const openSet = new Set<string>([startId]);
  const cameFrom = new Map<string, string>();
  const gScore = new Map<string, number>([[startId, 0]]);
  const fScore = new Map<string, number>([
    [startId, Math.hypot(START_COORD.col - goalCell.col, START_COORD.row - goalCell.row)],
  ]);

  while (openSet.size > 0) {
    let currentId = '';
    let bestF = Infinity;
    for (const id of openSet) {
      const f = fScore.get(id) ?? Infinity;
      if (f < bestF) {
        bestF = f;
        currentId = id;
      }
    }

    if (currentId === goalId) {
      const path: HexCell[] = [];
      let cursor: string | undefined = currentId;
      while (cursor) {
        const cell = cellMap.get(cursor);
        if (cell) path.unshift(cell);
        cursor = cameFrom.get(cursor);
      }
      return path;
    }

    openSet.delete(currentId);
    const currentCell = cellMap.get(currentId)!;

    for (const neighborCoord of getNeighbors(currentCell.col, currentCell.row)) {
      const nId = cellId(neighborCoord.col, neighborCoord.row);
      const neighborCell = cellMap.get(nId);
      if (!neighborCell) continue;

      const stepCost = 1 + neighborCell.risk * neighborCell.risk * riskWeight;
      const tentativeG = (gScore.get(currentId) ?? Infinity) + stepCost;

      if (tentativeG < (gScore.get(nId) ?? Infinity)) {
        cameFrom.set(nId, currentId);
        gScore.set(nId, tentativeG);
        const h = Math.hypot(neighborCell.col - goalCell.col, neighborCell.row - goalCell.row);
        fScore.set(nId, tentativeG + h);
        openSet.add(nId);
      }
    }
  }

  return [];
}

export function computeArgosRoute(
  forecastHours: number,
  activeLayers: Record<ArgosRiskLayer, boolean>,
): ArgosRouteResult {
  const clampedHours = Math.max(0, Math.min(48, forecastHours));
  const cells: HexCell[] = [];
  const cellMap = new Map<string, HexCell>();

  for (let col = 0; col < GRID_COLS; col++) {
    for (let row = 0; row < GRID_ROWS; row++) {
      const { x, y } = hexToPixel(col, row);
      const { risk, dominantFactor } = computeCellHazard(col, row, clampedHours, activeLayers);
      const cell: HexCell = {
        col,
        row,
        id: cellId(col, row),
        x,
        y,
        risk,
        dominantFactor,
      };
      cells.push(cell);
      cellMap.set(cell.id, cell);
    }
  }

  const staticPath = runAStar(cellMap, 0);
  const dynamicPath = runAStar(cellMap, 14);

  const avgRisk = (path: HexCell[]) =>
    path.length === 0 ? 0 : path.reduce((sum, c) => sum + c.risk, 0) / path.length;

  const staticRiskAvg = Math.round(avgRisk(staticPath) * 100);
  const dynamicRiskAvg = Math.round(avgRisk(dynamicPath) * 100);
  const avoidedHazardPct =
    staticRiskAvg > 0 ? Math.max(0, Math.round(((staticRiskAvg - dynamicRiskAvg) / staticRiskAvg) * 100)) : 0;

  return {
    cells,
    dynamicPath,
    staticPath,
    dynamicRiskAvg,
    staticRiskAvg,
    avoidedHazardPct,
  };
}

/**
 * Returns SVG polygon point string for a flat-top hexagon centered at (cx, cy).
 */
export function buildHexPoints(cx: number, cy: number, radius = 21): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i);
    const px = Math.round((cx + radius * Math.cos(angle)) * 10) / 10;
    const py = Math.round((cy + radius * Math.sin(angle)) * 10) / 10;
    pts.push(`${px},${py}`);
  }
  return pts.join(' ');
}
