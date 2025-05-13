
interface PropsButton {
  title: string,
  onClick: () => void
}



export const Button = ({title, onClick}: PropsButton) => {
  return (
    <button className="btn btn-primary" onClick={onClick}>
      {title}
    </button>
  )
}
