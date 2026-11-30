'use strict';

// Общие настройки игры.
// Все значения, которые можно менять для подстройки геймплея, — здесь.
const GAME = {
  // Планеты
  PLANET_COUNT: 12,
  PLANET_MIN_R: 16,
  PLANET_MAX_R: 42,
  PLANET_MIN_DIST_FACTOR: 0.02, // доля (width+height)
  ATTRACTION_MULT: 16, // радиус притяжения = MULT * planet.r

  // Спутник
  SPEED: 400, // единиц/с, скорость всегда постоянная
  MAX_OMEGA: 2 * Math.PI / 3, // макс. угловая скорость на орбите (рад/с)
  LAUNCH_X: 1700,
  LAUNCH_Y: 600,

  // Космонавты
  ASTRONAUT_COUNT: 5,
  ASTRONAUT_RADIUS: 18,
  ASTRONAUT_ORBIT_R: 180,
  ASTRONAUT_ORBIT_SPEED: 1.5,

  // Топливо
  FUEL_MAX: 100,
  FUEL_BURN_PER_SECOND: 15,
  FUEL_REGEN_PER_SECOND: 0.15,

  // Камера
  CAMERA_LERP: 0.03,
  SCALE: 0.23,
};
