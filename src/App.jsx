import { useMemo, useState } from 'react'

const initialResults = [
  [1,2,3,4,5,6,7,8,9,10],
]

const strategyTemplate = [
  { name: '策略A', values: ['1','2','3','4','5','6','7','8','9','0'] },
]

function normalizeNumber(v){
  return v === '0' ? 10 : Number(v)
}

export default function App() {
  const [results] = useState(initialResults)
  const [strategies, setStrategies] = useState(strategyTemplate)
  const [miss, setMiss] = useState([Array(10).fill(0)])

  const latest = useMemo(() => results[0], [results])

  const calc = (i) => {
    const s = strategies[i]
    const copy = [...miss]

    latest.forEach((r, idx) => {
      const hit = normalizeNumber(s.values[idx]) === r
      if (hit) copy[i][idx] = '中'
      else copy[i][idx] = (typeof copy[i][idx] === 'number' ? copy[i][idx] + 1 : 1)
    })

    setMiss(copy)
  }

  return (
    <div className="p-4 text-center">
      <h1 className="text-2xl font-bold mb-4">波場賽車手機版</h1>

      <div className="grid grid-cols-10 gap-1 mb-4">
        {latest.map((n,i)=>(
          <div key={i} className="p-2 bg-gray-200 rounded">
            {i+1}:{n}
          </div>
        ))}
      </div>

      <button onClick={()=>calc(0)} className="bg-black text-white px-4 py-2 rounded">
        計算
      </button>

      <div className="grid grid-cols-10 gap-1 mt-4">
        {miss[0].map((m,i)=>(
          <div key={i} className="p-2 bg-yellow-200 rounded">
            {m}
          </div>
        ))}
      </div>
    </div>
  )
}