function Name(props) {
    const position = {
      gridRowStart: props.row,
      gridRowEnd: props.row,
      gridColumnStart: props.col,
      gridColumnEnd: props.colEnd
    }

    const update = (value) => {
      props.updateFunc(props.id, value);
    }

    return (
        <div className="Statblock col" style={position}>
            <h2 className='white-title'>{props.title}</h2>
            <input className='text-input name-input' type="text" value={props.value} onChange={(e) => update(e.target.value)}/>
            <label className="bottom-text"></label>
        </div>
    );
}

export default Name;