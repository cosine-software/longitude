declare global {
  interface Window {
    Blockly: any
  }
}

const addBlock = (name: string, block: any) => {
  if (window.Blockly.Blocks[name]) return
  window.Blockly.Blocks[name] = block
}

const addBlocks = () => {
  addBlock('on_start', {
    init: function () {
      this.appendDummyInput().appendField('When user scrolls to this scene')
      this.appendStatementInput('NAME').setCheck(null)
      this.setColour(230)
      this.setTooltip('')
      this.setHelpUrl('')
    }
  })
}

export default addBlocks
