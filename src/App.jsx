import React, { useState } from 'react';
import { Tabs } from 'antd';
import Add from './components/ADD/Add';
import "./App.css"
import Active from './components/Active/Active';
import Completed from './components/Completed/Completed';

const App = () => {
  const [data, setData] = useState([{ task: 1, status: false }, { task: 2, status: false }]);
  const [ticked, setTicked] = useState(false);

  const onChange = key => {
    console.log(key);
  };
  const items = [
    {
      key: '1',
      label: 'All',
      children: <Add dataArr={data} setData={setData} setTicked={setTicked} ticked={ticked}></Add>
    },
    {
      key: '2',
      label: 'Active',
      children: <Active dataArr={data} setData={setData} setTicked={setTicked} ticked={ticked} />
    },
    {
      key: '3',
      label: 'Completed',
      children: <Completed dataArr={data} setData={setData} setTicked={setTicked} ticked={ticked}></Completed>
    },
  ];
  return (
    <>
      <h1>#TODO</h1>
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </>
  )

}
export default App;