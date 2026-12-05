import { forwardRef } from 'react';

const HistoryModal = forwardRef(function DiceModal({ results, resetFunc }, ref) {

  const reset = () => {
    resetFunc();
    ref.current.close();
  }

  return (
    <dialog ref={ref} className="dice-modal" >
      <div className="history-modal-content">
        <h2 className="history-title">DICE ROLLS HISTORY</h2>
        <div className="history-modal-list">
          <ul>
            {results.length === 0 && (
              <li>No dice rolls</li>
            )}
            {results.map((res, i) => (
              <li>
                <strong>{res.title}</strong> {res.text}
              </li>
            ))}
          </ul>
        </div>
        <div className='row-spaced'>
          <button className="custom-button modal-button" onClick={() => reset()}>CLEAR</button>
          <button className="custom-button modal-button" onClick={() => ref.current.close()}>OK</button>
        </div>
      </div>
    </dialog>
  );
});

export default HistoryModal;