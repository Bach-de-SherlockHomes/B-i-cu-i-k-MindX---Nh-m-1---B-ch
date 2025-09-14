
import { useState } from 'react';
import TrashVector from "/src/assets/TrashVector.svg"
import { Button, Checkbox, Form, Input } from 'antd';
export default function Completed({ dataArr, setData, setTicked }) {
  function handleTicked(number) {
    const vari = document.getElementById(number + "input2").checked;
    dataArr[number].status = vari;
    console.log(dataArr);
    setData([...dataArr]);
  }

  function deleteItem(idex) {
    const newArr = [...dataArr]
    newArr.splice(idex, 1);
    setData([...newArr]);
  }


  function deleteAll() {
    const newArr = [];
    for (let index = 0; index < dataArr.length; index++) {
      if (dataArr[index].status === false) {
        newArr.push(dataArr[index])
      }

    }

    setData(newArr);
  }
  return (

    <>

      {dataArr.map((item, idex) => {
        return (item.status) && (
          <div key={idex} className='complete-section'>
            <div className='todoItem'>
              <input type="checkbox" checked={dataArr[idex].status} onChange={() => { handleTicked(idex) }} id={idex + "input2"} />
              <span style={{ textDecoration: dataArr[idex].status ? "line-through" : "none" }}>{item.task}</span>
            </div>
            <div className='deleteBtn' onClick={() => { deleteItem(idex) }}>
              <img src={TrashVector} alt="Error" className='trashIMG' />
            </div>
          </div>
        )
      })}
      <button onClick={deleteAll}>Xóa tất cả</button>
    </>
  )
}