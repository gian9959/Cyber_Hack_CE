import { useState, useEffect } from 'react'

import Skill from './Skill.jsx'

function Statblock(props) {

    const [skills, setSkills] = useState([]);

    useEffect(() => {
      async function loadData() {
        try {
          const skillList = await import(`../SkillLists/${props.stat}/skills.txt?raw`);
          const lines = skillList.default.split(/\r?\n/).map(line => line.trim()).filter(line => line !== '');
          setSkills(lines);
        } catch (e) {
          setSkills([]);
        }
      }

      loadData();
    }, [props.stat]);

    const position = {
      gridRowStart: props.row,
      gridRowEnd: props.row,
      gridColumnStart: props.col,
      gridColumnEnd: props.col
    }

    const update = (id, value) => {
      props.updateFunc(id, value);
    }

    const updateSkill = (skillId, value) => {
      props.updateFunc(props.id + 'S', { ...props.values[1], [skillId]: value });
    }

    const roll = (skillId, skillStat) => {
      props.rollFunc(props.stat, skillId, props.values[0], skillStat);
    }

    return (
      <div className="Statblock col" style={position}>
          <h2 className="white-title">{props.stat}</h2>
          <div className="row">
            <input className="stat-input" value={props.values[0]} onChange={(e) => update(props.id, e.target.value)} type="number" />
            <div className="skill-container col">
              {skills.map((skill, i) => (
                <Skill key={i} name={skill} value={props.values[1][skill]} updateFunc={updateSkill} rollFunc={roll}/>
              ))}
            </div>
          </div>
      </div>
    );
}

export default Statblock;