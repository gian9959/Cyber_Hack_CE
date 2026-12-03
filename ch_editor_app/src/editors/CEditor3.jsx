import Textbox from '../otherElements/Textbox.jsx';

function CEditor3(props) {

    const updateNotes = (statID, stat) => {
      props.updateFunc(char => {
        return {...char, notes:{...char.notes, [statID]: stat}}
      });
    }

    return (
      <div className="CEditor3">
        <Textbox title='NOTES' id='note1' row={[1,3]} col={[1,2]} updateFunc={updateNotes} values={[props.values['note1'], props.values['md']]} index={0}/>
        <Textbox title='NOTES' id='note2' row={[1,3]} col={[2,3]} updateFunc={updateNotes} values={[props.values['note2'], props.values['md']]} index={1}/>
      </div>
    );
}

export default CEditor3;
