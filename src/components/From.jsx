import { useState } from "react";

function submitForm(answer) {
    // Pretend it's hitting the network.
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (answer.toLowerCase() === "dhaka") {
                resolve();
            } else {
                reject(new Error("Good guess but a wrong answer. Try again!"));
            }
        }, 3000);
    });
}


const From = () => {
  const [status, setStatus] = useState("typing");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState(null);

  if (status === "success") return <h1>Thats right!</h1>;

  const handleSubmit = async (e) =>{
    e.preventDefault()
    setStatus("submittng")
    try{
      await submitForm(answer)
      setStatus("success")
    }catch(err){
      setStatus("typin")
      setError(err.message)
    }

  }

  return (
    <div>
      <h2>City quiz</h2>
      <p>What city is located on two continents?</p>
      <form id="form" onSubmit={handleSubmit}>
        <textarea
          value={answer}
          disabled={status === "submitting"}
          onChange={(e) => setAnswer(e.target.value),setError(null)}
        ></textarea>
        <br />
        <button disabled={status === "submitting" || answer === ""}>
          Submit
        </button>
        {status === "Submitting" && <p>Loading...</p>}
        {error && <p className="Error">{error}</p>}
      </form>
      <hr />
    </div>
  );
};

export default From;
