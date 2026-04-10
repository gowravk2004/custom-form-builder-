import React, { useState } from "react";
import axios from "axios";

function CreateForm() {
  const [title, setTitle] = useState("");
  const [fields, setFields] = useState([]);

  const addField = () => {
    setFields([...fields, { label: "" }]);
  };

  const handleSubmit = async () => {
    const res = await axios.post("http://localhost:5000/create", {
      title,
      fields
    });
    alert("Form ID: " + res.data._id);
  };

  return (
    <div>
      <input placeholder="Form Title" onChange={(e) => setTitle(e.target.value)} />

      <button onClick={addField}>Add Field</button>

      {fields.map((f, i) => (
        <input
          key={i}
          placeholder="Field Label"
          onChange={(e) => {
            const newFields = [...fields];
            newFields[i].label = e.target.value;
            setFields(newFields);
          }}
        />
      ))}

      <button onClick={handleSubmit}>Create Form</button>
    </div>
  );
}

export default CreateForm;