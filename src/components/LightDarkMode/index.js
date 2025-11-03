import './index.css'
import {Component} from 'react'

class LightDarkMode extends Component {
  state = {isLightMode: false}

  changeMode = () => {
    this.setState(prevState => ({isLightMode: !prevState.isLightMode}))
  }

  render() {
    const {isLightMode} = this.state
    let mode
    if (isLightMode === true) {
      mode = (
        <div className="card">
          <h1 className="heading">Click To Change Mode</h1>
          <button type="button" className="button" onClick={this.changeMode}>
            Dark Mode
          </button>
        </div>
      )
    } else {
      mode = (
        <div className="card dark-mode">
          <h1 className="heading">Click To Change Mode</h1>
          <button type="button" className="button" onClick={this.changeMode}>
            Light Mode
          </button>
        </div>
      )
    }
    return <div className="bg-container">{mode}</div>
  }
}

export default LightDarkMode
