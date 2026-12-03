import Statblock from '../editor1Elements/Statblock.jsx';
import Counter from '../editor1Elements/Counter.jsx';
import Textbox from '../otherElements/Textbox.jsx';
import Name from '../otherElements/Name.jsx';
import Wounds from '../editor1Elements/Wounds.jsx';
import Luck from '../editor1Elements/Luck.jsx';

function CEditor1(props) {

    const updateStats = (statID, stat) => {
      props.updateFunc(char => {
        return {...char, stats:{...char.stats, [statID]: stat}}
      });
    }

    const rollSkill = (statID, skillID, stat, skill) => {
      let titles = [statID, skillID];
      let mods = [stat, skill];
      props.rollFunc(titles, mods);
    }

    return (
      <div className="CEditor1">
        <Name title='NAME' id="name" row={1} col={1} colEnd={3} updateFunc={updateStats} value={props.values['name']}/>
        <Wounds row={1} col={3} updateFunc={updateStats} value={props.values['wounds']}/>
        <Counter stat='BTM' id='btm' row={1} col={4} updateFunc={updateStats} value={props.values['btm']}/>

        <div className='armor-grid'>
          <Counter stat='HEAD' id='head' bottomText='1' row={1} col={1} updateFunc={updateStats} value={props.values['head']}/>
          <Counter stat='TORSO' id='torso' bottomText='2 - 4' row={1} col={2} updateFunc={updateStats} value={props.values['torso']}/>
          <Counter stat='R. ARM' id='r_arm' bottomText='5' row={1} col={3} updateFunc={updateStats} value={props.values['r_arm']}/>
          <Counter stat='L. ARM' id='l_arm' bottomText='6' row={1} col={4} updateFunc={updateStats} value={props.values['l_arm']}/>
          <Counter stat='R. LEG' id='r_leg' bottomText='7 - 8' row={1} col={5} updateFunc={updateStats} value={props.values['r_leg']}/>
          <Counter stat='L. LEG' id='l_leg' bottomText='9 - 10' row={1} col={6} updateFunc={updateStats} value={props.values['l_leg']}/>
        </div>

        <div className='stat-grid'>
          <Statblock stat='BODY' id='bd' row={1} col={1} updateFunc={updateStats} rollFunc={rollSkill} values={[props.values['bd'], props.values['bdS']]}/>
          <Statblock stat='WILLPOWER' id='wil' row={1} col={2} updateFunc={updateStats} rollFunc={rollSkill} values={[props.values['wil'], props.values['wilS']]}/>

          <Statblock stat='DEXTERITY' id='dex' row={2} col={1} updateFunc={updateStats} rollFunc={rollSkill} values={[props.values['dex'], props.values['dexS']]}/>
          <Statblock stat='REFLEXES' id='ref' row={2} col={2} updateFunc={updateStats} rollFunc={rollSkill} values={[props.values['ref'], props.values['refS']]}/>

          <Statblock stat='KNOWLEDGE' id='kno' row={3} col={1} updateFunc={updateStats} rollFunc={rollSkill} values={[props.values['kno'], props.values['knoS']]}/>
          <Statblock stat='EMPATHY' id='emp' row={3} col={2} updateFunc={updateStats} rollFunc={rollSkill} values={[props.values['emp'], props.values['empS']]}/>
        </div>

        <div className='other-grid'>
          <Counter stat='SPEED' id='speed' row={1} col={1} updateFunc={updateStats} value={props.values['speed']}/>
          <Counter stat='CARRY' id='carry' row={1} col={2} updateFunc={updateStats} value={props.values['carry']}/>
          <Luck id='luck' row={1} col={3} updateFunc={updateStats} value={props.values['luck']}/>
        </div>

        <Name title='PLAYER NAME' id="player" row={8} col={3} colEnd={5} updateFunc={updateStats} value={props.values['player']}/>

        <Textbox title='CYBERWARE' id='cyberware' row={[1,6]} col={[5,9]} updateFunc={updateStats} values={[props.values['cyberware'], props.values['md']]} index={0}/>
        <Textbox title='INVENTORY' id='inventory' row={[6,9]} col={[5,9]} updateFunc={updateStats} values={[props.values['inventory'], props.values['md']]} index={1}/>

      </div>
    );
}

export default CEditor1;
