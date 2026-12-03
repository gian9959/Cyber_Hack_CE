import { useState, useEffect } from 'react'

function Skill(props) {

    const [name, setName] = useState(props.name);
    const [optional, setOpt] = useState(false);

    const regex = /\d$/;

    useEffect(() => {
      async function loadSkill() {
        if(regex.test(props.name)){
            setOpt(true);
            setName(props.name.slice(0, props.name.length-1));
        }
      }

      loadSkill();
    }, [props.name]);

    const update = (id, value) => {
        const current = props.value ?? { box: false, optional: "", value: 0, dot: false };
        props.updateFunc(props.name, { ...current, [id]: value });
    }

    const roll = () => {
        let s = 0;
        if(props.value) {
            s = props.value["value"];
        }
        props.rollFunc(name, s);
    }

    return (
        <div className='Skill row'>
            <input className='skill-box' type='checkbox' checked={props.value ? props.value["box"] : false} onChange={(e) => update("box", e.target.checked)}/>
            <a className='skill-link' onClick={() => roll()}>{name}</a>
            {optional && <input className='optional-skill' type='text' value={props.value ? props.value["optional"] : ""} onChange={(e) => update("optional", e.target.value)}/>}
            <input className='skill-input center-text' type='number' value={props.value ? props.value["value"] : 0} onChange={(e) => update("value", e.target.value)}/>
            <input className='skill-dot' type='checkbox' checked={props.value ? props.value["dot"] : false} onChange={(e) => update("dot", e.target.checked)}/>
        </div>
    );
}

export default Skill;