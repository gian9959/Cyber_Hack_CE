import { forwardRef } from 'react';

const DiceModal = forwardRef(function DiceModal({ result }, ref) {
  return (
    <dialog ref={ref} className="dice-modal" >
      <div className="dice-modal-content">
        <p className="dice-result">
          <strong>{result.title}</strong> {result.text}
        </p>
        <button className="custom-button modal-button" onClick={() => ref.current.close()}>OK</button>
      </div>
    </dialog>
  );
});

export default DiceModal;