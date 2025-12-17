import { useState } from "react";
function MyComponent() {
  const [users, setUsers] = useState([
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" },
    { id: 4, name: "Dave" },
    { id: 5, name: "Eve" },
    { id: 6, name: "Frank" },
    { id: 7, name: "Grace" },
    { id: 8, name: "Heidi" },
    { id: 9, name: "Ivan" },
  ]);

  return (
    <div>
      <div
        className="bg-white p-6 border-2 border-solid border-gray-200 
      rounded-lg hover:shadow-xl transition-shadow duration-300 ease-in-out hidden"
      >
        <h1 className="text-3xl font-bold underline text-emerald-600">
          MyComponent
        </h1>
        <p className="text-center m-4">This is my component</p>
        <button
          className="bg-blue-500 hover:bg-blue-700
         text-white font-bold p-3 rounded-md"
        >
          Click me
        </button>
      </div>

      <div
        className="flex flex-row flex-wrap justify-center gap-2 bg-amber-400/50 p-4
      mt-6 rounded-lg"
      >
        {users.map((user) => (
          <div
            key={user.id}
            className="p-4 m-2 border border-gray-300 
            rounded w-30"
          >
            <p className="text-lg font-medium text-gray-800">{user.name}</p>
          </div>
        ))}
      </div>

      <div className="grid bg-lime-300/50 gap-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="p-4 m-2 border border-gray-300 
            rounded w-30"
          >
            <p className="text-lg font-medium text-gray-800">{user.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
export default MyComponent;
