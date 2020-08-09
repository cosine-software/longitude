import { INarrativeProps } from "../narrative/INarrativeProps";
import { SceneModel } from "../lib/models";

export interface ISceneProps extends INarrativeProps {
  scene: SceneModel
}
