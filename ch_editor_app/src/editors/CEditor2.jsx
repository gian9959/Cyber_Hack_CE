import DoubleCounter from '../editor2Elements/DoubleCounter.jsx';
import Name from '../otherElements/Name.jsx';
import Textbox from '../otherElements/Textbox.jsx';

function CEditor2(props) {

    const updateHacking = (statID, stat) => {
      props.updateFunc(char => {
        return {...char, hacking:{...char.hacking, [statID]: stat}}
      });
    }

    return (
      <div className="CEditor2">
        <Name title="CYBERDECK" id="deck" row={1} col={1} updateFunc={updateHacking} value={props.values["deck"]}/>
        <DoubleCounter stat="HW" id="hw" row={1} col={2} colEnd={3} s2="MAX" updateFunc={updateHacking} values={props.values["hw"]}/>

        <div className='ping-table'>
            <h2>PING</h2>
            <p className='ping-text'>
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
