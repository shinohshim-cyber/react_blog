//  Component
function Modal({title, createDates, details, currentIndex}) {
  return (
    <>
    <div className="modal">      
      <p>
        {title[currentIndex]}
        </p>
      <p>
        {createDates[currentIndex]}
      </p>
      <p>
        {details[currentIndex]}
      </p>
    </div>
    </>
  )
}

export default Modal;