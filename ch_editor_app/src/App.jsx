import React from 'react';
import ReactDOM from 'react-dom/client';
import { useState, useRef } from 'react'
import { HashRouter, Routes, Route} from 'react-router-dom';
import { saveAs } from 'file-saver';
import './CSS/index.css'

import CEditor1 from './editors/CEditor1.jsx';
import CEditor2 from './editors/CEditor2.jsx';
import CEditor3 from './editors/CEditor3.jsx';
import Sidebar from './staticElements/Sidebar.jsx';
import Navbar from './staticElements/Navbar.jsx';
import DiceModal from './staticElements/DiceModal.jsx';
import HistoryModal from './staticElements/HistoryModal.jsx';

function App(){

  window.onbeforeunload = function() {
  return "";
  };

  const [character, setChar] = useState({
    stats: {
      name: '',
      player: '',
      wounds: [false,false,false,false,false,
              false,false,false,false,false],
      btm: 0,

      head: 0, torso: 0, r_arm: 0, l_arm: 0, r_leg: 0, l_leg: 0,

      bd: 0, wil: 0,
      dex: 0, ref: 0,
      kno: 0, emp: 0,

      bdS: {}, wilS: {},
      dexS: {}, refS: {},
      knoS: {}, empS: {},

      speed: 0,
      carry: 0,
      luck: [false,false,false],

      cyberware: '',
      inventory: '',

      md: [false,false]
    },

    hacking: {
      deck: '',
      hw: [0,0],
      programs: '',
      md: [false]
    },

    notes: {
      note1: '',
      note2: '',
      md: [false, false]
    },

    version: 'v1.4'
    
  });

  const saveFunc = () => {
    var filename = 'character.json';
    if(character.stats['name'] !== '')
      filename = character.stats['name']+'.json';

    character.version = "v1.4";
    var jdwfile = JSON.stringify(character);
    var blob = new Blob([jdwfile], {
        type: "text/json;charset=utf-8;",
    });
    saveAs(blob, filename);
  }

  const diceRef = useRef(null);
  const histRef = useRef(null);
  const [diceRes, setDiceRes] = useState({ title: "", text: "" });
  const [diceHistory, setDiceHist] = useState([]);

  const rollFunc = (titles, mods) => {
    const rand = Math.floor(Math.random() * 10) + 1;
    let entry;
    if (!titles) {
      entry = { title: "D10:", text: String(rand) };
    } else {
      const a = Number(mods[0]);
      const b = Number(mods[1]);
      entry = {
        title: `${titles[0]}(${titles[1]}):`,
        text: `${rand} + (${a} + ${b}) = ${rand + a + b}`
      };
    }
    setDiceRes(entry);
    setDiceHist(h => [entry, ...h]);
    showModal();
  };

  const showModal = () => {
    if (diceRef.current && !diceRef.current.open) {
      diceRef.current.showModal();
    }
  }

  const showHistory = () => {
     if (histRef.current && !histRef.current.open) {
      histRef.current.showModal();
    }
  }

  const resetHistory = () => {
     setDiceHist([]);
  }

  return(
  <div className='main-row'>
    <DiceModal ref={diceRef} result={diceRes} />
    <HistoryModal ref={histRef} results={diceHistory} resetFunc={resetHistory}/>
    <Sidebar saveFunc={saveFunc} loadFunc={setChar} rollFunc={rollFunc} histFunc={showHistory}/>
    <div className='col'>
      <HashRouter>
        <Navbar />
        <div className='wrapper'>
          <Routes>
            <Route path='/page1' element={<CEditor1 values={character['stats']} updateFunc={setChar} rollFunc={rollFunc}/>}/>
            <Route path='/page2' element={<CEditor2 values={character['hacking']} updateFunc={setChar}/>}/>
            <Route path='/page3' element={<CEditor3 values={character['notes']} updateFunc={setChar}/>}/>
          </Routes>
        </div>
      </HashRouter>
    </div>
  </div>
  )
}

export default App;