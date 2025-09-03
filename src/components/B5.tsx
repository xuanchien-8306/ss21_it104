import React from 'react'

export default function B5() {
  return (
    <div className="flex justify-center p-10">
      <div className="relative w-64 h-40 bg-sky-200 p-4 rounded">
            <p className="text-sky-800">Relative parent</p>
            <div className="absolute bottom-2 left-2 bg-sky-500 text-white px-3 py-1 rounded shadow">
              Absolute child
            </div>
      </div>
    </div>
    

  )
}
