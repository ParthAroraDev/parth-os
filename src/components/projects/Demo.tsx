import type { ProjectId } from '../../data/projects';
import Arcade from '../../games/Arcade';
import { Weather, RecipeScaler, LayoutInspector } from '../../simulators/Demos';

export default function Demo({ id }: { id: ProjectId }) {
  switch (id) {
    case 'snake':
    case 'pong': return <Arcade game={id} />;
    case 'avani': return <Weather />;
    case 'recipescaler': return <RecipeScaler />;
    case 'swiggy': return <LayoutInspector />;
  }
}
