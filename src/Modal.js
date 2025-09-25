import ReactDOM from 'react-dom';

const Modal = ({show, closeModal}) => {
    if(!show) return null
  return ReactDOM.createPortal(
    <div className="modal">
        <div className="overlay" onClick={closeModal}></div>
        <div className="modal-content">
            <h2>Modal Title</h2>
            <button onClick={closeModal}>Close Modal</button>
        </div>
    </div>,
    document.getElementById('portal')
  )
}

export default Modal