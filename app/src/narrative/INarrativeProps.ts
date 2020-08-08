import { UserModel, NarrativeModel } from '../lib/models'

export interface INarrativeProps {
  user: UserModel
  narrative: NarrativeModel
  onUpdate: (newNarrative: NarrativeModel) => void
}
