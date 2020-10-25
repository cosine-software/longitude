import { NarrativeModel, SceneModel } from '../lib/models'

declare global {
  interface Window {
    Blockly: any
  }
}

const addBlock = (name: string, block: any) => {
  window.Blockly.Blocks[name] = block
}

const addBlocks = (narative: NarrativeModel, scene: SceneModel) => {
  addBlock('on_start', {
    init: function () {
      this.appendDummyInput().appendField('When user scrolls to this scene')
      this.appendStatementInput('NAME').setCheck(null)
      this.setColour(230)
      this.setTooltip('')
      this.setHelpUrl('')
    }
  })

  addBlock('add_data', {
    init: function () {
      this.appendDummyInput()
        .appendField('Add data to the map')
        .appendField(
          new window.Blockly.FieldDropdown(
            narative.dataSources.map(x => [x.name, x.id])
          ),
          'DATASOURCE'
        )
      this.setColour(90)
      this.setTooltip('')
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setHelpUrl('')
    }
  })

  addBlock('remove_data', {
    init: function () {
      this.appendDummyInput()
        .appendField('Remove data from the map')
        .appendField(
          new window.Blockly.FieldDropdown(
            narative.dataSources.map(x => [x.name, x.id])
          ),
          'DATASOURCE'
        )
      this.setColour(120)
      this.setTooltip('')
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setHelpUrl('')
    }
  })

  addBlock('position_map_to_features', {
    init: function () {
      this.appendDummyInput()
        .appendField('Move the map to show data')
        .appendField(
          new window.Blockly.FieldDropdown(
            narative.dataSources.map(x => [x.name, x.id])
          ),
          'DATASOURCE'
        )
      this.setColour(60)
      this.setTooltip('')
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setHelpUrl('')
    }
  })

}

export default addBlocks
