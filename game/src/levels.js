// The three hand-drawn scenes, easiest first. Each level pairs a scene
// renderer with its difference list; both panels share the same list.
import { renderSeasideScene, SEASIDE_DIFFERENCES } from './scene-seaside.js';
import { renderForestScene, FOREST_DIFFERENCES } from './scene-forest.js';
import { renderCityScene, CITY_DIFFERENCES } from './scene-city.js';

export const LEVELS = [
  { name: 'Seaside Sunset', tagline: 'Seven changes hide in the evening glow', render: renderSeasideScene, differences: SEASIDE_DIFFERENCES },
  { name: 'Forest Cabin', tagline: 'Seven changes hide among the pines', render: renderForestScene, differences: FOREST_DIFFERENCES },
  { name: 'City Night', tagline: 'Seven changes hide in the neon dark', render: renderCityScene, differences: CITY_DIFFERENCES },
];
