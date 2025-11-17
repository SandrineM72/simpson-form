import { useState } from "react";

function MyTitleForm() {
  const [title, setTitle] = useState("Titre");

  const handleSubmit = (event ) => event.preventDefault();

  const handleChange = event => {
    const newValue = event.target.value.replaceAll("*", "");
    setTitle(newValue);
  };

  const charForbidden = title.includes("*");

  return (
    <header>
        <h1>{title ? title : "\u00A0"}</h1> 
        {/* ou bien : <h1>{title || "\u00A0"}</h1> */}
        <form className="MyTitleForm" onSubmit={handleSubmit}>
            <label htmlFor="title">Title :</label>
            <input 
                className={charForbidden ? "error" : ""}
                id="title" 
                name="title"
                type="text" 
                value={title}
                onChange={handleChange}/>

        </form>
    </header>
  );
}

export default MyTitleForm;



