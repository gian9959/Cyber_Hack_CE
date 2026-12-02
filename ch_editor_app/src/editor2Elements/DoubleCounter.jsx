function DoubleCounter(props) {
  const position = {
    gridRowStart: props.row,
    gridRowEnd: props.row+1,
    gridColumnStart: props.col,
    gridColumnEnd: props.col+1,
  }

  const update = (i, value) => {
      let tmp = props.values;
      tmp[i] = value;
      props.updateFunc(props.id, tmp);
  }
  
    return (
      <div className="Statblock col" style={position}>
        <h2 className="white-title center-text">{props.stat}</h2>
        <div className="row">
          <div className="col">
            <label className="white-title center-text top-text">{props.s1}</label>
            <input className="double-counter-input" type="number" value={props.values[0]} onChange={(e) => update(0, e.target.value)}/>
            <label className="white-title center-text bottom-text">{props.bottomS1}</label>
          </div>
          <div className="col">
            <label className="white-title center-text top-text">{props.s2}</label>
            <input className="double-counter-input" type="number" value={props.values[1]} onChange={(e) => update(1, e.target.value)}/>
            <label className="white-title center-text bottom-text">{props.bottomS2}</label>
          </div>
        </div>
      </div>
    );
}

export default DoubleCounter;