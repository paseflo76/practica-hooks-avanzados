export default function Timer({ date }) {
  console.log('Timer rendered')
  return <h2>{date.toLocaleTimeString()}</h2>
}
