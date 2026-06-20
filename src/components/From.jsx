import { useState } from "react";

function From() {
  const [inputs, setInputs] = useState([
    {
      id: 1,
      lable: "inputs",
    },
  ]);

  const handleAddInput = () => {
    const nextId = inputs[inputs.length - 1].id + 1;

    setInputs([
      ...inputs,
      {
        id: nextId,
        label: "input",
      },
    ]);
  };
  return (
    <div>
      {inputs.map((input) => (
        <div
          key={input.id}
          style={{
            marginBottom: "5px",
          }}
        >
          <input type="text" label={input.label} />
        </div>
      ))}

      <div style={{ marginTop: "20px" }}>
        <button onClick={handleAddInput}>Add Input</button>
      </div>
    </div>
  );
}

export default From;
