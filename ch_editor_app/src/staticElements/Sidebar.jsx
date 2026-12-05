import banner from '../Imgs/Banner.png'

function Sidebar(props) {

    const save = () => {
      props.saveFunc();
    }

    const load = () => {
      var upfile = document.getElementById('fileInput').files[0];

      if(upfile != null){
        var reader = new FileReader();
        reader.readAsText(upfile, 'UTF-8');
        reader.onload = function (e) {
          var frd = JSON.parse(e.target.result);
          props.loadFunc(frd);
        }
      }
    }

    const fakeClick = () => {
      document.getElementById('fileInput').click();
    }

    const roll = () => {
      props.rollFunc();
    }

    const history = () => {
      props.histFunc();
    }

    return (
      <div className="Sidebar">
        <img id='Banner' src={banner} alt="banner"/>
        <button className='custom-button save-buttons' onClick={() => save()}>SAVE</button>
        <button className='custom-button save-buttons' onClick={() => fakeClick()}>LOAD</button>
        <input id='fileInput' className='hidden' type='file' onChange={() => load()}/>

        <button className='custom-button dice-button' onClick={() => roll()}>ROLL D10</button>
        <button className='custom-button history-button' onClick={() => history()}>SHOW HISTORY</button>
        
        <table className='difficult-table'>
          <tbody>
            <tr>
              <th className='white-title table-header'>WEAPON RANGES</th>
              <th className='whiteTitle tableHeader'></th>
            </tr>
            <tr>
              <th className='white-title table-entry'>Archery</th>
              <td>50 m</td>
            </tr>
            <tr>
              <th className='white-title table-entry'>Handguns</th>
              <td>50 m</td>
            </tr>
            <tr>
              <th className='white-title table-entry'>Rifles</th>
              <td>400 m</td>
            </tr>
            <tr>
              <th className='white-title table-entry'>SMGs</th>
              <td>150 m</td>
            </tr>
            <tr>
              <th className='white-title table-entry'>Shotguns</th>
              <td>50 m</td>
            </tr>
            <tr>
              <th className='table-separator'></th>
              <th className='table-separator'></th>
            </tr>
            <tr>
              <th className='white-title table-header'>TARGET NUMBERS</th>
              <th className='white-title table-header'></th>
            </tr>
            <tr>
              <th className='white-title table-entry'>Point blank (up to 1 m)</th>
              <td>10</td>
            </tr>
            <tr>
              <th className='white-title table-entry'>Close (up to ¼ range)</th>
              <td>15</td>
            </tr>
            <tr>
              <th className='white-title table-entry'>Medium (up to ½ range)</th>
              <td>20</td>
            </tr>
            <tr>
              <th className='white-title table-entry'>Long (up to range)</th>
              <td>25</td>
            </tr>
            <tr>
              <th className='white-title table-entry'>Extreme (up to 2x range)</th>
              <td>30</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
}

export default Sidebar;