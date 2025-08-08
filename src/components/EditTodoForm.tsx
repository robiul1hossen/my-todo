import React from "react";

const EditTodoForm = () => {
  return (
    <div>
      <form className="flex flex-col gap-2 mt-4">
        <input
          className="px-8 py-2 border border-slate-300 focus:outline-none"
          type="text"
          placeholder="Update Todo Title"
        />
        <input
          className="px-8 py-2 border border-slate-300 focus:outline-none"
          type="text"
          placeholder="Update Todo description"
        />
        <button
          type="submit"
          className="font-medium bg-amber-500 px-6 py-3 rounded-md text-white hover:bg-amber-600 w-fit">
          {" "}
          Update Todo
        </button>
      </form>
    </div>
  );
};

export default EditTodoForm;
