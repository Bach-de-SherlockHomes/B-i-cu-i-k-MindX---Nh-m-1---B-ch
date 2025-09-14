
import { Button, Checkbox, Form, Input } from 'antd';
import { useState } from 'react';
export default function Add({ dataArr, setData }) {
  function handleTicked(number) {
    const vari = document.getElementById(number + "input1").checked;
    dataArr[number].status = vari;
    console.log(dataArr);
    setData([...dataArr]);
  }

  function AddItem() {
    const dataInput = document.getElementById("AddInput").value;
    const item = { task: dataInput, status: false }
    setData([...dataArr, item]);

  }
  return (
    <>
      <Form>
        <div className='addForm'>
          <Form.Item label={null} style={{ width: "300px" }}>
            <Input id='AddInput' />
          </Form.Item>

          <Form.Item label={null}>
            <Button type="primary" htmlType="submit" onClick={AddItem}>
              Add
            </Button>
          </Form.Item>
        </div>
      </Form>

      {dataArr.map((item, idex) => {
        return (
          <div key={idex} className='todoItem'>
            <input type="checkbox" checked={dataArr[idex].status} onChange={() => { handleTicked(idex) }} id={idex + "input1"} />
            <span style={{ textDecoration: dataArr[idex].status ? "line-through" : "none" }}>{item.task}</span>
          </div >
        )
      })}
    </>
  )
}