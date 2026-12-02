function Wounds(props) {
    const position = {
      gridRowStart: props.row,
      gridRowEnd: props.row,
      gridColumnStart: props.col,
      gridColumnEnd: props.col
    }

    const update = (i, value) => {
      let ar = props.value.slice();
      ar[i] = value;
      props.updateFunc('wounds', ar);
    }


    return (
      <div className="Statblock col" style={position}>
        <h2 className="white-title center-text">WOUNDS</h2>
        <div className="wounds-grid">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="Wound">
              <input id={`wound-${i}`} className={i >= 5 ? "wound-severe-check" : "wound-check"} type="checkbox" checked={props.value[i]} onChange={(e) => update(i, e.target.checked)}/>
              <label htmlFor={`wound-${i}`} className="wound-title">{i + 1}</label>
            </div>
          ))}
        </div>
      </div>
    );
}

export default Wounds;