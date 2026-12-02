import DoubleCounter from '../editor2Elements/DoubleCounter.jsx';
import Name from '../otherElements/Name.jsx';
import Textbox from '../otherElements/Textbox.jsx';

function CEditor2(props) {

    const updateHacking = (statID, stat) => {
      props.updateFunc(char => {
        return {...char, hacking:{...char.hacking, [statID]: stat}}
      });
    }

    const tableStyle = {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-start',

      gridRowStart: 1,
      gridRowEnd: 1,
      gridColumnStart: 3,
      gridColumnEnd: 9,

      border: '0.2vw solid black',
      marginLeft: '0.5vw',
      height: '100%'
    }

    const textStyle = {
      fontSize: "0.6vw",
      textAlign: "start",
      marginLeft: "0.5vw"
    }

    return (
      <div className="CEditor2">
        <Name title="CYBERDECK" id="deck" row={1} col={1} updateFunc={updateHacking} value={props.values["deck"]}/>
        <DoubleCounter stat="HW" id="hw" row={1} col={2} colEnd={3} s2="MAX" updateFunc={updateHacking} values={props.values["hw"]}/>

        <div style={tableStyle}>
            <h2>PING</h2>
            <p style={textStyle}>
              Roll a single Software Engineering skill check, compare with the security value of every hackable device in an active range of MaxHW × 5m radius. <br/>
              If successful, that device is considered “connected” meaning the type and location of the device are known to the hacker and programs can be run on it. <br/>
              If a connected device exits the active range it disconnects.
            </p>
        </div>
        
        <Textbox title='PROGRAMS' id='programs' row={[2,8]} col={[1,9]} updateFunc={updateHacking} values={[props.values['programs'], props.values['md']]} index={0}/>
      </div>
    );
}

export default CEditor2;
