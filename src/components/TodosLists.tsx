import Link from "next/link";
import RemoveBtn from "./RemoveBtn";
import { IoPencilOutline } from "react-icons/io5";

interface Todo {
  _id: string;
  title: string;
  description: string;
}

const getTodo = async (): Promise<{ todos: Todo[] }> => {
  try {
    const res = await fetch("http://localhost:3000/api/todos", {
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error("Faild to fetch");
    }
    return res.json();
  } catch (error) {
    console.log("fail to fatch todo", error);
    return { todos: [] };
  }
};

export default async function TodosLists() {
  const { todos } = await getTodo();

  return (
    <>
      {todos.map((todo: Todo) => (
        <div
          key={todo._id}
          className=" flex justify-between items-center gap-5 border border-slate-300 px-4 py-3 my-5">
          <div>
            <h2 className="text-xl font-bold">{todo.title}</h2>
            <h3>{todo.description}</h3>
          </div>
          <div className="flex items-center gap-2">
            <RemoveBtn />
            <Link href={`/editTodo/${todo._id}`}>
              <IoPencilOutline size={24} />
            </Link>
          </div>
        </div>
      ))}
    </>
  );
}
