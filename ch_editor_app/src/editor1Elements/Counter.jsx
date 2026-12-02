function Counter(props) {
  const position = {
    gridRowStart: props.row,
    gridRowEnd: props.row+1,
    gridColumnStart: props.col,
    gridColumnEnd: props.col+1,
  }

  const update = (id, value) => {
      props.updateFunc(id, value);
  }
  
    return (
      <div className="Statblock col" style={position}>
        <h2 className="white-title center-text">{props.stat}</h2>
        <input className="counter-input" type="number" value={props.value} onChange={(e) => update(props.id, e.target.value)}/>
        <label className="white-title center-text bottom-text">{props.bottomText}</label>
      </div>
    );
}

export default Counter;