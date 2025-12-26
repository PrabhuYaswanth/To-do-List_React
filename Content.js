import React from 'react'
import { useState } from 'react'
import { FaTrashAlt } from "react-icons/fa";

const Content = () => { // component name,arrow function us
  const [items, setItems] = useState(
    [
      {
        id: 1,
        checked: true,
        item: "Practice coding"
      },
      {
        id: 2,
        checked: false,
        item: "play cricket"
      },
      {
        id: 3,
        checked: false,
        item: "Read about AI"
      }
    ]);

  const handleCheck = (id) => {
    const listItems = items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item)
    setItems(listItems)
    localStorage.setItem("To do list", JSON.stringify(setItems))

  }


  const handledelete = (id) => {
    const listItems = items.filter((item) =>
      item.id !== id)
    setItems(listItems)
    localStorage.setItem("To do list", JSON.stringify(setItems))


  }



  return (
    <main>
      {(items.length) ? (

        <ul>
          {items.map((item) => (
            <li className="item" key={item.id}>

              <input
                type="checkbox"
                onChange={() => handleCheck(item.id)}
                checked={item.checked}
              />

              <label
                style={(item.checked) ?
                  { textDecoration: 'line-through' } : null}
                onDoubleClick={() => handleCheck(item.id)}
                checked={item.checked}>
                {item.item}
              </label>

              <FaTrashAlt
                role="button"
                onClick={() => handledelete(item.id)}
                tabIndex="0"
              />

            </li>

          ))}
        </ul>
      ) : (
        <p>Your list Is Empty</p>
      )}
    </main>

  )
}

export default Content