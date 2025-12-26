import './App.css'
import Cards from './Components/Cards'
import image from './assets/profile.png'

function App() {
  const students = [
    {
      img: image,
      name: 'Dharshu',
      des: "Hi I'm a Full Stack Developer",
    },
    {
      img: image,
      name: 'Samu',
      des: "Hi I'm a Full Stack Developer",
    },
    {
      img: image,
      name: 'Dharu',
      des: "Hi I'm a Full Stack Developer",
    },
    {
      img: image,
      name: 'Nakshu',
      des: "Hi I'm a Full Stack Developer",
    }
  ]

  return (
    <>
      <Cards students={students} />
    </>
  )
}

export default App
