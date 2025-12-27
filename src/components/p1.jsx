import { useReducer } from "react";
import { reducer, initialState } from "./reducer";

export default function MultiStepForm() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { step, values, isSubmitted } = state;

  function handleChange(e) {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value
    });
  }

  function handleSubmit() {
    dispatch({ type: "SUBMIT_FORM" });
  }

  if (isSubmitted) {
    return (
      <div>
        <h2>🎉 Registration Successful!</h2>
        <pre>{JSON.stringify(values, null, 2)}</pre>

        <button onClick={() => dispatch({ type: "RESET_FORM" })}>
          Register Another User
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Step {step} of 3</h2>

      {step === 1 && (
        <>
          <input
            name="name"
            placeholder="Name"
            value={values.name}
            onChange={handleChange}
          />
          <br />
          <input
            name="email"
            placeholder="Email"
            value={values.email}
            onChange={handleChange}
          />
          <br />

          <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
            Next
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <input
            name="username"
            placeholder="Username"
            value={values.username}
            onChange={handleChange}
          />
          <br />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={values.password}
            onChange={handleChange}
          />
          <br />

          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Back
          </button>

          <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
            Next
          </button>
        </>
      )}

      {step === 3 && (
        <>
          <h3>Review Details</h3>
          <p>Name: {values.name}</p>
          <p>Email: {values.email}</p>
          <p>Username: {values.username}</p>

          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Back
          </button>

          <button onClick={handleSubmit}>
            Submit
          </button>
        </>
      )}
    </div>
  );
}
