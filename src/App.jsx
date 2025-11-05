import React, { useState } from 'react'
import Data from './assets/vocab.json'

const App = () => {
  console.log(Data);
  const Words = Data;
  const [search, setSearch] = useState('')

  const filtered = Words.filter(item => item.word.toLowerCase().includes(search.toLowerCase()) || item.translation.toLowerCase().includes(search.toLowerCase()))

  return (
    <main className='main container'>
      <div className="main__search">
        <h1>Search</h1>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {filtered.length > 0 &&
        <div className="main__list">
          {search.trim() === '' ? (
            ''
          ) : filtered.length === 0 ? (
            <p>Ничего не найдено 😢</p>
          ) : (
            filtered.map((item, idx) => (
              <div className='main__list-item' key={idx} style={{
                background: 'green'
              }}>
                <p><strong>{item.word}</strong> — {item.translation}</p>
              </div>
            ))
          )}
        </div>
      }
      <div className='line'></div>
      <div className="main__list">
        {Words.map((item, idx) => (
          <div className='main__list-item' key={idx}>
            <p>{item.word}</p> - <p>{item.translation}</p>
          </div>
        ))}
      </div>
    </main>
  )
}

export default App