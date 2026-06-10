import { useState } from "react";

export default function Form() {
  const [person, setPerson] = useState({
    firstName: "Barbara",
    lastName: "Hepworth",
    email: "bhepworth@sculpture.com",
  });

  function handleFirstNameChange(e) {
    // person.firstName = e.target.value;
    setPerson({
      ...person,
      firstName: e.target.value,
    });
  }

  function handleLastNameChange(e) {
    setPerson({
      ...person,
      lastName: e.target.value,
    });
  }

  function handleEmailChange(e) {
    setPerson({
      ...person,
      email: e.target.value,
    });
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-8 bg-white shadow-xl rounded-2xl border border-gray-200">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
        Profile Form
      </h2>

      <div className="space-y-5">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            First Name
          </label>
          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={person.firstName}
            onChange={handleFirstNameChange}
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Last Name
          </label>
          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={person.lastName}
            onChange={handleLastNameChange}
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={person.email}
            onChange={handleEmailChange}
          />
        </div>
      </div>

      <div className="mt-6 p-4 bg-gray-100 rounded-lg">
        <p className="text-gray-700">
          <span className="font-semibold">Name:</span> {person.firstName}{" "}
          {person.lastName}
        </p>
        <p className="text-gray-700 mt-1">
          <span className="font-semibold">Email:</span> {person.email}
        </p>
      </div>
    </div>
  );
}
