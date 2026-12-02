function Luck(props) {
  const position = {
    gridRowStart: props.row,
    gridRowEnd: props.row+1,
    gridColumnStart: props.col,
    gridColumnEnd: props.col+1,
  }

  const update = (i, value) => {
      let ar = props.value.slice();
      ar[i] = value;
      props.updateFunc("luck", value);
  }
  
    return (
      <div className="Statblock col" style={position}>
        <h2 className="white-title center-text">LUCK</h2>
        <div className="row center">
            <input className="luck-box" type="checkbox" checked={props.value[0]} onChange={(e) => update(0, e.target.checked)}/>
            <input className="luck-box" type="checkbox" checked={props.value[1]} onChange={(e) => update(1, e.target.checked)}/>
            <input className="luck-box" type="checkbox" checked={props.value[2]} onChange={(e) => update(2, e.target.checked)}/>
        </div>
      </div>
    );
}

export default Luck;