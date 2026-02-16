import { useState } from 'react'
import './App.css'

function App() {
  const [list, setList] = useState([]);
  const [text, setText] = useState("");

  function add() {
    if (text == "") {
      return;
    }
    var newItem = {
      id: Math.random(),
      todo: text,
      status: false
    };
    setList([...list, newItem]);
    setText("");
  }

  function editMe(id) {
    var newText = prompt("Update your task:");
    
    if (newText != null && newText != "") {
      var temp = [...list];
      for (var i = 0; i < temp.length; i++) {
        if (temp[i].id == id) {
          temp[i].todo = newText;
        }
      }
      setList(temp);
    }
  }

  function remove(id) {
    var temp = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id !== id) {
        temp.push(list[i]);
      }
    }
    setList(temp);
  }

  function toggle(id) {
    var temp = [...list];
    for (var i = 0; i < temp.length; i++) {
      if (temp[i].id == id) {
        temp[i].status = !temp[i].status;
      }
    }
    setList(temp);
  }

  function up(index) {
    if (index > 0) {
      var copy = [...list];
      var current = copy[index];
      var above = copy[index - 1];
      copy[index] = above;
      copy[index - 1] = current;
      setList(copy);
    }
  }

  function down(index) {
    if (index < list.length - 1) {
      var copy = [...list];
      var current = copy[index];
      var below = copy[index + 1];
      copy[index] = below;
      copy[index + 1] = current;
      setList(copy);
    }
  }

  return (
  <div className="box">
    <h1 className="echwan">watchu gonna do?</h1>
    
    <div className="inputarea">
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
      />
      <button className ='addbtn' onClick={add}>Add Task</button>
    </div>

    <div>
      {list.map((item, index) => (
        <div key={item.id} className="item">
          <span 
            className={item.status == true ? "donetext" : ""}
            onClick={() => toggle(item.id)}
            style={{flex: 1, cursor: 'pointer'}}
          >
            {item.todo}
          </span>
          
          <button className="editbtn" onClick={() => editMe(item.id)}>edit</button>
          <button className="updwnbtn" onClick={() => up(index)}>up</button>
          <button className="updwnbtn" onClick={() => down(index)}>dwn</button>
          <button className="dltbtn" onClick={() => remove(item.id)}>dlt</button>
        </div>
      ))}
    </div>
  </div>
)
}

export default App