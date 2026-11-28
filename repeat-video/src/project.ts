import {makeProject} from '@motion-canvas/core';

import intro from './scenes/01-intro?scene';
import problem from './scenes/02-problem?scene';
import overview from './scenes/03-overview?scene';
import buyer from './scenes/04-buyer?scene';
import store from './scenes/05-store?scene';
import driver from './scenes/06-driver?scene';
import impact from './scenes/07-impact?scene';
import outro from './scenes/08-outro?scene';

export default makeProject({
  scenes: [intro, problem, overview, buyer, store, driver, impact, outro],
  background: '#f8f7f3',
});
