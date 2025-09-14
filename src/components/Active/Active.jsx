
import { useState } from 'react';

import { Button, Checkbox, Form, Input } from 'antd';
export default function Active({ dataArr, setData }) {
  function handleTicked(number) {
    const vari = document.getElementById(number + "input").checked;
    dataArr[number].status = vari;
    console.log(dataArr);
    setData([...dataArr]);
  }
  function AddItem() {
    const dataInput = document.getElementById("ActiveInput").value;
    const item = { task: dataInput, status: false }
    setData([...dataArr, item]);

  }
  return (
    <>
      <Form >
        <div className='addForm'>
          <Form.Item label={null} style={{ width: "300px" }}>
            <Input id='ActiveInput' />
          </Form.Item>

          <Form.Item label={null}>
            <Button type="primary" htmlType="submit" onClick={AddItem}>
              Add
            </Button>
          </Form.Item>
        </div>
      </Form>
      {dataArr.map((item, idex) => {
        return ((!item.status) &&
          (<div key={idex} className='todoItem'>
            <input type="checkbox" checked={dataArr[idex].status} onChange={() => { handleTicked(idex) }} id={idex + "input"} />
            <span style={{ textDecoration: dataArr[idex].status ? "line-through" : "none" }}>{item.task}</span>
          </div>)
        )
      })}
    </>
  )
}